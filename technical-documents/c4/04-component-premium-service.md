---
tags: [c4, component, backend, premium-service, milestone-1, pps]
aliases: [Premium Service Component Diagram, T11]
status: draft
---
# 🧩 Component Diagram: Premium Service (Microservices) — T11

> [!abstract] Summary
> Component-level design of premium-service, showing its internal structure and selected dependencies on the API Gateway, Provider Portal, PayPal, its data stores, and Order Service.

**Navigation:** ⬆ [[technical-documents/c4/00-index|C4 Architecture]] · Issue: cps-customer-portal-master#12

## Diagram

![[technical-documents/c4/04-component-premium-service.excalidraw]]

*Source: `04-component-premium-service.excalidraw.md`, exported as `04-component-premium-service.excalidraw.svg` for readers outside Obsidian ([SVG](04-component-premium-service.excalidraw.svg)).*

## 1. Spec

Title and level: Component Diagram: Premium Service (Microservices)  
Boundaries, outer to inner: `Backend [Software System]`, `Premium Service [Container]`

Scope: Show the internal structure of premium-service and its relevant paths to the API Gateway, Provider Portal, PayPal, its data stores, and Order Service for `cp.membership.changed`. Keep neighboring containers and external systems abstract. Notification Service is not shown in this diagram; its delivery path remains on T27. Check L2 against T27 rather than adding Service Discovery here.

### Elements — neighboring boxes

| Name | Label | Description | Position | Requirements |
|---|---|---|---|---|
| API Gateway | `[Container: Spring Cloud Gateway]` | Routes requests to healthy service instances, rate-limits requests and performs the first token check | Above the Premium Service boundary | BE-U05 |
| Order Service | `[Container: Spring Boot]` | Quotes and books rooms through PP or PMS; handles booking payments and outcomes | Right of the Premium Service boundary | N3 |
| Provider Portal | `[Partner system]` | Team 17 subsystem | Right of the Premium Service boundary | CP-EVENT-U01, CP-EVENT-U02, PP-API-01 |
| PayPal | `[Software System]` | Sandbox payment system | Lower right | CP-SUB-S01 |
| Premium Database | `[Container: PostgreSQL Database]` | Stores memberships, purchases, regional events, favorites, suggestions, supported-city copy, `outbox_message` and `processed_message` | Below the Premium Service boundary | BE-U03, CP SRS 2.5 |
| Premium Cache | `[Container: Redis]` | Caches `premium:events:published`, the published-events list, for 5 minutes | Below the Premium Service boundary, beside the database | BE-M08 |
| Token Revocation Store | `[Container: Redis]` | Stores revoked tokens; Premium Service reads it during token validation | Near the API Gateway | CP-LOGIN-M04 |

### Components inside Premium Service — request entry

| Name | Label | Description | Position | Requirements |
|---|---|---|---|---|
| Premium Security Filter | `[Component: Spring Security]` | Re-checks the JWE and token revocation; reads the account ID and role and enforces CUSTOMER or ADMIN access | Top of the Premium Service boundary | O2, CP-SUB-S01, CP-EVENT-S01 |
| Premium Dispatcher | `[Component: Spring Boot]` | Routes authenticated paths to the relevant controller | Beside the Security Filter | |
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
| Event Repository | `[Component: Spring Data JPA]` | Queries and persists `regional_event`, `city_replica`, `event_favorite`, `event_suggestion_replica` and consumed message IDs in `processed_message` | Inside the `service/` group | |
| Membership Repository | `[Component: Spring Data JPA]` | Queries and persists `membership` and `premium_purchase` | Inside the `service/` group | |
| Outbox Repository | `[Component: Spring Data JPA]` | Persists outbound messages in `outbox_message` | Inside the `service/` group | |
| Premium Model | `[Component: Spring Boot]` | Defines object representation for Premium Service domain data | Outside the `service/` group | M1-D01 |

### Components inside Premium Service — integrations and jobs

