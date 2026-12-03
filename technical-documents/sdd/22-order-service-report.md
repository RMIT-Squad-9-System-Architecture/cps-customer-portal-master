---
tags: [sdd, report, order-service, milestone-1, pps]
aliases: [Order Service Report Section, T06]
status: in-review
source: "T06 (#7); M1-D01, M1-P02; K36, K41, K63, K67"
---
# Order Service: report section (T06)

> [!abstract] Scope
> The order-service section of the Milestone 1 report: checkout and booking. It gives the service's responsibility and main entities (M1-D01), then traces the checkout and booking of a Squad 9 room across the frontend, the API Gateway, Order Service, the Order Database, PayPal and the Provider Portal (M1-P02). Two shorter workflows follow: a Squad 10 room booked through the PMS (K36, K63), and the booking list with a cancellation. Each workflow names the patterns it applies (K41). Every name in the text is taken from a diagram or the data model; section 2 shows where.

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Issue: cps-customer-portal-master#7 · Sources: [[technical-documents/sdd/09-order-service-data-model|T02]] · [[technical-documents/sdd/10-order-service-container|T03]] · [[technical-documents/c4/01-container-backend|T27]] · [[technical-documents/c4/03-component-order-service|T04]] · [[technical-documents/c4/02-container-frontend|T17]]

## Contents
1. Report text (responsibility, entities, feature coverage, three workflows)
2. Name check (DoD test)
3. Patterns and where they appear
4. Open points

## 1. Report text

### 1.1 Responsibility

Order Service owns the customer's side of a booking (CP SRS 2.7): the price quote, the checkout, the payment and the status of the booking until the stay. It asks the Provider Portal that owns the room for a binding quote, checks the checkout, and takes the payment through PayPal into the platform account before it sends the booking request; for a Squad 9 room that money is held in escrow. It then records every outcome the Provider Portal reports, from the receptionist's approval or cancellation to the escrow release on the check-in day, and reports confirmed and cancelled bookings to Notification Service. A room of the partner squad, Squad 10, is booked with the same steps through the shared PMS. Order Service does not hold rooms or approve bookings: the Provider Portal does, and it also releases or refunds the escrow. Order Service refunds only its own capture, when a paid booking is rejected. It does not own Premium plans or reviews either; it keeps local copies of the customer's plan, for the Premium discount in the quote, and of the providers the customer has reviewed, for the booking list. On the backend container diagram it is one box, "Quotes and books rooms through PP or the PMS, escrow payment, booking outcomes", with its own Order Database.

### 1.2 Main entities and relationships

The entities are drawn in the order-service data model ("[Data Model - Crow's Foot ERD] Customer Portal - Order Service"). They sit in one PostgreSQL database, the Order Database (`order_db`), which is not sharded: orders are not the Primary Resource, and every query reads one customer or one order.

| Entity | What it holds | Relationships |
|---|---|---|
| `quote_snapshot` | The binding price a Provider Portal quoted for one room, dates and quantity, with the Premium discount if any; expires after 15 minutes and holds no room. `room_squad_code` says whether the room is Squad 9's or Squad 10's | Paid by an order through `customer_order.quote_id`; refers to the room and the customer by ID |
| `customer_order` | One checkout: status, adults and children, the guest's details and the stay as they were at booking time | Refers to one quote; refers to the customer (identity-service) and to the Provider Portal's provider and booking by ID; `booking_id` and `pms_booking_id` are set once the provider accepts |
| `payment` | The customer's PayPal payment: mode (`ESCROW` for a Squad 9 room, `PARTNER_COLLECTED` for a Squad 10 room), PayPal order, authorization and capture, and Order Service's own refund | Exactly one per order |
| `funds_movement` | Money the Provider Portal moves for a Squad 9 booking: the escrow release on the check-in day, or the escrow refund after a cancellation | At most one row per order and kind of movement |
| `booking_outcome` | Every outcome applied to an order: confirmation, cancellation, funds update | Many per order; the key `outcome_id` makes each outcome apply once |
| `membership_replica` | Copy of the customer's Premium plan, filled from `cp.membership.changed` | One per customer; read when a quote is requested |
| `reviewed_provider_replica` | Copy of "this customer has reviewed this provider", filled from `cp.review.created` and `cp.review.archived` | One per customer and provider; splits the booking list |
| `outbox_message`, `processed_message` | Messages waiting for Kafka, written with the business change; Kafka messages already handled | Common tables of every CP service |

