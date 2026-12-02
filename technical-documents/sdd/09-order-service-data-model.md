---
tags: [sdd, data-model, order-service, milestone-1, pps]
aliases: [Order Service Data Model, T02]
status: in-review
---
# 🗄️ Order Service — Data Model (T02)

> [!abstract] Summary
> Data model of order-service, the CP service that owns the customer's side of a booking (CP SRS 2.7): the price quote, the order, its payment and the outcomes the Provider Portal reports. It uses one PostgreSQL database, `order_db`, which is not sharded because orders are not the Primary Resource (BE-M07). At Ultimo every paid booking of a Squad 9 room uses escrow (K47): order-service authorizes and captures the money into the platform account before it sends the booking (K67), and PP releases or refunds it. A room of the partner squad (Squad 10) is booked through the PMS in the same tables; CP keeps that payment and refunds it itself (K63), never on a timeout alone (K83). The order keeps a snapshot of the guest, the provider and the room at booking time, and two local replicas filled from Kafka: the customer's Premium plan (N3) and the providers the customer has reviewed (N4). The diagram follows the squad's data model conventions (K45) and is one Excalidraw file, `images/order-service-erd.excalidraw.md`, exported as SVG.

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Issue: cps-customer-portal-master#3 · Conventions: [[technical-documents/sdd/04-data-model-conventions|Data model conventions]]

## Contents
1. Databases owned by order-service
2. Tables
3. Shard key
4. Kafka events and replicated data
5. Redis keys
6. Field names against the API contract
7. Requirement walk-through (M1-P01)
8. Design decisions and trade-offs
9. Open points for Staging

## 1. Databases owned by order-service

| Database | Technology | Holds | Sharded |
|---|---|---|---|
| `order_db` | PostgreSQL | `quote_snapshot`, `customer_order`, `payment`, `funds_movement`, `booking_outcome`, `membership_replica`, `reviewed_provider_replica`, `outbox_message`, `processed_message` | No |

The database has its own connection string, used only by order-service (BE-U03).

![Order service: data model](images/order-service-erd.excalidraw.svg)

*Source: `images/order-service-erd.excalidraw.md`. Every table carries the tag `single database` (`order_db`, not sharded). Stubs outside the boundary show only the key: `customer_account` (identity-service), `membership` (premium-service), `review` (review-service) and the four Provider Portal tables `room_listing`, `booking_quote`, `reservation` and `provider_account` (PP data model D04, 24/11). `outbox_message` and `processed_message` are common tables with the same columns in every CP service, so the diagram names them in the boundary text instead of drawing them (conventions, section 7).*

## 2. Tables

### 2.1 quote_snapshot

The binding price PP quoted for one room, dates and quantity (PP-API-06). Kept so that the amount charged equals the quote and the customer can see why that amount was charged. A quote holds no room and expires after 15 minutes.

| Column | Type | Key | Rule | Contract field |
|---|---|---|---|---|
| quote_id | UUID | PK,RF | Issued by the Provider Portal that owns the room; Squad 10's when the room is a partner room | `Quote.quoteId` |
| room_id | UUID | RF | | `QuoteRequest.roomId` |
| customer_id | UUID | RF | Account ID from the token. Only this customer can check out with the quote | |
| room_squad_code | VARCHAR(10) | | `SQUAD-9` for a room of our Provider Portal (topics `rs.booking.*`), `SQUAD-10` for a partner room booked through the PMS (topics `pms.booking.*`). Name provisional until T66 | `squadCode` (PMS contract, T66) |
| check_in, check_out | DATE | | Local dates of the branch; `CHECK (check_out > check_in)` | `checkIn`, `checkOut` |
| nights | SMALLINT | | | `nights` |
| quantity | SMALLINT | | 1 to 20 | `quantity` |
| currency | CHAR(3) | | `USD` | `Money.currency` |
| price_per_night | NUMERIC(10,2) | | | `pricePerNight.value` |
| subtotal | NUMERIC(10,2) | | `price_per_night × nights × quantity` | `subtotal.value` |
| discount | JSONB NULL | | Snapshot of `policyId`, `name`, `percentOff` and `amount`; null when no discount applies. Always null for a partner room, because the PMS carries no Premium discount | `discount` |
| total | NUMERIC(10,2) | | `subtotal − discount.amount`; the amount charged | `total.value` |
| membership_tier | ENUM(STANDARD, PREMIUM) | | Copied from `membership_replica` when the quote is requested; `STANDARD` when the customer has no replica row | `QuoteRequest.membership.tier` |
| membership_valid_until | DATE NULL | | Null for `STANDARD` | `QuoteRequest.membership.validUntil` |
| expires_at | TIMESTAMPTZ | | 15 minutes after PP created the quote | `expiresAt` |
| created_at | TIMESTAMPTZ | | | |

### 2.2 customer_order

One checkout of one quote. The order also stores the guest, the provider and the room at booking time, so the history stays correct after PP renames a room or the customer edits the profile.

