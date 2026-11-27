---
tags: [c4, context, customer-portal, milestone-1, pps]
aliases: [Customer Portal System Context Diagram, CP C1]
status: draft
---
# 🌐 System Context Diagram: Customer Portal (Microservices)

> [!abstract] Summary
> The system context diagram (C1) of the Customer Portal, drawn in Excalidraw with the lecturer's C4 convention as written in `c4-rules/`. Following that convention, a microservices system at C1 shows its big blocks: the Frontend, and inside the Backend the API Gateway, Service Discovery and the six microservices. Around it are the two people who use it (Customer, Admin), the Provider Portal of Team 17, the PMS, PayPal, Google Identity and the Email Provider. It was drawn on 27 November 2026 for slide 11 of the Milestone 1 Progress Meeting (K73). It is not one of the six diagrams Common Requirements 2.1 asks Team 18 to submit, and every name on it follows the backend container diagram (T27).

**Navigation:** ⬆ [[technical-documents/c4/00-index|C4 Architecture]] · Next level: [[technical-documents/c4/01-container-backend|Container Diagram: Backend (T27)]] · Rules: [[c4-rules/01-c4-modeling-rules|C4 Modeling Rules]], section 2

## Contents
1. Diagram
2. Spec: elements
3. Spec: relationships
4. Checks after drawing
5. Open points

## 1. Diagram

![[technical-documents/c4/07-context-customer-portal.excalidraw]]

*Source: `07-context-customer-portal.excalidraw.md`, exported as `07-context-customer-portal.excalidraw.svg` for readers outside Obsidian ([SVG](07-context-customer-portal.excalidraw.svg)). The legend is in the lower left corner.*

| Item | Content |
|---|---|
| Level | C1, System Context, in the lecturer's form: the system boundary is open and shows the Frontend and every microservice (`c4-rules/01`, section 2, row System Context) |
| Boundaries, outer to inner | `Customer Portal [Software System]`, `Backend [Software System]`, `Microservices [Microservice Group]` |
| Labels | `[Person]`, `[Software System]`, `[Edge service]`, `[Platform service]`, `[Microservice]`, `[Partner system]` (`c4-rules/01`, labels by level and section 7) |
| Not drawn | Databases, caches and storage, which belong to one service each and are on T27; the Kafka broker (`c4-rules/03`, section 3) |
| Use | Slide 11 of the Progress Meeting deck, before the two views of T27 ([[documents/presentations/00-index\|Presentations]]) |

## 2. Spec: elements

| Name | Label | Description on the box | Position | Source |
|---|---|---|---|---|
| Customer | `[Person]` | Searches, books and pays for rooms, writes reviews, buys Premium | Left | CP SRS section 2 |
| Admin | `[Person]` | Admin staff who create and manage regional events | Left, under Customer | CP-EVENT-S01 |
| Frontend | `[Software System]` | React web app for customers and admins; calls the backend only through the API Gateway | Inside Customer Portal, outside Backend | T27 |
| API Gateway | `[Edge service]` | Spring Cloud Gateway; single entry with routing to healthy instances, rate limits, first token check, circuit breaker for login | Backend, top row | T27, BE-U04, BE-U05, BE-U07, BE-U08 |
| Service Discovery | `[Platform service]` | Eureka; where each microservice instance runs, registration needs credentials | Backend, top row | T27, BE-U06, L2 |
| Identity Service x 2 | `[Microservice]` | Registration, local and Google login, tokens and profiles; accounts sharded by country; runs 2 instances | Microservices group | T27, K72 |
| Notification Service | `[Microservice]` | Emails, real-time in-app notifications, inbox for offline customers | Microservices group | T25, T27 |
| Premium Service | `[Microservice]` | Premium plan, regional events, event favorites sent to the Provider Portal | Microservices group | T09, T27 |
| Order Service | `[Microservice]` | Quotes, escrow payment and the booking saga, through the Provider Portal or the PMS | Microservices group | T02, T27 |
| Search Service | `[Microservice]` | Room search through the Provider Portal, or the PMS for the partner squad's cities | Microservices group | T25, T27 |
| Review Service x 2 | `[Microservice]` | Reviews and rating statistics, sharded by provider; runs 2 instances | Microservices group | T34, T35, K72 |
| PayPal | `[Software System]` | Sandbox payments; the platform account holds booking money in escrow | Right, top | K15, K63 |
| Property Management System | `[Software System]` | The PMS, shared by Squad 9 and Squad 10 on Machine 5; keeps a copy of shared rooms and ratings | Right, under PayPal | BE-U09, DEP-U05, K37 |
| Google Identity | `[Software System]` | Google sign-in (OpenID Connect) for SSO registration and login | Bottom | CP-REG-U01, CP-LOGIN-U01 |
| Email Provider | `[Software System]` | SMTP relay that delivers emails to customers | Bottom | CP-REG-S03 |
| Provider Portal | `[Partner system]` | Subsystem of Team 17: providers, rooms, quotes, bookings, booking outcomes and room suggestions for events | Bottom, under the four services that talk to it | CP SRS section 3 |

## 3. Spec: relationships

At C1 one arrow per direction sums up the messages and calls between two elements. Where T27 has several Kafka topics in the same direction, the arrow names the topic family with `*`, and the legend says so; T27 lists every topic by name. Request and response stay two opposite arrows (`c4-rules/03`, section 3).

