---
tags: [sdd, data-model, notification-service, milestone-1, pps]
aliases: [Notification Service Data Model, T25 notification]
status: in-review
---
# 🗄️ Notification Service — Data Model (T25)

> [!abstract] Summary
> Data model of notification-service, the CP service that turns events from other CP services into emails and real-time in-app notifications, and keeps in-app notifications in an inbox for customers who are offline (R4-A of the bounded-context proposal, C6 of the Decisions Log). It owns one PostgreSQL database, `notification_db`, which is not sharded: `notification` holds every message for a customer, and `email_delivery` holds the address and retry state of each email. It reads five `cp.*` event topics and publishes nothing. The diagram follows the squad's data model conventions (K45): one Excalidraw file, `images/notification-service-erd.excalidraw.md`, exported as SVG.

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Issue: cps-customer-portal-master#26 · Conventions: [[technical-documents/sdd/04-data-model-conventions|Data model conventions]]

## Contents
1. Database owned by notification-service
2. Tables
3. Shard key
4. Kafka events and replicated data
5. Redis keys
6. Field names against the API contract
7. State machines
8. Requirement walk-through (M1-P01)
9. Design decisions and trade-offs
10. Open points

## 1. Database owned by notification-service

| Database | Technology | Holds | Sharded |
|---|---|---|---|
| `notification_db` | PostgreSQL | `notification`, `email_delivery`, `processed_message` | No |

The database has its own connection string used only by notification-service (BE-U03).

![Notification service: data model](images/notification-service-erd.excalidraw.svg)

*Source: `images/notification-service-erd.excalidraw.md`. Both tables are tagged `single database`. `customer_account` (identity-service) is a stub that shows only the key, outside the service boundary; the name is the one the identity-service owner (T15) posted on #16 on 29/11 and drew in PR #127. `processed_message` is a common table with the same columns in every CP service, so the diagram names it in the boundary text instead of drawing it (conventions, section 7). The service colour is cyan, different from review-service (brown), the identity-service frame (indigo) and every PP service.*

## 2. Tables

### 2.1 notification

One message for one customer, whatever the channel. In-app rows are the inbox.

| Key | Column | Type | Rule |
|---|---|---|---|
| PK | `notification_id` | `UUID` | |
| RF | `customer_id` | `UUID` | The customer who receives it (`customerId` of the event, `recipientId` in `cp.notification.requested`); dashed line to the stub `customer_account` of identity-service. Index `(customer_id, status, created_at DESC)` for the inbox |
| | `channel` | `ENUM(EMAIL, IN_APP)` | |
| | `type` | `ENUM(ACCOUNT_ACTIVATION, ACCOUNT_LOCKED, BOOKING_CONFIRMED, BOOKING_CANCELLED, EVENT_SUGGESTION, MEMBERSHIP_EXPIRED)` | One value per kind of message (section 4); a new kind adds a value |
| | `title` | `VARCHAR(200)` | Text of the bell entry or the email subject |
| | `body` | `TEXT` | Rendered text. For `ACCOUNT_ACTIVATION` and `ACCOUNT_LOCKED` the stored body has a `{link}` placeholder instead of the link; the email sender puts `link_url` in its place when it sends, so the one-time token is never stored in `body` |
| | `payload` | `JSONB` | Snapshot of the event data the frontend shows, with the contract's field names (section 6). IDs inside it are for display only, so they are not `RF`. It never holds the activation or reset link |
| | `link_url` | `VARCHAR(500) NULL` | Where the notification opens, for example the event's city search. For `ACCOUNT_ACTIVATION` and `ACCOUNT_LOCKED` it is the activation or reset link, which carries a one-time token: it is kept only while the email waits to be sent, and set to null in the transaction that moves `email_delivery` to `SENT` or `FAILED` |
| | `source_topic` | `VARCHAR(120)` | Kafka topic of the event |
| | `source_message_id` | `UUID` | Envelope `messageId` of the event, for tracing |
| | `status` | `ENUM(PENDING, SENT, DELIVERED, READ, FAILED, DROPPED)` | State machine in section 7 |
| | `premium_valid_until` | `DATE NULL` | Only for `EVENT_SUGGESTION`: `premiumValidUntil` of the request, the customer's `validUntil` when premium-service asked for the notification. A suggestion still waiting after that date is dropped (CP-EVENT-U02) |
| | `created_at` | `TIMESTAMPTZ` | |
| | `delivered_at` | `TIMESTAMPTZ NULL` | Only `IN_APP` rows: when the push reached the customer's WebSocket session (`DELIVERED`). Null for `EMAIL` rows, which end at `SENT`; the time the email provider accepted an email is `email_delivery.sent_at` |
| | `read_at` | `TIMESTAMPTZ NULL` | When the customer opened it |