| Column | Type | Key | Rule | Contract field |
|---|---|---|---|---|
| order_id | UUID | PK | Generated by CP. Also the `Idempotency-Key` and the Kafka key of the booking request | `orderId` |
| quote_id | UUID | FK | The quote being paid. The room, dates and squad of the order are read through it | `quoteId` |
| customer_id | UUID | RF | Account ID from the token. Index `(customer_id, check_out)` serves the booking list | `customer.customerId` |
| provider_id | UUID NULL | RF | From the `Booking` response; null until PP accepts the booking | `Booking.provider.providerId` |
| booking_id | UUID NULL | RF,UK | PP's booking; null until PP accepts it | `Booking.bookingId` |
| pms_booking_id | VARCHAR(64) NULL | UK | PMS booking reference: the ID the PMS gives the booking of a partner room in its routing record; null for a Squad 9 room. The PMS also returns it with `OUTCOME_UNKNOWN` (K81); it stays null if the PMS never answered, and the outcome is then matched by `orderId`. Same name and type as PP's `reservation.pms_booking_id`, which holds the same reference for a booking that the PMS brings to a Squad 9 room (agreed with Team 17 on 29/11, #6). Not `RF` until the PMS has a data model. Proposed until Squad 10 confirms the PMS contract (T66) | `pmsBookingId` (PMS contract, T66) |
| status | ENUM(PAYMENT_PENDING, PAYMENT_FAILED, PAID, PENDING_APPROVAL, CONFIRMED, CANCELLATION_REQUESTED, CANCELLED, REJECTED) | | State machine in section 8.1. The three values of `BookingStatus` keep their contract names | `Booking.status`, `BookingOutcome.status` |
| rejection_code | VARCHAR(40) NULL | | Error code when PP refuses the booking after the capture, for example `NOT_ENOUGH_ROOMS` or `QUOTE_EXPIRED` (K67) | `error.code` |
| check_in, check_out | DATE | | Same as the quote. Copied so that the booking list is served by one index; `check_out` is the final booking date (B9) | `checkIn`, `checkOut` |
| quantity | SMALLINT | | Same as the quote | `quantity` |
| adults | SMALLINT | | `CHECK (adults >= 1)` | `adults` |
| children | SMALLINT | | `CHECK (children >= 0)` and `CHECK (quantity <= adults + children)` (CP-BOOK-S02a) | `children` |
| guest | JSONB | | `fullName`, `email`, `phone`, `countryCode`, confirmed in the booking form (N2). The customer types `fullName` there, because registration collects no name (CP-REG-S01) and identity-service stores none (T15); `email`, `phone` and `countryCode` are prefilled from `customer_account`. Never updated afterwards. The only customer fields that leave CP, also through the PMS | `customer.fullName`, `.email`, `.phone`, `.countryCode` |
| stay_snapshot | JSONB NULL | | `provider` (`providerId`, `name`), `branch` (`BranchRef` with its `city` and `timeZone`), `roomId` and `roomName` copied from the `Booking` response, plus the room's public image URL from the search result (K49, display only). Null until PP accepts | `Booking.provider`, `.branch`, `.roomName` |
| cancelled_by | ENUM(CUSTOMER, RECEPTIONIST) NULL | | Set when the order is `CANCELLED` | `cancelledBy` |
| cancellation_reason | VARCHAR(500) NULL | | Shown to the customer | `reason`, `cancellationReason` |
| released_quantity | SMALLINT NULL | | Rooms PP released on cancellation (R-07), shown on the cancelled order; never used for money | `inventory.releasedQuantity` |
| version | INT | | Optimistic lock: an outcome and a customer cancellation cannot overwrite each other, nor can a capture and the end of a checkout that is never paid (T03 section 5) | |
| created_at, updated_at | TIMESTAMPTZ | | | `Booking.createdAt`, `updatedAt` are not copied |

### 2.3 payment

The customer's payment for one order. Exactly one row per order; a new checkout after a failed payment creates a new order.

| Column | Type | Key | Rule | Contract field |
|---|---|---|---|---|
| payment_id | UUID | PK | | |
| order_id | UUID | FK,UK | | |
| mode | ENUM(SIMULATED, DIRECT, ESCROW, PARTNER_COLLECTED) | | The first three values are `PaymentMode`. Squad 9 writes `SIMULATED` at Simplex and `ESCROW` for every paid booking of a Squad 9 room at Ultimo, never `DIRECT` (K47). `PARTNER_COLLECTED` is the PMS contract value for a partner room: CP collects and keeps the payment, and Squad 10 holds no escrow (K63, provisional until T66) | `payment.mode` |
| gateway | ENUM(NONE, STRIPE, PAYPAL) | | `NONE` for `SIMULATED`, otherwise `PAYPAL` (R-03) | `payment.gateway` |
| status | ENUM(CREATED, AUTHORIZED, SIMULATED_ISSUED, CAPTURED, CAPTURED_HELD, FAILED, REFUND_PENDING, REFUNDED, REFUND_FAILED) | | State machine in section 8.1. `SIMULATED_ISSUED`, `CAPTURED` and `CAPTURED_HELD` are the `PaymentStatus` values sent with the booking. The refund values describe only refunds that CP makes itself | `payment.status` |
| amount | NUMERIC(10,2) | | Equal to `quote_snapshot.total` | `payment.amount.value` |
| currency | CHAR(3) | | | `payment.amount.currency` |
| paypal_order_id | VARCHAR(40) NULL | UK | PayPal order created at checkout with intent `AUTHORIZE`; null at Simplex | |
| authorization_id | VARCHAR(40) NULL | | Escrow operation 1, authorize | |
| payment_reference | VARCHAR(40) NULL | | PayPal capture ID (escrow operation 2), or the simulated order number at Simplex, for example `SIM-20261130-0001` | `payment.reference`, `Booking.paymentReference` |
| captured_at | TIMESTAMPTZ NULL | | Time PayPal confirmed the capture (R-02); PP accepts a quote that expired after this time | `payment.capturedAt` |
| failure_code | VARCHAR(60) NULL | | PayPal error code, or `NOT_APPROVED` when the customer did not finish the payment on PayPal (section 8.1) | |
| failure_message | VARCHAR(500) NULL | | Exact cause shown to the customer (CP-MONEY-M01) | |
| refund_id | VARCHAR(40) NULL | | PayPal refund of CP's own capture | |
| refund_failure_reason | VARCHAR(500) NULL | | | |
| refunded_at | TIMESTAMPTZ NULL | | | |
| created_at, updated_at | TIMESTAMPTZ | | | |

### 2.4 funds_movement

Money that PP moves for a Squad 9 booking and reports in a `BookingOutcome` (CP-API-04): the escrow release on the check-in day and the escrow refund after a cancellation (K48). One row per kind of movement, updated by each later outcome.

