---
tags: [c4, component, backend, premium-service, milestone-1, pps]
aliases: [Premium Service Component Diagram, T11]
status: draft
---
# 🧩 Component Diagram: Premium Service (Microservices) — T11

> [!abstract] Summary
> Component-level design of premium-service, showing its internal structure and selected dependencies on the API Gateway, Provider Portal, PayPal, its data stores, Order Service and Notification Service. Every container and system that Premium Service talks to directly on T27 is drawn (K92).

**Navigation:** ⬆ [[technical-documents/c4/00-index|C4 Architecture]] · Issue: cps-customer-portal-master#12

## Diagram

![[technical-documents/c4/04-component-premium-service.excalidraw]]

*Source: `04-component-premium-service.excalidraw.md`, exported as `04-component-premium-service.excalidraw.svg` for readers outside Obsidian ([SVG](04-component-premium-service.excalidraw.svg)).*

### A4 views

The full diagram is too dense for an A4 page. These views stay at the same level and keep its names, boundaries and labels, as the lecturer allowed in the email answer to Team 17 on 30/11/2026 (PP note CL-03). Together they show all 37 arrows; an arrow can appear in more than one view. A box without a description is described on the full diagram. When a box or an arrow of the full diagram changes, the same change goes into every view that shows it.

| View | Boxes | Arrows | File |
|---|---|---|---|
| View 0: Overview | 20 | 22 | [[technical-documents/c4/04-premium-service-view-0-overview.excalidraw\|Excalidraw]] ([SVG](04-premium-service-view-0-overview.excalidraw.svg)) |
| View 1: Customer and Admin Requests | 11 | 14 | [[technical-documents/c4/04-premium-service-view-1-requests.excalidraw\|Excalidraw]] ([SVG](04-premium-service-view-1-requests.excalidraw.svg)) |
| View 2: Membership and Payment | 11 | 11 | [[technical-documents/c4/04-premium-service-view-2-membership.excalidraw\|Excalidraw]] ([SVG](04-premium-service-view-2-membership.excalidraw.svg)) |
| View 3: Events and the Provider Portal | 12 | 13 | [[technical-documents/c4/04-premium-service-view-3-events.excalidraw\|Excalidraw]] ([SVG](04-premium-service-view-3-events.excalidraw.svg)) |

## 1. Spec

Title and level: Component Diagram: Premium Service (Microservices)  
Boundaries, outer to inner: `Backend [Software System]`, `Premium Service [Container]`  
Groups inside Premium Service: `Internal API`, `External API` (holds `partner/`), `service/` `[Component Group]`

Scope (ARCH-D02, K92): Show the internal structure of premium-service and every container and system it talks to directly on T27: the API Gateway and the Token Revocation Store, Order Service for `cp.membership.changed`, Notification Service for `cp.notification.requested`, the Provider Portal, PayPal and its data stores. Keep neighboring containers and external systems abstract. Check L2 against T27 rather than adding Service Discovery here. Neighbor names, descriptions, positions and arrow labels are copied word for word from T27 (U1).

### Elements — neighboring boxes

| Name | Label | Description | Position | Requirements |
|---|---|---|---|---|
| API Gateway | `[Container: Spring Cloud Gateway]` | Single entry: routes requests to healthy instances and answers 503 when none is available, rate limits, first token check, circuit breaker for login | Above the Premium Service boundary | BE-U05 |
| Order Service | `[Container: Spring Boot]` | Quotes and books rooms through the Provider Portal or the PMS, pays them into escrow and tracks booking outcomes | Right of the Premium Service boundary | N3 |
| Notification Service | `[Container: Spring Boot]` | Sends emails and real-time in-app notifications, and keeps them in an inbox for customers who are offline | Below the Premium Service boundary, under Outbox Relay | CP-EVENT-U02, CP-SUB-S02 |
| Provider Portal | `[Partner system]` | Team 17 subsystem: providers, rooms, availability, bookings, escrow release and refund, event suggestions. | Right, outside Backend | CP-EVENT-U01, CP-EVENT-M02, CP-EVENT-U02, PP-API-01 |
| PayPal | `[Software System]` | Sandbox payments: Premium purchases and escrow booking payments. | Bottom row, outside Backend | CP-SUB-S01 |
| Premium Database | `[Container: PostgreSQL Database]` | Memberships, Premium purchases, regional events, favorites, suggestions. | Bottom row, outside Backend | BE-U03, CP SRS 2.5 |
| Premium Cache | `[Container: Redis]` | Published event list, 5 minutes | Bottom row, next to Premium Database | BE-M08 |
| Token Revocation Store | `[Container: Redis]` | Dedicated store of revoked tokens, checked on every signed-in request | Left column, outside Backend, as on T27 | CP-LOGIN-M04 |