### 1.3 Feature coverage

| Requirement | Where it is covered |
|---|---|
| CP-BOOK-S01 booking with customer and membership details | Workflow 1.4, steps 3 and 4; `customer_order.guest`, `quote_snapshot.membership_tier` |
| CP-BOOK-S02a quantity at most adults plus children; rooms held while pending | Workflow 1.4, steps 4 and 6; `CHECK (quantity <= adults + children)`, `PENDING_APPROVAL` |
| CP-BOOK-S02b booking groups: Pending and Active, Not Reviewed, Past | Workflow 1.6, step 1; `reviewed_provider_replica` |
| CP-MONEY-M01 sandbox payment, exact error, booking sent only after payment | Workflow 1.4, step 5; `payment.failure_message` |
| CP-MONEY-M02b, CP-MONEY-U02 cancellation shown in real time; pending distinct from final | Workflow 1.6, step 3; `cp.order.cancelled`; `PAID` and `PENDING_APPROVAL` are pending, `CONFIRMED` is final |
| CP-MONEY-M03, CP-MONEY-U03 customer cancellation, refund by the beneficiary | Workflow 1.6, step 2; `funds_movement` `ESCROW_REFUND` |
| CP-MONEY-U01 booking through Kafka | Workflow 1.4, steps 3, 6 and 7 |
| CP-MONEY-U04 escrow: authorize, capture, release, payout, refund (bonus in M1) | Workflow 1.4, steps 5 and 8; workflow 1.6, step 2 |
| BE-U09 booking a room of the other squad through the PMS | Workflow 1.5 |

### 1.4 Workflow: checkout and booking of a Squad 9 room

Step 1 follows "Container Diagram: Frontend (Headless)". Steps 2 to 8 follow "Container Diagram: Backend (Microservices)", "Component Diagram: Order Service (Microservices)" and the order-service data model.

