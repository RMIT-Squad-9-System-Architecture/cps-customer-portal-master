---
tags: [sdd, container, review-service, milestone-1, pps]
aliases: [Review Service Container, T35]
status: accepted
---
# 📦 Review Service — Container Description (T35)

> [!abstract] Summary
> Input for the backend container diagram (T27). review-service is a Spring Boot microservice that owns customer reviews of accommodation providers and calculates every rating statistic (CP SRS 2.6). It runs two instances registered with Service Discovery, stores data in one routing database and three shard databases (PostgreSQL), uses Redis for routing and statistics cache, serves the CP frontend through the API Gateway, answers the rating requests of PP and the PMS, asks PP for review eligibility, and publishes review events to order-service. Data model: [[technical-documents/sdd/01-review-service-data-model|T34]].

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Issue: cps-customer-portal-master#36 · Diagram that uses this note: T27 (#28)

## Contents
1. Box on the diagram
2. Responsibility
3. Technology and data stores
4. Instances
5. HTTP endpoints for the CP frontend
6. Token checks
7. Kafka topics
8. Connections to PP, PMS and external systems
9. Relationships for the container diagram
10. Open points
11. Consistency check

## 1. Box on the diagram

```text
┌───────────────────────────────────────────────┐
│              Review Service x 2               │─┐  ← name with the instance count (MI-3)
│           [Container: Spring Boot]            │ │  ← kind and technology
│                                               │ │
│  Stores customer reviews and calculates       │ │  ← responsibility
│  rating statistics. Runs 2 instances          │ │  ← instance count in words (MI-3)
│  registered with Service Discovery.           │ │
└───────────────────────────────────────────────┘ │
  └───────────────────────────────────────────────┘  ← second instance (MI-1, MI-2)
```

Two stacked boxes, one for each instance, with the text on the top box only (multi-instance rules MI-1 to MI-3 and MI-7 in `c4-rules/03`, K72). The Security Filter is a component, so it is not named on the container box. At this level, the arrow "Checks token revocation" to the Token Revocation Store shows that the service checks tokens itself (section 6). The Security Filter is drawn only on the backend component diagrams (T04 order-service, T11 premium-service, K06); review-service uses the same filter.

## 2. Responsibility

| Does | Does not |
|---|---|
| Create, edit, list and archive a customer's reviews of a provider (CP-RATING-S01 to S04) | Decide booking eligibility: PP owns the booking evidence (PP-API-10) |
| Capture Overall, Service, Friendliness and Room scores and preset options (CP-RATING-M01, M02) | Store customer profiles: the display name arrives as a JWE claim (N6) |
| Calculate rating statistics and summaries on request (CP-RATING-M03) and answer PP (CP-RATING-U01) and the PMS (K57) | Push rating changes to PP: no real-time rating publication (PP-RATING-U02) |
| Read only the shard of the requested provider (CP-RATING-U02) | Track bookings: order-service keeps "reviewed or not" from review events |

## 3. Technology and data stores

| Item | Choice |
|---|---|
| Runtime | Spring Boot (Java 21), Spring Kafka, Spring Data JPA, Flyway per database |
| Databases (one connection string each, BE-U03) | `Review Routing Database [Container: PostgreSQL Database]`: shard directory, customer index, preset options. `Review Shard 1 Database`, `Review Shard 2 Database`, `Review Shard 3 Database` `[Container: PostgreSQL Database]`: reviews, archive, outbox; shard key `providerId`. One cylinder per shard (O4, MI-7) |
| Cache | `Review Cache [Container: Redis]`: `review:shard:{providerId}` (no expiry, rewritten when a provider moves shard); `review:stats:{providerId}:{scope}` and `review:summary:{providerId}` (cache-aside, 5-minute expiry, deleted on change); `review:answered:{correlationId}` (answers already sent to PP or the PMS, 1-hour expiry, contract 8.3). Same keys as section 6 of the data model (T34) |
| Token revocation | `Token Revocation Store [Container: Redis]`, the dedicated instance owned by identity-service (CP-LOGIN-M04); review-service only reads it |