| Column | Type | Key | Rule | Contract field |
|---|---|---|---|---|
| movement_id | UUID | PK | | |
| order_id | UUID | FK,UK | Together with `movement`: one row per order and movement | `orderId` |
| movement | ENUM(NONE, RETURN_PAYOUT, ESCROW_RELEASE, ESCROW_REFUND) | UK | Full `FundsMovement`. `CHECK (movement <> 'NONE')`: an outcome without money creates no row. `RETURN_PAYOUT` is Medium only and is not written by Squad 9 (K47) | `funds.movement` |
| status | ENUM(NOT_APPLICABLE, PENDING, SUCCEEDED, FAILED) | | Full `FundsStatus`. `CHECK (status <> 'NOT_APPLICABLE')` | `funds.status` |
| amount | NUMERIC(10,2) | | | `funds.amount.value` |
| currency | CHAR(3) | | | `funds.amount.currency` |
| gateway_reference | VARCHAR(60) NULL | | | `funds.reference` |
| failure_reason | VARCHAR(500) NULL | | Shown when `FAILED` (PP-MONEY-M03, CP-MONEY-U02) | `funds.failureReason` |
| occurred_at | TIMESTAMPTZ | | Time of the outcome that last changed the row. An outcome with an older `occurredAt` does not overwrite it | `occurredAt` |
| updated_at | TIMESTAMPTZ | | | |

### 2.5 booking_outcome

Every outcome that was applied to an order. The primary key makes an outcome apply once, whether it arrives by REST (`Idempotency-Key`), by Kafka on `rs.booking.outcome` (envelope `correlationId`) or by the PMS on `pms.booking.outcome`: all of them carry the `outcomeId`. Every partner-room create also ends with one `CREATE_RESOLVED` outcome on `pms.booking.outcome`, `CREATED` or `FAILED`, even when the PMS answered the create in time (K81, K83, K88). It answers the create: it is applied like the create response, or ignored when the create response came first (section 8.1), and it is not a row of this table.

| Column | Type | Key | Rule | Contract field |
|---|---|---|---|---|
| outcome_id | UUID | PK | | `outcomeId` |
| order_id | UUID | FK | | `orderId` |
| type | ENUM(BOOKING_CONFIRMED, BOOKING_CANCELLED, FUNDS_UPDATED) | | | `type` |
| occurred_at | TIMESTAMPTZ | | | `occurredAt` |
| received_at | TIMESTAMPTZ | | | |

### 2.6 membership_replica

Local copy of the customer's Premium plan (N3), read when a quote is requested. Filled from `cp.membership.changed` published by premium-service.

| Column | Type | Key | Rule | Contract field |
|---|---|---|---|---|
| customer_id | UUID | PK,RF | premium-service owns `membership`. A customer without a row is `STANDARD` | `customerId` (event) |
| tier | ENUM(STANDARD, PREMIUM) | | Premium is active on a date when `tier` is `PREMIUM` and the date is not after `valid_until` | `MembershipInfo.tier` |
| valid_until | DATE NULL | | | `MembershipInfo.validUntil` |
| source_changed_at | TIMESTAMPTZ | | `changedAt` of the event that wrote the row. An event with an older or equal `changedAt` is ignored. Plays the role of `source_version` in the conventions, because the event carries a time and no version number | `changedAt` (event) |
| updated_at | TIMESTAMPTZ | | | |

### 2.7 reviewed_provider_replica

Local copy of "this customer has reviewed this provider" (N4), used to split the booking list into Not Reviewed and Past. Filled from `cp.review.created` and `cp.review.archived` published by review-service.

| Column | Type | Key | Rule | Contract field |
|---|---|---|---|---|
| customer_id | UUID | PK,RF | | `customerId` (event) |
| provider_id | UUID | PK,RF | review-service allows one review per customer and provider (`UNIQUE (customer_id, provider_id)` in T34), so this pair is a key | `providerId` (event) |
| review_id | UUID | RF | | `reviewId` (event) |
| updated_at | TIMESTAMPTZ | | The row is inserted on `cp.review.created` and deleted on `cp.review.archived` | |

## 3. Shard key

`order_db` is not sharded, so it has no shard key and no table is marked `SK`. In the diagram every table carries the tag `single database`.

| Item | Decision | Reason |
|---|---|---|
| Sharding | None | BE-M07 shards the Primary Resource, which CP SRS section 2.6 defines as customer reviews and rating statistics; review-service shards them by `provider_id`. Accounts are sharded because CP-REG-U03 asks for it (K66). Orders are neither |
| Size (assumption) | Small | One customer has few orders; a quote that is not paid is removed after a day (section 8.2) |
| Query pattern | One customer or one order | The booking list reads one customer through `(customer_id, check_out)`; the saga and the outcomes read one order by `order_id` or `booking_id` |
| Later sharding | By `customer_id` | Every table either has `customer_id` or hangs from `customer_order`, so it could move to shards without changing a column |

## 4. Kafka events and replicated data