1. The customer has found a room through Search Components and chooses dates and a number of rooms. Page renders Booking Components; Browser Router asks Security, which reads the signed-in session in State Management. Booking Components ask for a quote through HttpUtil, which sends `POST /api/order/quotes` to the Backend (Make API Calls, REST over HTTPS). The browser adds the HttpOnly session cookie, and HttpUtil adds the CSRF header.
2. The API Gateway checks the JWE token, the Token Revocation Store and the CSRF header, looks up a healthy Order Service instance in Service Discovery, and routes `/api/order/**` to it. Inside Order Service, Order Security Filter checks the token again and requires the CUSTOMER role; Order Dispatcher routes the path to Checkout Controller, which calls Internal Interface, implemented by Booking Service.
3. Booking Service reads the customer's plan from `membership_replica` through Order Repository and starts the quote in Booking Saga. Booking Saga calls Partner Requester, which sends `rs.booking.quote.request` with the plan to the Provider Portal and matches `rs.booking.quote.response` by `correlationId`. Booking Saga saves the quote, with its Premium discount, in `quote_snapshot`.
4. The customer confirms the guest's details, prefilled from the profile, and the numbers of adults and children. Booking Components send `POST /api/order/orders`. Booking Service checks that the quote belongs to the customer and has not expired, and that the quantity is not more than adults plus children, then saves `customer_order` as `PAYMENT_PENDING` and its `payment`. Booking Components redirect the browser to PayPal, where the customer approves the payment.
5. PayPal sends the browser back, and Booking Components call `POST /api/order/orders/{orderId}/capture`. Booking Saga authorizes and captures the payment through PayPal Client, which on the backend container diagram is the arrow "Authorizes, captures and refunds booking payments" to PayPal. The payment becomes `CAPTURED_HELD`, held in the platform account as escrow. In the same transaction Booking Saga sets the order to `PAID` and saves `rs.booking.create.request` through Outbox Repository. If PayPal declines, the order becomes `PAYMENT_FAILED`, the customer sees PayPal's exact reason from `payment.failure_message`, and nothing is sent to the Provider Portal.
6. Outbox Relay loads the message and sends `rs.booking.create.request`, keyed by `orderId`, to the Provider Portal. The Provider Portal checks the rooms again and holds them pending approval. Its answer arrives on `rs.booking.create.response`; Partner Listener calls Partner Interface, and Booking Saga saves `booking_id` and the stay and sets `PENDING_APPROVAL`. If the last room went while the customer was paying, the answer is `NOT_ENOUGH_ROOMS`: Booking Saga sets `REJECTED` and refunds its capture through PayPal Client.
7. When the receptionist approves, the Provider Portal sends `BOOKING_CONFIRMED` on `rs.booking.outcome`. Booking Saga applies it once, by `outcome_id` in `booking_outcome`, sets `CONFIRMED`, and saves `cp.order.confirmed` through Outbox Repository. Outbox Relay publishes it to Notification Service, which emails the customer through the Email Provider.
8. On the check-in day, in the branch's time zone, the Provider Portal releases the escrow to the provider and reports `FUNDS_UPDATED` with `ESCROW_RELEASE`, which Booking Saga records in `funds_movement`. If a `BOOKING_CONFIRMED` is overdue, Booking Saga reads the booking's status from the Provider Portal through Booking Status Client (`GET {PP}/bookings/{bookingId}`, REST over HTTPS).

Patterns. The frontend keeps the lecturer's layered style: Booking Components never build a request themselves and call the backend only through HttpUtil. The API Gateway pattern and the Service Discovery pattern give one entry point and a healthy instance. Inside Order Service, the controllers and listeners depend on Internal Interface and Partner Interface, not on Booking Service and Booking Saga, which is dependency inversion in a layered design. Partner Requester applies request and reply over Kafka, matched by correlation ID. Booking Saga applies the Saga pattern: it pays first and then books, and its compensating step is the refund after a rejection. The Transactional Outbox pattern commits the payment and the booking request together, so a broker that is down at that moment delays the request but never loses it. `orderId` is the idempotency key of the booking request and `outcome_id` the key of each outcome, so a resend or a repeated outcome has no second effect. `membership_replica` is event-carried state transfer: the quote gets the Premium tier without a call to Premium Service. PayPal Client and Booking Status Client are gateway clients that hide the PayPal and Provider Portal REST APIs behind one component each.

### 1.5 Workflow: booking a Squad 10 room through the PMS

Order Service books a room of the partner squad with the same components as in 1.4. Only the topics, the payment mode and the party that refunds change. This workflow follows the PMS arrows of "Container Diagram: Backend (Microservices)" and "Component Diagram: Order Service (Microservices)". The `pms.*` names come from the booking part of the PMS contract, merged on 2 December as draft 0.1, and stay proposed until Squad 10 approves it.

