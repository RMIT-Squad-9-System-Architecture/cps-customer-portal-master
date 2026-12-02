---
tags: [sdd, container, order-service, milestone-1, pps]
aliases: [Order Service Container, T03]
status: draft
---
# 📦 Order Service — Container Description (T03)

> [!abstract] Summary
> Input for the backend container diagram (T27). order-service owns the customer side of checkout, booking and payment (CP SRS 2.7). It requests quotes, captures payments through PayPal, coordinates bookings and cancellations with PP or the PMS, records outcomes and publishes notification events. It owns one unsharded PostgreSQL database and reads local membership and review replicas. The target is Ultimo. Data model: [[technical-documents/sdd/09-order-service-data-model|T02]].

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Issue: cps-customer-portal-master#4 · Diagram that uses this note: T27 (#28)

## Contents
1. Box on the backend container diagram
2. Responsibility
3. Technology and data stores
4. Instances
5. HTTP endpoints and token checks
6. Kafka topics
7. Connections to PP and external systems
8. Behaviour per integration level
9. Relationships for the container diagram
10. Open points
11. Consistency check

## 1. Box on the backend container diagram

```text
Order Service
[Container: Spring Boot]

Quotes and books rooms through PP or the PMS, escrow payment, booking outcomes
```

The label and description follow the T27 draft. Draw the Security Filter only in T04, not as a separate container. No instance count is fixed for Order Service.

## 2. Responsibility

1. Request a quote from the owning PP, directly or through PMS, using the local membership replica for eligible Squad 9 discounts (N3; PP-API-06). Keep the quote for 15 minutes; it does not reserve inventory.
2. Validate checkout, including quantity <= adults + children and quote ownership/expiry. Store the guest and stay snapshots (N2; CP-BOOK-S01, CP-BOOK-S02a).
3. Own booking payments, authorize and capture through PayPal before sending the booking request; use escrow for Squad 9 rooms (K47, K67). Refund its own capture on definitive create rejection. A retryable error or unknown outcome is not definitive rejection. Capture only while the quote is valid, and fail a checkout that the customer did not finish on PayPal (section 5).
4. Coordinate booking and cancellation with PP (PP-API-07/08); record authoritative booking and funds outcomes (CP-API-04). PP releases or refunds local escrow according to K48. Under the proposed partner plan CP collects and refunds partner payments itself (K63, T66).
5. Serve the customer's booking list and status, using the reviewed-provider replica (N4; CP-BOOK-S02b), and recover missed local outcomes via PP-API-09.
6. Publish booking confirmation and cancellation events to notification-service (CP-MONEY-S01, CP-MONEY-M02b).

| Does not | Owner |
|---|---|
| Own room inventory, reservations or receptionist approval | Provider Portal |
| Own local escrow release or PP-managed cancellation refunds | Provider Portal |
| Own customer profiles, token issue or revocation writes | identity-service |
| Own membership or reviews | premium-service / review-service |
| Send emails or open browser WebSockets | notification-service |
| Own search or PMS listing data | search-service / PMS |

## 3. Technology and data stores

| Item | Choice |
|---|---|
| Runtime | Spring Boot 3, Java 21, Spring Web, Spring Security, Spring Data JPA, Spring Kafka, Flyway (same stack as T10; confirm with T26 if changed) |
| Payment client | Shared `payment-client` library (R2-A), PayPal sandbox Orders v2 / relevant capture and refund APIs over HTTPS |
| Database | `Order Database [Container: PostgreSQL Database]`, `order_db`, own connection string. Contains `quote_snapshot`, `customer_order`, `payment`, `funds_movement`, `booking_outcome`, `membership_replica`, `reviewed_provider_replica`, `outbox_message`, `processed_message` (T02). No sharding: orders are not the Primary Resource (BE-M07) |
| Own cache | None: fresh quotes, local replicas and indexed booking-list reads (T02 section 5) |
| Token revocation | `Token Revocation Store [Container: Redis]`, owned by identity-service; Order Service reads it only (K59) |
| Discovery | `Service Discovery [Container: Eureka]`, authenticated registration and heartbeats (BE-U06) |