| Direction | Topic | Key | Payload | Purpose |
|---|---|---|---|---|
| Publishes, directly | `rs.booking.quote.request` | `roomId` | `QuoteRequest` | Quote of a Squad 9 room (PP-API-06). Sent without the outbox, because no business row is written before the answer |
| Consumes | `rs.booking.quote.response` | `roomId` | `Quote` | Written to `quote_snapshot` |
| Publishes, via `outbox_message` | `rs.booking.create.request` | `orderId` | `BookingRequest` | Written in the transaction that sets the order to `PAID` (PP-API-07, CP-MONEY-U01) |
| Consumes | `rs.booking.create.response` | `orderId` | `Booking` or an error | Sets `PENDING_APPROVAL`, `booking_id`, `provider_id`, `stay_snapshot`, or `REJECTED` and starts CP's refund |
| Publishes, via `outbox_message` | `rs.booking.cancel.request` | `bookingId` | `CancellationRequest` | Customer cancellation (PP-API-08, CP-MONEY-U03) |
| Consumes | `rs.booking.cancel.response` | `bookingId` | `Booking` or an error | Sets `CANCELLED`, or returns the order to its status before the request |
| Consumes | `rs.booking.outcome` (group `cp-order-booking-outcome`) | `bookingId` | `BookingOutcome` | Confirmation, cancellation and escrow release or refund (CP-API-04, CP-MONEY-U02) |
| Publishes, directly or via `outbox_message` | `pms.booking.quote.request`, `pms.booking.create.request`, `pms.booking.cancel.request` | provisional | Mirror of the three requests above (T66) | Partner room through the PMS (K36, K64); create and cancel go through the outbox as above. The create is resent at most four times as in contract 8.3, and each attempt is valid for 10 seconds from its `sentAt` (K85) |
| Consumes | `pms.booking.quote.response`, `pms.booking.create.response`, `pms.booking.cancel.response`, `pms.booking.outcome` | provisional | Mirror of `Quote`, `Booking` and `BookingOutcome` (T66) | Same tables as for a Squad 9 room. The create response may also be `OUTCOME_UNKNOWN` (K81). The cancellation response is `CANCELLED` with `booking` null when Squad 10 never made the booking and has closed its key (Team 17 D18-5 and D18-20), and `OUTCOME_UNKNOWN` while the PMS has no definitive answer from Squad 10 (section 8.1). Every create also ends with `CREATE_RESOLVED`, `CREATED` or `FAILED`, on `pms.booking.outcome`; CP applies the first of the create response and this outcome (K83, K88, section 8.1) |
| Publishes, via `outbox_message` | `cp.order.confirmed` | `orderId` | `orderId`, `bookingId`, `customerId`, `guestEmail`, the stay and the total, as in T25 section 4 and T03 section 6 | notification-service emails the confirmation (CP-MONEY-S01) |
| Publishes, via `outbox_message` | `cp.order.cancelled` | `orderId` | `orderId`, `bookingId`, `customerId`, `status` (always `CANCELLED`, from `customer_order.status`), `cancelledBy`, `reason`, `funds`, as in T25 section 4 and T03 section 6 | notification-service pushes the real-time cancellation notice (CP-MONEY-M02b, CP-MONEY-U02) |
| Consumes | `cp.membership.changed` | `customerId` | `customerId`, `tier`, `validUntil`, `reason`, `changedAt` | Fills `membership_replica` (N3) |
| Consumes | `cp.review.created`, `cp.review.archived` | `customerId` | `reviewId`, `customerId`, `providerId` (`bookingId` on created) | Fills `reviewed_provider_replica` (N4) |

Topic rules. Topics shared with PP start with `rs.`, internal topics with `cp.`, and topics with the PMS with `pms.` (K52, K62). The receiving side creates each topic with 3 partitions (contract 8.4, K54), so order-service creates `rs.booking.*.response`, `rs.booking.outcome`, `cp.membership.changed`, `cp.review.created` and `cp.review.archived`.

Common tables. `outbox_message` and `processed_message` have the same columns in every CP service (conventions, section 7). Every message marked "via `outbox_message`" is written in the same transaction as the business change and then sent to Kafka (K51), so a captured payment is never left without its booking request.

Duplicates. A message can arrive twice (contract 8.3).
- `cp.membership.changed`, `cp.review.created` and `cp.review.archived` are one-way event topics: the consumer first inserts `(message_id, consumer_group)` into `processed_message` and skips a repeat.
- Outcomes use `booking_outcome` instead of `processed_message`, because the contract makes `outcomeId` the duplicate key for REST and Kafka alike, while `processed_message` only knows the Kafka `messageId`.
- Responses on `*.response` topics answer CP's own requests by `correlationId`. A repeated response finds the order already moved on (for example no longer `PAID`) and changes nothing, so no table is needed.

| Data | Direction | Mechanism | Updated by |
|---|---|---|---|
| `membership_replica` | premium-service to order-service | Kafka | `cp.membership.changed` |
| `reviewed_provider_replica` | review-service to order-service | Kafka | `cp.review.created`, `cp.review.archived` |
| `customer_order` status, `funds_movement` | PP (or the PMS) to order-service | Kafka at Ultimo, REST CP-API-04 at Simplex and Medium; PP-API-09 repairs a missed outcome of a Squad 9 room, while for a partner room CP only waits for `pms.booking.outcome` (K82) | `rs.booking.outcome`, `pms.booking.outcome` |
| `quote_snapshot`, `stay_snapshot` | PP (or the PMS) to order-service | Snapshot taken once from the response | Not updated |
| `guest` | Booking form: `fullName` typed by the customer, the other three prefilled from the account | Snapshot (N2) | Not updated |

## 5. Redis keys

None. The booking list reads one customer through one index, the quote is short-lived and must be fresh, and the replicas are already local tables. The token revocation Redis belongs to identity-service; order-service only reads it when it validates a token, so it owns no keys there.

## 6. Field names against the API contract

**`QuoteRequest` and `Quote`** (PP-API-06)

| Contract field | Column |
|---|---|
| `roomId`, `checkIn`, `checkOut`, `quantity` | `quote_snapshot.room_id`, `check_in`, `check_out`, `quantity` |
| `membership.tier`, `membership.validUntil` | `quote_snapshot.membership_tier`, `membership_valid_until`, copied from `membership_replica` |
| `quoteId`, `nights`, `expiresAt` | `quote_snapshot.quote_id`, `nights`, `expires_at` |
| `pricePerNight`, `subtotal`, `total` (`Money`) | `quote_snapshot.price_per_night`, `subtotal`, `total`, with `currency` |
| `discount` (`policyId`, `name`, `percentOff`, `amount`) | `quote_snapshot.discount` (JSONB, kept as received) |

**`BookingRequest`** (PP-API-07)

