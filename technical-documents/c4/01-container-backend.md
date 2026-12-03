---
tags: [c4, container, backend, milestone-1, pps]
aliases: [Backend Container Diagram, T27]
status: draft
---
# 📦 Container Diagram: Backend (Microservices) — T27

> [!abstract] Summary
> The backend container diagram of the Customer Portal (ARCH-D01), drawn in Excalidraw with the lecturer's C4 convention as written in `c4-rules/`. It shows the six microservices of split A, the API Gateway, Service Discovery, the PostgreSQL databases and shards, the Redis instances, the Frontend, the Provider Portal, the PMS, PayPal, Google Identity and the email provider. Kafka appears as topic names on the arrows, with no broker box. Identity Service and Review Service run two instances each and are drawn as two stacked boxes (K72). Seven reading views show the diagram part by part; they are not further container diagrams. This is the **draft** for the Milestone 1 Progress Meeting on 27 November 2026: Review Service follows the merged T34 and T35, Search Service and Notification Service follow T25 and T26, Order Service follows T03, Premium Service follows T09 and T10, and Identity Service follows T15 and T16.

**Navigation:** ⬆ [[technical-documents/c4/00-index|C4 Architecture]] · Issue: cps-customer-portal-master#28 · Rules: [[c4-rules/02-c4-level-rules|C4 Level Rules]], section 2.1

## Contents
1. Diagram, with seven reading views
2. Inputs and draft status
3. Spec: elements
4. Spec: relationships
5. Feature workflows traced on the diagram (M1-P02)
6. PMS (BE-U09)
7. Checks after drawing
8. Design patterns on the diagram
9. Open points

## 1. Diagram

![[technical-documents/c4/01-container-backend.excalidraw]]

*Source: `01-container-backend.excalidraw.md`, exported as `01-container-backend.excalidraw.svg` for readers outside Obsidian ([SVG](01-container-backend.excalidraw.svg)). The legend is in the lower left corner. Requirement IDs stay in this note, not on the diagram (`c4-rules/02`, section 3).*

### Seven reading views

The diagram above is the one backend container diagram that ARCH-D01 asks for: "submit exactly one backend container diagram". The views are reading aids; the submitted diagram stays the one above. The full diagram is too dense for an A4 page. These views stay at the same level and keep its names, boundaries and labels, as the lecturer allowed in the email answer to Team 17 on 30/11/2026 (PP note CL-03). Together they show all 58 arrows; an arrow can appear in more than one view. A box without a description is described on the full diagram. When a box or an arrow of the full diagram changes, the same change goes into every view that shows it.

| View | Boxes | Arrows | File |
|---|---|---|---|
| View 1: Entry and Routing | 11 | 14 | [[technical-documents/c4/01-container-backend-view-1-entry.excalidraw\|Excalidraw]] ([SVG](01-container-backend-view-1-entry.excalidraw.svg)) |
| View 2: Identity | 10 | 9 | [[technical-documents/c4/01-container-backend-view-2-identity.excalidraw\|Excalidraw]] ([SVG](01-container-backend-view-2-identity.excalidraw.svg)) |
| View 3: Notification | 7 | 7 | [[technical-documents/c4/01-container-backend-view-3-notification.excalidraw\|Excalidraw]] ([SVG](01-container-backend-view-3-notification.excalidraw.svg)) |
| View 4: Search | 5 | 7 | [[technical-documents/c4/01-container-backend-view-4-search.excalidraw\|Excalidraw]] ([SVG](01-container-backend-view-4-search.excalidraw.svg)) |
| View 5: Order | 9 | 11 | [[technical-documents/c4/01-container-backend-view-5-order.excalidraw\|Excalidraw]] ([SVG](01-container-backend-view-5-order.excalidraw.svg)) |
| View 6: Premium | 8 | 9 | [[technical-documents/c4/01-container-backend-view-6-premium.excalidraw\|Excalidraw]] ([SVG](01-container-backend-view-6-premium.excalidraw.svg)) |
| View 7: Review | 10 | 13 | [[technical-documents/c4/01-container-backend-view-7-review.excalidraw\|Excalidraw]] ([SVG](01-container-backend-view-7-review.excalidraw.svg)) |