## 4. Instances

No fixed count is stated for Order Service. Follow T27 and MI-5: one container box, no instance count. The API Gateway resolves a healthy instance through Eureka. If multiple instances are introduced, agree reply routing for outstanding correlation IDs and outbox publishing coordination in T04 before claiming redundant processing.

## 5. HTTP endpoints and token checks

Gateway route: `/api/order/**` (K58). The following customer endpoints are proposed for confirmation with the frontend and gateway owners (T26 and checkout/booking-list owners); they are not the PP partner contract.

| Method | Path | Who | Purpose |
|---|---|---|---|
| POST | `/api/order/quotes` | Customer | Request and store a quote |
| POST | `/api/order/orders` | Customer | Validate checkout, create order and payment, initiate PayPal approval |
| POST | `/api/order/orders/{orderId}/capture` | Customer | Complete authorization/capture after PayPal approval and start booking coordination |
| GET | `/api/order/orders` | Customer | List owned bookings with the T02 section 8.3 grouping rules |
| GET | `/api/order/orders/{orderId}` | Customer | Read owned order, booking and payment/funds status |
| POST | `/api/order/orders/{orderId}/cancellation` | Customer | Request cancellation of an eligible owned booking |

| Step | Who | Check |
|---|---|---|
| 1 | API Gateway | Read the access JWE from its HttpOnly cookie, decrypt/validate, check expiry and revocation; check CSRF token for state-changing requests per K68, then route |
| 2 | Order Security Filter | Validate JWE and revocation again (O2, K32); obtain `accountId` and `role`; require CUSTOMER for customer routes |
| 3 | Order logic | Verify quote/order belongs to the authenticated customer; never trust a customer ID supplied by the browser as proof of ownership; enforce quote expiry, quantity and cancellation rules |

At Simplex/Medium only, the partner callback `POST {CP}/booking-outcomes` (CP-API-04) enters via the separate `/api/v1/partner` gateway route with partner authentication at Medium. It is not a customer endpoint. At Ultimo `rs.booking.outcome` replaces this callback.

**Checkout that is never paid.** When the customer cancels on PayPal, PayPal sends the browser back through the cancel link, and nothing calls Order Service. A customer who closes the tab on PayPal never comes back at all. Three rules end such an order:
1. The checkout page says that nothing was charged and offers Try again (T47 section 1, callout 12). Try again, like any new checkout with the same quote while it is valid, sends `POST /api/order/orders`, which first ends every earlier `PAYMENT_PENDING` order of that quote, as described below, and creates the new order in the same transaction. A later `/capture` of an ended order is refused because the order is no longer `PAYMENT_PENDING`, and CP never authorized it, so nothing is taken. If the quote has an earlier order that is not `PAYMENT_FAILED` and cannot be ended, because it is paid or PayPal has already authorized its payment, the new order is refused with `409 QUOTE_IN_USE`. A quote is therefore paid at most once.
2. `POST /api/order/orders/{orderId}/capture` refuses an order whose quote has expired with `409 QUOTE_EXPIRED`, before it calls PayPal. PP would reject the booking with `QUOTE_EXPIRED` anyway, because PP accepts only a quote that expires after `captured_at` (T02 section 2.3), so authorizing would take money only to refund it (K67). The page shows the expired price (T47 section 1, callout 7).
3. A scheduled job runs every 5 minutes. It ends, as described below, every `PAYMENT_PENDING` order whose payment is still `CREATED` and whose quote expired more than 5 minutes ago: the customer closed the tab on PayPal or did not try again. After rule 2 no capture can start once the quote has expired, and the 5 minutes leave time for a capture that started just before. The job sends nothing to PP.