### 2.2 email_delivery

The address and retry state of one email. Only `EMAIL` rows have one.

| Key | Column | Type | Rule |
|---|---|---|---|
| PK | `delivery_id` | `UUID` | |
| FK,UK | `notification_id` | `UUID` | One email per notification; solid line to `notification` |
| | `to_email` | `VARCHAR(254)` | Taken from the event, so notification-service never asks another service (N7) |
| | `status` | `ENUM(QUEUED, SENT, FAILED)` | State machine in section 7. Index `(status, next_attempt_at)` for the retry job |
| | `attempt_count` | `SMALLINT` | First attempt, then retries after 1, 5 and 30 minutes |
| | `next_attempt_at` | `TIMESTAMPTZ NULL` | Null once `SENT` or `FAILED` |
| | `provider_message_id` | `VARCHAR(200) NULL` | ID returned by the email provider |
| | `last_error` | `VARCHAR(500) NULL` | Last error of the email provider |
| | `sent_at` | `TIMESTAMPTZ NULL` | |
| | `updated_at` | `TIMESTAMPTZ` | |

**Lines.** Solid: `notification` to `email_delivery`, a foreign key inside `notification_db`. Dashed: `customer_id` to the identity-service stub; the service trusts the `customerId` of the event and PostgreSQL cannot check it.

**Retention.** `email_delivery` rows, which hold email addresses, are deleted after 30 days; `notification` rows after 180 days. The activation and reset links are not kept that long: each carries a one-time token, so `link_url` is cleared as soon as its email is `SENT` or `FAILED`, about 36 minutes after the event at the latest with the retries of section 2.2. Nothing else about the customer is stored here.

## 3. Shard key

| Item | Decision | Reason |
|---|---|---|
| Sharding | None | BE-M07 shards the Primary Resource, which CP SRS section 2.6 defines as reviews and rating statistics (review-service, T34). Notifications are not the Primary Resource |
| Query pattern | By `customer_id`, with an index | The inbox and the bell read one customer's rows; the retry job reads `email_delivery` by `status` and `next_attempt_at` |

## 4. Kafka events and replicated data

