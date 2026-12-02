---
tags: [sdd, data-model, premium-service, milestone-1, pps]
aliases: [Premium Service Data Model, T09]
status: in-review
---
# 🗄️ Premium Service — Data Model (T09)

> [!abstract] Summary
> Data model of premium-service, the CP service that owns Premium membership and regional events (CP SRS 2.5). It uses one PostgreSQL database, `premium_db`, which is not sharded because Premium data is not the Primary Resource (BE-M07). It holds each customer's membership, every purchase attempt, the events admins create, customers' favorites, and two copies of Provider Portal data: the supported cities and the suggestions PP sends back. Favorites go to PP over Kafka (`rs.event.favorite`) and suggestions return on `rs.event.notification`; `cp.membership.changed` and `cp.notification.requested` inform order-service and notification-service. One Redis key caches the published events list. The diagram follows the squad's data model conventions (K45) and is one Excalidraw file, `images/premium-service-erd.excalidraw.md`, exported as SVG.

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Issue: cps-customer-portal-master#10 · Conventions: [[technical-documents/sdd/04-data-model-conventions|Data model conventions]]

## Contents
1. Databases owned by premium-service
2. Tables
3. Shard key
4. Kafka events and replicated data
5. Redis keys
6. Field names against the API contract
7. Requirement walk-through (M1-P01)
8. Design decisions and trade-offs

## 1. Databases owned by premium-service

| Database | Technology | Holds | Sharded |
|---|---|---|---|
| `premium_db` | PostgreSQL | `membership`, `premium_purchase`, `regional_event`, `city_replica`, `event_favorite`, `event_suggestion_replica`, `outbox_message`, `processed_message` | No |

Assumption: premium data is small (one membership row per customer, a few hundred events per year), so the database is not sharded. The database has its own connection string used only by premium-service (BE-U03).

![Premium service: data model](images/premium-service-erd.excalidraw.svg)