### Components inside Premium Service — request entry

| Name | Label | Description | Position | Requirements |
|---|---|---|---|---|
| Premium Security Filter | `[Component: Spring Security]` | Re-checks the JWE and token revocation; reads the account ID and role and enforces CUSTOMER or ADMIN access | Top of the Premium Service boundary | O2, CP-SUB-S01, CP-EVENT-S01 |
| Premium Dispatcher | `[Component: Spring Boot]` | Routes authenticated paths to the relevant controller | Beside the Security Filter | BE-U01, O2 |
| Membership Controller | `[Component: Spring Boot]` | Handles membership status, Premium purchase initiation and capture | Controller row | CP-SUB-S01, CP-SUB-S02 |
| Event Controller | `[Component: Spring Boot]` | Lists and reads events and adds or removes customer favorites | Controller row | CP-EVENT-S01, CP-EVENT-M01, CP-EVENT-U01 |
| Event Admin Controller | `[Component: Spring Boot]` | Lists, creates, edits, archives and restores regional events | Controller row | CP-EVENT-S01 |
| Internal Interface | `[Component: Java Interface]` | Defines operations called by the controllers | Internal API group | BE-M04, BE-M06 |
| Internal DTOs | `[Component: Java Record]` | Carries request and response data for membership and event operations | Internal API group | BE-M04, BE-M06 |

### Components inside Premium Service — business and persistence

| Name | Label | Description | Position | Requirements |
|---|---|---|---|---|
| Event Service | `[Component: Spring Boot]` | Handles regional events, favorites, suggestions and supported-city data | Inside the `service/` group | CP-EVENT-S01 to CP-EVENT-U02 |
| Membership Service | `[Component: Spring Boot]` | Handles Premium purchase, activation and expiry | Inside the `service/` group | CP-SUB-S01, CP-SUB-S02 |
| Event Repository | `[Component: Spring Data JPA]` | Queries and persists `regional_event`, `city_replica`, `event_favorite`, `event_suggestion_replica` and consumed message IDs in `processed_message` | Inside the `service/` group | BE-M02, CP-EVENT-S01, CP-EVENT-U02 |
| Membership Repository | `[Component: Spring Data JPA]` | Queries and persists `membership` and `premium_purchase` | Inside the `service/` group | BE-M02, CP-SUB-S01, CP-SUB-S02 |
| Outbox Repository | `[Component: Spring Data JPA]` | Persists outbound messages in `outbox_message` | Inside the `service/` group | BE-M02, CP-EVENT-U01, N3 |
| Premium Model | `[Component: Spring Boot]` | Defines object representation for Premium Service domain data | Outside the `service/` group | M1-D01 |

### Components inside Premium Service — integrations and jobs