| From | To | Label | Source |
|---|---|---|---|
| Customer | Frontend | Searches, books, pays and reviews `[HTTPS]` | CP SRS section 2 |
| Admin | Frontend | Creates and manages regional events `[HTTPS]` | CP-EVENT-S01 |
| Frontend | API Gateway | Makes API calls and opens notifications `[REST over HTTPS, JSON; WebSocket, JSON]` | T27 |
| API Gateway | Microservices group | Routes `/api/<service>/**` `[REST, JSON]` | T27, K58 |
| API Gateway | Service Discovery | Looks up healthy instances `[REST, JSON]` | T27, L2 |
| Microservices group | Service Discovery | Registers on start-up and sends heartbeats `[REST, JSON]` | T27, L2 |
| Identity Service | Google Identity | Authenticates SSO users `[OpenID Connect over HTTPS]` | T27 |
| Notification Service | Email Provider | Sends emails `[SMTP]` | T27 |
| Premium Service | PayPal | Creates and captures Premium payments `[REST over HTTPS, JSON]` | T27 |
| Order Service | PayPal | Authorizes, captures and refunds booking payments `[REST over HTTPS, JSON]` | T27, K47, K63 |
| Order Service | PMS | Requests partner-squad quotes and bookings `[Kafka, pms.booking.*.request]` | T27, K36, K63 |
| PMS | Order Service | Returns quotes and booking results, sends outcomes `[Kafka, pms.booking.*.response, pms.booking.outcome]` | T27 |
| Search Service | PMS | Searches partner-squad providers and rooms `[Kafka, pms.search.*.request]` | T27, K64, K70 |
| PMS | Search Service | Returns search results `[Kafka, pms.search.*.response]` | T27 |
| PMS | Review Service | Requests ratings and reviews of shared providers `[Kafka, pms.rating.*.request]` | T27, K57 |
| Review Service | PMS | Returns ratings and reviews `[Kafka, pms.rating.*.response]` | T27, K57 |
| Premium Service | Provider Portal | Sends event favorites and gets cities `[Kafka, rs.event.favorite; REST over HTTPS, JSON]` | T27, PP-API-01 |
| Provider Portal | Premium Service | Publishes event suggestions `[Kafka, rs.event.notification]` | T27 |
| Order Service | Provider Portal | Requests quotes, bookings and cancellations, reads booking status `[Kafka, rs.booking.*.request; REST over HTTPS, JSON]` | T27, PP-API-09 |
| Provider Portal | Order Service | Returns quotes and results, sends outcomes `[Kafka, rs.booking.*.response, rs.booking.outcome]` | T27 |
| Search Service | Provider Portal | Searches providers and rooms, gets cities `[Kafka, rs.search.*.request; REST over HTTPS, JSON]` | T27, PP-API-01 |
| Provider Portal | Search Service | Returns search results `[Kafka, rs.search.*.response]` | T27 |
| Provider Portal | Review Service | Requests ratings and reviews, returns review eligibility `[Kafka, rs.rating.*.request, rs.booking.eligibility.response]` | T27 |
| Review Service | Provider Portal | Returns ratings and reviews, asks for review eligibility `[Kafka, rs.rating.*.response, rs.booking.eligibility.request]` | T27 |

## 4. Checks after drawing

| Check | Source | Result |
|---|---|---|
| C1 shows the big blocks | `c4-rules/01`, section 2 | Frontend, API Gateway, Service Discovery and all six microservices inside the Customer Portal boundary |
| Labels by level | `c4-rules/01`, sections 2 and 7 | `[Microservice]`, `[Edge service]`, `[Platform service]` inside; `[Software System]` and `[Partner system]` outside; no technology in a label |
| L2 Service Discovery | `c4-rules/01`, section 3 | Arrow from the gateway ("Looks up healthy instances") and from the group ("Registers on start-up and sends heartbeats"); the lecturer's two group sentences are in the legend |
| Instances | MI-1 to MI-10, K72 | `Identity Service x 2` and `Review Service x 2` are two stacked boxes; their descriptions say "Runs 2 instances registered with Service Discovery" |
| Arrows | `c4-rules/03`, section 3 | 24 arrows, each with a verb label and the protocol; Kafka request and response are opposite arrows; no broker box |
| Connectivity | `c4-rules/01`, section 5 | Every element has at least one relationship; the Frontend reaches the services only through the gateway |
| Layout | `c4-rules/03`, section 5 | No arrow crosses another arrow or passes through a box. Lines cross only boundary lines |
| Names | `c4-rules/02`, U1 | Every name matches T27 |
| Excalidraw file | `c4-rules/03`, section 1 | Uncompressed JSON, arrows bound to their boxes with at least three points, SVG exported next to it, index updated |

## 5. Open points

| # | Point | Proposed handling |
|---|---|---|
| 1 | The diagram is not one of the six diagrams Common Requirements 2.1 asks for, and `c4-rules/02` does not submit a C1 at M1 (O1) | Used for the Progress Meeting only (K73). Whether it goes into the M1 report is decided after the meeting |
| 2 | The `pms.*` topic families are provisional | They follow T27 until the PMS contract (T65, T66) is merged |
| 3 | The boxes of Identity Service, Order Service and Premium Service follow T27, which follows drafts | They change with T27 when T03, T10 and T16 are merged |

## 🔗 Liên kết kiến thức
- [[technical-documents/c4/01-container-backend|Container Diagram: Backend (T27)]]
- [[c4-rules/01-c4-modeling-rules|C4 Modeling Rules]]
- [[c4-rules/02-c4-level-rules|C4 Level Rules]]
- [[c4-rules/03-excalidraw-c4-drawing|Excalidraw C4 Drawing]]
- [[design-rationales/01-decisions-log|Decisions Log]]
- [[documents/presentations/00-index|Presentations]]