Box names for the two Redis instances follow K59; keep them identical across diagrams (T26, T27).

## 4. Instances

| Item | Value |
|---|---|
| Instances | 2, same databases, same Redis (CP section 3: rating requests continue through a redundant service when the primary fails) |
| Registration | Each instance registers with `Service Discovery [Container: Eureka]` using credentials (BE-U06) and sends heartbeats |
| HTTP routing | API Gateway picks a healthy instance from Service Discovery |
| Kafka, request topics | Both instances join one consumer group for the request topics of PP (3 partitions each, conventions 8.4) and of the PMS, so they share the work and a failed instance's partitions move to the other |
| Kafka, reply topic | Each instance reads `rs.booking.eligibility.response` in its own consumer group, so every instance sees every reply and keeps only the `correlationId`s it is waiting for (contract 8.3: unknown ones are dropped) |

## 5. HTTP endpoints for the CP frontend

This is the official list for the frontend (T37, T38) and the gateway (T26), K58. PP's endpoints are in the API contract (CP-API-01 to 03).

Gateway route: `/api/review/**` → review-service.

| Method | Path | Purpose | Requirement |
|---|---|---|---|
| `POST` | `/api/review/reviews` | Create a review after the eligibility check | CP-RATING-S01, S02, S03, M01, M02 |
| `PUT` | `/api/review/reviews/{reviewId}` | Edit the caller's own review | CP-RATING-S02 |
| `DELETE` | `/api/review/reviews/{reviewId}` | Archive the caller's own review | CP-RATING-S04 |
| `GET` | `/api/review/reviews/me` | List the caller's reviews, newest first. Each item: `reviewId`, `providerId`, `overallScore`, `serviceScore`, `friendlinessScore`, `roomScore`, `selectedOptionCodes`, `comment`, `createdAt`, `updatedAt`. The provider name is not stored here: My Reviews reads it from `GET /api/search/providers/{providerId}` (PP-API-03), so a renamed provider shows its current name. One extra call per card; M2 may add a `provider_name` snapshot like `reviewer_name` (N6) if the list gets slow | CP-RATING-S02 |
| `GET` | `/api/review/providers/{providerId}/reviews` | Comments on CP's provider page, newest first | CP-RATING-M03 ("provide review data"); CP SRS section 1 ("read provider ratings and reviews") |
| `GET` | `/api/review/providers/{providerId}/rating-statistics` | Statistics on CP's provider page | CP-RATING-M03 |
| `GET` | `/api/review/preset-options` | The 18 preset options for the review form | CP-RATING-M02 |
| `GET` | `/api/review/eligibility?providerId=` | Show or hide "Write a review" | CP-RATING-S01 |

Errors. Every error uses the error object of the API contract (conventions section 6), so HttpUtil turns them into one shape (T37).

| Status | Code | When |
|---|---|---|
| 400 | `INVALID_REVIEW` | A score outside 1 to 5, more than two options in a star group, an option of another group, or a comment over 1,000 words |
| 401 | Set by the API Gateway | No valid session on an endpoint that needs one (infrastructure note, section 2.3); review-service does not send it |
| 403 | `NOT_REVIEW_OWNER` | `PUT` or `DELETE` on a review of another customer |
| 404 | `REVIEW_NOT_FOUND` | Unknown `reviewId`, or a review already archived |
| 409 | `REVIEW_EXISTS` | The customer already has a review of this provider (`customer_review` key) |
| 422 | `NOT_ELIGIBLE` | PP answers that the stay has not started (CP-RATING-S01) |
| 503 | `ELIGIBILITY_UNAVAILABLE`, `REVIEW_STORE_UNAVAILABLE` | PP has not answered the fourth attempt (section 7, contract 8.3), or the provider's shard or the Review Routing Database is down; `retryable` true |

Partner REST (Simplex, Medium): PP calls `{CP_GATEWAY_URL}/api/v1/partner/providers/{providerId}/rating-statistics`, `/rating-summaries` and `/providers/{providerId}/reviews`; the gateway checks `X-Api-Key` (INT-M03) and routes to review-service. At Ultimo the same calls use Kafka (section 7) and do not pass the gateway.