| Name | Label | Description | Position | Requirements |
|---|---|---|---|---|
| Partner Interface | `[Component: Java Interface]` | Incoming operations called by Suggestion Listener | Inside the `partner/` group | BE-M04, CP-EVENT-U02 |
| Partner DTO In | `[Component: Java Record]` | Represents `EventSuggestion` and `CityRef` received from the Provider Portal | Inside the `partner/` group | CP-EVENT-U02, PP-API-01 |
| Partner DTO Out | `[Component: Java Record]` | Represents `EventFavorite` sent to the Provider Portal | Inside the `partner/` group | CP-EVENT-U01, CP-EVENT-M02 |
| Suggestion Listener | `[Component: Spring Kafka]` | Consumes event suggestions from the Provider Portal on `rs.event.notification` | Inside the `partner/` group | CP-EVENT-U02 |
| City Client | `[Component: Spring Web]` | Retrieves supported cities from the Provider Portal once every 24 hours | Inside the `partner/` group | PP-API-01 |
| PayPal Client | `[Component: Spring RestClient]` | Creates and captures Premium payments through PayPal Orders v2 | Near Membership Service | CP-SUB-S01 |
| Expiry Job | `[Component: Spring Scheduling]` | Triggers processing of expired Premium memberships daily | Near Membership Service | CP-SUB-S02 |
| Outbox Relay | `[Component: Spring Kafka]` | Publishes pending transactional-outbox messages to Kafka | Near Outbox Repository | CP-EVENT-U01, N3 |

### Relationships

| From | To | Label with [protocol] | Requirements |
|---|---|---|---|
| API Gateway | Premium Security Filter | Routes `/api/premium/**` `[REST, JSON]` | BE-U05 |
| Premium Security Filter | Token Revocation Store | Checks token revocation | O2, CP-LOGIN-M04 |
| Premium Security Filter | Premium Dispatcher | Forwards authenticated requests | O2 |
| Premium Dispatcher | Membership Controller | Routes membership and purchase operations | CP-SUB-S01, CP-SUB-S02 |
| Premium Dispatcher | Event Controller | Routes customer event and favorite operations | CP-EVENT-S01, CP-EVENT-M01, CP-EVENT-U01 |
| Premium Dispatcher | Event Admin Controller | Routes admin event operations | CP-EVENT-S01 |
| Membership Controller | Internal Interface | Calls Internal API | CP-SUB-S01, CP-SUB-S02 |
| Event Controller | Internal Interface | Calls Internal API | CP-EVENT-S01, CP-EVENT-M01, CP-EVENT-U01 |
| Event Admin Controller | Internal Interface | Calls Internal API | CP-EVENT-S01 |
| Event Service | Internal API group | Implements | CP-EVENT-S01, CP-EVENT-M01, CP-EVENT-U01, CP-EVENT-U02 |
| Event Service | Internal API group | Uses DTOs | CP-EVENT-S01, CP-EVENT-M01, CP-EVENT-U02 |
| Membership Service | Internal API group | Implements | CP-SUB-S01, CP-SUB-S02 |
| Membership Service | Internal API group | Uses DTOs | CP-SUB-S01, CP-SUB-S02 |
| Event Service | Membership Service | Checks active Premium | CP-EVENT-M01, CP-EVENT-U02 |
| Event Service | Event Repository | Checks/records consumed message IDs; loads/saves event, city, favorite and suggestion data | CP-EVENT-S01, CP-EVENT-M01, CP-EVENT-U02 |
| Membership Service | Membership Repository | Loads and saves memberships and purchase attempts | CP-SUB-S01, CP-SUB-S02 |
| Event Service | Premium Cache | Reads/Writes the published event list | BE-M08 |
| `service/` group | Premium Model | Uses the Model, maps rows | M1-D01, BE-M02 |
| Event Repository | Premium Database | Reads/Writes `regional_event`, `city_replica`, `event_favorite`, `event_suggestion_replica` and `processed_message` | BE-U03, CP-EVENT-S01, CP-EVENT-U02 |
| Membership Repository | Premium Database | Reads/Writes `membership` and `premium_purchase` | BE-U03, CP-SUB-S01, CP-SUB-S02 |
| Outbox Repository | Premium Database | Reads/Writes `outbox_message` | BE-U03, CP-EVENT-U01, N3 |
| Event Service | Partner Interface | Implements | CP-EVENT-U01, CP-EVENT-U02 |
| Event Service | Partner DTO In | Uses DTOs | CP-EVENT-U02, PP-API-01 |
| Event Service | Partner DTO Out | Uses DTOs | CP-EVENT-U01, CP-EVENT-M02 |
| Suggestion Listener | Partner Interface | Calls the interface | CP-EVENT-U02 |
| Provider Portal | Suggestion Listener | Publishes event suggestions `[Kafka over SASL, rs.event.notification]` | CP-EVENT-M02, CP-EVENT-U02 |
| Event Service | City Client | Refreshes the supported-city list | PP-API-01 |
| City Client | Provider Portal | Gets supported cities `[REST over HTTPS, JSON]` | PP-API-01 |
| Event Service | Outbox Repository | Saves favorite and event-notification request messages | CP-EVENT-U01, CP-EVENT-M03 |
| Membership Service | Outbox Repository | Saves membership-change and expiry-notification request messages | CP-SUB-S01, CP-SUB-S02 |
| Outbox Relay | Outbox Repository | Loads pending messages | CP-EVENT-U01, N3 |
| Outbox Relay | Provider Portal | Sends event favorites `[Kafka over SASL, rs.event.favorite]` | CP-EVENT-M02, CP-EVENT-U01 |
| Outbox Relay | Order Service | Reports membership changes `[Kafka over SASL, cp.membership.changed]` | N3 |
| Outbox Relay | Notification Service | Requests event and expiry notifications `[Kafka over SASL, cp.notification.requested]` | CP-EVENT-U02, CP-SUB-S02 |
| Membership Service | PayPal Client | Creates and captures Premium payments | CP-SUB-S01 |
| PayPal Client | PayPal | Creates and captures Premium payments `[REST over HTTPS, JSON]` | CP-SUB-S01 |
| Expiry Job | Membership Service | Ends expired plans | CP-SUB-S02 |

