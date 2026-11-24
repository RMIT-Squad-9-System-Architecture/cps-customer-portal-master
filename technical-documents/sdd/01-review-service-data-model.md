---
tags: [sdd, data-model, review-service, milestone-1, pps]
aliases: [Review Service Data Model, T34]
status: in-review
---
# 🗄️ Review Service — Data Model (T34)

> [!abstract] Summary
> Data model of review-service, the CP service that owns customer reviews of accommodation providers and calculates every rating statistic (CP SRS 2.6). Reviews are sharded by `providerId` across three PostgreSQL shard databases; a small non-sharded routing database holds the shard directory, the customer index and the preset-option catalogue. One customer writes at most one active review per provider. Statistics are calculated on request from one shard and cached in Redis. Notation: crow's foot; dashed lines are references by ID to another database or service (K39). Diagrams are PNG images rendered from the Mermaid sources in `images/src/`.

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Contract: `squad-9-room-scanner-api-contract/cp-provided/01-ratings-reviews.md` · Issue: cps-customer-portal-master#35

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
| `review_routing` | PostgreSQL | `provider_shard`, `shard_load`, `customer_review`, `preset_option` | No |
| `review_shard_1` … `review_shard_3` | PostgreSQL | `review`, `review_selected_option`, `review_archive`, `review_archive_option`, `outbox_event` | Yes, by `providerId` |
| Rating cache | Redis | Shard lookups and calculated statistics (section 6) | No |

Assumption: three shards at Milestone 1; the routing table allows more shards without moving existing providers. Each database has its own connection string used only by review-service (BE-U03).

## 2. Routing database

![Review service: routing database](images/review-routing-database.png)

*Source: `images/src/review-routing-database.mmd`. Boxes marked `shard_DB` (`REVIEW`, `REVIEW_SELECTED_OPTION`) live in the shard databases and are shown only as link targets.*

**What it is.** The "address book" of review-service: one small, non-sharded database that tells CP **which shard holds which provider**. It holds no review content.

| Table | Purpose |
|---|---|
| `provider_shard` | `provider_id` → `shard_id`. Source of truth for routing; Redis keeps a copy. PK `provider_id` means a provider sits in exactly one shard |
| `shard_load` | Active review count per shard, used to place a **new** provider on the least-loaded shard without counting reviews |
| `customer_review` | Index `(customer_id, provider_id)` → `review_id`, so "my reviews" (CP-RATING-S02) reads only the shards that hold them. The composite PK enforces one review per customer per provider |
| `preset_option` | Catalogue of the 18 preset options (3 subcategories × 3 star groups × 2, CP-RATING-M02). `UNIQUE (subcategory, star_group, sort_order)` keeps exactly two per group |

**Lines.** Solid = foreign key inside this database. Dashed = reference by ID into a shard database; the service checks it, PostgreSQL cannot. `locates` is the routing itself.

**Processes**

![Review service: routing processes](images/review-routing-processes.png)

*Source: `images/src/review-routing-processes.mmd`.*

**Resilience and trade-offs**

| Type | Aspect | Effect |
|---|---|---|
| Advantage | No shard scan, ever | A Redis miss falls back to `provider_shard`, never to "ask every shard" (CP-RATING-U02) |
| Advantage | Safe concurrent placement | PK on `provider_shard.provider_id`: two simultaneous first reviews cannot place one provider in two shards; the loser re-reads the row |
| Advantage | Easy rebalancing | Moving a large provider changes one row; no other provider moves (unlike `hash mod N`) |
| Limitation | Routing DB is a shared dependency | If it is down, PP requests still work while Redis holds the mapping, but new providers and "my reviews" fail until it returns. Mitigation: Redis copy, PostgreSQL replica |
| Limitation | Extra lookup per request | One Redis read (or one database read on a miss) before every shard query |
| Limitation | `shard_load` and `customer_review` can lag | They are updated after the shard transaction (different database) and retried; a short mismatch is acceptable because `shard_load` only guides placement |

## 3. Shard databases

![Review service: shard database](images/review-shard-database.png)

*Source: `images/src/review-shard-database.mmd`. `review_shard_1`, `_2` and `_3` share this schema; only the data differs. `PP_PROVIDER`, `IDENTITY_ACCOUNT`, `PP_BOOKING` and `PRESET_OPTION` live outside the shard and are shown only as link targets.*

**What it is.** The "cupboards" holding the actual reviews. Shard key `provider_id`: all reviews of one provider sit in one shard.

| Table | Purpose |
|---|---|
| `review` | One active review: scores (Overall 1–5 entered on its own; Service, Friendliness, Room nullable), comment up to 1,000 words, `reviewer_name` snapshot (N6), `booking_id` as eligibility evidence. `UNIQUE (customer_id, provider_id)`; index `(provider_id, created_at DESC)` |
| `review_selected_option` | Preset options a review selected (0 to 6). The service checks each option matches the star group of its score, at most two per subcategory |
| `review_archive` + `review_archive_option` | Deleted reviews with the same `review_id` and references (CP-RATING-S04); never read by statistics |
| `outbox_event` | `review.created` / `review.archived` waiting to be sent to Kafka; `published_at` null means not sent yet |

**Lines.** Solid = foreign key inside the shard. Dashed = reference by ID to another database or service. `moved_to` = a deleted review moves to the archive with the same `review_id`; it is never in both tables.

**Processes**

![Review service: shard processes](images/review-shard-processes.png)

*Source: `images/src/review-shard-processes.mmd`.*

**Resilience and trade-offs**