Rules 1 and 3 end an order in the same way. A payment that is still `CREATED` in `order_db` does not prove that nothing happened at PayPal, because `/capture` calls PayPal before it writes the result (T06 section 1.4, step 5), and Order Service may stop in between. So Order Service first reads the PayPal order by `paypal_order_id`, and ends the order only when its payment is still `CREATED` and PayPal shows no authorization and no capture. It then sets the order to `PAYMENT_FAILED` and the payment to `FAILED` with `failure_code` `NOT_APPROVED`, in one transaction with the `customer_order.version` check (T02 section 8.1). Any other order is left for open point 6. `NOT_APPROVED` means that the customer did not finish the payment on PayPal: they cancelled, closed the tab, or approved and left before the return page loaded. In each case CP never authorized, so nothing was taken. A capture that is already running when the order is ended records `AUTHORIZED` with the same `version` check before it captures. That check fails, so the capture voids its authorization at PayPal and stops.

## 6. Kafka topics

| Direction | Topic | Key | Payload | Created by | Purpose |
|---|---|---|---|---|---|
| Publishes directly | `rs.booking.quote.request` | `roomId` | `QuoteRequest` | PP | Request local quote |
| Consumes | `rs.booking.quote.response` | `roomId` | `Quote` or error | Order Service | Store quote |
| Publishes via outbox | `rs.booking.create.request` | `orderId` | `BookingRequest` | PP | Create reservation after capture |
| Consumes | `rs.booking.create.response` | `orderId` | `Booking` or error | Order Service | Store booking or handle rejection/retry |
| Publishes via outbox | `rs.booking.cancel.request` | `bookingId` | `CancellationRequest` | PP | Request cancellation |
| Consumes | `rs.booking.cancel.response` | `bookingId` | `Booking` or error | Order Service | Update cancellation result |
| Consumes | `rs.booking.outcome` | `bookingId` | `BookingOutcome` | Order Service | Confirmation, cancellation and funds updates; group `cp-order-booking-outcome` |
| Consumes | `cp.membership.changed` | `customerId` | `customerId`, `tier`, `validUntil`, `reason` (`PURCHASED` or `EXPIRED`), `changedAt` (T09 section 4) | Order Service | Update membership replica; ignore an event whose `changedAt` is older than or equal to `membership_replica.source_changed_at` |
| Consumes | `cp.review.created` | `customerId` | `reviewId`, `customerId`, `providerId`, `bookingId` | Order Service | Add reviewed-provider replica |
| Consumes | `cp.review.archived` | `customerId` | `reviewId`, `customerId`, `providerId` | Order Service | Remove archived review reference |
| Publishes via outbox | `cp.order.confirmed` | `orderId` | `orderId`, `bookingId`, `customerId`, `guestEmail`, `provider`, `branch`, `roomId`, `roomName`, `checkIn`, `checkOut`, `quantity`, `adults`, `children`, `total` (`Money`); see notification payloads below | Notification Service | Confirmation email |
| Publishes via outbox | `cp.order.cancelled` | `orderId` | `orderId`, `bookingId`, `customerId`, `status`, `cancelledBy`, `reason`, `funds.movement`, `funds.status`, `funds.amount`; see notification payloads below | Notification Service | Real-time cancellation notice |

### Notification event payloads (T25 / PR #93)

The lead's comment on T03 (#4) requests confirmation of the two events consumed by notification-service. Both use key `orderId`, are published by order-service through the transactional outbox, and are created by notification-service with 3 partitions each (K54). notification-service consumes both in group `cp-notification`. The following is the producer definition; T25 checked these fields against this section on 29/11 (T25 open point 1). The fields for the stay are kept at the payload root, with the same names as `Booking` in `pp-provided/02-booking-payment.md`, not an invented `stay` DTO. `Money`, `BranchRef`, `CityRef` and the enumerations follow `01-shared-types.md`.

**`cp.order.confirmed` — payload** (CP-MONEY-S01)

| Field | Type | Source in T02 / rule |
|---|---|---|
| `orderId`, `bookingId`, `customerId` | string (UUID) | `customer_order.order_id`, `booking_id`, `customer_id`; booking ID is present for a confirmed booking |
| `guestEmail` | string | `customer_order.guest.email`, the confirmed checkout snapshot |
| `provider` | object (`providerId`: UUID string, `name`: string) | `customer_order.stay_snapshot.provider` |
| `branch` | `BranchRef` | `customer_order.stay_snapshot.branch`; includes `city` as `CityRef` |
| `roomId`, `roomName` | UUID string, string | `customer_order.stay_snapshot` |
| `checkIn`, `checkOut` | date strings | `customer_order.check_in`, `check_out` |
| `quantity`, `adults`, `children` | integer | Corresponding `customer_order` columns |
| `total` | `Money` (`currency`: string, `value`: decimal string with 2 places) | `quote_snapshot.total` and `currency` via `customer_order.quote_id`; agrees with payment amount |

