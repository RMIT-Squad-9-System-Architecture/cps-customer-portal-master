---
tags: [sdd, data-model, review-service, milestone-1, pps]
aliases: [Review Service Data Model, T34]
status: accepted
---
# 🗄️ Review Service — Data Model (T34)

> [!abstract] Summary
> Data model of review-service, the CP service that owns customer reviews of accommodation providers and calculates every rating statistic (CP SRS 2.6). Reviews are sharded by `providerId` across three PostgreSQL shard databases; a small non-sharded routing database holds the shard directory, the customer index and the preset-option catalogue. One customer writes at most one active review per provider. Statistics are calculated on request from one shard and cached in Redis. The diagram follows the squad's data model conventions (K45): crow's foot, a key column with `PK`, `FK`, `UK`, `SK` and `RF`, full `ENUM(...)` types, and grey stubs for the tables of other services. It is one Excalidraw file, `images/review-service-erd.excalidraw.md`, exported as SVG; the process flows are Mermaid.

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Contract: `squad-9-room-scanner-api-contract/cp-provided/01-ratings-reviews.md` · Issue: cps-customer-portal-master#35 · Conventions: [[technical-documents/sdd/04-data-model-conventions|Data model conventions]]

## Contents
1. Databases owned by review-service
2. Routing database
3. Shard databases
4. Shard key and routing
5. Kafka events and replicated data
6. Redis keys
7. Field names against the API contract
8. Requirement walk-through (M1-P01)
9. Design decisions and trade-offs

## 1. Databases owned by review-service

| Database | Technology | Holds | Sharded |
|---|---|---|---|
| `review_routing` | PostgreSQL | `provider_directory`, `shard_load`, `customer_review`, `preset_option` | No |
| `review_shard_1` … `review_shard_3` | PostgreSQL | `review`, `review_selected_option`, `archived_review`, `archived_review_selected_option`, `outbox_message` | Yes, by `providerId` |
| Review Cache | Redis | Shard lookups, calculated statistics and the answers already sent to PP or the PMS (section 6) | No |

Assumption: three shards at Milestone 1; the routing table allows more shards without moving existing providers. Each database has its own connection string used only by review-service (BE-U03).

![Review service: data model](images/review-service-erd.excalidraw.svg)