1. The customer picks a city of the partner squad, and Search Service finds its rooms through the PMS. For the quote, Booking Saga sees `room_squad_code` `SQUAD-10` and has Partner Requester send `pms.booking.quote.request` to the PMS. The quote carries no Premium discount, because the PMS has none.
2. Checkout and payment run as in 1.4, steps 4 and 5, but the payment mode is `PARTNER_COLLECTED`: Order Service captures the money into Squad 9's platform account and keeps it there (`CAPTURED`), with no escrow.
3. Outbox Relay sends `pms.booking.create.request` to the PMS, which relays it to Squad 10's Provider Portal. The answer arrives on `pms.booking.create.response`, and the order becomes `PENDING_APPROVAL`. If Squad 10's Provider Portal does not answer within 7 seconds, the PMS answers `OUTCOME_UNKNOWN`: Booking Saga keeps the order `PAID` and neither resends nor refunds. Every create ends with one `CREATE_RESOLVED` outcome on `pms.booking.outcome`, `CREATED` or `FAILED`, and Booking Saga applies the first definitive result, from the answer or the outcome; `OUTCOME_UNKNOWN` is not one.
4. Squad 10's receptionist approves, and the PMS sends `BOOKING_CONFIRMED` on `pms.booking.outcome`; the order becomes `CONFIRMED` and the email goes out as in 1.4, step 7.
5. If Squad 10 rejects or cancels the booking, or the result is `FAILED`, Booking Saga refunds the payment through PayPal Client itself, because Squad 10 holds no escrow. A cancellation response, `BOOKING_CANCELLED` and `CREATE_RESOLVED` with `FAILED` can all arrive for the same order: Booking Saga refunds on the first message that ends the order and keeps that terminal state, so it issues at most one refund per order. There is no status lookup through the PMS, so Booking Status Client is not used; Order Service waits for `pms.booking.outcome`. Squad 10's provider is paid by the two squads outside the system.

Patterns. The same Saga, Transactional Outbox and request and reply over Kafka as in 1.4. Booking Saga routes each message by the content of the quote, `room_squad_code` (a content-based router), so one `partner/` group of components serves the Provider Portal and the PMS. Applying the first of the create answer and `CREATE_RESOLVED` and ignoring the other is the idempotent consumer pattern again, and so is the one refund per order in step 5: a later message finds the order already `CANCELLED` or `REJECTED` and changes neither the status nor the payment.

### 1.6 Workflow: booking list and cancellation

1. On the Bookings page, Booking Components call `GET /api/order/orders`; Order Dispatcher routes it to Booking Controller, and Booking Service reads the customer's orders through Order Repository. Booking Service splits them with `customer_order.status`, `check_out` and `reviewed_provider_replica`: Pending and Active (`PAID`, `PENDING_APPROVAL`, `CANCELLATION_REQUESTED`, or `CONFIRMED` until check-out), Not Reviewed and Past (`CONFIRMED` after check-out, without and with a review), and Cancelled (separate tab) for `CANCELLED` and `REJECTED` orders (CP-BOOK-S02b).
2. The customer cancels a booking before its check-in day: Booking Components call `POST /api/order/orders/{orderId}/cancellation`. Booking Saga sets `CANCELLATION_REQUESTED` and saves `rs.booking.cancel.request` through Outbox Repository; Outbox Relay sends it. The Provider Portal cancels the booking and refunds the escrow, and reports the result on `rs.booking.cancel.response` and `rs.booking.outcome`, where the refund arrives as `ESCROW_REFUND` in `funds_movement`. For a Squad 10 room Booking Saga saves `pms.booking.cancel.request` instead; the result arrives on `pms.booking.cancel.response` or `pms.booking.outcome`, and Booking Saga refunds its own capture through PayPal Client, at most once, as in 1.5, step 5.
3. A cancellation by the receptionist arrives as `BOOKING_CANCELLED` on `rs.booking.outcome`. Booking Saga sets `CANCELLED` and saves `cp.order.cancelled`; Notification Service pushes it over the WebSocket that Notification Components opened, so the customer sees it at once (CP-MONEY-M02b).

Patterns. The booking list reads only local tables: the review copy (`reviewed_provider_replica`) is event-carried state transfer, so the list works while Review Service is down. The cancellation uses the Transactional Outbox, and the receptionist's cancellation reaches the browser through publish and subscribe on `cp.order.cancelled`.

## 2. Name check (DoD test)

Every name used in section 1 and where it appears.