Example payload (illustrative, not a Kafka envelope):

```json
{
  "orderId": "4c9e2a7f-3d1b-4f8e-a6c2-9b0d5e1f7a38",
  "bookingId": "2e8b5f1c-6a3d-4b9e-8f7a-1c4d9e2b6a50",
  "customerId": "a8f3c1d7-6e2b-4a9c-b4e1-7d5f2c8a3b62",
  "guestEmail": "guest@example.com",
  "provider": { "providerId": "0b7f4c2e-5d1a-4e8b-9c3f-6a2d8e1b7f40", "name": "Example Hotel" },
  "branch": {
    "branchId": "b1d4f7a2-3c6e-4b9a-8d2f-5e1a7c3b9d06",
    "name": "Example Hotel Riverside",
    "address": "123 Example Road",
    "city": { "cityCode": "VN-DAD", "name": "Da Nang", "countryCode": "VN", "timeZone": "Asia/Ho_Chi_Minh" }
  },
  "roomId": "e6a2d9c4-1f7b-4e3a-8c5d-2b9f0a7e4c16",
  "roomName": "Deluxe Double Room",
  "checkIn": "2026-12-24",
  "checkOut": "2026-12-26",
  "quantity": 1,
  "adults": 2,
  "children": 0,
  "total": { "currency": "USD", "value": "200.00" }
}
```

Publish on the authoritative transition to `CONFIRMED`, not merely on payment capture or the creation of a pending reservation. notification-service creates a `BOOKING_CONFIRMED` email and an `email_delivery` row using `guestEmail`.

**`cp.order.cancelled` — payload** (CP-MONEY-M02b, CP-MONEY-U02)

| Field | Type | Source in T02 / rule |
|---|---|---|
| `orderId`, `bookingId`, `customerId` | string (UUID) | Corresponding `customer_order` identifiers |
| `status` | `BookingStatus`, fixed `CANCELLED` | `customer_order.status`; already in T25: the `BOOKING_CANCELLED` payload in section 6 (`08-notification-service-data-model.md:122`) and the `cp.order.cancelled` topic row in section 4 (line 98) |
| `cancelledBy` | `CancelledBy` | `customer_order.cancelled_by` (`CUSTOMER` or `RECEPTIONIST`) |
| `reason` | string or null | `customer_order.cancellation_reason`; max 500 characters as in `BookingOutcome` |
| `funds.movement` | `FundsMovement` | Cancellation outcome / corresponding `funds_movement.movement` |
| `funds.status` | `FundsStatus` | Cancellation outcome / corresponding `funds_movement.status` |
| `funds.amount` | `Money` or null | Cancellation outcome / corresponding amount and currency; null when movement is `NONE` |

Example payload for a local Ultimo booking (illustrative amount, not a fee/settlement decision):

```json
{
  "orderId": "4c9e2a7f-3d1b-4f8e-a6c2-9b0d5e1f7a38",
  "bookingId": "2e8b5f1c-6a3d-4b9e-8f7a-1c4d9e2b6a50",
  "customerId": "a8f3c1d7-6e2b-4a9c-b4e1-7d5f2c8a3b62",
  "status": "CANCELLED",
  "cancelledBy": "CUSTOMER",
  "reason": "Change of travel plans",
  "funds": {
    "movement": "ESCROW_REFUND",
    "status": "PENDING",
    "amount": { "currency": "USD", "value": "200.00" }
  }
}
```