| Contract field | Column |
|---|---|
| `orderId`, `quoteId` | `customer_order.order_id`, `quote_id` |
| `customer.customerId` | `customer_order.customer_id` |
| `customer.fullName`, `.email`, `.phone`, `.countryCode` | `customer_order.guest` |
| `membership` | `quote_snapshot.membership_tier`, `membership_valid_until` (the same value as the quote) |
| `roomId`, `checkIn`, `checkOut`, `quantity` | `quote_snapshot.room_id`; `customer_order.check_in`, `check_out`, `quantity` |
| `adults`, `children` | `customer_order.adults`, `children` |
| `payment.mode`, `.gateway`, `.status` | `payment.mode`, `gateway`, `status` |
| `payment.reference` | `payment.payment_reference` |
| `payment.amount` | `payment.amount`, `currency` |
| `payment.capturedAt` | `payment.captured_at` |
| `payment.payoutReceiver` | Not stored: `DIRECT` only, not used by Squad 9 (K47) |

**`Booking`** (PP-API-07, PP-API-08 and PP-API-09 responses)

| Contract field | Column |
|---|---|
| `bookingId`, `status` | `customer_order.booking_id`, `status` |
| `provider`, `branch`, `roomId`, `roomName` | `customer_order.provider_id`, `stay_snapshot` |
| `cancelledBy`, `cancellationReason` | `customer_order.cancelled_by`, `cancellation_reason` |
| `paymentReference` | `payment.payment_reference` |
| `funds` | `funds_movement` |
| `total`, `discount`, `checkIn`, `checkOut`, `quantity`, `adults`, `children` | Already stored from the quote and the request; not copied again |

**`BookingOutcome`** (CP-API-04)

| Contract field | Column |
|---|---|
| `outcomeId`, `type`, `occurredAt` | `booking_outcome.outcome_id`, `type`, `occurred_at` |
| `orderId`, `bookingId` | `customer_order.order_id`, `booking_id`; a mismatch is answered `ORDER_BOOKING_MISMATCH` |
| `status`, `cancelledBy`, `reason` | `customer_order.status`, `cancelled_by`, `cancellation_reason` |
| `funds.movement`, `.status`, `.amount`, `.reference`, `.failureReason` | `funds_movement.movement`, `status`, `amount` and `currency`, `gateway_reference`, `failure_reason` |
| `inventory.releasedQuantity` | `customer_order.released_quantity` |

**`CancellationRequest`** (PP-API-08): `bookingId`, `orderId`, `customerId` and `reason` come from `customer_order.booking_id`, `order_id`, `customer_id` and the reason typed by the customer, stored in `cancellation_reason`.

**Envelope** (contract 8.2): the booking request uses `orderId` as Kafka key; outcomes are de-duplicated by `outcomeId` (`correlationId`); for each internal event consumed, the envelope `messageId` is recorded in `processed_message.message_id`.

**Columns with no contract field** (internal to order-service): `quote_snapshot.customer_id`, `created_at`; `customer_order.rejection_code`, `version`, `created_at`, `updated_at`; `payment.payment_id`, `paypal_order_id`, `authorization_id`, `failure_code`, `failure_message`, `refund_id`, `refund_failure_reason`, `refunded_at`, `created_at`, `updated_at`; `funds_movement.movement_id`, `updated_at`; `booking_outcome.received_at`; the `updated_at` and `source_changed_at` of the replicas. `room_squad_code` and `pms_booking_id` belong to the PMS contract (T66), not to contract 1.0.0.

## 7. Requirement walk-through (M1-P01)

Requirement IDs and wording from `CustomerPortalSRS_v1.2.pdf`, section 2.7 and section 3. Version 1.2 only marks CP-MONEY-U04 as a bonus in M1; the text of section 2.7 is unchanged from version 1.0. The SRS uses CP-BOOK-S02 and CP-MONEY-M02 twice each, so this table names them as A12 in the Decisions Log does: CP-BOOK-S02a, CP-BOOK-S02b, CP-MONEY-M02a (Simplex) and CP-MONEY-M02b (Medium).

| Requirement | Entity and field |
|---|---|
| CP-BOOK-S01 booking data with customer and membership details | `customer_order.guest`, `customer_id`, `adults`, `children`; `quote_snapshot.membership_tier`, `membership_valid_until`; `outbox_message` topic `rs.booking.create.request` |
| CP-BOOK-S02a quantity ≤ adults + children; rooms reserved while pending | `CHECK (quantity <= adults + children)` on `customer_order`; status `PENDING_APPROVAL` with no expiry column, because PP holds the rooms |
| CP-BOOK-S02b booking groups: Pending and Active, Not Reviewed, Past | `customer_order.status`, `check_out`, `provider_id`; `reviewed_provider_replica` (queries in section 8.3) |
| CP-MONEY-S01 simulated transaction order, outcome shown, confirmation email | `payment.mode` `SIMULATED`, `status` `SIMULATED_ISSUED`, `payment_reference`; `booking_outcome`; `outbox_message` topic `cp.order.confirmed` |
| CP-MONEY-M02a (Simplex) PP approves; no second capture | `BOOKING_CONFIRMED` only changes `customer_order.status`; no transition of `payment.status` follows an outcome |
| CP-MONEY-M01 sandbox payment, exact error, booking sent only after success | `payment.paypal_order_id`, `authorization_id`, `payment_reference`, `failure_code`, `failure_message`; the booking request is written only in the transaction that sets `CAPTURED_HELD` (or `CAPTURED`) and `PAID` |
| CP-MONEY-M02b (Medium) PP cancellation shown in real time | `booking_outcome` `BOOKING_CANCELLED`; `customer_order.status` `CANCELLED`, `cancelled_by`, `cancellation_reason`; `outbox_message` topic `cp.order.cancelled` |
| CP-MONEY-M03 customer cancellation, refund by the beneficiary | Status `CANCELLATION_REQUESTED`; `outbox_message` topic `rs.booking.cancel.request`; refund reported in `funds_movement` (`ESCROW_REFUND`) |
| CP-MONEY-U01 booking through Kafka | `outbox_message` with key `orderId`; responses applied to `customer_order` |
| CP-MONEY-U02 actual completion or cancellation with refund; pending distinct from final | `customer_order.status` (`PAID` and `PENDING_APPROVAL` are pending, `CONFIRMED` is final completion); `funds_movement.status`, `failure_reason` |
| CP-MONEY-U03 coordinated cancellation | As CP-MONEY-M03; PP decides and CP records `booking_outcome` |
| CP-MONEY-U04 escrow, five operations (bonus in M1) | 1 authorize: `payment.authorization_id`, `AUTHORIZED`. 2 capture: `payment_reference`, `captured_at`, `CAPTURED_HELD`. 3 release: `funds_movement` `ESCROW_RELEASE` on the check-in day (K48). 4 payout: PP only, not stored by CP. 5 refund: `funds_movement` `ESCROW_REFUND`, or `payment` `REFUND_*` when CP refunds its own capture. A failed capture stays `FAILED` with the order `PAYMENT_FAILED`, never `PAID` |
| Section 3, booking references and inventory outcomes | `customer_order.booking_id`, `released_quantity` |
| Section 3, Premium room discounts; Medium evidence "the selected discount is honored" | `membership_replica`; `quote_snapshot.discount`, `total`; `payment.amount` equal to `total` |
| Section 3, cross-ecosystem PMS: only squad-agreed customer fields | `customer_order.guest` holds the four agreed fields; membership, passport and birthday are never sent; `quote_snapshot.room_squad_code`, `customer_order.pms_booking_id`, `payment.mode` `PARTNER_COLLECTED` |
| BE-U09 booking a room of the other squad through the PMS | Same tables, with `room_squad_code` `SQUAD-10` and topics `pms.booking.*` |
| BE-U03 database per service | `order_db` used only by order-service; every reference to another service is `RF` |