| Name | Label | Description | Position | Requirements |
|---|---|---|---|---|
| Partner Interface | `[Component: Java Interface]` | Defines the operations used to communicate with the Provider Portal | Inside the `partner/` group | |
| Partner DTO In | `[Component: Java Record]` | Represents `EventSuggestion` and `CityRef` received from the Provider Portal | Inside the `partner/` group | CP-EVENT-U02, PP-API-01 |
| Partner DTO Out | `[Component: Java Record]` | Represents `EventFavorite` sent to the Provider Portal | Inside the `partner/` group | CP-EVENT-U01 |
| Suggestion Listener | `[Component: Spring Kafka]` | Consumes event suggestions from the Provider Portal on `rs.event.notification` | Inside the `partner/` group | CP-EVENT-U02 |
| City Client | `[Component: Spring Web]` | Retrieves supported cities from the Provider Portal once every 24 hours | Inside the `partner/` group | PP-API-01 |
| PayPal Client | `[Component: payment-client library]` | Creates and captures Premium payments through PayPal Orders v2 | Near Membership Service | CP-SUB-S01 |
| Expiry Job | `[Component: Spring Scheduling]` | Triggers processing of expired Premium memberships daily | Near Membership Service | CP-SUB-S02 |
| Outbox Relay | `[Component: Spring Kafka]` | Publishes pending transactional-outbox messages to Kafka | Near Outbox Repository | |

### Relationships — request entry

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
| Event Service | Internal Interface | Implements | CP-EVENT-S01, CP-EVENT-M01, CP-EVENT-U01, CP-EVENT-U02 |
| Event Service | Internal DTOs | Uses DTOs | CP-EVENT-S01, CP-EVENT-M01, CP-EVENT-U02 |
| Membership Service | Internal Interface | Implements | CP-SUB-S01, CP-SUB-S02 |
| Membership Service | Internal DTOs | Uses DTOs | CP-SUB-S01, CP-SUB-S02 |
| Event Service | Membership Service | Checks active Premium | CP-EVENT-M01, CP-EVENT-U02 |
| Event Service | Event Repository | Checks/records consumed message IDs; loads/saves event, city, favorite and suggestion data | CP-EVENT-S01, CP-EVENT-M01, CP-EVENT-U02 |
| Membership Service | Membership Repository | Loads and saves memberships and purchase attempts | CP-SUB-S01, CP-SUB-S02 |
| Event Service | Premium Cache | Reads and writes the published-events list | BE-M08 |
| Event Service | Premium Model | Uses the Model | |
| Membership Service | Premium Model | Uses the Model | |
| Event Repository | Premium Model | Maps rows | |
| Membership Repository | Premium Model | Maps rows | |
| Event Repository | Premium Database | Reads/writes `regional_event`, `city_replica`, `event_favorite`, `event_suggestion_replica` and `processed_message` | |
| Membership Repository | Premium Database | Reads/writes `membership` and `premium_purchase` | |
| Outbox Repository | Premium Database | Reads/writes `outbox_message` | |
| Event Service | Partner Interface | Implements | CP-EVENT-U01, CP-EVENT-U02 |
| Event Service | Partner DTO In | Uses DTOs | CP-EVENT-U02, PP-API-01 |
| Event Service | Partner DTO Out | Uses DTOs | CP-EVENT-U01 |
| Suggestion Listener | Partner Interface | Calls the interface | CP-EVENT-U02 |
| Provider Portal | Suggestion Listener | Publishes event suggestions `[Kafka over SASL, rs.event.notification]` | CP-EVENT-U02 |
| Event Service | City Client | Refreshes the supported-city list | PP-API-01 |
| City Client | Provider Portal | Gets supported cities `[REST over HTTPS, JSON]` | PP-API-01 |
| Event Service | Outbox Repository | Saves favorite and event-notification request messages | CP-EVENT-U01, CP-EVENT-M03 |
| Membership Service | Outbox Repository | Saves membership-change and expiry-notification request messages | CP-SUB-S01, CP-SUB-S02 |
| Outbox Relay | Outbox Repository | Loads pending messages | |
| Outbox Relay | Provider Portal | Sends event favorites `[Kafka over SASL, rs.event.favorite]` | CP-EVENT-U01 |
| Outbox Relay | Order Service | Publishes membership changes `[Kafka over SASL, cp.membership.changed]` | N3 |
| Membership Service | PayPal Client | Creates and captures Premium payments | CP-SUB-S01 |
| PayPal Client | PayPal | Creates and captures Premium payments `[REST over HTTPS, JSON]` | CP-SUB-S01 |
| Expiry Job | Membership Service | Ends expired plans | CP-SUB-S02 |