Publish on the authoritative cancellation transition, not on submission of a cancellation request. `status: CANCELLED` describes the booking; `funds.status: PENDING` describes the refund, not the booking. notification-service creates a `BOOKING_CANCELLED` in-app notification and pushes it over its WebSocket if the customer is online, otherwise retains it in its inbox. Later `FUNDS_UPDATED` outcomes update the order's funds status; do not publish another cancellation merely because a refund status changed. The partner cancellation funds mapping remains subject to T66. Agree deduplication of the business transition if both a cancellation response and a cancellation outcome report the same state. Do not send passport numbers, birthdays or unnecessary guest fields in these notification events.

PMS topics (all provisional under K64/T66):

| Direction | Topic | Payload basis | Key / creator |
|---|---|---|---|
| Publishes directly | `pms.booking.quote.request` | Mirror `QuoteRequest` | Pending T66 |
| Consumes | `pms.booking.quote.response` | Mirror `Quote` | Pending T66 |
| Publishes via outbox | `pms.booking.create.request` | Mirror `BookingRequest`, partner payment exception | Pending T66 |
| Consumes | `pms.booking.create.response` | Mirror `Booking` | Pending T66 |
| Publishes via outbox | `pms.booking.cancel.request` | Mirror `CancellationRequest` | Pending T66 |
| Consumes | `pms.booking.cancel.response` | Mirror `Booking` | Pending T66 |
| Consumes | `pms.booking.outcome` | Mirror `BookingOutcome`, partner payment exception | Pending T66 |

The receiver creates each agreed `rs.*` and `cp.*` topic with three partitions (contract 8.4, K54). The PMS topics sit on Squad 9's broker; the PMS envelope adds `squadCode` (K62), with final names and ownership to be agreed in T66.

Request/response uses the common envelope. Wait 10 seconds per attempt; resend on timeout or retryable error after 2, 4 and 8 seconds with new `messageId`, same `correlationId` and incremented `attempt` (contract 8.3). Use the same `orderId` for booking creation. After the fourth attempt report the failure; do not infer a definitive booking rejection from timeout alone. Recovery for unknown creation outcomes without `bookingId` needs confirmation in T04/contract.

Business changes and their critical outgoing messages are committed together in `outbox_message` (K51); the publisher resumes when Kafka recovers. De-duplicate one-way incoming events using `processed_message`, booking outcomes by `outcomeId` in `booking_outcome`, and responses using correlation and state checks (T02 section 4).

## 7. Connections to PP and external systems

| With | Purpose | Protocol at Ultimo | Earlier levels |
|---|---|---|---|
| PP | Quote, create and cancel | Kafka over SASL, `rs.booking.*` request/response | REST to PP-API-06/07/08 |
| PP | Receive booking outcomes | Kafka over SASL, `rs.booking.outcome` | REST CP-API-04 |
| PP | Repair missed outcome / read funds status | REST over HTTPS, JSON, PP-API-09: `GET {PP}/bookings/{bookingId}?customerId={customerId}` | Same API stays REST at all levels; HTTP allowed at Simplex |
| PMS | Partner quote, booking, cancellation and outcomes | Kafka over SASL, provisional `pms.booking.*` | Partner flow subject to T66; no additional earlier-tier transport assumed |
| PayPal sandbox | Authorize, capture, refund CP payments | REST over HTTPS, JSON, shared payment-client | Simplex simulated; Medium direct payment defined in contract but replaced by selected Ultimo escrow (K47) |
| Premium / Review | Maintain local replicas | Kafka `cp.membership.changed`, `cp.review.created`, `cp.review.archived` | Internal messaging for chosen microservices design |
| Notification | Confirmed/cancelled events | Kafka `cp.order.confirmed`, `cp.order.cancelled` | Notification Service owns browser/email delivery |

Partner REST calls use the agreed partner headers (`X-Partner-Id`, `X-Api-Key`, `X-Request-Id`) and the appropriate gateway base URL. Kafka partner access uses subsystem-specific SASL/SCRAM credentials and topic ACLs. PMS has its own user restricted to `pms.*` (K62). Contract 03-quality-attributes specifies booking REST limit 10 requests/s per partner key at PP, outcome REST limit 30 requests/s at CP, and PP producer quota 5 MiB/s on CP's Kafka broker. No credentials are stored in this note.

## 8. Behaviour per integration level