notification-service consumes five CP-internal event topics in the consumer group `cp-notification`. Under K54 the consumer creates `cp.*` topics, so notification-service creates all five, with 3 partitions each. The payload of `cp.notification.requested` uses the field names of T10 (PR #91). identity-service's data model publishes the two `cp.account.*` topics with these fields (T15 section 5, #127). order-service's data model lists the two `cp.order.*` topics with these fields (T02 section 4), and its container description adds `status` to `cp.order.cancelled` (T03 section 6, PR #106).

| Topic | Producer | Key | Fields used | Rows created |
|---|---|---|---|---|
| `cp.account.registered` | identity-service | `customerId` | `customerId`, `email`, `activationUrl`, `expiresAt` | `EMAIL`, `ACCOUNT_ACTIVATION`, and one `email_delivery` (CP-REG-S03) |
| `cp.account.locked` | identity-service | `customerId` | `customerId`, `email`, `lockedUntil`, `resetUrl` | `EMAIL`, `ACCOUNT_LOCKED`, and one `email_delivery` (C1, CP-LOGIN-M02) |
| `cp.order.confirmed` | order-service | `orderId` | `orderId`, `bookingId`, `customerId`, `guestEmail`, the stay and the total | `EMAIL`, `BOOKING_CONFIRMED`, and one `email_delivery` (CP-MONEY-S01) |
| `cp.order.cancelled` | order-service | `orderId` | `orderId`, `bookingId`, `customerId`, `status`, `cancelledBy`, `reason`, `funds` | `IN_APP`, `BOOKING_CANCELLED`, pushed in real time (CP-MONEY-M02, CP-MONEY-U02) |
| `cp.notification.requested` | premium-service | `recipientId` | `recipientId`, `type`, `channel`, `email`, `premiumValidUntil`, `title` and `data` (T10). For an event, `data` holds the `EventSuggestion`; for expiry, `email` is the address; for `EVENT_SUGGESTION_WITHDRAWN` (proposed, open point 3), `data` holds the `favoriteId` | `IN_APP`, `EVENT_SUGGESTION` (CP-EVENT-M03, CP-EVENT-U02), or `EMAIL`, `MEMBERSHIP_EXPIRED` with one `email_delivery` (CP-SUB-S02). `EVENT_SUGGESTION_WITHDRAWN` creates no row: it drops the waiting suggestions of that favorite (CP-EVENT-U02) |

A Kafka key is a value, not a payload field. For `cp.notification.requested` it is the customer ID, which the payload carries as `recipientId`, so the table names the key after that field; T09 and T10 call the same value `customerId`.

Idempotent consumer: for every message, `(message_id, consumer_group)` is inserted into `processed_message` in the same transaction as the `notification` row, so a redelivered event creates nothing new (conventions, section 7). No `outbox_message`: notification-service publishes no event.

Replicated data held by notification-service: none. The `payload` snapshot and `to_email` are copied from the event at the time it arrives and are never updated, because a sent message must show what the customer received.

Delivery. An `IN_APP` row starts `PENDING`. If the customer has an open WebSocket session, the row is pushed at once; otherwise it waits in the inbox. When the customer connects, every `PENDING` row is sent, oldest first, except event suggestions whose `premium_valid_until` has passed, which become `DROPPED` (C6). The frontend opens the session at login, so a pending suggestion is normally shown before the customer can remove the favorite it came from.

Withdrawal. CP-EVENT-U02 allows a suggestion only for a customer who still favors the event, so a suggestion that waits while the favorite is removed must not be shown, for example when the favorite is removed on a device whose WebSocket session did not connect. When the customer removes a favorite, premium-service writes an `EVENT_SUGGESTION_WITHDRAWN` request with the `favoriteId` to its outbox in the same transaction (open point 3). notification-service then sets every `PENDING` `EVENT_SUGGESTION` row of that customer whose `payload` has the same `favoriteId` to `DROPPED`. Both requests are keyed by the customer ID on the same topic, so they reach the same partition in the order premium-service wrote them: a withdrawal never overtakes the suggestion it cancels, and premium-service itself drops suggestions that arrive after the removal (T09). A suggestion already shown stays in the bell, because the customer still favored the event when it was shown. The lookup uses the index `(customer_id, status, created_at DESC)`; a customer has only a few pending rows, so filtering them on `payload` costs little. Decided by the lead on 27/11 (K71), on Quân's review of PR #93 (point 5).

## 5. Redis keys

None. The inbox is read from `notification_db` by index, and WebSocket sessions live in the memory of the service instance.

## 6. Field names against the API contract

notification-service exposes no partner API. The contract matters only where a snapshot keeps contract data, so the frontend reads the same names as in the contract.

| `type` | `payload` holds | Contract |
|---|---|---|
| `EVENT_SUGGESTION` | `favoriteId`, `event.name`, `event.summary`, `event.city`, `event.startDate`, `event.endDate`, `providers[]` (`providerId`, `providerName`, `branchName`, `category`, `logoUrl`, `pricePerNight`, `overallRating`, `reviewCount`), `searchLink` | `EventSuggestion`, `pp-provided/03-event-suggestions.md`. `favoriteId` is what an `EVENT_SUGGESTION_WITHDRAWN` request matches on (section 4, K71). `logoUrl` does not expire (K49), so a stored suggestion keeps its logos |
| `BOOKING_CANCELLED` | `bookingId`, `orderId`, `status`, `cancelledBy`, `reason`, `funds.movement`, `funds.status`, `funds.amount` | `BookingOutcome`, `cp-provided/02-booking-outcomes.md` |
| `BOOKING_CONFIRMED` | `bookingId`, `orderId`, the stay and the total as `Money` | `Booking` and `Money`, `01-shared-types.md` |

## 7. State machines

**`notification.status`**

| From | To | When |
|---|---|---|
| (new) | `PENDING` | The row is created from an event |
| `PENDING` | `SENT` | `EMAIL`: the email provider accepted the email (`email_delivery` is `SENT`) |
| `PENDING` | `FAILED` | `EMAIL`: the last retry failed (`email_delivery` is `FAILED`) |
| `PENDING` | `DELIVERED` | `IN_APP`: pushed over the customer's WebSocket session |
| `PENDING` | `DROPPED` | `EVENT_SUGGESTION`: `premium_valid_until` passed before the customer connected, or the customer removed the favorite (`EVENT_SUGGESTION_WITHDRAWN`) (CP-EVENT-U02) |
| `DELIVERED` | `READ` | The customer opens it |

`SENT`, `FAILED`, `DROPPED` and `READ` are final.

**`email_delivery.status`**

| From | To | When |
|---|---|---|
| (new) | `QUEUED` | Created with its `EMAIL` notification |
| `QUEUED` | `SENT` | The email provider accepted the email |
| `QUEUED` | `QUEUED` | An attempt failed; `attempt_count` grows and `next_attempt_at` moves to 1, 5 or 30 minutes later |
| `QUEUED` | `FAILED` | The attempt after the 30-minute wait failed |

The transaction that moves `email_delivery` to `SENT` or `FAILED` also moves its `notification` row to the same status and, for `ACCOUNT_ACTIVATION` and `ACCOUNT_LOCKED`, sets `notification.link_url` to null.

## 8. Requirement walk-through (M1-P01)

| Requirement | Entity and field |
|---|---|
| CP-REG-S03 activation email | `notification` with `ACCOUNT_ACTIVATION`, `link_url` holds the activation link until the email is sent or fails; `email_delivery.to_email` |
| CP-LOGIN-M02 documented recovery of a locked account (C1: reset link by email) | `notification` with `ACCOUNT_LOCKED`, `link_url` holds the reset link until the email is sent or fails |
| CP-MONEY-S01 email when the booking is confirmed | `notification` with `BOOKING_CONFIRMED`; `email_delivery` |
| CP-MONEY-M02 real-time notification of a cancellation (Medium) and CP-MONEY-U02 cancellation with refund shown to the customer | `notification` with `IN_APP`, `BOOKING_CANCELLED`; `payload.funds` |
| CP-SUB-S02 evidence: expiry sends the configured email | `notification` with `MEMBERSHIP_EXPIRED`; `email_delivery` |
| CP-EVENT-M03 in-app notification with brief event information, location, the top two providers and the city-search link | `payload` (`EventSuggestion` fields), `link_url` |
| CP-EVENT-U02 notification only to eligible active Premium customers who favorited the event | premium-service filters before it asks; while the suggestion waits, `premium_valid_until` covers a customer whose Premium ends and `EVENT_SUGGESTION_WITHDRAWN` covers a removed favorite, both ending in `DROPPED` |
| C6 inbox for customers who are offline | `IN_APP` rows with status `PENDING` (section 4) |

## 9. Design decisions and trade-offs

| Decision | Advantage | Limitation |
|---|---|---|
| One `notification` table for every channel and kind | One inbox query; a new kind of message adds one `type` value and no table | Columns such as `premium_valid_until` apply to one kind only |
| `email_delivery` kept apart from `notification` | Email addresses are deleted after 30 days while the notification record stays; the retry job reads a small table | Two writes for every email |
| Snapshot in `payload` instead of references to other services | The inbox shows what the customer received without calling any service | A later change, such as a renamed provider, does not reach notifications already stored |
| Inbox in PostgreSQL, sessions in memory | A restart loses no notification; pending rows are sent when the customer reconnects | A restart closes the sessions held by that instance, and those customers reconnect |
| Activation and reset links cleared once the email is `SENT` or `FAILED` | A database copy or backup taken after the send holds no usable one-time token | The link cannot be read back from `notification_db` afterwards, for example by support when a customer says the email never arrived |
| Withdrawal on the same topic as the request | Same key and partition as the suggestion, so the two can never arrive in the wrong order; no new topic | One more request type for premium-service to send, and a JSONB filter on `payload` |

## 10. Open points

| # | Point | Why it matters | Proposed handling |
|---|---|---|---|
| 1 | Payload fields of the four `cp.account.*` and `cp.order.*` topics | The producers' owners write the events. T10 (PR #91) already gives the fields of `cp.notification.requested`, and section 4 uses its names | Checked on 29/11. The `cp.account.*` fields match T15 section 5 (#127). The `cp.order.*` fields match T02 section 4, except `status` of `cp.order.cancelled`, which T03 (PR #106) and section 6 have and T02's row does not yet list (owner: Dat). T36 checks the seams when the six data models are side by side (K56) |
| 2 | Name of the identity-service table | The stub is `customer_account`, the name T15 posted on #16 on 29/11 (conventions, section 8) | Closed on 29/11: T15 (#127) names the table `customer_account` with key `customer_id` |
| 3 | `EVENT_SUGGESTION_WITHDRAWN` is not yet in T10 on `main` | premium-service sends it (section 4); T10 on `main` lists only `EVENT_SUGGESTION` and `MEMBERSHIP_EXPIRED` | The owner of T09 and T10 (Bach) adds the type in PR #111, with `data.favoriteId`, written to `outbox_message` in the transaction that removes the favorite. Checked again when #111 is merged |

## 🔗 Liên kết kiến thức
- [[technical-documents/sdd/04-data-model-conventions|Data model conventions of the squad]]
- [[technical-documents/sdd/01-review-service-data-model|Review service data model (T34), the CP example]]
- [[technical-documents/sdd/07-search-service-data-model|Search service data model (T25)]]
- [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|Bounded-context proposal (R4, N7)]]
- [[design-rationales/01-decisions-log|Decisions Log (C1, C6, K45, K49, K54)]]