## 2. Inputs and draft status

| Input | Owner | State on 2026-11-29 | What the draft takes from it |
|---|---|---|---|
| T35 review-service container description | Ngoc | Merged | The box, the stores and every Review Service arrow, word for word except the label in open point 1 |
| T34 review-service data model | Ngoc | Merged | Names of the routing database, the three shards and Review Cache |
| T25 search-service and notification-service data model | Lam | Merged (#93, follow-up #124) | Search Cache, Notification Database and the five `cp.*` topics notification-service reads |
| T26 search, notification and infrastructure container description | Lam | Merged (#123) | Every box, label and arrow of Search Service, Notification Service, the gateway, Service Discovery, the six Redis boxes and the Kafka topics, word for word. Two changes came from it: the Token Revocation Store is "checked on every signed-in request", and the two PMS arrows of Search Service also carry `pms.search.cities.request` and `.response` |
| T03 order-service container description | Dat | Merged (#106) | Every Order Service arrow of section 9, word for word, with the topics listed in full on the Kafka arrows. Six labels changed: the Order Database line now says "Reads/Writes quotes, orders, payments, outcomes, replicas and messaging tables", the PayPal line drops "(escrow)", the Provider Portal's Kafka answer "sends outcomes", the PP-API-09 call "Reads booking status when an outcome is missing", and the two PMS arrows say "Requests partner quotes, bookings and cancellations" and "Returns partner quotes, booking results and outcomes". The box keeps its sentence, because T03 section 1 takes its text from this draft |
| T10 premium-service container description | Bach Nguyen | Merged (#91); the T09 data model is merged (#90) | T09 (Premium Cache, Premium Database content, `cp.notification.requested`), contract CP-API-05; T10 section 3 confirms the Premium Cache. The box text of T10 section 1 and two lines of section 9, word for word: "Reads/Writes memberships, purchases, events, favorites, suggestions, the city copy and the outbox" and "Reads/Writes the published event list" (the Premium Cache box now says "Published event list" too). Three rows of T10 section 9 differ from the diagram; see open point 7 |
| T15 identity-service data model | Quan | Merged (#127) | Section 1 confirms Identity Directory Database, Account Shard 1 and 2 Databases, Identity Cache, Token Revocation Store with identity-service as its only writer, Avatar Storage on MinIO, and two instances |
| T16 identity-service container description | Quan | Merged on 30/11 (#140) | The box texts of section 1 and the 11 identity arrows of section 9, which match the diagram word for word (Quân's cross-check on #28). The drawing and its SVGs did not change |
| T64 to T66 PMS plan and contract | Lam, Dat | Plan merged in pms-master (PR #3); search part merged in pms-master on 30/11 (T65, draft 0.1 in PR #5, draft 0.2 in PR #7, [[technical-documents/external-systems/01-pms-contract-search-operations\|copy in External Systems]]); booking part in pms-master PR #6 (T66) | K57, K61 to K64; the city topics of PMS-API-01 (T65) |

When an owner's description is merged, the box text and arrow labels take the owner's words, and the same names are kept on every diagram (`c4-rules/02`, U1).

## 3. Spec: elements

```text
Title and level: Container Diagram: Backend (Microservices)
Boundaries, outer to inner: Customer Portal [Software System], Backend [Software System], Microservices [Container Group]
```

| Name | Label | Description on the box | Position | Requirements |
|---|---|---|---|---|
| Frontend | `[Software System]` | React web app for customers and admins; calls the backend only through the API Gateway | Top, inside Customer Portal, outside Backend | ARCH-D01 |
| API Gateway | `[Container: Spring Cloud Gateway]` | Single entry: routes requests to healthy instances and answers 503 when none is available, rate limits, first token check, circuit breaker for login | Backend, top row | BE-U04, BE-U05, BE-U07, BE-U08 |
| Service Discovery x 2 | `[Container: Eureka]` | Where each microservice instance runs; registration needs credentials; 2 instances, two stacked boxes, shared with the Provider Portal on Machine 4, with one user per team and CP app names that start with `cp-` (K76) | Next to the gateway | BE-U06, L2, DEP-U04 |
| Identity Service x 2 | `[Container: Spring Boot]` | Registration, local and Google SSO login, JWE issue and revocation, profiles and avatars; 2 instances, two stacked boxes | Microservices group | CP 2.1 to 2.3, BE-U08 |
| Notification Service | `[Container: Spring Boot]` | Emails and real-time in-app notifications, inbox for offline customers | Microservices group | CP-REG-S03, CP-MONEY-S01, CP-MONEY-M02, CP-EVENT-M03 |
| Premium Service | `[Container: Spring Boot]` | Premium plan, regional events, event favorites to PP | Microservices group | CP 2.5 |
| Order Service | `[Container: Spring Boot]` | Quotes and books rooms through PP or the PMS, escrow payment, booking outcomes | Microservices group | CP 2.7 |
| Review Service x 2 | `[Container: Spring Boot]` | Reviews and rating statistics; 2 instances, two stacked boxes | Microservices group | CP 2.6, CP section 3 |
| Search Service | `[Container: Spring Boot]` | Room search through PP, or the PMS for the partner squad's cities; caches cities and pages | Microservices group | CP 2.4, BE-U09 |
| Identity Directory Database, Account Shard 1 Database, Account Shard 2 Database | `[Container: PostgreSQL Database]` | Email and phone directory; accounts of each shard, shard key country of residence | Bottom row, inside Customer Portal, outside Backend | CP-REG-S02, CP-REG-U03, CP-LOGIN-U03, CP-LOGIN-U04 |
| Avatar Storage | `[Container: MinIO]` | Resized avatar images by object key | Bottom row | CP-PROFILE-M01 |
| Notification Database | `[Container: PostgreSQL Database]` | Notifications, inbox, email deliveries | Bottom row | T25 |
| Premium Database | `[Container: PostgreSQL Database]` | Memberships, purchases, events, favorites, suggestions | Bottom row | T09 draft |
| Order Database | `[Container: PostgreSQL Database]` | Orders, payments, outbox, membership and review copies | Bottom row | N3, N4 |
| Review Routing Database, Review Shard 1 to 3 Database | `[Container: PostgreSQL Database]` | Shard directory, customer index, preset options; reviews, archive and outbox per shard, shard key `providerId` | Bottom row | CP-RATING-U02, BE-M07, O4 |
| Rate Limit Store, Token Revocation Store, Identity Cache | `[Container: Redis]` | Gateway counters; revoked tokens (dedicated instance); shard routing and failed-login counters | Left column, inside Customer Portal | BE-U04, CP-LOGIN-M04, CP-LOGIN-U04, CP-LOGIN-M02 |
| Premium Cache, Review Cache, Search Cache | `[Container: Redis]` | Events list; shard lookups and statistics; cities and result pages | Bottom row, next to the owner's database | BE-M08 |
| Provider Portal | `[Partner system]` | Team 17 subsystem | Right, outside Customer Portal | CP section 3 |
| Property Management System (PMS) | `[Software System]` | Shared by Squad 9 and Squad 10 on Machine 5 | Top right, above the Provider Portal | BE-U09, DEP-U05 |
| PayPal, Google Identity, Email Provider | `[Software System]` | Sandbox payments; Google sign-in; SMTP relay | Bottom, outside Customer Portal | CP-SUB-S01, CP-MONEY-M01, CP-REG-U01, CP-REG-S03 |

Legend: the element types above, the Partner system sentence, the Kafka sentence, the protocol sentence, the lecturer's two group sentences word for word, and the shard and instance rule (`c4-rules/03`, section 5).

## 4. Spec: relationships

| From | To | Label with protocol | Requirements |
|---|---|---|---|
| Frontend | API Gateway | Make API Calls `[REST over HTTPS, JSON]` | ARCH-D05 |
| Frontend | API Gateway | Opens the notification channel `[WebSocket, JSON]` | CP-MONEY-M02, CP-EVENT-M03 |
| API Gateway | Service Discovery | Looks up healthy instances `[REST, JSON]` | BE-U06, L2 |
| Microservices group | Service Discovery | Registers on start-up and sends heartbeats `[REST, JSON]` | BE-U06, L2 |
| API Gateway | Rate Limit Store | Reads/Writes request counters | BE-U04 |
| API Gateway | Token Revocation Store | Checks token revocation | CP-LOGIN-M03, O2 |
| Microservices group | Token Revocation Store | Checks token revocation | CP-LOGIN-M04, O2 |
| Identity Service | Token Revocation Store | Writes revoked tokens | CP-LOGIN-M03 |
| Identity Service | Identity Cache | Reads/Writes shard routing and failed-login counters | CP-LOGIN-U04, CP-LOGIN-M02 |
| API Gateway | each of the six services | Routes `/api/identity/**`, `/api/notification/**`, `/api/premium/**`, `/api/order/**`, `/api/review/**`, `/api/search/**` `[REST, JSON]` | BE-U05, K58 |
| API Gateway | Notification Service | Opens the notification channel `[WebSocket, JSON]` | CP-MONEY-M02, CP-EVENT-M03 |
| Identity Service | Notification Service | Requests activation and unlock emails `[Kafka over SASL, cp.account.registered, cp.account.locked]` | CP-REG-S03, C1 |
| Premium Service | Notification Service | Requests event and expiry notifications `[Kafka over SASL, cp.notification.requested]` | CP-EVENT-U02, CP-SUB-S02 |
| Premium Service | Order Service | Reports membership changes `[Kafka over SASL, cp.membership.changed]` | N3 |
| Review Service | Order Service | Reports reviewed and archived reviews `[Kafka over SASL, cp.review.created, cp.review.archived]` | N4, CP-BOOK-S02 |
| Order Service | Notification Service | Reports booking results `[Kafka over SASL, cp.order.confirmed, cp.order.cancelled]` | CP-MONEY-S01, CP-MONEY-M02 |
| Each service | its own databases and caches | Reads/Writes, with what is stored (purpose only) | BE-U03, BE-M07, BE-M08 |
| Identity Service | Google Identity | Authenticates SSO users `[OpenID Connect over HTTPS]` | CP-REG-U01, CP-LOGIN-U01 |
| Notification Service | Email Provider | Sends emails `[SMTP]` | CP-REG-S03, CP-MONEY-S01 |
| Premium Service | PayPal | Creates and captures Premium payments `[REST over HTTPS, JSON]` | CP-SUB-S01 |
| Order Service | PayPal | Authorizes, captures and refunds booking payments `[REST over HTTPS, JSON]` | CP-MONEY-M01, CP-MONEY-U04, K47, K63 |
| Search Service | Provider Portal | Searches providers and rooms `[Kafka over SASL, rs.search.providers.request, rs.search.rooms.request]` | CP-SEARCH-S01 to S03 |
| Provider Portal | Search Service | Returns search results `[Kafka over SASL, rs.search.providers.response, rs.search.rooms.response]` | INT-U02 |
| Search Service | Provider Portal | Gets supported cities `[REST over HTTPS, JSON]` | PP-API-01 (REST only) |
| Order Service | Provider Portal | Requests quotes, bookings and cancellations `[Kafka over SASL, rs.booking.quote.request, rs.booking.create.request, rs.booking.cancel.request]` | CP-MONEY-U01, CP-MONEY-U03 |
| Provider Portal | Order Service | Returns quotes and booking results, sends outcomes `[Kafka over SASL, rs.booking.*.response, rs.booking.outcome]` | CP-MONEY-U02 |
| Order Service | Provider Portal | Reads booking status when an outcome is missing `[REST over HTTPS, JSON]` | PP-API-09 (REST only) |
| Premium Service | Provider Portal | Sends event favorites `[Kafka over SASL, rs.event.favorite]` | CP-EVENT-U01 |
| Provider Portal | Premium Service | Publishes event suggestions `[Kafka over SASL, rs.event.notification]` | CP-EVENT-U02 |
| Premium Service | Provider Portal | Gets supported cities `[REST over HTTPS, JSON]` | PP-API-01, N8 |
| Provider Portal | Review Service | Requests rating statistics, summaries and reviews `[Kafka over SASL, rs.rating.*.request]` | CP-RATING-U01 |
| Review Service | Provider Portal | Returns rating statistics, summaries and reviews `[Kafka over SASL, rs.rating.*.response]` | CP-RATING-U01 |
| Review Service | Provider Portal | Asks for review eligibility `[Kafka over SASL, rs.booking.eligibility.request]` | CP-RATING-S01 |
| Provider Portal | Review Service | Returns review eligibility `[Kafka over SASL, rs.booking.eligibility.response]` | CP-RATING-S01 |
| Search Service, Order Service, Review Service | PMS, both directions | `pms.search.*`, `pms.booking.*`, `pms.rating.*` request and response topics (section 6) | BE-U09, K57, K64 |

On the diagram every Kafka arrow lists its topics in full; the `*` above only shortens this table.

## 5. Feature workflows traced on the diagram (M1-P02)

**Find and book a room of the squad.** The Frontend makes API calls to the API Gateway, which checks the Token Revocation Store and routes `/api/search/**` to Search Service. Search Service reads the Search Cache and, on a miss, sends `rs.search.providers.request` to the Provider Portal and gets `rs.search.providers.response`. To book, the gateway routes `/api/order/**` to Order Service, which keeps the customer's membership copy in the Order Database (updated from `cp.membership.changed`), asks the Provider Portal for a quote on `rs.booking.quote.request`, authorizes and captures the payment through PayPal into escrow, and sends `rs.booking.create.request`. When the receptionist approves, the Provider Portal sends `rs.booking.outcome`; Order Service reports `cp.order.confirmed`, and Notification Service writes the Notification Database and sends the email through the Email Provider.

**Rating statistics for the Provider Portal.** The Provider Portal sends `rs.rating.statistics.request`. One of the two Review Service instances finds the provider's shard in the Review Cache, or in the Review Routing Database on a miss, reads only that Review Shard Database, and answers on `rs.rating.statistics.response`. If one instance stops, the other one in the same consumer group answers (CP section 3).

**Room of the partner squad.** The customer picks a city of the partner squad, so Search Service sends `pms.search.providers.request` to the PMS instead of the Provider Portal (T25, section 3). The request carries no dates, because the PMS copy has no availability: the result shows the listed quantity and the base price, and the quote checks the nights (K70). Order Service books the room through the PMS on `pms.booking.quote.request` and `pms.booking.create.request`, takes the payment through PayPal into Squad 9's platform account (K63), and receives `pms.booking.outcome`. As with Provider Portal rooms, the quote holds no room, so a rejection after the capture ends in a refund by Order Service (K67, Saga row in section 8). The PMS asks Review Service for the ratings and reviews of shared providers on `pms.rating.summaries.request` and `pms.rating.reviews.request` (K57).

**Event favorite and notification.** A Premium customer favorites an event through the gateway route `/api/premium/**`. Premium Service checks the membership in the Premium Database and sends `rs.event.favorite` to the Provider Portal, which later publishes `rs.event.notification`. Premium Service checks the favorite and the membership again and sends `cp.notification.requested`; Notification Service pushes the notification over the channel the Frontend opened through the gateway `[WebSocket, JSON]`, or keeps it in the inbox until the customer connects. If the customer removes the favorite while the suggestion waits, Premium Service sends a withdrawal on the same topic and Notification Service drops it (K71).

Every name in these four workflows appears on the diagram and matches the API contract, T34, T35 and T25.

## 6. PMS (BE-U09)

The Property Management System is shared by Squad 9 and its partner squad, Squad 10, and runs on Machine 5 (DEP-U05). It connects to Squad 9's Kafka broker on Machine 4 with its own SASL/SCRAM user, whose ACLs allow only `pms.*` topics (K62). Three CP services connect to it: Search Service searches the partner squad's providers and rooms (K64), Order Service quotes, books and cancels partner-squad rooms with the same saga as Provider Portal rooms (K36, K63), and Review Service answers the PMS's requests for rating summaries and reviews of shared providers (K57).

**The `pms.*` topic names on the diagram are provisional until the PMS contract (T65, T66) is merged.**

## 7. Checks after drawing

| Check | Source | Result |
|---|---|---|
| Diagram set and title | `c4-rules/02`, sections 1 and 5 (1, 2) | One backend container diagram; title `Container Diagram: Backend (Microservices)` |
| Boundaries | Section 5 (3) | Customer Portal, Backend and the Microservices group, each named with its type in the lower left corner |
| All elements | Section 5 (4) | Frontend, six microservices, PP, PMS and the three external systems |
| Labels | Section 5 (5, 11), U4 | Every container has `[Container: technology]` and a real description; software systems carry no technology |
| L2 Service Discovery | `c4-rules/01`, section 3 | One arrow from the group ("Registers on start-up and sends heartbeats"), one from the gateway ("Looks up healthy instances"), the two group sentences in the legend |
| Database ownership and shards | BE-U03, O4, MI-7 | Each service's database and cache has arrows from its owner only. Rate Limit Store and Token Revocation Store are shared infrastructure stores: the API Gateway reads and writes the Rate Limit Store, Identity Service writes the Token Revocation Store, and the gateway and the Microservices group read it (`c4-rules/02`, section 2.1). One cylinder per shard, shard key in the description |
| Instances | MI-1 to MI-10, K72, K76 | `Identity Service x 2`, `Review Service x 2` and `Service Discovery x 2` are two stacked boxes each, with the text on the top box and every arrow bound to it. The two services' descriptions also say "Runs 2 instances registered with Service Discovery", and the description of Service Discovery says "Runs 2 instances, shared with the Provider Portal". The other containers run one instance and carry no count (MI-5) |
| Arrows | Section 5 (12), `c4-rules/03` section 3 | 58 arrows, each with a verb label; REST, WebSocket, Kafka and external lines name the protocol; database and cache lines give the purpose only |
| Kafka | `c4-rules/03`, section 3 | No broker box; every Kafka arrow lists its topics; request and response are opposite arrows |
| Connectivity | `c4-rules/01`, section 5 | Every element has at least one relationship; no client bypasses the gateway |
| Layout | U7 | Callers on top, stores at the bottom, PP and the PMS on the right, external systems at the bottom. No arrow passes through a box. Five crossings, all at right angles: four PMS arrows cross the gateway's route line, and the Order to Notification arrow crosses the premium route |
| Excalidraw file | `c4-rules/03`, section 1 | `.excalidraw.md` with uncompressed JSON, arrows bound to their boxes, SVG exported next to it, index updated. Every arrow has at least three points: the Excalidraw plugin re-aims a bound two-point arrow at the centre of its boxes when the file opens, which made the two Frontend arrows slant in the first export |
| Feature workflow | Section 5 (14), M1-P02 | Section 5 of this note |

## 8. Design patterns on the diagram

| Pattern | Where it shows |
|---|---|
| API Gateway | One entry for routing, rate limits and the first token check |
| Service Discovery | Services register with Eureka; the gateway looks up healthy instances |
| Database per Service | Each service's database and cache connects only to its owner. Rate Limit Store and Token Revocation Store are shared infrastructure stores, not the database of one service (section 7) |
| Sharding with a directory | Review Routing Database and Identity Directory Database say which shard holds a row |
| Cache-aside | Search Cache, Review Cache, Premium Cache |
| Publish-subscribe | `cp.*` events between CP services |
| Request-reply over Kafka | Paired `.request` and `.response` topics with the Provider Portal and the PMS, matched by `correlationId` |
| Transactional Outbox | The outbox in the Order Database and the review shards |
| Saga | Order Service pays first, then books; it refunds its own capture when the booking is rejected (contract, K63). The quote holds no room (K67), a flow the lecturer accepted in thread 8 on 26/11 ("either way is acceptable"): if the Provider Portal or the PMS answers `NOT_ENOUGH_ROOMS` or `QUOTE_EXPIRED` after the capture, Order Service refunds the customer, whose bank may return the money hours or a day later, and the platform loses the capture fee (3.98 USD on a 100 USD booking, PayPal spike, PR #89) |

Interview question (K41): *Which design patterns does this diagram show, and where?* Answer from the table, starting with the element on the diagram.

## 9. Open points

| # | Point | Why it matters | Proposed handling |
|---|---|---|---|
| 1 | T35 labels the gateway arrow "Routes `/api/review/**` and partner rating calls" | At Ultimo partner calls use Kafka and do not pass the gateway (T35, section 5), and this is the Ultimo diagram | Closed: the diagram shows "Routes `/api/review/**`", and T35 section 9 now says the same and explains that partner rating calls pass the gateway only at Simplex and Medium |
| 2 | Premium Cache | It came from the T09 draft only | Closed on 29/11: T10 section 3 (merged in #91) keeps `Premium Cache [Container: Redis]` with the published event list and a 5-minute expiry |
| 3 | Identity boxes: 2 instances, Identity Directory Database, two account shards, Avatar Storage on MinIO | They came from the bounded-context proposal, B8 and the conventions' object key pattern | Closed on 30/11: T15 section 1 (merged in #127) confirms the databases, the two shards, Avatar Storage and two instances, and T16 (merged in #140) confirms the box texts and the 11 identity arrows word for word (Quân's cross-check on #28). The drawing and its SVGs do not change |
| 4 | Partner squad's cities | The PMS plan had no operation that lists them (T25, search-service open point 1) | Closed on 29/11: T65 adds PMS-API-01 on `pms.search.cities.request` and `.response`, drawn on the two existing PMS arrows of Search Service. Provisional until Squad 10 agrees, like every `pms.*` name |
| 5 | Order Service REST arrow for PP-API-09 | Proposed here to repair a missing outcome | Closed on 29/11: T03 section 9 (merged in #106) keeps the arrow as "Reads booking status when an outcome is missing `[REST over HTTPS, JSON]`", and T03 section 7 keeps PP-API-09 on REST at every level |
| 6 | What PMS search returns for availability | The PMS keeps static room data only (PM6), but the `pms.search.*` topics reuse the `rs.search.*` types (K64), whose responses carry `availableQuantity` for the requested stay and `lowestPricePerNight`. Without an answer, CP could show partner rooms as available for dates nobody checked (Quân's review, #93 point 1 and `pms-master` PR #3 point 2) | Closed on 27/11 (K70): search-service sends PMS searches without dates, so `availableQuantity` is the listed quantity and prices are base prices, the contract's no-date case; the quote through the PMS checks the nights before the customer pays. T25 applies it (#93), and the PMS plan (T64) and the PMS contract (T65) state it. The arrows on this diagram do not change |
| 7 | Three rows of T10 section 9 differ from the diagram: "Routes `/api/premium/**` `[REST over HTTPS, JSON]`", "Publishes membership changes `[Kafka, cp.membership.changed]`" and "Requests event and expiry notifications `[Kafka, cp.notification.requested]`" | The diagram uses one tag per kind of line. Every gateway route is `[REST, JSON]` (T26, infrastructure note section 6), and every Kafka arrow is `Kafka over SASL`, because each CP service connects with its own SASL/SCRAM user (infrastructure note section 5.1). T03 section 9 has the membership arrow as "Reports membership changes `[Kafka over SASL, cp.membership.changed]`", the same verb as "Reports booking results" and "Reports reviewed and archived reviews" | The diagram keeps its three labels. Bach is asked on T10 (#11) to change the three rows of T10 section 9 to match, for example in #111 |

## 🔗 Liên kết kiến thức
- [[c4-rules/01-c4-modeling-rules|C4 Modeling Rules]]
- [[c4-rules/02-c4-level-rules|C4 Level Rules]]
- [[c4-rules/03-excalidraw-c4-drawing|Excalidraw C4 Drawing]]
- [[technical-documents/sdd/02-review-service-container|Review service container description (T35)]]
- [[technical-documents/sdd/07-search-service-data-model|Search service data model (T25)]]
- [[technical-documents/sdd/08-notification-service-data-model|Notification service data model (T25)]]
- [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|Bounded-context proposal]]
- [[design-rationales/01-decisions-log|Decisions Log]]