## 8. Design decisions and trade-offs

### 8.1 State machines

Every `status` column has a state table (conventions, section 10). A status with no outgoing move is final.

**`customer_order.status`**

| From | To | When |
|---|---|---|
| (new) | `PAYMENT_PENDING` | Customer submits the checkout with a quote that has not expired; the `payment` row is created in the same transaction |
| `PAYMENT_PENDING` | `PAYMENT_FAILED` | Authorize or capture fails, or the customer did not finish the payment on PayPal: a new order with the same quote ends this one at once, or the job ends it 5 minutes after the quote expired, in both cases only while the payment is `CREATED` and PayPal shows no authorization and no capture (T03 section 5); nothing is sent to PP |
| `PAYMENT_PENDING` | `PAID` | Payment reaches `CAPTURED_HELD`, `CAPTURED` or `SIMULATED_ISSUED`; the booking request is written to `outbox_message` in the same transaction |
| `PAID` | `PENDING_APPROVAL` | `Booking` response with `PENDING_APPROVAL`, or for a partner room the outcome `CREATE_RESOLVED` with `CREATED` if it comes before the create response (K81, K88); `booking_id`, `provider_id`, `stay_snapshot` set |
| `PAID` | `REJECTED` | PP answers `NOT_ENOUGH_ROOMS`, `QUOTE_EXPIRED` or another non-retryable error; `rejection_code` set and CP refunds its capture (K67). `BOOKING_UNAVAILABLE` is retryable: the request is resent with the same `orderId` and the order stays `PAID`. For a partner room, also the outcome `CREATE_RESOLVED` with `FAILED`, whatever its `failureCode`, which is kept in `rejection_code` (K83, K88) |
| `PENDING_APPROVAL` | `CONFIRMED` | Outcome `BOOKING_CONFIRMED`; for a Squad 9 room the escrow stays held |
| `PENDING_APPROVAL`, `CONFIRMED` | `CANCELLATION_REQUESTED` | Customer cancels while today, in the branch time zone of `stay_snapshot`, is before `check_in`; the cancel request is written to `outbox_message` |
| `PAID` | `CANCELLATION_REQUESTED` | Partner room whose create result is unknown (K81): the customer cancels, at any time; `pms.booking.cancel.request` is written to `outbox_message` (K84) |
| `CANCELLATION_REQUESTED` | `CANCELLED` | `Booking` response with `CANCELLED`. For a partner room, the first of: the cancellation response `CANCELLED`, also with `booking` null when the booking was never made (Team 17 D18-5); the outcome `BOOKING_CANCELLED`, which carries the final result when that response was `OUTCOME_UNKNOWN`; and, while `booking_id` is null, a create result that says no booking was made (a non-retryable error or `CREATE_RESOLVED` with `FAILED`). `cancelled_by` `CUSTOMER` (K84, K88) |
| `CANCELLATION_REQUESTED` | `PENDING_APPROVAL` or `CONFIRMED` | PP answers `CHECK_IN_REACHED`; the order returns to `CONFIRMED` if `booking_outcome` holds a `BOOKING_CONFIRMED` for it, otherwise to `PENDING_APPROVAL` |
| `PENDING_APPROVAL`, `CONFIRMED` | `CANCELLED` | Outcome `BOOKING_CANCELLED` sent by the receptionist |

For a partner room, `CANCELLED` and `REJECTED` also start CP's own refund (K63), because Squad 10 holds no escrow. An order enters one of them only once, so CP refunds once per order, on the first message that ends it (PMS contract part 2, section 3, T66). A later message for an order that is already `CANCELLED` or `REJECTED`, whether a cancellation response, a create response, `BOOKING_CANCELLED`, `BOOKING_CONFIRMED` or `CREATE_RESOLVED`, changes neither the status nor the payment, also when it is older than the message that ended the order (PMS contract part 2, section 9). A `BOOKING_CANCELLED` is still recorded in `booking_outcome`, and a late `CREATED` still records the booking (below).

**Partner room whose create result is unknown (K81 to K85, K88, K90).** The PMS may answer the create with `OUTCOME_UNKNOWN`, or the four attempts of contract 8.3 may get no answer at all. In both cases the order stays `PAID` and CP does not refund (K83). CP never cancels by itself (K84). After 30 minutes the order page tells the customer that the owner has not replied yet and offers to keep waiting or to cancel for a refund.

