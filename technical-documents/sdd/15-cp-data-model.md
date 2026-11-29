---
tags: [sdd, data-model, customer-portal, milestone-1, pps]
aliases: [CP Data Model, Overall CP Data Model, T36]
status: in-review
---
# 🗄️ Customer Portal — Overall Data Model (T36)

> [!abstract] Summary
> Team 18's own data model for the report: the six CP services side by side in one Excalidraw file, `images/cp-erd-all-services.excalidraw.md`, with one legend and the two common tables drawn once. Each service ERD is copied from its owner's file without redrawing (K55), so this note does not repeat table columns. It states where each service keeps its data, which data is sharded and why, which data is copied between services through Kafka, how the services meet (the seams), and walks every requirement of CP SRS section 2 and section 3 to the entity and field that supports it (M1-P01). Links to the Provider Portal and the PMS are references by ID; the squad data model that joins both teams is T05 (#6).

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Issue: cps-customer-portal-master#37 · Conventions: [[technical-documents/sdd/04-data-model-conventions|Data model conventions]] · Squad model: T05 (#6, PR #126)

## Contents
1. The diagram
2. Services and their data
3. Shard keys
4. Data copied through Kafka
5. Common tables
6. Seams between the services
7. Field names against the API contract
8. Requirement walk-through (M1-P01)
9. Design decisions and trade-offs
10. Open points

## 1. The diagram

![Customer Portal: overall data model](images/cp-erd-all-services.excalidraw.svg)

*Source: `images/cp-erd-all-services.excalidraw.md`. The CP part is the one Dat copied for the squad model (PR #126, commit 61398fa), taken after every service ERD was final on `main` (#124, #127, #129). Two changes in this file:*
- *The legend adds what identity-service uses: `global (not sharded)` in `identity_directory`, `shard: 1 | 2` for the account shards, the `CHAR(64)` type and the rounded box for MinIO objects. The merged legend of #126 was built before identity-service was added.*
- *`outbox_message` and `processed_message` are drawn once, next to the legend (section 5). No service ERD draws them.*

Every service keeps its own boundary and colour (conventions B7). A reference to another service is a dashed `RF` line to a grey stub outside the service's boundary, never a foreign key (BE-U03).

## 2. Services and their data

| Service | Owner, task | Databases | Tables | Redis or object store |
|---|---|---|---|---|
| identity-service | Quan, T15 | `identity_directory`; `account_shard_1`, `account_shard_2` | Directory: `customer_directory`, `login_identifier`, `country_shard_map`, `shard_migration`. Shards: `customer_account`, `customer_profile`, `sso_identity`, `email_link_token`, `account_lock`, `refresh_token` | Identity Cache, Token Revocation Store, Avatar Storage (MinIO) |
| review-service | Ngoc, T34 | `review_routing`; `review_shard_1` to `review_shard_3` | Routing: `provider_directory`, `shard_load`, `customer_review`, `preset_option`. Shards: `review`, `review_selected_option`, `archived_review`, `archived_review_selected_option` | Review Cache |
| order-service | Dat, T02 | `order_db` | `quote_snapshot`, `customer_order`, `payment`, `funds_movement`, `booking_outcome`, `membership_replica`, `reviewed_provider_replica` | None |
| premium-service | Bach, T09 | `premium_db` | `membership`, `premium_purchase`, `regional_event`, `city_replica`, `event_favorite`, `event_suggestion_replica` | Premium Cache |
| notification-service | Lam, T25 | `notification_db` | `notification`, `email_delivery` | None |
| search-service | Lam, T25 | None | None | Search Cache |

Six services, ten PostgreSQL databases and six Redis or MinIO stores. Each database has a connection string used only by its service (BE-U03, Database per Service). The Token Revocation Store is the one shared store: only identity-service writes it, and the gateway and every service read it (K59).

## 3. Shard keys

| Data | Sharded | Shard key | Routing | Reason |
|---|---|---|---|---|
| Reviews (Primary Resource, CP SRS 2.6) | Yes, 3 shards | `provider_id` | `provider_directory` in `review_routing`, cached as `review:shard:{providerId}` | Every rating request of PP and the PMS names its provider, so it reads one shard (CP-RATING-U02, contract R-10). A directory moves one large provider without moving the others (BE-M07) |
| Accounts | Yes, 2 shards | `customer_account.country_code` through `country_shard_map` | `customer_directory` and `login_identifier` in `identity_directory`, cached by email, phone and customer ID | CP-REG-U03 asks for an account shard key. Country of residence is chosen at registration and can change, which shows the account move of CP-PROFILE-U02 (K66). Email and phone login reach the shard without probing (CP-LOGIN-U03, U04) |
| Orders, premium, notifications | No | None | None | Not the Primary Resource and small (one membership per customer, few orders per customer). `customer_order` could later be sharded by `customer_id` without a new column (T02 section 3) |
| Search | No data | None | None | search-service keeps only expiring copies of PP and PMS answers |

Both sharded services follow the same pattern: a small global database says which shard holds a row, Redis caches that answer, and a cache miss reads the directory, never every shard.

## 4. Data copied through Kafka

| Copy | Held by | Copied from | Event that updates it | Duplicate check |
|---|---|---|---|---|
| `membership_replica` | order-service | `membership` (premium-service) | `cp.membership.changed` | `processed_message`; older events dropped by `changedAt` |
| `reviewed_provider_replica` | order-service | `review` (review-service) | `cp.review.created`, `cp.review.archived` | `processed_message` |
| `event_suggestion_replica` | premium-service | PP's suggestion | `rs.event.notification` | `processed_message`; PK `favorite_id` |
| `city_replica` | premium-service | PP's city list | None: REST `GET /locations/cities` every 24 hours (EXP-PP-01) | Replaced as a whole |
| `notification.payload` | notification-service | The event that created it | Five `cp.*` topics (T25 section 4) | `processed_message` |

Snapshots, copied once and never updated: `quote_snapshot`, `customer_order.stay_snapshot` and `guest` (order-service), and `review.reviewer_name`, taken from the JWE claim when the review is created (N6). No service keeps a copy of the account table: what others need travels in the JWE claims (N1).

Every event above is written to `outbox_message` in the same transaction as the business change, then sent (K51, Transactional Outbox).

## 5. Common tables

Both tables have the same columns in every CP service (conventions section 7), so they are drawn once.

| Table | Columns | Held by |
|---|---|---|
| `outbox_message` | `message_id UUID` (PK), `aggregate_type`, `aggregate_id`, `topic`, `message_key`, `payload JSONB`, `status ENUM(PENDING, PUBLISHED, FAILED)`, `attempt_count`, `created_at`, `published_at NULL` | Every database that publishes: both account shards, the three review shards, `order_db`, `premium_db` |
| `processed_message` | `message_id UUID` (PK), `consumer_group` (PK), `topic`, `processed_at` | Every database that consumes one-way events: `order_db`, `premium_db`, `notification_db` |

review-service and search-service consume only request and response topics, so they match by `correlationId` instead of `processed_message` (contract 8.3). review-service keeps each answer in `review:answered:{correlationId}` for one hour so that a resent request gets the same answer.

## 6. Seams between the services

K56 makes T36 check where the service models meet. Each event is compared on both sides, producer note and consumer note.

| Seam | Producer side | Consumer side | Result |
|---|---|---|---|
| `cp.account.registered`, `cp.account.locked` | T15 section 5: `customerId`, `email`, `activationUrl` or `lockedUntil` and `resetUrl`, `expiresAt`; key `customerId` | T25 section 4: same fields and key | Same |
| `cp.review.created`, `cp.review.archived` | T34 section 5: `reviewId`, `customerId`, `providerId`, plus `bookingId` on created | T02 section 4: same fields, key `customerId` | Same fields. T34 did not name the key; fixed in this PR (section 5 of T34 now says `customerId`) |
| `cp.membership.changed` | T09 section 4 and T10 section 6: `customerId`, `tier`, `validUntil`, `reason`, `changedAt` (#107) | T02 section 4: same fields, key `customerId` | Same. T02 drops an event whose `changedAt` is not newer than `source_changed_at` |
| `cp.notification.requested` | T09, T10: `recipientId`, `type`, `channel`, `email`, `premiumValidUntil`, `title`, `data` | T25 section 4: same | Same. Key is the customer ID, named `recipientId` in the payload |
| `cp.order.confirmed`, `cp.order.cancelled` | T02 section 4 (`status` added in #136); T03 section 6 (PR #106) | T25 section 4 (`status` added in #134) | Same, including the top-level `status` of `cp.order.cancelled` |
| Customer ID | `customer_account.customer_id UUID` | Stubs named `customer_account` in T02, T09, T25, T34 | Same after #124, #126 and #129 |
| Provider, booking, room IDs | PP's `provider_account.provider_id`, `reservation.booking_id`, `room_listing.room_id` | `review.provider_id`, `review.booking_id`, `customer_order.provider_id`, `booking_id`, `quote_snapshot.room_id` | Same names on both sides |
| PMS booking reference | K81: `pms_booking_id` | `customer_order.pms_booking_id` | Same after #126 (renamed from `pms_booking_ref`) |
| Shard-key tables | `provider_directory`, `customer_directory` | Read only by their own service | No other service needs to know a shard |

ID names used by more than one service: `customer_id`, `provider_id`, `booking_id`, `order_id`, `review_id`, `event_id`, `favorite_id`. Each has one spelling across the six notes, and the camelCase form (`customerId`, `providerId` and so on) is the one used in the contract.

## 7. Field names against the API contract

Each owner compared its tables with the contract in its own note: T34 section 7, T09 section 6, T25 (07 section 6, 08 section 6), T02 section 6, T15 section 7. T36 checked the names that cross services (section 6): every ID above appears in the contract with the same camelCase name (`00-conventions.md`, `01-shared-types.md`, `cp-provided/*`, `pp-provided/*` on `feature/contract-1.0.0`). `reviewerName` is the contract name of `review.reviewer_name` (T33).

## 8. Requirement walk-through (M1-P01)

Requirement IDs from `CustomerPortalSRS_v1.2.pdf`. The SRS uses CP-BOOK-S02 and CP-MONEY-M02 twice each; like A12 in the Decisions Log, this table calls them S02a, S02b, M02a and M02b. The last column names the owner's note, which has the full field list.

### 8.1 Registration, login and profile (SRS 2.1 to 2.3)

| Requirement | Entity and field | Note |
|---|---|---|
| CP-REG-S01 register with the permitted fields | `customer_account.email`, `phone`, `country_code`, `password_hash`; `customer_profile.birthday`, `passport_number` | T15 |
| CP-REG-S02 no duplicate email | PK of `login_identifier` (`EMAIL`, value), global across shards | T15 |
| CP-REG-S03 activation email; login only after activation | `email_link_token` (`ACTIVATION`); `customer_account.status`; event `cp.account.registered`; `notification` `ACCOUNT_ACTIVATION`, `email_delivery` | T15, T25 |
| CP-REG-S04 country from a list | `country_shard_map` rows; `customer_account.country_code` | T15 |
| CP-REG-M01 to M04 password, email and phone rules on both sides | `password_hash`; `email VARCHAR(254)`; `phone VARCHAR(16)` in E.164 | T15 |
| CP-REG-U01, U02 one SSO provider; prompt missing fields; no local password | `sso_identity.sso_provider ENUM(GOOGLE)`, `subject`; `account_type SSO` with `password_hash` null | T15 |
| CP-REG-U03 account shard key | `country_code` (`SK`), `country_shard_map`, `customer_directory.shard_id` | T15 |
| CP-LOGIN-S01, S02, M01 login by email or phone; JWS then JWE with ID and role | `login_identifier`; `customer_account.customer_id`, `role` (token not stored) | T15 |
| CP-LOGIN-M02 lock after 5 failures in 60 s; recovery | Redis failed-login counter; `account_lock.locked_until`; `cp.account.locked`; `notification` `ACCOUNT_LOCKED` | T15, T25 |
| CP-LOGIN-M03, M04 revoke on logout or expiry; dedicated Redis | Token Revocation Store `revoked:{jti}`; `refresh_token.revoked_at` | T15 |
| CP-LOGIN-U01 SSO returns an application JWE | `sso_identity.subject` → `customer_account.customer_id`, `role` | T15 |
| CP-LOGIN-U02 access and refresh tokens | `refresh_token.session_type`, `family_id`, `expires_at` | T15 |
| CP-LOGIN-U03, U04 route login to one shard; Redis maps email to shard | `login_identifier` + `customer_directory`; `identity:route:email:*`, `identity:route:phone:*` | T15 |
| CP-LOGIN-U06 circuit breaker | No table; the breaker is in the gateway (T26) | T15, T26 |
| CP-PROFILE-S01 view and edit own data | `customer_account`, `customer_profile` | T15 |
| CP-PROFILE-M01 avatar resized and compressed | `customer_profile.avatar_object_key`, Avatar Storage | T15 |
| CP-PROFILE-U01, U02 save in the right shard; move the account when the country changes | `identity:shard:{customerId}`, `version`; `shard_migration`, `customer_directory.status MIGRATING` | T15 |

### 8.2 Search (SRS 2.4)

| Requirement | Entity and field | Note |
|---|---|---|
| CP-SEARCH-S01, S02 search a city by room type or provider; send the term to PP | `search:cities`; `search:providers:*` keyed by a hash of `cityCode`, `q`, `roomTypes`, `amenities`, `matchMode` | T25 (07) |
| CP-SEARCH-S03 provider's rooms and room details | `search:provider:*`, `search:rooms:*`, `search:room:*`; `search:pms:*` for the partner squad | T25 (07) |
| CP-SEARCH-M01 full-text search with OR (bonus) | `matchMode ANY` in the criteria hash | T25 (07) |
| CP-SEARCH-M02 lazy loading | One key per page, keyed by `cursor` | T25 (07) |
| CP-SEARCH-M03 responsive interface | Frontend only; cached `category`, `roomTypes`, `amenities` shown as they are | T25 (07) |
| SRS 2.4: private data never public search data | Only PP's partner DTOs are cached; no customer data | T25 (07) |

### 8.3 Premium and regional events (SRS 2.5)

| Requirement | Entity and field | Note |
|---|---|---|
| CP-SUB-S01 Premium only after a successful sandbox payment | `premium_purchase.status`, `paypal_capture_id`; `membership.tier` set in the transaction that marks `CAPTURED` | T09 |
| CP-SUB-S02 annual period, end at expiry, email | `membership.valid_from`, `valid_until`; `cp.membership.changed`, `cp.notification.requested`; `notification` `MEMBERSHIP_EXPIRED` | T09, T25 |
| CP-EVENT-S01 admin manages events; content only for Premium | `regional_event`; `city_replica`; active-Premium check on `membership` | T09 |
| CP-EVENT-M01 favorite individual events | `event_favorite` (`event_id`, `customer_id`, `status`) | T09 |
| CP-EVENT-M02, U01 event and city to PP; two providers back over Kafka | `outbox_message` topic `rs.event.favorite`; `event_suggestion_replica.providers` from `rs.event.notification` | T09 |
| CP-EVENT-M03 real-time notification with the search link | `notification` `EVENT_SUGGESTION`, `payload`, `link_url` (`/search?cityCode=`) | T09, T25 |
| CP-EVENT-U02 dedicated consumer; only active Premium customers who favorited | `processed_message`; `event_suggestion_replica.display_status`; `notification.premium_valid_until`; withdrawal by `favoriteId` (K71) | T09, T25 |
| CP-EVENT-U03 two-month timing (bonus) | `event_favorite.favorited_at`, `regional_event.start_date` sent to PP, which schedules | T09 |

### 8.4 Reviews and rating statistics (SRS 2.6, Primary Resource)

| Requirement | Entity and field | Note |
|---|---|---|
| CP-RATING-S01 review from the first day of the stay, eligibility from PP | `review.booking_id`; `rs.booking.eligibility.*` | T34 |
| CP-RATING-S02 list, view, edit own reviews; independent Overall 1 to 5 | `customer_review`; `review.overall_score`, `updated_at` | T34 |
| CP-RATING-S03 comment up to 1,000 words | `review.comment` | T34 |
| CP-RATING-S04 delete by moving to an archive | `archived_review`, `archived_review_selected_option`, same `review_id` | T34 |
| CP-RATING-M01 Service, Friendliness, Room scores | `review.service_score`, `friendliness_score`, `room_score` | T34 |
| CP-RATING-M02 two preset options per star group | `preset_option`, `review_selected_option` | T34 |
| CP-RATING-M03 statistics, counts, option percentages | Calculated from one shard; `review:stats:*` | T34 |
| CP-RATING-U01 answer on the correlated response topic | `rs.rating.*.request` and `.response`; `review:answered:{correlationId}` | T34 |
| CP-RATING-U02 read only the relevant shard | `provider_directory`, `review:shard:*` | T34 |

### 8.5 Booking, payment and outcomes (SRS 2.7)

| Requirement | Entity and field | Note |
|---|---|---|
| CP-BOOK-S01 booking data with customer and membership | `customer_order.guest`, `customer_id`, `adults`, `children`; `quote_snapshot.membership_tier` (from `membership_replica`) | T02 |
| CP-BOOK-S02a quantity ≤ adults + children; rooms held while pending | `CHECK (quantity <= adults + children)`; status `PENDING_APPROVAL`, no expiry | T02 |
| CP-BOOK-S02b groups Pending and Active, Not Reviewed, Past | `customer_order.status`, `check_out`, `provider_id` joined with `reviewed_provider_replica` (from `cp.review.*`) | T02, T34 |
| CP-MONEY-S01 simulated payment; outcome shown; confirmation email | `payment.mode SIMULATED`; `booking_outcome`; `cp.order.confirmed`; `notification` `BOOKING_CONFIRMED` | T02, T25 |
| CP-MONEY-M02a PP approves; no second capture | Outcome changes only `customer_order.status` | T02 |
| CP-MONEY-M01 sandbox payment; exact error; booking only after success | `payment.paypal_order_id`, `failure_code`, `failure_message`; booking request written with `PAID` | T02 |
| CP-MONEY-M02b PP cancellation in real time | `booking_outcome`; `customer_order.status CANCELLED`; `cp.order.cancelled`; `notification` `BOOKING_CANCELLED` | T02, T25 |
| CP-MONEY-M03, U03 customer cancellation; refund by the beneficiary | Status `CANCELLATION_REQUESTED`; `rs.booking.cancel.request`; `funds_movement ESCROW_REFUND` | T02 |
| CP-MONEY-U01 booking over Kafka | `outbox_message` with key `orderId` | T02 |
| CP-MONEY-U02 actual completion or cancellation; pending distinct from final | `customer_order.status`; `funds_movement.status` | T02 |
| CP-MONEY-U04 escrow, five operations (bonus) | `payment.authorization_id`, `payment_reference`; `funds_movement ESCROW_RELEASE`, `ESCROW_REFUND` | T02 |

### 8.6 Exchanges with PP and the PMS (SRS section 1 and section 3)

| Exchange | Entity and field | Note |
|---|---|---|
| Search: criteria out, listings back | Search Cache keys | T25 (07) |
| Booking: references, eligibility, outcomes | `customer_order.booking_id`, `released_quantity`; `review.booking_id` | T02, T34 |
| Reviews and statistics on PP's request; a redundant service | Two stateless review-service instances on the same databases | T34 |
| Regional-event notifications | `regional_event`, `event_favorite`, `event_suggestion_replica` | T09 |
| Premium room discounts | `membership_replica`; `quote_snapshot.discount`, `total` | T02 |
| Cross-ecosystem PMS: shared rooms bookable, ratings visible across platforms | `quote_snapshot.room_squad_code`, `customer_order.pms_booking_id`, `payment.mode PARTNER_COLLECTED`; `search:pms:*`; review-service answers `pms.rating.*` from `review` | T02, T25, T34 |

Every requirement of sections 2.1 to 2.7 has an entity, a key or a stated reason for having none (CP-LOGIN-U06, CP-SEARCH-M03).

## 9. Design decisions and trade-offs

| Decision | Benefit | Cost |
|---|---|---|
| Database per service, references by ID only (BE-U03) | Each service changes its tables alone; one failing database stops one service | No join or foreign key across services; data that another service needs is copied through Kafka (section 4) |
| Shard only reviews and accounts | Sharding is used where the SRS asks for it (BE-M07, CP-REG-U03) | Two routing designs to explain and run |
| Directory routing in both sharded services | Moving one provider or one account changes one row; a new shard moves nothing else | One extra lookup per request, cached in Redis |
| Replicas filled by events (Transactional Outbox, idempotent consumer) | order-service quotes and lists bookings while premium-service or review-service is down | A replica can be a few seconds old; old events are dropped by `changedAt` |
| One copy of the common tables | One definition for all services; the squad model draws it once for both teams | A change to the columns touches every publishing or consuming service |

Patterns (K41): Database per Service, Sharding with a directory, Cache-aside (Review, Search, Premium and Identity caches), Transactional Outbox, Idempotent Consumer, Local Replica, Archive Table, Snapshot.

## 10. Open points

| # | Point | Owner |
|---|---|---|
| 1 | Closed on 29/11: T09 section 4 and T10 section 6 list `reason` and `changedAt` of `cp.membership.changed` (#107) | Bach (T09) |
| 2 | Closed on 29/11: T25 section 4 (#134) and T02 section 4 (#136) list `status` of `cp.order.cancelled`, as T03 (#106) does | Dat (T03), Lam (T25) |
| 3 | This file already uses T02's two renames from #126: `pms_booking_id` (K81) and the `customer_account` stub (T15). Until #126 is merged, T02's own note and ERD on `main` still say `pms_booking_ref` and draw the stub `customer` | Dat (T05, #126) |
| 4 | After this merges, an owner who changes a service ERD copies that service again into this file and into the squad file, in the same PR (K55) | Every owner |
| 5 | The text ids of the three title texts in #126 have 10 characters (B6 asks for 8); this file uses `cpt36ttl`, `cpt36sub`, `cpt36frm` | Dat (T05) |

## 🔗 Liên kết kiến thức
- [[technical-documents/sdd/04-data-model-conventions|Data model conventions of the squad]]
- [[technical-documents/sdd/14-identity-service-data-model|Identity service data model (T15)]]
- [[technical-documents/sdd/01-review-service-data-model|Review service data model (T34)]]
- [[technical-documents/sdd/09-order-service-data-model|Order service data model (T02)]]
- [[technical-documents/sdd/05-premium-service-data-model|Premium service data model (T09)]]
- [[technical-documents/sdd/07-search-service-data-model|Search service data model (T25)]]
- [[technical-documents/sdd/08-notification-service-data-model|Notification service data model (T25)]]
- [[design-rationales/01-decisions-log|Decisions Log (K24, K41, K51, K55, K56, K59, K66, K81)]]