| Name | Where it appears |
|---|---|
| Search Components, Booking Components, Notification Components, Page, Browser Router, Security, State Management, HttpUtil, Backend, PayPal; Make API Calls (REST over HTTPS); "Redirects the browser to approve payments" | T17 frontend container diagram (merged in #145) |
| API Gateway, Service Discovery, Token Revocation Store, Order Service, Order Database, Search Service, Notification Service, Email Provider, Provider Portal, PMS, PayPal; "Authorizes, captures and refunds booking payments"; Routes `/api/order/**` | T27 boxes and arrows |
| Order Security Filter, Order Dispatcher, Checkout Controller, Booking Controller, Internal Interface, Partner Interface, Partner Requester, Partner Listener, Booking Status Client, PayPal Client, Booking Service, Booking Saga, Order Repository, Outbox Repository, Outbox Relay; `partner/` | T04 component diagram (merged in #142) |
| `rs.booking.quote.request` and `.response`, `rs.booking.create.request` and `.response`, `rs.booking.cancel.request` and `.response`, `rs.booking.outcome`, `cp.order.confirmed`, `cp.order.cancelled`, `cp.membership.changed`, `cp.review.created`, `cp.review.archived` | T27 and T04 arrow labels; T02 section 4; the `rs.booking.*` topics also in contract `02-kafka-topics.md` |
| `pms.booking.quote.request`, `pms.booking.create.request` and `.response`, `pms.booking.cancel.request` and `.response`, `pms.booking.outcome` | T27 and T04 PMS arrows (provisional, T66) |
| `quote_snapshot`, `customer_order`, `payment`, `funds_movement`, `booking_outcome`, `membership_replica`, `reviewed_provider_replica`, `outbox_message`, `processed_message`, and the columns `quote_id`, `room_squad_code`, `membership_tier`, `booking_id`, `pms_booking_id`, `check_out`, `failure_message`, `outcome_id` | T02 ERD and section 2 |
| `PAYMENT_PENDING`, `PAYMENT_FAILED`, `PAID`, `PENDING_APPROVAL`, `CONFIRMED`, `CANCELLATION_REQUESTED`, `CANCELLED`, `REJECTED`; `CAPTURED_HELD`, `CAPTURED`; `ESCROW`, `PARTNER_COLLECTED`; `ESCROW_RELEASE`, `ESCROW_REFUND` | T02 enums (section 2) and state machines (section 8.1) |
| `NOT_ENOUGH_ROOMS`, `BOOKING_CONFIRMED`, `BOOKING_CANCELLED`, `FUNDS_UPDATED` | Contract 1.0.0 (`pp-provided/02-booking-payment.md`, `cp-provided/02-booking-outcomes.md`); T02 `booking_outcome.type` |
| `OUTCOME_UNKNOWN`, `CREATE_RESOLVED`, `CREATED`, `FAILED` | T02 section 8.1 (`CREATE_RESOLVED` merged in #146); PMS contract part 2 (T66, `pms-master` PR #6) |
| `POST /api/order/quotes`, `POST /api/order/orders`, `POST /api/order/orders/{orderId}/capture`, `GET /api/order/orders`, `POST /api/order/orders/{orderId}/cancellation` | T03 section 5; T04 Dispatcher labels |
| `GET {PP}/bookings/{bookingId}` | Contract PP-API-09; T04 Booking Status Client arrow |
| Pending and Active, Not Reviewed, Past, Cancelled (separate tab) | CP-BOOK-S02b; T02 section 8.3 |
| HttpOnly session cookie, CSRF header | T17 HttpUtil description; K68 |

## 3. Patterns and where they appear

| Pattern | Workflow | Diagram or model |
|---|---|---|
| Layered frontend with one REST helper | 1.4, step 1 | T17 (Booking Components → HttpUtil → Backend) |
| API Gateway, Service Discovery | 1.4, step 2 | T27 |
| Layered backend with dependency inversion | 1.4, steps 2 and 6 | T04 (controllers → Internal Interface; Partner Listener → Partner Interface) |
| Request and reply over Kafka with correlation ID | 1.4, step 3; 1.5, step 1 | T04 Partner Requester; T27 Kafka arrows |
| Saga with a compensating refund | 1.4, steps 5 and 6; 1.5, step 5; 1.6, step 2 | T04 Booking Saga and PayPal Client; T02 state machines |
| Transactional Outbox | 1.4, steps 5 to 7; 1.6, step 2 | T04 Outbox Repository and Outbox Relay; T02 `outbox_message`; T27 Order Database |
| Idempotency key and idempotent consumer | 1.4, steps 6 and 7; 1.5, steps 3 and 5 | T02 `customer_order.order_id`, `booking_outcome.outcome_id`, `processed_message` |
| Event-carried state transfer | 1.4, step 3; 1.6, step 1 | T02 `membership_replica`, `reviewed_provider_replica`; T27 `cp.membership.changed`, `cp.review.*` |
| Gateway client | 1.4, steps 5 and 8 | T04 PayPal Client, Booking Status Client |
| Content-based router | 1.5, step 1 | T04 one `partner/` group for PP and PMS; T02 `room_squad_code` |
| Publish and subscribe | 1.4, step 7; 1.6, step 3 | T27 `cp.order.confirmed`, `cp.order.cancelled` |
| Database per Service | All | T27 Order Database, reached only by Order Service |

## 4. Open points

| # | Point | Owner | Action |
|---|---|---|---|
| 1 | Component names come from T04, which is in review (#142) | Dat, reviewer Bach | Closed on 1/12: T04 merged in #142 with no component renamed, and every T04 name in section 2 and section 3 is on the merged diagram |
| 2 | Frontend names come from T17, which is in review (#145) | Quân (T17) | Closed on 1/12: T17 merged in #145, and every T17 name in 1.4 step 1 and section 2 is on the merged diagram (Bach's review on #148) |
| 3 | `pms.*` topics, `PARTNER_COLLECTED`, `OUTCOME_UNKNOWN` and `CREATE_RESOLVED` are provisional | Dat (T66), with Squad 10 | Recheck 1.5 when the PMS contract is merged |
| 4 | Customer endpoint paths are proposed in T03 section 5, not yet agreed with the frontend | Dat, Quân | Recheck the paths in 1.4 and 1.6 when the frontend calls are fixed (T03 open point 1) |
| 5 | Contract 1.0.0 is not merged (contract PR #3) | Lam (T24) | Closed on 1/12: contract 1.0.0 merged in contract PR #3 (d290c63). The seven `rs.booking.*` topics, `NOT_ENOUGH_ROOMS`, `BOOKING_CONFIRMED`, `BOOKING_CANCELLED`, `FUNDS_UPDATED`, `ESCROW_RELEASE`, `ESCROW_REFUND` and PP-API-09 `GET {PP}/bookings/{bookingId}` in section 2 are on the contract's `main`. The `cp.*` topics are internal and stay out of the contract (conventions 8.1); the `pms.*` names stay with open point 3 |
| 6 | `CREATE_RESOLVED` (1.5, steps 3 and 5) is in T02 only through PR #146 | Dat (T02) | Closed on 30/11: #146 merged, and T02 section 8.1 on `main` names `CREATE_RESOLVED` and the one refund per order |

## 🔗 Liên kết kiến thức
- [[technical-documents/sdd/09-order-service-data-model|Order service data model (T02)]]
- [[technical-documents/sdd/10-order-service-container|Order service container (T03)]]
- [[technical-documents/c4/01-container-backend|Backend container diagram (T27)]]
- [[technical-documents/sdd/16-review-service-report|Review service report section (T39), the model for this note]]
- [[technical-documents/c4/08-sequence-checkout-booking|Sequence diagram: checkout and booking]]
- [[design-rationales/01-decisions-log|Decisions Log (K36, K41, K47, K48, K63, K67, K81, K83, K88)]]