Every partner create, answered in time or not, ends with one `CREATE_RESOLVED` outcome on `pms.booking.outcome` (K88). order-service applies the first create result it reads, either the create response (`CREATED` or a non-retryable error) or `CREATE_RESOLVED`, and ignores the other. `OUTCOME_UNKNOWN` is not a result. A result is applied only while `booking_id` is null and the order is `PAID` or `CANCELLATION_REQUESTED`, so the second one finds `booking_id` set or the order final and changes nothing. A `CREATED` that reaches an order already `CANCELLED` is recorded but not applied (below). On a `PAID` order, `CREATED` sets `booking_id`, `provider_id` and `stay_snapshot` and moves the order to `PENDING_APPROVAL`; an error or `FAILED`, whatever its `failureCode`, moves it to `REJECTED` with a refund.

If the customer cancelled while the result was unknown (`CANCELLATION_REQUESTED` with `booking_id` null), the create result does not set the status alone:
- `CREATED`: the booking exists, so its columns are set and the order stays `CANCELLATION_REQUESTED` until Squad 10's Provider Portal has cancelled it.
- An error or `FAILED`: no booking will ever exist, so the cancellation is complete. The order moves to `CANCELLED`, not `REJECTED`, because the customer asked to cancel, and CP refunds.
- `CREATED` after the order is already `CANCELLED`: Squad 10's Provider Portal found the booking and cancelled it, and order-service read the cancellation response or `BOOKING_CANCELLED` before the create result, because the create response, the cancellation response and the outcomes come on different topics. The order stays `CANCELLED` and its refund does not change. order-service still records the create result: it fills `booking_id`, `provider_id` and `stay_snapshot` where they are still null, so the Cancelled tab shows the provider and the room of the booking that was cancelled (PMS contract part 2, section 9).

Example (Team 17 D18-5 and D18-20): the customer cancels while the result is unknown, and Squad 10's Provider Portal never made the booking. The cancellation is complete only when Squad 10's Provider Portal commits the cancelled key and answers `BOOKING_NOT_FOUND` with `keyClosed` `true`, so that no create of that key can still book (PMS contract part 2, section 8; part 3, section 9). Team 20 has not yet said whether its Provider Portal sends this flag (part 3, open point 2). When it does, three messages can end the order: the cancellation response `CANCELLED` with `booking` null, `BOOKING_CANCELLED` with `bookingId` null, and `CREATE_RESOLVED` with `FAILED` and `failureCode` `CANCELLED`, because the create was still unresolved (part 2, section 7; K88). They come on two topics, so they can arrive in any order. Whichever order-service reads first moves the order to `CANCELLED` and starts the refund; the other two change nothing. A bare `BOOKING_NOT_FOUND`, without the flag, ends nothing: Booking Relay answers the cancellation `OUTCOME_UNKNOWN` and keeps resending it, the create result stays `OUTCOME_UNKNOWN` (K90), and the order stays `CANCELLATION_REQUESTED` with no refund until a message that ends it arrives (table above).

**`payment.status`**

| From | To | When |
|---|---|---|
| (new) | `CREATED` | PayPal order created with intent `AUTHORIZE` |
| (new) | `SIMULATED_ISSUED` | Simplex: simulated order number issued |
| `CREATED` | `AUTHORIZED` | Customer approved on PayPal and CP authorized |
| `CREATED`, `AUTHORIZED` | `FAILED` | PayPal declines; `failure_code` and `failure_message` set |
| `CREATED` | `FAILED` | The customer did not finish the payment on PayPal (cancelled, closed the tab, or approved and left before the return page loaded), and PayPal shows no authorization and no capture: a new order with the same quote, or the job 5 minutes after the quote expired, ends it (T03 section 5); `failure_code` `NOT_APPROVED` |
| `AUTHORIZED` | `CAPTURED_HELD` | Squad 9 room (`ESCROW`): captured into the platform account; `captured_at` set |
| `AUTHORIZED` | `CAPTURED` | Partner room (`PARTNER_COLLECTED`): captured into the platform account; `captured_at` set |
| `CAPTURED_HELD`, `CAPTURED` | `REFUND_PENDING` | CP refunds its own capture: PP refused the booking (K67), or a partner-room order entered `REJECTED` or `CANCELLED` (K63, K83, K88). Only a captured payment moves here, so a second message that ends the same order cannot start a second refund (PMS contract part 2, section 3) |
| `REFUND_PENDING` | `REFUNDED`, `REFUND_FAILED` | PayPal answers; `refund_id`, `refunded_at` or `refund_failure_reason` set |
| `REFUND_FAILED` | `REFUND_PENDING` | Retried |

An escrow release or refund done by PP does not change `payment.status`; it is recorded in `funds_movement`.

**`funds_movement.status`** follows PP's `funds.status`: a row is written with `PENDING`, `SUCCEEDED` or `FAILED`; `PENDING` moves to `SUCCEEDED` or `FAILED`; `FAILED` moves back to `PENDING` when the receptionist retries (each retry sends a new `FUNDS_UPDATED`).

What the customer sees about escrow is read from these two tables, so no escrow table is needed:

| `payment.status` | `funds_movement` row | Shown as |
|---|---|---|
| `CAPTURED_HELD` | none | Payment held |
| `CAPTURED_HELD` | `ESCROW_RELEASE`, `SUCCEEDED` | Paid to the provider |
| `CAPTURED_HELD` | `ESCROW_REFUND`, `PENDING` / `SUCCEEDED` / `FAILED` | Refund in progress / Refunded / Refund failed with `failure_reason` |

### 8.2 Design decisions