*Source: `images/premium-service-erd.excalidraw.md`. Every table carries the tag `single database` (`premium_db`, not sharded). `customer_account` (`identity-service`, the name T15 posted on #16 on 29/11) is a stub that shows only the key, outside the service boundary. `outbox_message` and `processed_message` are common tables with the same columns in every CP service, so the diagram names them in the boundary text instead of drawing them (conventions, section 7).*

## 2. Tables

### 2.1 membership

The current Premium state of one customer.

| Column | Type | Key | Rule | Contract field |
|---|---|---|---|---|
| customer_id | UUID | PK,RF | Account ID from the token; identity-service owns the customer | |
| tier | ENUM(STANDARD, PREMIUM) | | Enum `MembershipTier`. Premium is active on a date when `tier` is `PREMIUM` and the date is not after `valid_until` | `MembershipInfo.tier` |
| valid_from | DATE NULL | | Null while the customer is Standard | |
| valid_until | DATE NULL | | Last day of Premium; null while Standard | `MembershipInfo.validUntil` |
| contact_email | VARCHAR(254) | | Recipient of the expiry email. Source: the `email` claim of the access token, copied on each authenticated call to premium-service (T16 section 6, confirmed 30/11 on #140) | |
| updated_at | TIMESTAMPTZ | | | |
| version | INT | | Optimistic lock, so the expiry job and a purchase cannot overwrite each other | |

### 2.2 premium_purchase

One attempt to buy Premium. Every attempt is kept, including failed ones.

| Column | Type | Key | Rule | Contract field |
|---|---|---|---|---|
| purchase_id | UUID | PK | | |
| customer_id | UUID | RF | Account ID from the token; identity-service owns the customer. Unique while `status` is `CREATED` or `APPROVED`, by a partial unique index that the ERD does not draw, so a customer has at most one open purchase even when two requests start one at the same time (T10 section 5, rule 1) | |
| amount_value | NUMERIC(10,2) | | `100.00` | |
| currency | CHAR(3) | | `USD` | |
| paypal_order_id | VARCHAR(40) | UK | PayPal order created for this attempt | |
| paypal_capture_id | VARCHAR(40) NULL | | Set when the capture succeeds | |
| status | ENUM(CREATED, APPROVED, CAPTURED, FAILED) | | State machine in section 8 | |
| failure_message | VARCHAR(500) NULL | | PayPal's error, or "Payment not finished on PayPal" when a new purchase or the job ends an unfinished one (T10 section 5); shown to the customer | |
| period_start | DATE NULL | | Filled only when `CAPTURED` | |
| period_end | DATE NULL | | Filled only when `CAPTURED`; copied to `membership.valid_until` in the same transaction | |
| created_at | TIMESTAMPTZ | | | |
| captured_at | TIMESTAMPTZ NULL | | | |

### 2.3 regional_event

An event created by an admin (CP-EVENT-S01).

| Column | Type | Key | Rule | Contract field |
|---|---|---|---|---|
| event_id | UUID | PK | | `event.eventId` |
| name | VARCHAR(120) | | | `event.name` |
| summary | VARCHAR(300) | | Brief text shown in the notification | `event.summary` |
| description | TEXT | | Full content, shown only to active Premium customers | |
| city_code | VARCHAR(6) | FK | City from `city_replica`, for example `VN-SGN` | `event.city.cityCode` |
| start_date | DATE | | Local date in the time zone of the event's city | `event.startDate` |
| end_date | DATE | | `CHECK (end_date >= start_date)` | `event.endDate` |
| status | ENUM(PUBLISHED, ARCHIVED) | | State machine in section 8 | |
| created_by | UUID | RF | Admin account ID from the token; identity-service owns it | |
| created_at | TIMESTAMPTZ | | | |
| updated_at | TIMESTAMPTZ | | | |

### 2.4 city_replica

Copy of PP's supported cities (EXP-PP-01). Refreshed from `GET {PP}/locations/cities` every 24 hours. REST only, no Kafka event.

| Column | Type | Key | Rule | Contract field |
|---|---|---|---|---|
| city_code | VARCHAR(6) | PK | For example `VN-SGN` | `CityRef.cityCode` |
| name | VARCHAR(80) | | Display name | `CityRef.name` |
| country_code | CHAR(2) | | ISO-3166-1 alpha-2 | `CityRef.countryCode` |
| time_zone | VARCHAR(40) | | IANA time zone, used for local event dates | `CityRef.timeZone` |
| refreshed_at | TIMESTAMPTZ | | Time of the last refresh | |

### 2.5 event_favorite

One customer's favorite of one event (CP-EVENT-M01).

| Column | Type | Key | Rule | Contract field |
|---|---|---|---|---|
| favorite_id | UUID | PK | Opaque to PP; also the envelope `correlationId` | `favoriteId` |
| event_id | UUID | FK,UK | Together with `customer_id`: unique while `status` is `ACTIVE` (partial unique index) | `event.eventId` |
| customer_id | UUID | RF,UK | Account ID from the token; never sent to PP | |
| status | ENUM(ACTIVE, REMOVED) | | `ACTIVE` is sent as `action` `ADDED`; `REMOVED` as `REMOVED`. State machine in section 8 | `action` |
| favorited_at | TIMESTAMPTZ | | When the customer clicked favorite; a resend does not change it | `favoritedAt` |
| removed_at | TIMESTAMPTZ NULL | | Set when the customer removes the favorite | |

### 2.6 event_suggestion_replica

Copy of the suggestion PP sent back for one favorite (EXP-PP-11, `EventSuggestion`). Arrives by REST response (Simplex), WebSocket (Medium) or Kafka `rs.event.notification` (Ultimo).

| Column | Type | Key | Rule | Contract field |
|---|---|---|---|---|
| favorite_id | UUID | PK,FK | One suggestion per favorite; PP never publishes two for one favorite, and a duplicate message is ignored | `favoriteId` |
| providers | JSONB | | Snapshot of 0 to 2 `SuggestedProvider` objects, best first. Provider IDs inside are for display only, so they are not `RF` | `providers` |
| display_status | ENUM(FORWARDED, DROPPED) | | `FORWARDED` when sent to notification-service; `DROPPED` when the favorite was removed or Premium had expired (CP-EVENT-U02). State machine in section 8 | |
| generated_at | TIMESTAMPTZ | | When PP generated the suggestion | `generatedAt` |
| received_at | TIMESTAMPTZ | | When CP received it | |

## 3. Shard key

`premium_db` is not sharded, so it has no shard key and no table is marked `SK`. In the diagram every table carries the tag `single database`.

| Item | Decision | Reason |
|---|---|---|
| Sharding | None | BE-M07 shards the Primary Resource, which CP SRS section 2.6 defines as customer reviews and rating statistics; review-service shards them by `provider_id`. Premium data is not the Primary Resource |
| Size (assumption) | Small | One `membership` row per customer and a few hundred events per year, so a single database is enough |
| Query pattern | Primary key or index | Every read uses `customer_id`, `event_id`, `favorite_id` or `city_code` |

## 4. Kafka events and replicated data

| Direction | Topic | Key | Payload | Purpose |
|---|---|---|---|---|
| Publishes, via `outbox_message` | `rs.event.favorite` (created by CP) | `eventId` | `EventFavorite` | Sent with `action` `ADDED` when a Premium customer favorites an event, and `REMOVED` when the customer removes it. Sent again as `ADDED` with the new dates when an admin changes the dates of the event (CP-EVENT-U01, EXP-PP-11) |
| Consumes | `rs.event.notification` (created by CP) | `eventId` | `EventSuggestion` | PP's suggestion of the two best-rated providers. Read by a dedicated consumer and stored in `event_suggestion_replica` (CP-EVENT-U02) |
| Publishes, via `outbox_message` | `cp.membership.changed` | `customerId` (proposed) | `customerId`, `tier`, `validUntil`, `reason` (`PURCHASED` or `EXPIRED`) and `changedAt` | Sent when Premium is bought or expires. order-service keeps a copy for the Premium discount (N3) |
| Publishes, via `outbox_message` | `cp.notification.requested` | `customerId` (proposed) | `recipientId`, `type` (`EVENT_SUGGESTION`, `EVENT_SUGGESTION_WITHDRAWN` or `MEMBERSHIP_EXPIRED`), `channel` (`IN_APP` or `EMAIL`), `email`, `premiumValidUntil`, `title` and `data` (T10 section 6) | Requests notification-service to deliver event suggestions and the expiry email (R4-A), or to drop matching waiting suggestions after a favorite is removed (K71). premium-service filters suggestions first; `premiumValidUntil` lets notification-service drop a suggestion if Premium has expired by display time (C6). |

Topic rules. Topics shared with PP start with `rs.`, and CP's internal topics start with `cp.` (K52), so PP's SASL user has no access to them. CP creates both event topics with 3 partitions (contract 8.4). The contract does not fix the keys of the internal topics, so the `customerId` keys are premium-service's proposal.

Payload of `cp.membership.changed`. `reason` and `changedAt` are fixed in answer to open point 2 of the order-service data model (T02), which keeps `membership_replica.source_changed_at`. `changedAt` is the commit time of the `membership` row, so it equals `membership.updated_at` and comes from the database clock, not the application clock. order-service compares it with the stored `source_changed_at` and ignores an event whose `changedAt` is older than or equal to that value, so a replay or an out-of-order record cannot overwrite a newer tier. The reasoning and the alternatives are in [[design-rationales/integration-design-rationales/02-internal-event-payloads|Payload của event nội bộ giữa các service CP]].

Common tables. `outbox_message` and `processed_message` have the same columns in every CP service (conventions, section 7), so this note does not repeat them and the diagram names them in the boundary text. Every message above is first written to `outbox_message` in the same transaction as the business change, then sent to Kafka (K51). The relay sends the rows in the order they were written, and `created_at` is set at insert with `clock_timestamp()`, not `now()` (the transaction start), so a transaction that waited on a row lock cannot be published ahead of the one that committed first.

**Favorite withdrawal (K71).** When a customer removes a favorite using `DELETE /api/premium/events/{eventId}/favorite`, premium-service marks the favorite as removed and writes both the `rs.event.favorite` `REMOVED` message and a `cp.notification.requested` `EVENT_SUGGESTION_WITHDRAWN` request to `outbox_message` in the same database transaction. The withdrawal request contains the usual `recipientId` and `data.favoriteId`; `channel` is `IN_APP`, and `premiumValidUntil`, `title` and `email` are omitted. It uses `customerId` as the key on `cp.notification.requested`, the same topic and key used by `EVENT_SUGGESTION`. The `rs.event.notification` consumer reads the favorite with `SELECT ... FOR UPDATE`, and the removal updates the same `event_favorite` row, so the two serialize: if the removal commits first, the consumer sees `REMOVED` and writes no `EVENT_SUGGESTION`; if the consumer commits first, the removal waits and writes the withdrawal after it. notification-service drops matching waiting suggestions (T25, note 08 section 4).

`processed_message`. premium-service consumes `rs.event.notification`, a one-way event topic, not a request/response pair, so the exemption used by review-service does not apply. Delivery is at least once (contract 8.3), so before handling a message the consumer inserts `(message_id, consumer_group)` into `processed_message`; a repeat of the same record is skipped. If PP publishes a second suggestion under a new `messageId`, the primary key `event_suggestion_replica.favorite_id` rejects it.

| Data | Direction | Mechanism | Updated by |
|---|---|---|---|
| `event_suggestion_replica` | PP to premium-service | Kafka at Ultimo; WebSocket at Medium; REST response at Simplex | `rs.event.notification` |
| `city_replica` | PP to premium-service | REST only, `GET {PP}/locations/cities`, refreshed every 24 hours (EXP-PP-01, K17) | No Kafka event |
| Premium tier and `validUntil` | premium-service to order-service | Copy kept by order-service | `cp.membership.changed` |

## 5. Redis keys

premium-service keeps one cache key. This is a proposal until the container note (T10) is written, and T10 must copy the key from here.

Premium customers open the events list often, and only an admin changes it, so a copy of the list is kept in Redis (BE-M08). The database stays the real source; losing the copy loses nothing.

| Key | Value | Expiry and invalidation |
|---|---|---|
| `premium:events:published` | JSON list of published events (`event_id`, `name`, `summary`, `city_code`, `start_date`, `end_date`) | 5 minutes. Deleted when an admin creates, edits, archives or restores an event. |

Not cached:
- `membership`: a stale copy could show Premium after it has expired (CP-EVENT-U02).
- `description` of an event: it is Premium-only content, so it is always read from the database.
- `city_replica`: it is already a table refreshed every 24 hours.

The token revocation Redis belongs to identity-service. premium-service only reads it when it validates a token, so it owns no keys there.

## 6. Field names against the API contract

**`EventFavorite`** (`rs.event.favorite`, sent by CP)

| Contract field | Column |
|---|---|
| `favoriteId` | `event_favorite.favorite_id` |
| `action` (`ADDED`, `REMOVED`) | `event_favorite.status` (`ACTIVE`, `REMOVED`) |
| `event.eventId` | `regional_event.event_id` |
| `event.name`, `event.summary` | `regional_event.name`, `regional_event.summary` |
| `event.city` | `city_replica.city_code`, `name`, `country_code`, `time_zone`, reached through `regional_event.city_code` |
| `event.startDate`, `event.endDate` | `regional_event.start_date`, `regional_event.end_date` |
| `favoritedAt` | `event_favorite.favorited_at` |
| `searchLink` | Not stored. Built when the message is sent: `{CP_FRONTEND_URL}/search?cityCode={cityCode}` |

**`EventSuggestion`** (`rs.event.notification`, sent by PP)

| Contract field | Column |
|---|---|
| `favoriteId` | `event_suggestion_replica.favorite_id` |
| `providers` (`SuggestedProvider[]`: `providerId`, `providerName`, `branchName`, `category`, `logoUrl`, `pricePerNight`, `overallRating`, `reviewCount`) | `event_suggestion_replica.providers` (JSONB, kept as received) |
| `generatedAt` | `event_suggestion_replica.generated_at` |
| `event.*`, `searchLink` | Not stored again: copied from the request, and the event is already in `regional_event` |

`reviewCount` is PP's tie-breaker when two providers have the same rating and is displayed next to `overallRating` (CP-EVENT-M03); the JSONB snapshot stores it unchanged.

**Shared types** (`01-shared-types.md`)

| Contract field | Column |
|---|---|
| `MembershipInfo.tier` | `membership.tier` |
| `MembershipInfo.validUntil` | `membership.valid_until` |
| `CityRef.cityCode`, `name`, `countryCode`, `timeZone` | `city_replica.city_code`, `name`, `country_code`, `time_zone` |

**Envelope** (contract 8.2): on `rs.event.favorite`, the envelope `correlationId` is the `favoriteId`. For each message premium-service consumes, the envelope `messageId` is recorded in `processed_message.message_id`.

**Columns with no contract field** (internal to premium-service):
- `membership`: `customer_id`, `valid_from`, `contact_email`, `updated_at`, `version`
- `premium_purchase`: every column; buying Premium is not part of the PP contract
- `regional_event`: `description`, `status`, `created_by`, `created_at`, `updated_at`
- `event_favorite`: `customer_id`, `removed_at`
- `event_suggestion_replica`: `display_status`, `received_at`
- `city_replica`: `refreshed_at`

## 7. Requirement walk-through (M1-P01)

| Requirement | Entity and field |
|---|---|
| CP-SUB-S01 purchase through the sandbox, Premium only after payment | `premium_purchase.status`, `amount_value`, `paypal_capture_id`; `membership.tier` changes only in the transaction that sets the purchase to `CAPTURED`, so a failed purchase (`FAILED`, `failure_message`) grants no benefit |
| CP-SUB-S02 annual period, status, end at expiry | `membership.valid_from`, `valid_until`, `tier`; `premium_purchase.period_start`, `period_end`; the daily expiry job writes `cp.membership.changed` and `cp.notification.requested` to `outbox_message` |
| CP-EVENT-S01 admin manages events, content only for Premium | `regional_event` (`name`, `summary`, `description`, `city_code`, `start_date`, `end_date`, `status`, `created_by`); `city_replica` limits the city to those PP supports; `description` is read only after the active-Premium check on `membership` |
| CP-EVENT-M01 favorite individual events, saved | `event_favorite` (`event_id`, `customer_id`, `status`, `favorited_at`); the active-Premium check reads `membership`; the partial unique index allows one active favorite per customer and event |
| CP-EVENT-M02 event and city to PP, two providers back | `regional_event.city_code` and `event_favorite` go to PP through `outbox_message` (topic `rs.event.favorite`); the answer is kept in `event_suggestion_replica.providers` |
| CP-EVENT-M03 real-time notification with brief info, location, two providers, search link | `regional_event.summary`, `city_code`; `event_suggestion_replica.providers`; the search link is built from `city_code`; `outbox_message` topic `cp.notification.requested` |
| CP-EVENT-U01 Kafka message on favorite, Kafka answer from PP | `outbox_message` topic `rs.event.favorite`; `event_suggestion_replica` filled from `rs.event.notification` |
| CP-EVENT-U02 dedicated consumer, only eligible active Premium customers who favorited | `processed_message` (a repeat is skipped); `event_suggestion_replica.display_status` (`FORWARDED` or `DROPPED`); `event_favorite.status`, read with `SELECT ... FOR UPDATE`; `membership.tier`, `valid_until` (K71) |
| CP-EVENT-U03 immediate or two-month notification (bonus in M1) | `event_favorite.favorited_at` and `regional_event.start_date` are sent to PP, which owns the timing and schedules the publication |

## 8. Design decisions and trade-offs

### 8.1 State machines

Every `status` column has a state table (conventions, section 10). A row is written once in its first status and then moves only as listed. A status with no outgoing move is final.

**`premium_purchase.status`**

| From | To | When |
|---|---|---|
| (new) | `CREATED` | Customer starts a purchase and the PayPal order is created |
| `CREATED` | `APPROVED` | Customer approves on PayPal and the return page calls `/capture`. Written only while the purchase is still `CREATED`, and before PayPal is asked to capture (T10 section 5, rule 2) |
| `CREATED` | `FAILED` | PayPal rejects the order (PayPal's message), or the customer did not finish the payment on PayPal (cancelled, closed the tab, or approved and left before the return page loaded) and a new purchase of the same customer, or the job 3 hours after `created_at`, ends it; `failure_message` "Payment not finished on PayPal" (T10 section 5, rules 1 and 3) |
| `APPROVED` | `CAPTURED` | Capture succeeds; `membership` is updated in the same transaction |
| `APPROVED` | `FAILED` | Capture fails; `failure_message` is set |

`CAPTURED` and `FAILED` are final. A new attempt creates a new row.

**`regional_event.status`**

| From | To | When |
|---|---|---|
| (new) | `PUBLISHED` | Admin creates the event |
| `PUBLISHED` | `ARCHIVED` | Admin archives the event |
| `ARCHIVED` | `PUBLISHED` | Admin restores the event |

**`event_favorite.status`**

| From | To | When |
|---|---|---|
| (new) | `ACTIVE` | Premium customer favorites an event |
| `ACTIVE` | `REMOVED` | Customer removes the favorite |

`REMOVED` is final. Favoriting the same event again creates a new row; the partial unique index only blocks two `ACTIVE` rows for the same customer and event.

**`event_suggestion_replica.display_status`**

| From | To | When |
|---|---|---|
| (new) | `FORWARDED` | Suggestion arrives, the favorite is `ACTIVE` and Premium is active; the notification is requested |
| (new) | `DROPPED` | Suggestion arrives, but the favorite was removed or Premium has expired (CP-EVENT-U02) |

The row is written once with its final status, so there is no later move.

### 8.2 Design decisions

| Decision | Advantage | Limitation |
|---|---|---|
| Premium and events in one service (R1-A, proposed, not yet approved) | The Premium check and the favorite insert happen in one transaction | A payment problem can also stop the events feature |
| Payment inside premium-service (R2-A, proposed, not yet approved) | Purchase and membership change commit together | PayPal credentials are held in two services (order-service also pays) |
| Every purchase attempt is kept in `premium_purchase` | A failed payment provably grants no benefit | Failed attempts stay in the table |
| No second purchase while Premium is active (C4) | One simple period per customer | A customer cannot renew early |
| A purchase moves to `APPROVED` before PayPal is asked to capture (T10 section 5) | A purchase that is still `CREATED` was never captured, so a new purchase or the job can end it without reading PayPal | A stop during the capture leaves the purchase `APPROVED` until it is recovered (T10 open point 5) |
| Partial unique index on `premium_purchase.customer_id` while `CREATED` or `APPROVED` | Two purchases started at the same time, for example from two tabs, cannot both stay open, so the customer cannot approve and pay twice | The losing request has already created a PayPal order, which is never captured; it takes no money |
| `city_replica` as a table, refreshed every 24 hours | An event can only use a city PP supports, checked by a foreign key | A new PP city can take up to 24 hours to appear |
| `providers` stored as JSONB | Same field names as the contract, no mapping | Cannot be queried by provider without a later migration |
| `contact_email` kept in `membership` | The daily expiry job can send an email without a token | Can lag behind a profile edit until the customer's next call to premium-service; the expiry email then goes to the last address seen. Accepted: identity-service reissues the claim after an edit (T16 section 6), and a lookup on each job run would need a token or a synchronous call (CC-03) |
| Events list cached in Redis for 5 minutes | Repeated reads skip the database | A copy can be old until the next admin change or expiry |

## 🔗 Liên kết kiến thức
- [[technical-documents/sdd/04-data-model-conventions|Data model conventions of the squad]]
- [[technical-documents/sdd/01-review-service-data-model|Review service data model (T34), the CP example]]