## 6. Token checks

| Step | Who | Check |
|---|---|---|
| 1 | API Gateway | Decrypts the JWE access token and checks expiry and revocation in `Token Revocation Store` before routing, whenever the request carries the session cookie |
| 2 | Security Filter inside review-service | Checks the JWE and revocation again, then reads `accountId`, `role` and `displayName` from the claims (O2, K32) |
| 3 | Review service logic | Edit and delete only when `review.customer_id` equals the caller's `accountId` |

Two reads are public, because a guest can open the provider page (T37 section 7): `GET /api/review/providers/{providerId}/reviews` and `GET /api/review/providers/{providerId}/rating-statistics`. A request without a session reaches them as a guest. A request with the session cookie is still checked in steps 1 and 2. Every other review endpoint needs a session (T26, `13-backend-infrastructure-container.md` section 2.2).

Partner REST requests carry `X-Api-Key` instead of a customer token; review-service accepts them only on the partner routes.

## 7. Kafka topics

Topic names come from the API contract (`02-kafka-topics.md`); internal CP topics use event names (O3). Under contract rule 8.4 the consumer creates the topic, so review-service creates the four topics it consumes from PP.

| Direction | Topic | Key | Payload | Partner / service | Created by |
|---|---|---|---|---|---|
| Consumes | `rs.rating.statistics.request` | `providerId` | `RatingStatisticsRequest` | PP (CP-API-01) | review-service |
| Produces | `rs.rating.statistics.response` | `providerId` | `RatingStatistics` | PP | PP |
| Consumes | `rs.rating.summaries.request` | none | `RatingSummariesRequest` | PP (CP-API-02) | review-service |
| Produces | `rs.rating.summaries.response` | none | `RatingSummaries` | PP | PP |
| Consumes | `rs.rating.reviews.request` | `providerId` | `ReviewsRequest` | PP (CP-API-03) | review-service |
| Produces | `rs.rating.reviews.response` | `providerId` | `ReviewPage` | PP | PP |
| Produces | `rs.booking.eligibility.request` | `customerId` | `EligibilityRequest` | PP (PP-API-10) | PP |
| Consumes | `rs.booking.eligibility.response` | `customerId` | `ReviewEligibility` | PP | review-service |
| Consumes | `pms.rating.summaries.request` | PMS contract | `RatingSummariesRequest` | PMS (K57) | PMS contract |
| Produces | `pms.rating.summaries.response` | PMS contract | `RatingSummaries` | PMS | PMS contract |
| Consumes | `pms.rating.reviews.request` | PMS contract | `ReviewsRequest` | PMS (K57) | PMS contract |
| Produces | `pms.rating.reviews.response` | PMS contract | `ReviewPage` | PMS | PMS contract |
| Produces (outbox) | `cp.review.created` | `customerId` | `reviewId`, `customerId`, `providerId`, `bookingId` | order-service (N4) | order-service |
| Produces (outbox) | `cp.review.archived` | `customerId` | `reviewId`, `customerId`, `providerId` | order-service (N4) | order-service |