The four arrows from Event Service and Membership Service to the `Internal API` group follow the backend component template (`c4-rules/02`, section 2.2): one "Implements" arrow and one "Uses DTOs" arrow per service. One group arrow from `service/` to Premium Model, "Uses the Model, maps rows", replaces four arrows, as on T04: the services use the Model and the repositories map rows to it, and the lecturer's group sentences in the legend say how to read it. The neighbour boxes use the T27 text word for word, and the table names are on the three repository arrows to Premium Database. The `partner/` group keeps arrows to its single elements, because the group also holds Suggestion Listener and City Client.

The `partner/` group sits inside `External API [Component Group]`, the part of the API that other services and the partner use, apart from the Internal API that only the frontend uses. The parent `API` group of the lecturer's template is not drawn (K92). The three arrows of Outbox Relay leave from its bottom edge and run under both group labels.

### Legend

- Element types: Software System boundary, Container boundary, Container, Partner system, Software System, Component and Component Group.
- Thin solid frames show boundaries; dashed frames show named groups such as `service/`, `partner/` and `Internal API`.
- In-process arrows omit protocols; database and cache arrows state purpose only; REST and Kafka arrows show their protocol and topic or data format.
- Neighboring containers, partner systems and external systems are abstract; no internals are shown.
- A Partner system is the subsystem of the other team in the squad.
- The Kafka broker is not drawn. An arrow labelled `[Kafka over SASL, <topic>]` is a message on that topic; every service connects to the broker with its own SASL/SCRAM user.
- When we draw an arrow connects to a group, the 'from' container has a relationship to ALL inner group elements.
- When we draw an arrow connects a group to an element, ALL elements in the group has a relationship the connected element.
- Scope: every container and system that talks to Premium Service directly on the backend container diagram (T27). Service Discovery is not drawn; every service registers with it on T27.

## 2. Feature workflows (test)

**Favorite an event and receive a Provider Portal suggestion** (CP-EVENT-M01, CP-EVENT-M02, CP-EVENT-U01, CP-EVENT-U02, CP-EVENT-M03)