| Level | Quote / create / cancel | Booking outcomes | Payment |
|---|---|---|---|
| Simplex | REST HTTP; mock PP permitted | REST CP-API-04 | Simulated |
| Medium | REST HTTPS with real PP and partner authentication | REST CP-API-04; Notification Service pushes cancellation to browser in real time | Direct payment and return payout in the contract |
| Ultimo (designed) | Kafka request/response | Kafka `rs.booking.outcome` | Escrow for Squad 9; partner collection proposal K63 |

PP-API-09 remains REST in all levels. The submitted T27 shows Ultimo, not duplicate REST arrows for operations replaced by Kafka. At Ultimo local quotes do not hold inventory, capture precedes booking creation, and CP refunds its own capture after definitive PP rejection (K67). Confirmed local booking funds remain held until the K48 release condition. T66 defines the partner exception. When PMS or a partner is unavailable, report the affected partner operation as unavailable/pending as appropriate, retain critical messages, and avoid treating an unknown result as rejection. The local PP path does not depend on the PMS, although both depend on the shared Squad 9 broker for Kafka operations.

## 9. Relationships for the container diagram

| From | To | Label |
|---|---|---|
| API Gateway | Order Service | Routes `/api/order/**` `[REST, JSON]` |
| Microservices group | Service Discovery | Registers on start-up and sends heartbeats `[REST, JSON]` |
| Microservices group | Token Revocation Store | Checks token revocation |
| Order Service | Order Database | Reads/writes quotes, orders, payments, outcomes, replicas and messaging tables |
| Premium Service | Order Service | Reports membership changes `[Kafka over SASL, cp.membership.changed]` |
| Review Service | Order Service | Reports reviewed and archived reviews `[Kafka over SASL, cp.review.created, cp.review.archived]` |
| Order Service | Notification Service | Reports booking results `[Kafka over SASL, cp.order.confirmed, cp.order.cancelled]` |
| Order Service | Provider Portal | Requests quotes, bookings and cancellations `[Kafka over SASL, rs.booking.quote.request, rs.booking.create.request, rs.booking.cancel.request]` |
| Provider Portal | Order Service | Returns quotes and booking results, sends outcomes `[Kafka over SASL, rs.booking.*.response, rs.booking.outcome]` |
| Order Service | Provider Portal | Reads booking status when an outcome is missing `[REST over HTTPS, JSON]` (PP-API-09) |
| Order Service | PMS | Requests partner quotes, bookings and cancellations `[Kafka over SASL, pms.booking.quote.request, pms.booking.create.request, pms.booking.cancel.request]` (provisional) |
| PMS | Order Service | Returns partner quotes, booking results and outcomes `[Kafka over SASL, pms.booking.*.response, pms.booking.outcome]` (provisional) |
| Order Service | PayPal | Authorizes, captures and refunds booking payments `[REST over HTTPS, JSON]` |

Draw the two group-level infrastructure arrows once in T27. No separate Kafka broker box or Order Cache box. No direct database connection to another service. The partner REST base URL resolves via PP's gateway; PP appears as an external system on this diagram.

## 10. Open points