| Decision | Advantage | Limitation |
|---|---|---|
| `quote_snapshot` is its own table | A quote exists before the order and expires after 15 minutes; abandoned quotes do not create half-empty orders. Matches PP's `booking_quote` one to one | One more join. A daily job deletes quotes older than a day that no order uses |
| Table named `customer_order`, not `order` | `ORDER` is an SQL keyword; no quoting in every query | PP's stub, now `order`, must be renamed (open point 6) |
| One `customer_order` table for Squad 9 and partner rooms (`room_squad_code`) | Same saga, list and outcomes for both; the squad only chooses the topics | Two columns that matter only for partner rooms |
| No `escrow_hold` table | One source of truth: escrow state is derived from `payment` and `funds_movement` (section 8.1), so the two cannot disagree | The escrow is not a separate box on the diagram; the walk-through in section 7 points to each of the five operations |
| CP's own refunds kept on `payment` | One row tells what happened to the customer's money at CP | `funds_movement` and `payment` both describe refunds, split by who executes them (PP or CP) |
| Outcomes de-duplicated by `booking_outcome` | Works for REST and Kafka, and keeps the outcome history of an order | Differs from the default `processed_message`; the reason is written in section 4 |
| Snapshots in JSONB (`guest`, `stay_snapshot`, `discount`) | History stays correct after renames or profile edits; same names as the contract | Cannot be queried by field without a migration |
| `stay_snapshot` from PP's `Booking` response | Names come from the owner of the data, not from the browser | Empty until PP accepts; the checkout page shows the search result meanwhile |
| Replicas for Premium and reviews (N3, N4) | Quotes and the booking list work when premium-service or review-service is down, and services talk only through Kafka (BE-U02, B4) | A Premium bought a second ago may not be in the replica yet; the quote then has no discount |
| Escrow only at Ultimo (K47) | One payment flow to design and demonstrate. The lecturer answered thread 5 on 25/11: "Escrow payment indeed replaces the Medium payment in Milestone 2. For Milestone 1, escrow remains an optional payment scheme." | If K47 is reopened, add `payment.payout_receiver JSONB NULL` and write `DIRECT`; the enums already hold every value |
| Not sharded | Simple; every query reads one customer or one order | Revisit only if order volume grows; section 3 gives the shard key |

### 8.3 Booking groups (CP-BOOK-S02b, decision B9)

"Today" is the local date in the branch time zone, read from `stay_snapshot` (`branch.city.timeZone`). The final booking date is `check_out` (B9).

| Group in the UI | Query on `customer_order` of the customer |
|---|---|
| Pending and Active | `status IN ('PAID', 'PENDING_APPROVAL', 'CANCELLATION_REQUESTED') OR (status = 'CONFIRMED' AND today <= check_out)` |
| Not Reviewed | `status = 'CONFIRMED' AND today > check_out` and no `reviewed_provider_replica` row for `(customer_id, provider_id)` |
| Past | `status = 'CONFIRMED' AND today > check_out` and a `reviewed_provider_replica` row exists |
| Cancelled (separate tab) | `status IN ('CANCELLED', 'REJECTED')` |

A booking that is still waiting for PP (`PAID`, `PENDING_APPROVAL`, `CANCELLATION_REQUESTED`) stays in Pending and Active whatever the date. A receptionist may not decide before `check_out`; such a booking is neither active nor past, and it must not disappear from the list. With this rule every order after payment falls in exactly one group.

`PAYMENT_PENDING` and `PAYMENT_FAILED` orders are not bookings and are shown only on the checkout page. The index `(customer_id, check_out)` serves every group.

## 9. Open points for Staging

| # | Point | Who confirms |
|---|---|---|
| 1 | `room_squad_code`, `pms_booking_id`, `PARTNER_COLLECTED`, `OUTCOME_UNKNOWN`, the outcome `CREATE_RESOLVED` with its results `CREATED` and `FAILED` and their `failureCode` (K81, K83, K88) and the `pms.booking.*` topic names are provisional | Dat in the PMS contract (T66), with Squad 10 |
| 2 | `membership_replica` drops old events by `changedAt`. Closed on 29/11: in the post-merge review of PR #100 (27/11), the owner of T09 and T10 confirmed that `reason` and `changedAt` are in the payload of `cp.membership.changed` (PR #107), with `changedAt` taken from the commit time of the membership row. The column keeps the name `source_changed_at` (TIMESTAMPTZ), in the role of the conventions' `source_version` (section 2.6) | Owner of T09 and T10 |
| 3 | Payload of `cp.order.confirmed` and `cp.order.cancelled` follows the proposal in T25. Closed on 29/11: section 4 lists the same fields as T25 section 4 and T03 section 6 (PR #106), including `status` of `cp.order.cancelled`, which T25 added in PR #134 | Dat in the container description (T03), Lam (T25) |
| 4 | The identity-service stub is `customer_account`, the name T15 posted on #16 on 29/11. Closed on 02/12: #127 is merged, and T15's ERD on `main` names the table `customer_account` with PK `customer_id UUID`, as this stub does (T05 cross-check, note 17 section 12) | Owner of T15 |
| 5 | The Provider Portal stubs use the table names of PP's D04 data model on 24/11 | Lead, when PP renames a table |
| 6 | PP's stub for CP's order was named `order`; the real name `customer_order` was sent to PP on #6 on 29/11. Closed on 02/12: PP's Booking ERD and all-services ERD on PP `main` name the stub `customer_order` (PP #103), and the squad file labels it `ref only - CP Order` (T05 cross-check, note 17 section 12) | Team 17, in the squad data model (T05) |
| 7 | Thread 5 answer (25/11) and K47: the Decisions Log still lists thread 5 as unanswered | Lead |

## 🔗 Liên kết kiến thức
- [[technical-documents/sdd/04-data-model-conventions|Data model conventions of the squad]]
- [[technical-documents/sdd/01-review-service-data-model|Review service data model (T34), source of cp.review.*]]
- [[technical-documents/sdd/05-premium-service-data-model|Premium service data model (T09), source of cp.membership.changed]]
- [[design-rationales/01-decisions-log|Decisions Log (K36, K47, K48, K63, K67, K81 to K85)]]
- [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|Bounded-context proposal (N2 to N4)]]
