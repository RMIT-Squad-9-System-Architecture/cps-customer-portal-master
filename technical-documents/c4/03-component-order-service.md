---
tags: [c4, component, backend, order-service, milestone-1, pps]
aliases: [Order Service Component Diagram, T04]
status: draft
---
# 🧩 Component Diagram: Order Service (Microservices) — T04

> [!abstract] Summary
> One of the two backend component diagrams that ARCH-D02 asks for (K06): the inside of Order Service, drawn in Excalidraw with the lecturer's C4 convention as `c4-rules/` writes it. It zooms into the Order Service box of the backend container diagram (T27) and shows 22 components: the Security Filter and the Dispatcher, two controllers, the Internal API, the `events/` and `partner/` groups inside the External API, Booking Service and Booking Saga, two repositories, the Order Model, PayPal Client and Outbox Relay. The components call each other, the Provider Portal (Kafka, and PP-API-09 over REST), PayPal and, for a Squad 10 room, the PMS through the same `partner/` components (K36). Every container and system that Order Service talks to directly on T27 is drawn, including Review Service and Notification Service (K92). Neighbours keep their T27 box text and show no internals (ARCH-D04). The `pms.*` names are provisional until the PMS contract (T66) is merged.

**Navigation:** ⬆ [[technical-documents/c4/00-index|C4 Architecture]] · Issue: cps-customer-portal-master#5 · Rules: [[c4-rules/02-c4-level-rules|C4 Level Rules]], section 2.2 · Container: [[technical-documents/c4/01-container-backend|T27]] · Order Service: [[technical-documents/sdd/09-order-service-data-model|T02]], [[technical-documents/sdd/10-order-service-container|T03]]

## Contents
1. Diagram
2. Inputs
3. Spec: elements
4. Spec: relationships
5. Feature workflows traced on the diagram (M1-P02)
6. PMS on the partner components (K36, BE-U09)
7. Design choices
8. Checks after drawing
9. Design patterns on the diagram
10. Open points

## 1. Diagram

![[technical-documents/c4/03-component-order-service.excalidraw]]

*Source: `03-component-order-service.excalidraw.md`, exported as `03-component-order-service.excalidraw.svg` for readers outside Obsidian ([SVG](03-component-order-service.excalidraw.svg)). The legend is in the lower left corner. Requirement IDs stay in this note, not on the diagram (`c4-rules/02`, section 3).*

```text
Title and level: Component Diagram: Order Service (Microservices)
Boundaries, outer to inner: Backend [Software System], Order Service [Container]
Groups inside Order Service: Internal API, External API (holds events/ and partner/), service/ [Component Group]
```

**Scope (ARCH-D02, `c4-rules/01` section 7, K92).** The diagram shows every container and system that talks to Order Service directly on T27: the API Gateway and the Token Revocation Store; Premium Service and Review Service, which send `cp.membership.changed`, `cp.review.created` and `cp.review.archived`; Notification Service, which receives `cp.order.confirmed` and `cp.order.cancelled`; the Provider Portal, the PMS, PayPal and the Order Database. Service Discovery is not drawn, because template 2.2 has none and L2 is met on T27 (section 7); the legend says so.

### A4 views

The full diagram is too dense for an A4 page. These views stay at the same level and keep its names, boundaries and labels, as the lecturer allowed in the email answer to Team 17 on 30/11/2026 (PP note CL-03). Together they show all 40 arrows; an arrow can appear in more than one view. A box without a description is described on the full diagram. When a box or an arrow of the full diagram changes, the same change goes into every view that shows it.

| View | Boxes | Arrows | File |
|---|---|---|---|
| View 0: Overview | 18 | 20 | [[technical-documents/c4/03-order-service-view-0-overview.excalidraw\|Excalidraw]] ([SVG](03-order-service-view-0-overview.excalidraw.svg)) |
| View 1: Customer Requests | 12 | 12 | [[technical-documents/c4/03-order-service-view-1-requests.excalidraw\|Excalidraw]] ([SVG](03-order-service-view-1-requests.excalidraw.svg)) |
| View 2: Quote and Payment | 10 | 11 | [[technical-documents/c4/03-order-service-view-2-quote-payment.excalidraw\|Excalidraw]] ([SVG](03-order-service-view-2-quote-payment.excalidraw.svg)) |
| View 3: Booking Requests and Results | 11 | 13 | [[technical-documents/c4/03-order-service-view-3-booking.excalidraw\|Excalidraw]] ([SVG](03-order-service-view-3-booking.excalidraw.svg)) |
| View 4: Local Copies | 9 | 8 | [[technical-documents/c4/03-order-service-view-4-local-copies.excalidraw\|Excalidraw]] ([SVG](03-order-service-view-4-local-copies.excalidraw.svg)) |