Request and response rules (contract 8.3): every message uses the envelope; review-service matches eligibility responses by `correlationId`, waits 10 seconds and, on a timeout or an `ERROR` with `retryable` true, resends with a new `messageId`, the same `correlationId` and `attempt` increased by 1, after 2, 4 and 8 seconds. If the fourth attempt gets no answer (54 seconds in the worst case, inside the gateway's 60 seconds for this route, infrastructure note section 2.2), `GET /api/review/eligibility` returns `503` with code `ELIGIBILITY_UNAVAILABLE` and `retryable` true, and the form stays closed with "Try again"; `POST /api/review/reviews` never saves a review without an answer from PP. It answers each `correlationId` of PP or the PMS once and sends the same answer to a resend.

The four `pms.rating.*` topics sit on Squad 9's broker on Machine 4, where the PMS connects with its own SASL/SCRAM user (K62). The PMS envelope adds `squadCode`. The names come from K64; keys, partitions and who creates the topics are fixed in the PMS contract with Squad 10.

## 8. Connections to PP, PMS and external systems

| With | Purpose | Simplex, Medium | Ultimo |
|---|---|---|---|
| Provider Portal | PP asks for rating statistics, summaries and reviews | `[REST over HTTPS, JSON]` through CP's API Gateway, `X-Api-Key` | `[Kafka, rs.rating.*.request]` in, `[Kafka, rs.rating.*.response]` out |
| Provider Portal (security) | Each service of a subsystem connects to Kafka with its own SASL/SCRAM user over TLS; topic ACLs let each user write only the topics its service produces and read only the topics its service consumes (API contract, conventions section 3; K75) | `X-Api-Key` checked by the gateway (INT-M03) | SASL/SCRAM + topic ACLs |
| Provider Portal (rate limits) | CP limits PP's calls to the rating APIs (BE-U04; API contract, `03-quality-attributes.md` section 4) | Gateway, per partner key: CP-API-02 25 requests per second, CP-API-01 and CP-API-03 10 requests per second (sliding window); above that `429 RATE_LIMITED` with `Retry-After` | Kafka client quota on PP's SASL user: `producer_byte_rate` 5 MiB per second; the broker delays PP's messages instead of rejecting them |
| Provider Portal | review-service asks whether a customer may review a provider | `[REST over HTTPS, JSON]` to `{PP_GATEWAY_URL}/api/v1/partner/customers/{customerId}/review-eligibility` | `[Kafka, rs.booking.eligibility.request]` out, `[Kafka, rs.booking.eligibility.response]` in |
| PMS | PMS asks for the rating summaries of shared providers and the reviews of one provider, so ratings and reviews of shared rooms are available on the partner platform (CP SRS section 1, K57) | | `[Kafka over SASL, pms.rating.summaries.request, pms.rating.reviews.request]` in, `[Kafka over SASL, pms.rating.summaries.response, pms.rating.reviews.response]` out; names from K64, fixed in the PMS contract with Squad 10 |
| External systems (PayPal, email, SSO) | None: review-service calls no external system | | |

## 9. Relationships for the container diagram

Review Service and its neighbours are drawn on the backend container diagram, [[technical-documents/c4/01-container-backend|Container Diagram: Backend (Microservices)]] (T27, `technical-documents/c4/01-container-backend.excalidraw.md`). Under K65 every C4 diagram is drawn in Excalidraw, so the HTML preview that stood here was removed in T27's PR.

Ready for T27, following `c4-rules/02` section 2.1.

| From | To | Label |
|---|---|---|
| API Gateway | Review Service | Routes `/api/review/**` `[REST, JSON]`. Partner rating calls pass the gateway only at Simplex and Medium (section 5), so the Ultimo diagram does not show them |
| Review Service | Service Discovery | Registers on start-up and sends heartbeats `[REST, JSON]` (via the Microservices group) |
| Review Service | Review Routing Database | Reads/writes shard directory, customer index, preset options |
| Review Service | Review Shard 1/2/3 Database | Reads/writes reviews, archive and outbox |
| Review Service | Review Cache | Reads/writes shard lookups and rating statistics |
| Review Service | Token Revocation Store | Checks token revocation (via the Microservices group) |
| Provider Portal | Review Service | Requests rating statistics, summaries and reviews `[Kafka over SASL, rs.rating.statistics.request, rs.rating.summaries.request, rs.rating.reviews.request]` |
| Review Service | Provider Portal | Returns rating statistics, summaries and reviews `[Kafka over SASL, rs.rating.statistics.response, rs.rating.summaries.response, rs.rating.reviews.response]` |
| Review Service | Provider Portal | Asks for review eligibility `[Kafka over SASL, rs.booking.eligibility.request]` |
| Provider Portal | Review Service | Returns review eligibility `[Kafka over SASL, rs.booking.eligibility.response]` |
| Review Service | Order Service | Reports reviewed and archived reviews `[Kafka over SASL, cp.review.created, cp.review.archived]` |
| PMS | Review Service | Requests rating summaries and reviews of shared providers `[Kafka over SASL, pms.rating.summaries.request, pms.rating.reviews.request]` |
| Review Service | PMS | Returns rating summaries and reviews `[Kafka over SASL, pms.rating.summaries.response, pms.rating.reviews.response]` |

## 10. Open points

| # | Point | Why it matters | Proposed handling |
|---|---|---|---|
| 1 | Frontend endpoints (section 5) | Not agreed by the team | **Resolved (K58):** the eight endpoints are the official list for T37, T38 and T26, under the gateway route `/api/review/**` |
| 2 | Resent PP requests must get the **stored** response (contract 8.3) | A resend must not return different numbers | **Resolved:** Redis key `review:answered:{correlationId}` (1-hour expiry) stores each answer; review-service checks it before calculating (T34, PR #74) |
| 3 | Eligibility responses with two instances | `rs.booking.eligibility.response` is split across partitions by `customerId`; the reply may reach the instance that did not send the request | **Proposed (section 4):** one consumer group per instance on the reply topic; each instance drops unknown `correlationId`s |
| 4 | Eligibility over Kafka in a user request | Creating a review would wait for PP (10 seconds per attempt, resends after 2, 4 and 8 seconds, `503` after the fourth attempt) | **Agreed:** the frontend calls `GET /api/review/eligibility` before opening the form, so the customer never waits on submit; `POST` still re-checks eligibility |
| 5 | PMS | The lecturer requires every team to connect; K36 connects review-service only if the PMS contract shares reviews | **Agreed by CP and PP (K57, PP's PM8):** review-service answers the PMS with rating summaries and reviews, like CP-API-02 and CP-API-03. The topic names (K64) and the PMS's SASL user (K62) wait for Squad 10 in the PMS contract (Teams 19 and 20, K44) |
| 6 | Redis box names | Must match T26 and T27 | **Resolved (K59):** `Review Cache` and `Token Revocation Store` |
| 7 | Partner authentication on Kafka | INT-M03 only covers REST (`X-Api-Key`); Ultimo traffic bypasses the gateway | **Resolved:** the API contract already requires it (conventions section 3): each service of a subsystem has its own SASL/SCRAM user over TLS and topic ACLs (K75). The Kafka arrows to PP and order-service show `[Kafka over SASL, …]`. The PMS arrows show it too, because the PMS gets its own SASL/SCRAM user with ACLs on `pms.*` only (K62, pending Squad 10) |

## 11. Consistency check

Checked against the bounded-context proposal (`design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal.md`), the C4 rules and the API contract (`squad-9-room-scanner-api-contract`, branch `feature/contract-1.0.0`, which merged into `main` as d290c63 on 1/12). CC-05, CC-07 and CC-09 were checked again on `main` on 2/12.

| ID | Check | Source | Result |
|---|---|---|---|
| CC-01 | Service name and label `Review Service [Container: Spring Boot]` | `c4-rules/02` 2.1 | Same |
| CC-02 | Two instances | Bounded-context split A ("review-service x2"), CP section 3 | Same |
| CC-03 | review-service answers CP-API-01 to 03 itself (no adapter) | R7-A | Same |
| CC-04 | Events to order-service are `cp.review.created` and `cp.review.archived` | N4, split A diagram | Same |
| CC-05 | All eight PP topics exist with the same key and direction | `02-kafka-topics.md` rows 17, 18, 20 to 25 | Same |
| CC-06 | Token checked by gateway and again by the service | O2, K32 | Same |
| CC-07 | Shard key `providerId`, one cylinder per shard | Contract "Shard routing (R-10)", O4 | Same |
| CC-08 | No connection to PayPal, email or SSO; the PMS asks for rating summaries and reviews | K36, K57, bounded-context split A and E3, contract `pp-provided/04` | Same |
| CC-09 | Kafka authentication and partner rate limits match the contract | Contract conventions section 3, `03-quality-attributes.md` section 4 | Same |

## 🔗 Related notes
- [[technical-documents/sdd/01-review-service-data-model|Review service data model (T34)]]
- [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|Bounded-context proposal]]
- [[c4-rules/02-c4-level-rules|C4 level rules]]
- [[design-rationales/01-decisions-log|Decisions Log (K57, K58, K59, K62, K64)]]