*Source: `images/review-service-erd.excalidraw.md`. Tables tagged `global (not sharded)` are in `review_routing`; tables tagged `shard: 1 | 2 | 3` exist once in every shard. `customer_account` (identity-service, the name T15 posted on #16 on 29/11), `provider_account` and `reservation` (Provider Portal) are stubs that show only the key, outside the service boundary. `outbox_message` is a common table with the same columns in every CP service, so the diagram names it in the boundary text instead of drawing it (conventions, section 7).*

## 2. Routing database

**What it is.** The "address book" of review-service: one small, non-sharded database that tells CP **which shard holds which provider**. It holds no review content.

| Table | Purpose |
|---|---|
| `provider_directory` | `provider_id` → `shard_id`. Source of truth for routing; Redis keeps a copy. PK `provider_id` means a provider sits in exactly one shard. This is the directory pattern of the conventions, hence the name |
| `shard_load` | Active review count per shard, used to place a **new** provider on the least-loaded shard without counting reviews |
| `customer_review` | Index `(customer_id, provider_id)` → `review_id`, so "my reviews" (CP-RATING-S02) reads only the shards that hold them. The composite PK enforces one review per customer per provider |
| `preset_option` | Catalogue of the 18 preset options (3 subcategories × 3 star groups × 2, CP-RATING-M02). `UNIQUE (subcategory, star_group, sort_order)` keeps exactly two per group |

**Lines.** Solid = foreign key inside this database. Dashed = reference by ID into a shard database or another service; the service checks it, PostgreSQL cannot.

**Processes**

```mermaid
flowchart TB
    subgraph A["① Customer creates a review (routing part)"]
        direction LR
        A1["Redis<br/>review:shard:providerId"] --> A2{"cached?"}
        A2 -- "no" --> A3[("provider_directory")]
        A3 --> A4{"row?"}
        A4 -- "no" --> A5[("shard_load<br/>pick lowest count")]
        A5 --> A6["INSERT provider_directory<br/>(PK blocks a 2nd shard)"]
        A6 --> A7["write Redis"]
        A7 --> A8["save review<br/>in that shard"]
        A8 --> A9["INSERT customer_review<br/>shard_load +1"]
        A2 -- "yes" --> A8
        A4 -- "yes" --> A7
    end

    subgraph B["② PP asks for statistics or reviews"]
        direction LR
        B1["Redis<br/>review:shard:providerId"] --> B2{"cached?"}
        B2 -- "yes" --> B5["query ONE shard"]
        B2 -- "no" --> B3[("provider_directory")]
        B3 --> B4["refill Redis"]
        B4 --> B5
    end

    subgraph C["③ Customer opens 'my reviews'"]
        direction LR
        C1[("customer_review<br/>customer's rows")] --> C2["group providerIds<br/>by shard"]
        C2 --> C3["query only<br/>those shards"]
    end

    A ~~~ B ~~~ C
```

**Resilience and trade-offs**

| Type | Aspect | Effect |
|---|---|---|
| Advantage | No shard scan, ever | A Redis miss falls back to `provider_directory`, never to "ask every shard" (CP-RATING-U02) |
| Advantage | Safe concurrent placement | PK on `provider_directory.provider_id`: two simultaneous first reviews cannot place one provider in two shards; the loser re-reads the row |
| Advantage | Easy rebalancing | Moving a large provider changes one row; no other provider moves (unlike `hash mod N`) |
| Limitation | Routing DB is a shared dependency | If it is down, PP requests still work while Redis holds the mapping, but new providers and "my reviews" fail until it returns. Mitigation: Redis copy, PostgreSQL replica |
| Limitation | Extra lookup per request | One Redis read (or one database read on a miss) before every shard query |
| Limitation | `shard_load` and `customer_review` can lag | They are updated after the shard transaction (different database) and retried; a short mismatch is acceptable because `shard_load` only guides placement |

## 3. Shard databases

`review_shard_1`, `_2` and `_3` share one schema; only the data differs. In the diagram these are the tables tagged `shard: 1 | 2 | 3`.

**What it is.** The "cupboards" holding the actual reviews. Shard key `provider_id`: all reviews of one provider sit in one shard.

| Table | Purpose |
|---|---|
| `review` | One active review: scores (Overall 1–5 entered on its own; Service, Friendliness, Room nullable), comment up to 1,000 words, `reviewer_name` snapshot (N6), `booking_id` as eligibility evidence. `UNIQUE (customer_id, provider_id)`; index `(provider_id, created_at DESC)` |
| `review_selected_option` | Preset options a review selected (0 to 6). The service checks each option matches the star group of its score, at most two per subcategory |
| `archived_review` + `archived_review_selected_option` | Deleted reviews with the same `review_id` and references (CP-RATING-S04); never read by statistics. Named `archived_<table>` as the conventions' archive pattern requires |
| `outbox_message` | `cp.review.created` / `cp.review.archived` waiting to be sent to Kafka; `status` stays `PENDING` until the relay sends the message. Common table with the same columns in every CP service (conventions, section 7) |

**Lines.** Solid = foreign key inside the shard. Dashed = reference by ID to another database or service. A deleted review moves to `archived_review` with the same `review_id`, so it is never in both tables; the archive pattern draws no line between the two.

**Processes**

```mermaid
flowchart TB
    subgraph A["① Create review"]
        direction LR
        A1(["CP frontend"]) --> A2["review-service"]
        A2 -- "PP-API-10" --> A3{"eligible?"}
        A3 -- "no" --> A4(["reject:<br/>stay not started"])
        A3 -- "yes" --> A5["find shard<br/>(routing DB)"]
        A5 --> A6["ONE transaction in shard:<br/>review + selected options<br/>+ outbox_message cp.review.created"]
        A6 --> A7["routing DB:<br/>customer_review,<br/>shard_load +1"]
        A7 --> A8["delete Redis<br/>review:stats:providerId"]
    end

    subgraph B["② Delete review"]
        direction LR
        subgraph BT["ONE transaction in the shard"]
            direction LR
            B1["copy to archived_review<br/>+ archived options"] --> B2["DELETE from review<br/>+ selected options"]
            B2 --> B3["outbox_message<br/>cp.review.archived"]
        end
        BT --> B4["routing DB:<br/>delete customer_review,<br/>shard_load -1<br/>(retried)"]
    end

    subgraph C["③ PP asks for statistics (CP-API-01)"]
        direction LR
        C1(["PP: Kafka<br/>.request"]) --> C0{"Redis review:answered<br/>has correlationId?"}
        C0 -- "yes (resend)" --> C5(["answer on<br/>.response topic"])
        C0 -- "no" --> C2{"Redis<br/>review:stats cached?"}
        C2 -- "yes" --> C6["save answer in Redis<br/>review:answered, 1 h"]
        C2 -- "no" --> C3[("GROUP BY review<br/>+ selected options<br/>ONE shard")]
        C3 --> C4["cache 5 min"]
        C4 --> C6
        C6 --> C5
    end

    subgraph D["④ Outbox relay"]
        direction LR
        D1[("outbox_message<br/>status PENDING")] --> D2["send to Kafka"]
        D2 --> D3(["order-service:<br/>Not Reviewed / Past"])
        D2 --> D4["set status PUBLISHED<br/>and published_at"]
    end

    A ~~~ B ~~~ C ~~~ D
```

**Resilience and trade-offs**

| Type | Aspect | Effect |
|---|---|---|
| Advantage | No lost events | Transactional Outbox: the review and its event commit together; a crash before sending leaves the row unsent, and the relay sends it after restart |
| Advantage | Atomic delete | The archive is in the same shard, so "move to archive" is one local transaction: a review cannot vanish without being archived |
| Advantage | Failure stays in one shard | If shard 2 is down, providers in shards 1 and 3 still answer; two review-service instances share the consumer group, so one instance failing does not stop PP's requests |
| Advantage | Resent PP requests get the same answer | `review:answered:{correlationId}` in Redis returns the stored response (contract 8.3, INT-U03) with no extra table; it expires by itself after one hour |
| Advantage | Statistics never drift | Nothing is pre-aggregated; the cache is deleted on every change and recalculated from the rows |
| Limitation | Duplicate events possible | The relay may resend after a crash between "send" and "mark `PUBLISHED`"; order-service ignores repeats by `message_id` in its `processed_message` table (idempotent consumer) |
| Limitation | Hot provider | A provider with very many reviews makes its shard's statistics query heavier; the 5-minute cache absorbs repeated requests |
| Limitation | Schema change × 3 | A new subcategory column needs the same migration on every shard (Flyway per shard) |
| Limitation | Stale display name | `reviewer_name` is a snapshot; a later profile rename does not change old reviews. Accepted to avoid calling identity-service on every read |

## 4. Shard key and routing

| Item | Decision | Reason |
|---|---|---|
| Shard key | `provider_id` | Every PP request (CP-API-01, 02, 03) carries it, so CP reads only the relevant shard (CP-RATING-U02, PP review item R-10) |
| Lookup | `provider_directory` in `review_routing`, cached in Redis | Moving one large provider to a new shard changes one row; no other provider moves |
| Cache miss | Read `provider_directory`, refill Redis | Never scan shards to find a provider |
| New provider | Shard with the lowest `shard_load.active_review_count` | Keeps shards balanced |
| Provider without a row | No reviews yet: return zero counts without reading a shard | Matches the contract's calculation rules |

## 5. Kafka events and replicated data

| Direction | Topic or event | Payload | Purpose |
|---|---|---|---|
| Publishes, via `outbox_message` | `cp.review.created` | `reviewId`, `customerId`, `providerId`, `bookingId` | order-service keeps its copy of "customer has reviewed this provider" for the three booking groups (CP-BOOK-S02, N4) |
| Publishes, via `outbox_message` | `cp.review.archived` | `reviewId`, `customerId`, `providerId` | Same copy, removed when a review is deleted |
| Consumes | `rs.rating.statistics.request`, `rs.rating.summaries.request`, `rs.rating.reviews.request` | Contract objects | PP's on-demand requests; answers go to the matching `.response` topic with the same `correlationId` (CP-RATING-U01) |
| Consumes | `pms.rating.summaries.request`, `pms.rating.reviews.request` | The objects of CP-API-02 and CP-API-03 | The PMS's requests for shared providers; answers go to the matching `.response` topic with the same `correlationId` (K57) |
| Sends and receives | `rs.booking.eligibility.request` / `.response` | `EligibilityRequest`, `ReviewEligibility` | Asks PP whether the customer may review (PP-API-10, CP-RATING-S01) |

CP's internal topics carry the `cp.` prefix, and PP's SASL user has no access to them (K52; contract `00-conventions.md` section 8.1). Both `cp.review.*` events are keyed by `customerId`, the key order-service reads them by (T02 section 4), so the created and archived events of one customer stay in order on one partition.

Resent requests from PP or the PMS (contract 8.3, INT-U03): review-service looks up `review:answered:{correlationId}` in Redis first and, when found, sends the stored answer again without recalculating. The key expires after one hour, since resends arrive within seconds. If Redis lost the key, the resend is recalculated: rating requests only read data, so the answer is still valid, though it may include a newer review.

No `processed_message` table. The conventions give `processed_message` to every service that consumes events (conventions, section 7). review-service consumes only request and response topics, and there contract section 8.3 makes `correlationId` the key: a resend carries a new `messageId` with the same `correlationId`, and the responder must send the stored answer again. A table keyed by `messageId` cannot do that, so the Redis answer store above does the job. Eligibility replies are matched to the pending request by `correlationId`, and unknown ones are dropped.

PMS (agreed by CP and PP in K57 and PP's PM8, pending Squad 10): the lecturer requires every team to connect to the shared PMS (K36), and CP SRS section 1 says ratings and reviews of shared rooms are "available across the partnered platforms". review-service answers the PMS over Kafka in the same way it answers PP: rating summaries of several providers like CP-API-02 (`pms.rating.summaries.request` / `.response`) and the reviews of one provider like CP-API-03 (`pms.rating.reviews.request` / `.response`). The topic names come from K64 and are fixed in the PMS contract with Squad 10. PP no longer attaches a `RatingSummary` to the rooms it publishes to the PMS. The data model needs no new table for this, and a resent PMS request gets its stored answer from the same Redis key as PP's.

Replicated data held by review-service: none. Eligibility is asked from PP when a review is created and is not stored, apart from the `booking_id` kept as evidence. `reviewer_name` is a snapshot of the display name taken from the customer's JWE claim when the review is created (N6), not a Kafka copy.

## 6. Redis keys

| Key | Value | Expiry and invalidation |
|---|---|---|
| `review:shard:{providerId}` | `shardId` | No expiry; rewritten when a provider moves shard |
| `review:stats:{providerId}:{scope}` | `RatingStatistics` JSON | 5 minutes; deleted when a review of that provider is created, edited or archived |
| `review:summary:{providerId}` | `RatingSummary` JSON | 5 minutes; deleted on the same changes |
| `review:answered:{correlationId}` | The response already sent to PP or the PMS for that request | 1 hour; never deleted on change, so a resend gets the same answer (contract 8.3) |

## 7. Field names against the API contract

| Contract field (CP-API-01 to 03) | Column |
|---|---|
| `reviewId` | `review.review_id` |
| `providerId` | `review.provider_id` |
| `overall` | `review.overall_score` |
| `subcategoryScores.SERVICE` / `.FRIENDLINESS` / `.ROOM` | `service_score` / `friendliness_score` / `room_score` |
| `selectedOptionIds` | `review_selected_option.option_id` |
| `comment` | `review.comment` |
| `reviewerName` | `review.reviewer_name` |
| `createdAt`, `updatedAt` | `review.created_at`, `review.updated_at` |
| `presetOptions[].optionId`, `.starGroup`, `.label` | `preset_option.option_id`, `.star_group`, `.label` |
| `overall.average`, `starCounts`, `selectedCount`, `groupReviewCount`, `percentage` | Calculated from `review` and `review_selected_option` on request; not stored |

## 8. Requirement walk-through (M1-P01)

| Requirement | Entity and field |
|---|---|
| CP-RATING-S01 review from the first day of stay, eligibility from PP | `review.booking_id` (evidence from PP-API-10); creation rejected when PP says `eligible: false` |
| CP-RATING-S02 list, view and edit own reviews; independent Overall 1–5 | `customer_review` index; `review.overall_score`; `updated_at` |
| CP-RATING-S03 written feedback up to 1,000 words | `review.comment` |
| CP-RATING-S04 delete by moving to an archive | `archived_review`, `archived_review_selected_option`, same `review_id` |
| CP-RATING-M01 Service, Friendliness, Room 1–5 | `service_score`, `friendliness_score`, `room_score` |
| CP-RATING-M02 two preset options per star group, zero to two chosen | `preset_option`, `review_selected_option` |
| CP-RATING-M03 statistics, counts and option percentages | Aggregation over one shard; cached in `review:stats:*` |
| CP-RATING-U01 answer PP's Kafka request on the correlated response channel | Consumes the `.request` topics; answers on `.response` (section 5); Redis key `review:answered:{correlationId}` stores each answer for one hour so a resend gets the same one (contract 8.3) |
| CP-RATING-U02 read only relevant shards | `provider_directory`, `review:shard:*` (section 4) |
| CP SRS section 1, ratings and reviews "available across the partnered platforms" (K57) | No new table: the PMS's requests are answered from `review` and `review_selected_option`, like CP-API-02 and CP-API-03 (section 5) |
| CP-BOOK-S02 "Not Reviewed" and "Past" booking groups | `cp.review.created` and `cp.review.archived` events (section 5) |
| CP section 3, redundant rating service | Stateless service: two instances share the same databases and consumer group |

## 9. Design decisions and trade-offs

| Decision | Advantage | Limitation |
|---|---|---|
| One review per customer per provider | Matches provider-level eligibility; a repeat guest cannot inflate a provider's statistics | A second stay cannot be reviewed separately; it edits the first review |
| Subcategory scores as three columns | Simple aggregation in one table; no join for statistics | A new subcategory needs a schema migration in every shard |
| Statistics calculated on request, cached in Redis | No stored totals that can drift from the reviews | The first request after a change reads the shard; a very large provider makes that query heavier |
| Directory routing instead of `hash(providerId) mod N` | Adding a shard or moving one provider moves only that provider's data | One extra lookup per request; the routing database must be available, which the Redis cache softens |
| Archive table in the same shard | Delete is one local transaction; archived rows keep their ID and references | Archive grows inside the active shards; it is never read by normal queries |

## 🔗 Related notes
- [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|Bounded-context proposal (N4, N6)]]
- [[design-rationales/01-decisions-log|Decisions Log (K36, K45, K46, K57, K59, K64)]]
- [[technical-documents/sdd/04-data-model-conventions|Data model conventions of the squad]]
- [[assignment-requirements/lecturer-answers/02-data-model-answers|Lecturer answers on data-model notation]]