## 2. Inputs

| Input | Owner | State on 2026-11-29 | What the diagram takes from it |
|---|---|---|---|
| T03 order-service container description | Dat | Merged (#106) | Responsibilities, endpoints (section 5), the double token check (section 5), topics and keys (section 6), PP-API-09 over REST (section 7), outbox and deduplication |
| T02 order-service data model | Dat | Merged | Table names behind the repositories and the database arrows: `quote_snapshot`, `customer_order`, `payment`, `funds_movement`, `booking_outcome`, `membership_replica`, `reviewed_provider_replica`, `outbox_message`, `processed_message` |
| T27 backend container diagram | Lam | Draft on `main` (#139) | Text of every neighbour box, and the labels of the arrows that cross the Order Service boundary, word for word (U1). Two container arrows are split where this level shows two receivers, as U1 allows (section 4) |
| API contract 1.0.0 | CP and PP | Draft in contract PR #3 at `7fe521c`; merged unchanged into `main` as d290c63 on 1/12 | `rs.booking.*` topics and keys, `QuoteRequest`, `Quote`, `BookingRequest`, `Booking`, `CancellationRequest`, `BookingOutcome`, PP-API-09 `GET {PP}/bookings/{bookingId}` (REST only) |
| PMS contract part 2 (T66) | Dat | Draft 0.1, pms-master PR #6 | `pms.booking.*` topics and keys, `BookingResult`, `CancellationResult`, `OUTCOME_UNKNOWN`, `CREATE_RESOLVED` (K81 to K88) |
| T11 premium-service component diagram | Bach Nguyen | PR #115, head `2a69aa8` (30/11) | The same component vocabulary: Security Filter, Dispatcher, Internal API, `partner/`, `PayPal Client [Component: Spring RestClient]`, Outbox Relay, "Forwards authenticated requests" |
| `c4-rules/02` section 2.2 | Lam | Merged | Template of a backend component diagram for a Kafka design |
| K92 (`c4-rules/01` section 7, `c4-rules/02` section 2.2) | Lam | PR #168 | Every direct T27 neighbour is drawn; `External API` group around the caller groups, no parent `API` group |

## 3. Spec: elements

### 3.1 Neighbours, outside the Order Service boundary

Every neighbour keeps the label and the description it has on T27 (U1, ARCH-D04).

| Name | Label | Description on the box | Position | Requirements |
|---|---|---|---|---|
| API Gateway | `[Container: Spring Cloud Gateway]` | Single entry: routes requests to healthy instances and answers 503 when none is available, rate limits, first token check, circuit breaker for login. | Top left, inside Backend | BE-U05 |
| Premium Service | `[Container: Spring Boot]` | Sells the annual Premium plan, manages regional events and favorites, and forwards event suggestions from the Provider Portal. | Top, inside Backend, above `events/` | BE-U02, N3 |
| Review Service x 2 | `[Container: Spring Boot]` | Stores customer reviews and calculates rating statistics. Runs 2 instances registered with Service Discovery. | Top, inside Backend, left of Premium Service; two stacked boxes (K72) | BE-U02, N4 |
| Notification Service | `[Container: Spring Boot]` | Sends emails and real-time in-app notifications, and keeps them in an inbox for customers who are offline. | Lower right, inside Backend, below and right of Outbox Relay | CP-MONEY-S01, CP-MONEY-M02 |
| Token Revocation Store | `[Container: Redis]` | Dedicated store of revoked tokens, checked on every signed-in request. | Left, outside Backend (as on T27) | CP-LOGIN-M04, O2 |
| Order Database | `[Container: PostgreSQL Database]` | Orders, payments, the outbox and copies of membership and reviews. | Bottom, outside Backend | BE-U03 |
| Provider Portal | `[Partner system]` | Team 17 subsystem: providers, rooms, availability, bookings, escrow release and refund, event suggestions. | Right, outside Backend | CP section 3, INT-U01 |
| Property Management System (PMS) | `[Software System]` | Shared by Squad 9 and Squad 10 on Machine 5. Holds the rooms both squads share, relays bookings to the Provider Portal that owns the room, and asks for ratings. | Top right, above the Provider Portal | BE-U09 |
| PayPal | `[Software System]` | Sandbox payments: Premium purchases and escrow booking payments. | Right, below the Provider Portal | CP-MONEY-M01, CP-MONEY-U04 |

### 3.2 Components inside Order Service

| Name | Label | Description on the box | Group | Requirements |
|---|---|---|---|---|
| Order Security Filter | `[Component: Spring Security]` | Checks every token itself: decrypts the JWE, checks revocation, requires the CUSTOMER role | None, top row | O2, K32, CP-LOGIN-M04 |
| Order Dispatcher | `[Component: Spring Boot]` | Routes a path to a controller | None, top row | `c4-rules/02` 2.2 |
| Checkout Controller | `[Component: Spring Boot]` | Define the endpoints interaction: quotes, orders and payment capture | None | CP-BOOK-S01, CP-MONEY-M01 |
| Booking Controller | `[Component: Spring Boot]` | Define the endpoints interaction: booking list, booking detail and cancellation | None | CP-BOOK-S02b, CP-MONEY-M03 |
| Internal Interface | `[Component: Java Interface]` | Checkout and booking operations the controllers call | Internal API | BE-M03, BE-M04 |
| Internal DTOs | `[Component: Java Record]` | Requests and responses of /api/order | Internal API | BE-M05, BE-M06 |
| Replica Listener | `[Component: Spring Kafka]` | Kafka Listener: membership changes from Premium Service, review changes from Review Service | `events/` | BE-U02, N3, N4 |
| Event Interface | `[Component: Java Interface]` | Applies events of other CP services to the local copies | `events/` | BE-M03, BE-M04 |
| Event DTOs | `[Component: Java Record]` | MembershipChanged, ReviewCreated, ReviewArchived | `events/` | BE-M06 |
| Partner Interface | `[Component: Java Interface]` | Applies booking results and outcomes from the Provider Portal and the PMS | `partner/` | BE-M04, CP-API-04 |
| Partner DTO In | `[Component: Java Record]` | Quote, Booking, BookingOutcome; BookingResult and CancellationResult from the PMS | `partner/` | BE-M06, contract 1.0.0, T66 |
| Partner DTO Out | `[Component: Java Record]` | QuoteRequest, BookingRequest, CancellationRequest | `partner/` | BE-M06, contract 1.0.0, T66 |
| Partner Listener | `[Component: Spring Kafka]` | Kafka Listener: booking and cancellation results and outcomes from the Provider Portal and the PMS | `partner/` | INT-U01, INT-U02, CP-MONEY-U01, CP-MONEY-U02 |
| Partner Requester | `[Component: Spring Kafka]` | Kafka Requester: asks the Provider Portal, or the PMS for a Squad 10 room, for a quote and matches the reply by correlation ID | `partner/` | INT-U02, INT-U03, PP-API-06 |
| Booking Status Client | `[Component: Spring Web]` | Reads the status of a Squad 9 booking from the Provider Portal when an outcome is missing | `partner/` | PP-API-09, CP-MONEY-U02 |
| PayPal Client | `[Component: Spring RestClient]` | Authorizes, captures and refunds booking payments through PayPal Orders v2 | None, next to Booking Saga | CP-MONEY-M01, CP-MONEY-U04, R2-A |
| Booking Service | `[Component: Spring Boot]` | Handle Business Logic: checkout checks, booking list, cancellation requests and the local copies of membership and reviews | `service/` | CP-BOOK-S01, CP-BOOK-S02a, CP-BOOK-S02b, N3, N4 |
| Booking Saga | `[Component: Spring Boot]` | Pays first, then books: quote, capture, booking request, results and outcomes; refunds a rejected booking | `service/` | CP-MONEY-M01, CP-MONEY-U01 to CP-MONEY-U04, K67 |
| Order Repository | `[Component: Spring Data JPA]` | Define and Execute Queries: quotes, orders, payments, funds, outcomes, copies | `service/` | BE-U03 |
| Outbox Repository | `[Component: Spring Data JPA]` | Define and Execute Queries: outbox messages | `service/` | K51 |
| Outbox Relay | `[Component: Spring Kafka]` | Publishes committed outbox messages: booking requests to the Provider Portal or the PMS, booking results to Notification Service | None | K51, INT-U03, CP-MONEY-U01 |
| Order Model | `[Component: Spring Boot]` | Define Object Representation in the System | None, left of `service/` | L1 |

Order Repository reads and writes every T02 table except `outbox_message`, including `processed_message`; Outbox Repository holds `outbox_message` only, which is all Outbox Relay reads.

The `events/` and `partner/` groups sit inside `External API [Component Group]`: the part of the API that other services and the partners use, apart from the Internal API that only the frontend uses. The parent `API` group of the lecturer's template is not drawn (K92, section 7).

**Legend:** the seven element types (component, container, data store, software system outside the Customer Portal or Partner system, boundary, group, relationship), the Partner system sentence, the Kafka sentence, the protocol sentence, the lecturer's two group sentences word for word, one sentence on the PMS and the scope sentence (`c4-rules/03`, section 5).

## 4. Spec: relationships

40 arrows. In-process arrows and arrows to the database and the cache give the purpose only; REST, Kafka and external lines name the protocol (`c4-rules/03`, section 3).

27 labels are bound to their arrows, so they move with them. The other 13 sit beside their line: six are wider than the 132 px that Excalidraw allows on a short or vertical arrow and would be wrapped, and seven would be centred on a group or boundary border.

### 4.1 Request entry

| From | To | Label with [protocol] | Requirements |
|---|---|---|---|
| API Gateway | Order Security Filter | Routes /api/order/** `[REST, JSON]` | BE-U05, K58 |
| Order Security Filter | Token Revocation Store | Checks token revocation | CP-LOGIN-M04, O2 |
| Order Security Filter | Order Dispatcher | Forwards authenticated requests | O2 |
| Order Dispatcher | Checkout Controller | Routes POST /quotes, /orders, /orders/{orderId}/capture | CP-BOOK-S01, CP-MONEY-M01 |
| Order Dispatcher | Booking Controller | Routes GET /orders, /orders/{orderId}, POST /orders/{orderId}/cancellation | CP-BOOK-S02b, CP-MONEY-M03 |
| Checkout Controller | Internal Interface | Calls Internal API | BE-M02, BE-M04 |
| Booking Controller | Internal Interface | Calls Internal API | BE-M02, BE-M04 |

The routes are relative to `/api/order`, as in T03 section 5.

### 4.2 Services and the API groups

| From | To | Label | Requirements |
|---|---|---|---|
| Booking Service | Internal Interface | Implements | BE-M04 |
| Booking Service | Internal DTOs | Uses DTOs | BE-M05, BE-M06 |
| Booking Service | Event Interface | Implements | BE-M04 |
| Booking Service | Event DTOs | Uses DTOs | BE-M06 |
| Booking Saga | Partner Interface | Implements | BE-M04 |
| Booking Saga | Partner DTO In | Uses DTOs | BE-M06 |
| Booking Saga | Partner DTO Out | Uses DTOs | BE-M06 |
| Replica Listener | Event Interface | Calls the interface | L1 |
| Partner Listener | Partner Interface | Calls the interface | L1 |

### 4.3 Inside `service/`, and the clients

| From | To | Label | Requirements |
|---|---|---|---|
| Booking Service | Booking Saga | Starts quotes, payments and cancellations | CP-BOOK-S01, CP-MONEY-M03 |
| Booking Service | Order Repository | Load / save | BE-M02 |
| Booking Saga | Order Repository | Load / save | BE-M02 |
| Booking Saga | Outbox Repository | Saves booking, cancellation and notification messages | K51 |
| Booking Saga | Partner Requester | Calls kafka/request for a quote | PP-API-06, INT-U02 |
| Booking Saga | Booking Status Client | Repairs a missed outcome | PP-API-09 |
| Booking Saga | PayPal Client | Authorizes, captures and refunds payments | CP-MONEY-M01, CP-MONEY-U04 |
| Outbox Relay | Outbox Repository | Loads pending messages | K51 |
| `service/` group | Order Model | Uses the Model, maps rows | L1 |

### 4.4 Data store

| From | To | Label | Requirements |
|---|---|---|---|
| Order Repository | Order Database | Reads/Writes quotes, orders, payments, outcomes, replicas and processed messages | BE-U03 |
| Outbox Repository | Order Database | Reads/Writes outbox messages | BE-U03, K51 |

T27 has one arrow, "Reads/Writes quotes, orders, payments, outcomes, replicas and messaging tables". The two arrows above split it by repository; together they name the same tables.

### 4.5 Provider Portal, PMS, PayPal and the other services

| From | To | Label with [protocol] | Requirements |
|---|---|---|---|
| Partner Requester | Provider Portal | Requests quotes `[Kafka over SASL, rs.booking.quote.request]` | PP-API-06, INT-U02 |
| Provider Portal | Partner Requester | Returns quotes `[Kafka over SASL, rs.booking.quote.response]` | PP-API-06, INT-U02 |
| Outbox Relay | Provider Portal | Requests bookings and cancellations `[Kafka over SASL, rs.booking.create.request, rs.booking.cancel.request]` | PP-API-07, PP-API-08, CP-MONEY-U01, CP-MONEY-U03 |
| Provider Portal | Partner Listener | Returns booking results, sends outcomes `[Kafka over SASL, rs.booking.create.response, rs.booking.cancel.response, rs.booking.outcome]` | CP-API-04, CP-MONEY-U02 |
| Booking Status Client | Provider Portal | Reads booking status when an outcome is missing `[REST over HTTPS, JSON]` | PP-API-09 (REST only) |
| Partner Requester | PMS | Requests partner quotes `[Kafka over SASL, pms.booking.quote.request]` | PMS-API-06, BE-U09 |
| PMS | Partner Requester | Returns partner quotes `[Kafka over SASL, pms.booking.quote.response]` | PMS-API-06, BE-U09 |
| Outbox Relay | PMS | Requests partner bookings and cancellations `[Kafka over SASL, pms.booking.create.request, pms.booking.cancel.request]` | PMS-API-07, PMS-API-08, BE-U09 |
| PMS | Partner Listener | Returns partner booking results and outcomes `[Kafka over SASL, pms.booking.create.response, pms.booking.cancel.response, pms.booking.outcome]` | PMS-API-07 to PMS-API-09, BE-U09 |
| PayPal Client | PayPal | Authorizes, captures and refunds booking payments `[REST over HTTPS, JSON]` | CP-MONEY-M01, CP-MONEY-U04 |
| Premium Service | Replica Listener | Reports membership changes `[Kafka over SASL, cp.membership.changed]` | N3, BE-U02 |
| Review Service x 2 | Replica Listener | Reports reviewed and archived reviews `[Kafka over SASL, cp.review.created, cp.review.archived]` | N4, CP-BOOK-S02 |
| Outbox Relay | Notification Service | Reports booking results `[Kafka over SASL, cp.order.confirmed, cp.order.cancelled]` | CP-MONEY-S01, CP-MONEY-M02 |

T27 draws one request arrow and one answer arrow between Order Service and the Provider Portal, and the same for the PMS. Here each pair becomes two pairs, because the quote goes through Partner Requester and the create and cancel go through Outbox Relay and Partner Listener; every topic of the T27 labels appears once, under the same verbs (U1).

## 5. Feature workflows traced on the diagram (M1-P02)

**A. Book a Squad 9 room, pay first into escrow** (CP-BOOK-S01, CP-MONEY-M01, CP-MONEY-U01, CP-MONEY-U04, K47, K67)

1. API Gateway routes `POST /api/order/quotes` `[REST, JSON]` to Order Security Filter. The filter decrypts the JWE, checks the Token Revocation Store and the CUSTOMER role, and forwards the request; Order Dispatcher routes it to Checkout Controller, which calls Internal Interface.
2. Booking Service, which implements Internal Interface, loads the membership copy through Order Repository and starts the quote in Booking Saga. Booking Saga calls Partner Requester, which sends `rs.booking.quote.request` to the Provider Portal and matches `rs.booking.quote.response` by `correlationId`. Booking Saga saves `quote_snapshot` through Order Repository.
3. `POST /api/order/orders`: Booking Service checks the quote's owner and expiry and `quantity <= adults + children` (CP-BOOK-S02a) and saves the order. `POST /api/order/orders/{orderId}/capture`: Booking Saga uses PayPal Client to authorize and capture the payment into the platform account (`CAPTURED_HELD`). In the same transaction it sets the order to `PAID` and saves `rs.booking.create.request` through Outbox Repository (K51).
4. Outbox Relay loads the pending message and sends `rs.booking.create.request` to the Provider Portal. The answer comes on `rs.booking.create.response`; Partner Listener calls Partner Interface, and Booking Saga saves `booking_id` and the stay snapshot and sets `PENDING_APPROVAL`.
5. The receptionist approves, and the Provider Portal sends `BOOKING_CONFIRMED` on `rs.booking.outcome`. Partner Listener calls Partner Interface; Booking Saga applies the outcome once by `outcomeId` in `booking_outcome`, sets `CONFIRMED` and saves `cp.order.confirmed` through Outbox Repository, which Outbox Relay publishes to Notification Service. On the check-in day `FUNDS_UPDATED` with `ESCROW_RELEASE` updates `funds_movement` (K48).

Every box and arrow of steps 1 to 5 is on the diagram, including Notification Service, which receives `cp.order.confirmed`. The table, topic and DTO names match T02, T03, T27 and contract 1.0.0.

**B. The room went while the customer paid** (K67). The Provider Portal answers the create with `NOT_ENOUGH_ROOMS` or `QUOTE_EXPIRED`. Partner Listener calls Partner Interface; Booking Saga sets `REJECTED` with `rejection_code` and refunds its own capture through PayPal Client (`REFUND_PENDING`, then `REFUNDED`). A timeout alone is not a rejection: the create is resent with the same `orderId` as contract 8.3 says, and Booking Saga writes each resend to Outbox Repository.

**C. Book a Squad 10 room through the PMS** (BE-U09, K36, K63). The same components run with `quote_snapshot.room_squad_code` = `SQUAD-10`: Partner Requester sends `pms.booking.quote.request`, Booking Saga takes the payment through PayPal Client and records it with mode `PARTNER_COLLECTED`, and Outbox Relay sends `pms.booking.create.request` to the PMS. When the owning Provider Portal does not answer within 7 seconds, the PMS answers `OUTCOME_UNKNOWN` on `pms.booking.create.response`; Booking Saga keeps the order `PAID` and does not resend (K81). Every create ends with one `CREATE_RESOLVED` on `pms.booking.outcome`, and Booking Saga applies the first definitive create result, from the response or the outcome (K88). `OUTCOME_UNKNOWN` leaves the order pending. A definitive `FAILED` records `failureCode` and starts a refund through PayPal Client under the one-refund rule in workflow D (K83, K88).

**D. Customer cancellation** (CP-MONEY-M03, CP-MONEY-U03). API Gateway routes `POST /api/order/orders/{orderId}/cancellation`; Booking Controller calls Internal Interface, and Booking Service asks Booking Saga to cancel. Booking Saga sets `CANCELLATION_REQUESTED` and saves `rs.booking.cancel.request`, or `pms.booking.cancel.request` for a Squad 10 room, through Outbox Repository; Outbox Relay sends it and Partner Listener receives the result. For a Squad 9 room the Provider Portal refunds the escrow and reports `ESCROW_REFUND` on `rs.booking.outcome` (K48); for a Squad 10 room Booking Saga refunds its capture through PayPal Client on the first terminal message (K63, D18-5, T66 §3). A cancellation response, `BOOKING_CANCELLED` and `CREATE_RESOLVED` with `FAILED` can arrive for the same order. Booking Saga keeps the terminal state and issues at most one refund per order.

**E. Missed outcome of a Squad 9 booking** (PP-API-09, INT-U03). Booking Saga finds a booking whose outcome is overdue and calls Booking Status Client, which reads `GET {PP}/bookings/{bookingId}` `[REST over HTTPS, JSON]`. The PMS has no status lookup; Booking Saga waits for `pms.booking.outcome` instead (K82).

**F. Membership change** (N3). Premium Service sends `cp.membership.changed`. Replica Listener calls Event Interface; Booking Service skips a repeated message through `processed_message`, ignores an event whose `changedAt` is not newer than `membership_replica.source_changed_at`, and saves the copy through Order Repository. The next quote carries the new tier. Review Service's `cp.review.created` and `cp.review.archived` take the same path into `reviewed_provider_replica` (N4).

## 6. PMS on the partner components (K36, BE-U09)

The lecturer answered on 23/11 that every team must connect to the PMS (K36), and the DoD of T04 asks for the PMS and its booking topics on the partner components. The diagram draws the PMS as an external software system at the top right, above the Provider Portal, as on T27 (`c4-rules/02`, section 2.1), with four arrows on the same components that serve the Provider Portal:

| Component | With the Provider Portal | With the PMS |
|---|---|---|
| Partner Requester | `rs.booking.quote.request` and `.response` | `pms.booking.quote.request` and `.response` |
| Outbox Relay | `rs.booking.create.request`, `rs.booking.cancel.request` | `pms.booking.create.request`, `pms.booking.cancel.request` |
| Partner Listener | `rs.booking.create.response`, `rs.booking.cancel.response`, `rs.booking.outcome` | `pms.booking.create.response`, `pms.booking.cancel.response`, `pms.booking.outcome` |
| Booking Status Client | PP-API-09 over REST | None (K82) |

The squad of the room, `quote_snapshot.room_squad_code`, decides the topic. Partner DTO In also holds the two PMS answers that have no Provider Portal twin, `BookingResult` and `CancellationResult` (T66, sections 7 and 8). The key of a PMS cancellation is `orderId`, not `bookingId` (T66, section 4.2).

**The `pms.*` names on the diagram are provisional until the PMS contract (T66, pms-master PR #6) is merged and Squad 10 agrees.**

The PMS arrows add the only two crossings of the diagram, both at right angles: the two arrows between Partner Requester and the PMS cross the arrow from the Provider Portal to Partner Listener. Moving Partner Requester to the top only moves the crossings to Partner Listener's PMS arrow.

## 7. Design choices

| Choice | Why | Alternative not taken |
|---|---|---|
| Booking Service and Booking Saga are two components | Booking Service holds what the customer sees: checks, the booking list and the local copies. Booking Saga holds every step that talks to the Provider Portal, the PMS or PayPal, so the compensating refund after a rejection lives in one place (single responsibility) | One service component hides the saga that the Resilience discussion (T07) needs as evidence. A third component, Checkout Service, adds arrows that cross the `events/` column |
| Quotes go through Booking Saga | The quote is the first step of the pay-first flow (K67), and one component then owns every call to a partner | Booking Service calling Partner Requester directly needs an arrow across the `events/` and `partner/` columns |
| One `partner/` group for the Provider Portal and the PMS | The PMS operations mirror PP-API-06 to PP-API-09 (T66), so the DTOs and the saga are shared, and the DoD asks for the PMS on the partner components (K36) | A separate `pms/` group would repeat five components that differ only in topic names |
| The quote is sent directly; create and cancel go through the outbox | As T02 and T03: nothing is written before the quote is answered, while a captured payment and its booking request must be committed together (K51) | Sending the create directly could leave money captured with no booking request after a crash |
| Booking Status Client is separate from Partner Requester | REST and Kafka are different technologies; one technology per box, as T11's City Client | One "Kafka and RestClient" component mixes two protocols in one box |
| PayPal Client is `[Component: Spring RestClient]` | PayPal Client is the shared `payment-client` library of R2-A, which premium-service also uses. Template 2.2 asks for `[Component: <technology>]`, so the label names the HTTP client the library is built on, and T11 uses the same label (#115, #142) | `[Component: payment-client library]` names our own module, not a technology |
| Two repositories | Outbox Relay reads only `outbox_message`, so it never touches business tables | One repository would give Outbox Relay access to orders and payments |
| Order Model through one group arrow | Every component in `service/` uses the Model (services) or maps rows to it (repositories); the lecturer's group sentences are in the legend | Four arrows to Order Model |
| No Service Discovery on this diagram | Template 2.2 has none; L2 is met on T27, where the Microservices group registers with Service Discovery | Repeating the container-level arrow here |
| Every container and system that talks to Order Service directly on T27 is drawn, including Review Service and Notification Service (K92) | ARCH-D02 asks for the receiving elements, and with no broker box a message needs its receiver's box to have an end on the picture | Naming the two services only in the Replica Listener and Outbox Relay boxes, as the first draft did |
| `External API` group around `events/` and `partner/`, no parent `API` group (K92) | `External API` shows what other services and the partners may use, apart from the Internal API that only the frontend uses. A parent `API` group would only say that Booking Service and Booking Saga implement it, which the Implements arrows already show | A parent `API` group needs the controllers moved, because Internal API sits below them |

## 8. Checks after drawing

Critic checklist of `c4-rules/02` section 5:

| # | Check | Result |
|---|---|---|
| 1 | Diagram set | Backend component diagram 1 of 2 (T04 and T11), file name `03-component-order-service` as in `c4-rules/02` section 1 |
| 2 | Title | `Component Diagram: Order Service (Microservices)` |
| 3 | Boundary | `Order Service [Container]` inside `Backend [Software System]`, names and types in the lower left corners |
| 4 | Elements | The opened container and every container and system it talks to directly on T27, except Service Discovery (section 1, K92) |
| 5, 6 | Labels | Every box inside the boundary is `[Component: <technology>]`; neighbours keep `[Container: …]`, `[Partner system]` or `[Software System]` |
| 7 | L1 | Controller, Service, Repository, Model, Interface and DTO all present; no arrow from a controller to a repository; the listeners call interfaces, and other services reach Order Service only through them |
| 8 | L2 | Met on T27 (section 7); not part of the component template |
| 9 | One module | Only Order Service is opened |
| 10 | Database | Self-hosted PostgreSQL, a cylinder outside Backend, with what it stores |
| 11 | Text | Real descriptions and technologies; no "Description", "technology" or "[]" |
| 12 | Arrows | 40 arrows, each with a label that starts with a verb or is a route; protocols on REST, Kafka and external lines; T27 labels kept where an arrow crosses the boundary |
| 13 | Legend | Element types, the Partner system and Kafka sentences, the protocol sentence, the lecturer's two group sentences word for word, the PMS sentence and the scope sentence |
| 14 | Workflow | Section 5, workflow A, end to end |

Layout and file: callers on top, the database at the bottom, the Provider Portal, the PMS and PayPal on the right as on T27 (U7). No arrow passes through a box; two crossings, both at right angles (section 6). Every arrow has at least three points and is bound to its boxes, as T27 does, so the plugin does not re-aim it when the file opens; 27 of the 40 labels are bound to their arrows (section 4). The JSON is not compressed, and the SVG sits next to the file.

DoD of #5:

| DoD item | Where it is met |
|---|---|
| Lecturer's C4 convention | Checklist above |
| Responsibility and technology on every box; protocols on REST, WebSocket, Kafka and external lines, purpose only on in-process, database and cache lines | Sections 3 and 4 |
| Other containers, PP and external systems abstract | Section 3.1 |
| Source and image in `technical-documents/c4/` | `03-component-order-service.excalidraw.md` and `.excalidraw.svg` |
| One workflow traced end to end; names match the data model and the other diagrams | Section 5, workflow A; section 2 |
| PMS and its booking topics on the partner components | Section 6 |
| Reviewer comments recorded; merged and cross-checked | On the pull request |

## 9. Design patterns on the diagram

| Pattern | Where it shows |
|---|---|
| Saga with compensation | Booking Saga pays first, then books, and refunds through PayPal Client when the booking is rejected (K67) |
| Transactional Outbox | Booking Saga saves the message through Outbox Repository in the business transaction; Outbox Relay publishes it |
| Request-reply over Kafka | Partner Requester sends `*.quote.request` and matches `*.quote.response` by `correlationId` (INT-U02) |
| Idempotent consumer | Outcomes are applied once by `outcomeId` in `booking_outcome`; `cp.*` events once by `processed_message` |
| Event-carried state transfer | Replica Listener keeps the membership copy that the quote needs, without calling Premium Service |
| Layered architecture with dependency inversion | Controllers and listeners depend on Internal Interface, Event Interface and Partner Interface, not on the services (BE-M04) |
| Gateway client | PayPal Client and Booking Status Client hide the PayPal and Provider Portal REST APIs behind one component each |

Interview question (K41): *Which design patterns does this diagram show, and where?* Answer from the table, starting with the box on the diagram.

## 10. Open points

| # | Point | Proposed handling |
|---|---|---|
| 1 | A Squad 9 create whose answer is lost before `bookingId` is known: PP-API-09 needs `bookingId` (T03 open point 6) | Booking Saga resends with the same `orderId` up to four times (contract 8.3), then keeps the order `PAID` and waits for `rs.booking.outcome`. Agree a lookup by `orderId` with PP in the contract; the diagram changes only if that adds a topic or a REST call |
| 2 | `pms.*` names, `BookingResult`, `CancellationResult`, `OUTCOME_UNKNOWN`, `CREATE_RESOLVED` | Provisional until T66 (pms-master PR #6) is merged and Squad 10 agrees |
| 3 | Customer endpoint names | T03 open point 1; the two Dispatcher labels change with them |
| 4 | T11 alignment | Closed on 2026-12-01. Compared with T11 at `2a69aa8` (#115): `<X> Security Filter [Component: Spring Security]`, `<X> Dispatcher`, the `partner/` group, Outbox Relay `[Component: Spring Kafka]` and "Forwards authenticated requests" match. PayPal Client now has `[Component: Spring RestClient]` in both diagrams (section 7) |

## 🔗 Liên kết kiến thức
- [[c4-rules/01-c4-modeling-rules|C4 Modeling Rules]]
- [[c4-rules/02-c4-level-rules|C4 Level Rules]]
- [[c4-rules/03-excalidraw-c4-drawing|Excalidraw C4 Drawing]]
- [[technical-documents/c4/01-container-backend|Backend Container Diagram (T27)]]
- [[technical-documents/sdd/09-order-service-data-model|Order Service Data Model (T02)]]
- [[technical-documents/sdd/10-order-service-container|Order Service Container (T03)]]
- [[design-rationales/architecture-design-rationales/03-be-component-diagram-selection|Backend Component Diagram Selection]]
- [[design-rationales/01-decisions-log|Decisions Log]]