| Type | Aspect | Effect |
|---|---|---|
| Advantage | No lost events | Transactional Outbox: the review and its event commit together; a crash before sending leaves the row unsent, and the relay sends it after restart |
| Advantage | Atomic delete | The archive is in the same shard, so "move to archive" is one local transaction: a review cannot vanish without being archived |
| Advantage | Failure stays in one shard | If shard 2 is down, providers in shards 1 and 3 still answer; two review-service instances share the consumer group, so one instance failing does not stop PP's requests |
| Advantage | Resent PP requests get the same answer | `review:answered:{correlationId}` in Redis returns the stored response (contract 8.3, INT-U03) with no extra table; it expires by itself after one hour |
| Advantage | Statistics never drift | Nothing is pre-aggregated; the cache is deleted on every change and recalculated from the rows |
| Limitation | Duplicate events possible | The relay may resend after a crash between "send" and "set published_at"; order-service ignores repeats by `event_id` (idempotent consumer) |
| Limitation | Hot provider | A provider with very many reviews makes its shard's statistics query heavier; the 5-minute cache absorbs repeated requests |
| Limitation | Schema change × 3 | A new subcategory column needs the same migration on every shard (Flyway per shard) |
| Limitation | Stale display name | `reviewer_name` is a snapshot; a later profile rename does not change old reviews. Accepted to avoid calling identity-service on every read |

## 4. Shard key and routing

| Item | Decision | Reason |
|---|---|---|
| Shard key | `provider_id` | Every PP request (CP-API-01, 02, 03) carries it, so CP reads only the relevant shard (CP-RATING-U02, PP review item R-10) |
| Lookup | `provider_shard` in `review_routing`, cached in Redis | Moving one large provider to a new shard changes one row; no other provider moves |
| Cache miss | Read `provider_shard`, refill Redis | Never scan shards to find a provider |
| New provider | Shard with the lowest `shard_load.active_review_count` | Keeps shards balanced |
| Provider without a row | No reviews yet: return zero counts without reading a shard | Matches the contract's calculation rules |

## 5. Kafka events and replicated data

| Direction | Topic or event | Payload | Purpose |
|---|---|---|---|
| Publishes, via `outbox_event` | `review.created` | `reviewId`, `customerId`, `providerId`, `bookingId` | order-service keeps its copy of "customer has reviewed this provider" for the three booking groups (CP-BOOK-S02, N4) |
| Publishes, via `outbox_event` | `review.archived` | `reviewId`, `customerId`, `providerId` | Same copy, removed when a review is deleted |
| Consumes | `rs.rating.statistics.request`, `rs.rating.summaries.request`, `rs.rating.reviews.request` | Contract objects | PP's on-demand requests; answers go to the matching `.response` topic with the same `correlationId` (CP-RATING-U01) |
| Sends and receives | `rs.booking.eligibility.request` / `.response` | `EligibilityRequest`, `ReviewEligibility` | Asks PP whether the customer may review (PP-API-10, CP-RATING-S01) |

Resent PP requests (contract 8.3, INT-U03): review-service looks up `review:answered:{correlationId}` in Redis first and, when found, sends the stored answer again without recalculating. The key expires after one hour, since resends arrive within seconds. If Redis lost the key, the resend is recalculated: rating requests only read data, so the answer is still valid, though it may include a newer review.

PMS (proposed, pending the PMS contract): the lecturer requires every team to connect to the shared PMS (K36), and CP SRS section 1 says ratings and reviews of shared rooms are "available across the partnered platforms". review-service therefore proposes to answer PMS rating-summary requests over Kafka (`pms.rating.summaries.request` / `.response`, names to be fixed by the PMS contract) exactly as it answers PP's CP-API-02. The data model needs no new table for this.

Replicated data held by review-service: none. Eligibility is asked from PP when a review is created and is not stored, apart from the `booking_id` kept as evidence. `reviewer_name` is a snapshot of the display name taken from the customer's JWE claim when the review is created (N6), not a Kafka copy.

## 6. Redis keys

| Key | Value | Expiry and invalidation |
|---|---|---|
| `review:shard:{providerId}` | `shardId` | No expiry; rewritten when a provider moves shard |
| `review:stats:{providerId}:{scope}` | `RatingStatistics` JSON | 5 minutes; deleted when a review of that provider is created, edited or archived |
| `review:summary:{providerId}` | `RatingSummary` JSON | 5 minutes; deleted on the same changes |
| `review:answered:{correlationId}` | The response already sent to PP for that request | 1 hour; never deleted on change, so a resend gets the same answer (contract 8.3) |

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
| CP-RATING-S04 delete by moving to an archive | `review_archive`, `review_archive_option`, same `review_id` |
| CP-RATING-M01 Service, Friendliness, Room 1–5 | `service_score`, `friendliness_score`, `room_score` |
| CP-RATING-M02 two preset options per star group, zero to two chosen | `preset_option`, `review_selected_option` |
| CP-RATING-M03 statistics, counts and option percentages | Aggregation over one shard; cached in `review:stats:*` |
| CP-RATING-U01 answer PP's Kafka request on the correlated response channel | Consumes the `.request` topics; answers on `.response` (section 5); Redis key `review:answered:{correlationId}` stores each answer for one hour so a resend gets the same one (contract 8.3) |
| CP-RATING-U02 read only relevant shards | `provider_shard`, `review:shard:*` (section 4) |
| CP-BOOK-S02 "Not Reviewed" and "Past" booking groups | `review.created` and `review.archived` events (section 5) |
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
- [[design-rationales/01-decisions-log|Decisions Log (K36, K39)]]
- [[assignment-requirements/lecturer-answers/02-data-model-answers|Lecturer answers on data-model notation]]