1. The API Gateway routes the Premium request under `/api/premium/**` to the Premium Security Filter. The filter re-checks the JWE and token revocation, enforces the CUSTOMER role, and forwards the authenticated request through the Premium Dispatcher to the Event Controller.
2. The Event Controller calls the Internal Interface. Event Service checks active Premium through Membership Service and loads the event through Event Repository. In the same transaction, it saves the favorite and its outbound message in `event_favorite` and `outbox_message`.
3. Outbox Relay loads the pending message and sends the favorite, with the event and its city, to the Provider Portal on `rs.event.favorite`.
4. The Provider Portal later publishes a suggestion of the two best-rated providers on `rs.event.notification`. Suggestion Listener consumes it and calls the Partner Interface implemented by Event Service.
5. Event Service checks and records the message ID in `processed_message`; a duplicate is skipped. It then verifies that the favorite still exists and Premium is still active, and saves an eligible suggestion in `event_suggestion_replica`.
6. For an eligible suggestion, Event Service saves a `cp.notification.requested` message in `outbox_message`. Outbox Relay sends it to Notification Service, which delivers the notification to the customer (T27).

**Buy Premium** (CP-SUB-S01), following the `premium_purchase` state machine of T09

1. `POST /api/premium/purchases`: the API Gateway routes the request through the Premium Security Filter and Dispatcher to the Membership Controller, which calls the Internal Interface implemented by Membership Service.
2. Membership Service uses PayPal Client to create a PayPal order over REST, and Membership Repository saves the attempt in `premium_purchase` with status `CREATED`. The customer is sent to PayPal to approve.
3. If the customer abandons or PayPal rejects the order, the attempt moves to `FAILED`. `membership` is not changed, so a failed payment grants no benefit.
4. `POST /api/premium/purchases/{purchaseId}/capture`: after approval (`APPROVED`), Membership Service asks PayPal Client to capture the payment.
5. If the capture fails, Membership Repository sets the attempt to `FAILED` with its `failure_message`, and `membership` is not changed.
6. If the capture succeeds, one transaction sets the purchase to `CAPTURED`, updates `membership`, and saves `cp.membership.changed` in `outbox_message`. Outbox Relay then reports the membership change to Order Service for Premium discounts (N3).

**Expire Premium** (CP-SUB-S02)

Daily, Expiry Job triggers Membership Service to end expired Premium memberships. In one transaction the service saves the membership change and an expiry-notification request in `outbox_message`; Outbox Relay reports `cp.membership.changed` to Order Service and sends the expiry-notification request to Notification Service on `cp.notification.requested`.

**Admin creates or edits an event** (CP-EVENT-S01, BE-M08)

1. `POST /api/premium/admin/events` or `PUT /api/premium/admin/events/{eventId}`: the Premium Security Filter enforces the ADMIN role, and the Dispatcher routes the request to the Event Admin Controller, which calls the Internal Interface.
2. Event Service checks through Event Repository that the city exists in `city_replica`, so only cities the Provider Portal supports can be used, and saves the event in `regional_event`.
3. Event Service deletes `premium:events:published` from Premium Cache, so the next list request reads fresh data. Archive and restore follow the same path.

**Customer lists events** (CP-EVENT-S01, BE-M08)

1. `GET /api/premium/events`: the Premium Security Filter enforces the CUSTOMER role, and the Dispatcher routes the request to the Event Controller, which calls the Internal Interface.
2. Event Service checks active Premium through Membership Service, then reads `premium:events:published` from Premium Cache.
3. On a cache miss, Event Service loads the published events through Event Repository and writes the list back to Premium Cache for 5 minutes.

**Refresh supported cities** (PP-API-01)

Once a day, a scheduled method inside Event Service starts the refresh; it is not drawn as its own component because it only calls the Event Service → City Client path. City Client retrieves supported cities from the Provider Portal over REST, and Event Service saves the returned cities through Event Repository in `city_replica`.

## 🔗 Liên kết kiến thức
- [[c4-rules/01-c4-modeling-rules|C4 Modeling Rules]]
- [[c4-rules/02-c4-level-rules|C4 Level Rules]]
- [[c4-rules/03-excalidraw-c4-drawing|Excalidraw C4 Drawing]]
- [[technical-documents/sdd/05-premium-service-data-model|Premium Service Data Model (T09)]]
- [[technical-documents/sdd/06-premium-service-container|Premium Service Container (T10)]]
- [[technical-documents/c4/01-container-backend|Backend Container Diagram (T27)]]
- [[design-rationales/architecture-design-rationales/03-be-component-diagram-selection|Backend Component Diagram Selection]]