| # | Point | Proposed handling / owner |
|---|---|---|
| 1 | Customer endpoint names and checkout approval/capture contract | Confirm with frontend and gateway owners; K58 fixes only the route prefix |
| 2 | Membership `changedAt` and `reason` | Closed on 29/11: T09 section 4 and T10 (PR #107) fix `reason` (`PURCHASED` or `EXPIRED`) and `changedAt`, the commit time of the `membership` row (database clock, equal to `membership.updated_at`). Order Service ignores an event whose `changedAt` is older than or equal to `membership_replica.source_changed_at` (T02). Rationale: [[design-rationales/integration-design-rationales/02-internal-event-payloads\|Internal event payloads]] |
| 3 | Notification payload confirmation | Closed on 29/11: T25 open point 1 records that the `cp.order.*` fields match section 6, and T02 section 4 lists the same fields. `status` of `cp.order.cancelled` is in T25 section 4 (topic row) and section 6 (`BOOKING_CANCELLED` payload) |
| 4 | PMS identifiers, keys, creators, payment mode and topics | T66 with Squad 10; K63 is the current squad proposal, not final partner agreement |
| 5 | Gross/net `funds.amount` and fee bearer | PP and CP to agree; T52 evidence does not establish settlement policy |
| 6 | Unknown booking result and payment recovery | PP-API-09 repairs missed outcomes for known booking IDs; agree recovery when create response is lost before bookingId is known and when capture succeeds before local recording (T04/contract) |
| 7 | Partner contract version | Closed on 2/12: contract 1.0.0 merged into `main` as d290c63 (contract PR #3), with the same text as `7fe521c`. The `rs.booking.*` topics and keys of section 6, PP-API-09 with `customerId`, the 500-character `reason`, `CancelledBy`, `FundsMovement`, `FundsStatus`, `Money` and the rule that PP accepts a quote that expires after `captured_at` match `main` |
| 8 | Checkout that is never paid (section 5), proposed on 01/12 after the cross-check of T47 with T48 (#177) | T02 and T09 both fail a payment that the customer abandons, but neither T03 nor T10 said how. premium-service: closed on 02/12 by T10 section 5 (#190), which ends a purchase that is never paid with Try again and a job 3 hours after `created_at`, since it has no quote; T48 open point 2 is closed with it. Still open: T04 does not draw the job yet. Add it next to Booking Saga, as T11 draws premium-service's Expiry Job, or record why not; T10 open point 6 asks the same of T11. Owner: Dat (T04) |

## 11. Consistency check

Desktop document-level check against the snapshot dated 27/11/2026, with CC-03 and CC-07 rechecked against main on 29/11/2026; no implementation or runtime tests are claimed.

| ID | Check | Source | Result |
|---|---|---|---|
| CC-01 | Order Service name/label, gateway route and relationships | T27 draft, K58 | Matches |
| CC-02 | One unsharded `order_db`, no own Redis cache | T02 sections 1, 3, 5 | Matches |
| CC-03 | Membership and review replicas / guest snapshot | N2–N4, T02, T09 section 4, T10, T35 | Matches |
| CC-04 | Booking topic names, directions, keys and DTOs | Contract `02-kafka-topics.md`, `pp-provided/02-booking-payment.md`, `cp-provided/02-booking-outcomes.md` | Matches `rs.*` |
| CC-05 | Double token check and cookie transport | O2, K32, K68 | Matches |
| CC-06 | Payment ownership, capture before create, release at check-in | R2-A, K47, K48, K67, T02 | Matches local design |
| CC-07 | Notification events | Lead comment on #4, T25 sections 4 and 6, T02 sections 2 and 4, Booking / Money / BookingOutcome in contract 1.0.0 | Matches: topic, key, creator, partitions, consumer group and payload fields, including the flat stay fields and `status` of `cp.order.cancelled` (T25 open point 1, T02 section 4) |
| CC-08 | PMS booking and security | K36, K62–K64, T66 | Provisional; partner agreement pending |
| CC-09 | Kafka receiver creates topics; outbox and deduplication | K51, K54, contract 8.3–8.4, T02 section 4 | Matches |
| CC-10 | REST recovery for a known booking | PP-API-09, T02 section 4, T27 draft | Matches; unknown booking ID recovery open |
| CC-11 | Checkout that is never paid | T02 sections 2.3 and 8.1, T47 section 1 callouts 7, 9, 10 and 12, T48 section 1 callout 6, T10 section 5 and CC-13 | Matches. premium-service follows the same rules in T10 section 5; its time limit is the age of the purchase, and it does not read PayPal before it ends one, because it writes `APPROVED` before it calls PayPal |

## 🔗 Liên kết kiến thức
- [[technical-documents/sdd/09-order-service-data-model|Order Service Data Model (T02)]]
- [[technical-documents/sdd/06-premium-service-container|Premium Service Container (T10)]]
- [[technical-documents/sdd/02-review-service-container|Review Service Container (T35)]]
- [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|Bounded-context proposal]]
- [[c4-rules/02-c4-level-rules|C4 level rules]]
- [[design-rationales/01-decisions-log|Decisions Log]]