### Legend

- Element types: Software System boundary, Container boundary, Container, Partner system, Software System, Component and Component Group.
- Thin solid frames show boundaries; dashed frames show named groups such as `service/`, `partner/` and `Internal API`.
- In-process arrows omit protocols; database and cache arrows state purpose only; REST and Kafka arrows show their protocol and topic or data format.
- Neighboring containers, partner systems and external systems are abstract; no internals are shown.
- A Partner system is the subsystem of the other team in the squad.
- The Kafka broker is not drawn. An arrow labelled `[Kafka, <topic>]` is a message on that topic.
- No arrows connect to groups; each relationship points to a specific element.
- Scope (ARCH-D02): relevant paths to the API Gateway, Provider Portal, PayPal, Premium data stores and `cp.membership.changed` to Order Service.

## 2. Feature workflows (test)

**Favorite an event and receive a Provider Portal suggestion** (CP-EVENT-M01, CP-EVENT-U01, CP-EVENT-U02, CP-EVENT-M03)

1. The API Gateway routes the Premium request under `/api/premium/**` to the Premium Security Filter. The filter re-checks the JWE and token revocation, enforces the CUSTOMER role, and forwards the authenticated request through the Premium Dispatcher to the Event Controller.
2. The Event Controller calls the Internal Interface. Event Service checks active Premium through Membership Service and loads the event through Event Repository. In the same transaction, it saves the favorite and its outbound message in `event_favorite` and `outbox_message`.
3. Outbox Relay loads the pending message and sends the favorite to the Provider Portal on `rs.event.favorite`.
4. The Provider Portal later publishes a suggestion on `rs.event.notification`. Suggestion Listener consumes it and calls the Partner Interface implemented by Event Service.
5. Event Service checks and records the message ID in `processed_message`; a duplicate is skipped. It then verifies that the favorite still exists and Premium is still active, and saves an eligible suggestion in `event_suggestion_replica`.
6. For an eligible suggestion, Event Service saves a `cp.notification.requested` message in `outbox_message`. Notification delivery is outside this diagram’s scope and is shown on T27.

**Buy or expire Premium** (CP-SUB-S01, CP-SUB-S02)

1. The API Gateway routes the Premium request to the Premium Security Filter and Dispatcher, which send it to the Membership Controller. The controller calls the Internal Interface, implemented by Membership Service.
2. Membership Service uses PayPal Client to create and capture the payment through PayPal over REST. After a successful capture, Membership Repository saves the `CAPTURED` purchase in `premium_purchase` and updates `membership`. The service also saves `cp.membership.changed` in `outbox_message` in the same transaction.
3. Outbox Relay publishes `cp.membership.changed` to Order Service, which receives the membership change for Premium discounts.
4. Daily, Expiry Job triggers Membership Service to end expired Premium memberships. The service saves the membership change and expiry-notification request; notification delivery remains on T27.

**Refresh supported cities** (PP-API-01)

Event Service triggers City Client’s daily refresh. City Client retrieves supported cities from the Provider Portal over REST; Event Service saves the returned cities through Event Repository in `city_replica`.

## 🔗 Liên kết kiến thức
- [[c4-rules/01-c4-modeling-rules|C4 Modeling Rules]]
- [[c4-rules/02-c4-level-rules|C4 Level Rules]]
- [[c4-rules/03-excalidraw-c4-drawing|Excalidraw C4 Drawing]]
- [[technical-documents/sdd/05-premium-service-data-model|Premium Service Data Model (T09)]]
- [[technical-documents/sdd/06-premium-service-container|Premium Service Container (T10)]]
- [[technical-documents/c4/01-container-backend|Backend Container Diagram (T27)]]
- [[design-rationales/architecture-design-rationales/03-be-component-diagram-selection|Backend Component Diagram Selection]]