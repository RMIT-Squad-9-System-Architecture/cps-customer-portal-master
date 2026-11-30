---
tags: [sdd, report, review-service, milestone-1, pps]
aliases: [Review Service Report Section, T39]
status: in-review
source: "T39 (#40); M1-D01, M1-P02; K41"
---
# Review Service: report section (T39)

> [!abstract] Scope
> The review-service section of the Milestone 1 report. It gives the service's responsibility and main entities (M1-D01), then traces two workflows across the diagrams (M1-P02): a customer writes a review, and the Provider Portal asks for rating statistics. Each workflow names the patterns it applies (K41). Every name in the text is taken from a diagram or the data model; section 2 shows where.

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Issue: cps-customer-portal-master#40 · Sources: [[technical-documents/sdd/01-review-service-data-model|T34]] · [[technical-documents/sdd/02-review-service-container|T35]] · [[technical-documents/c4/01-container-backend|T27]] · [[technical-documents/c4/05-component-review-components|T37]] · [[technical-documents/c4/06-component-headless-components|T38]]

## Contents
1. Report text (responsibility, entities, feature coverage, two workflows)
2. Name check (DoD test)
3. Patterns and where they appear
4. Open points

## 1. Report text

### 1.1 Responsibility

Review Service stores customer reviews of accommodation providers and calculates every rating statistic of the Customer Portal (CP SRS 2.6). A customer who has stayed with a provider can write one review of it, with an Overall score, scores for Service, Friendliness and Room, up to two preset options per subcategory and a comment of up to 1,000 words. The customer can later edit or delete the review; a deleted review is moved to an archive. The same data answers the Provider Portal and the shared PMS, which show CP's ratings next to their rooms. Review Service does not decide who may review: the Provider Portal owns the booking evidence and answers an eligibility request. It does not track bookings either: Order Service learns from review events which bookings are "Not Reviewed". On the backend container diagram it is one box that runs 2 instances registered with Service Discovery.

### 1.2 Main entities and relationships

The entities are drawn in the Review Service data model ("[Data Model - Crow's Foot ERD] Customer Portal - Review Service"). Reviews are sharded by `provider_id` across three databases (Review Shard 1, 2 and 3 Database). A small Review Routing Database, which is not sharded, holds the lookups that sit above the shards.

| Database | Entity | What it holds | Relationships |
|---|---|---|---|
| Review Routing Database | `provider_directory` | The shard of each provider | One row per provider, so a provider lives in exactly one shard |
| | `shard_load` | Active reviews per shard | Used to place a new provider on the least-loaded shard |
| | `customer_review` | Index from a customer and provider to the review | Composite key: one review per customer per provider; points to the review in its shard |
| | `preset_option` | The 18 preset options (3 subcategories, 3 star groups, 2 each) | Referenced by the options a review selects |
| Each Review Shard Database | `review` | One active review: scores, comment, reviewer name, booking ID | Refers to the customer (identity-service), the provider and the booking (Provider Portal) by ID |
| | `review_selected_option` | The preset options a review selected | Belongs to one review; refers to one preset option |
| | `archived_review`, `archived_review_selected_option` | Deleted reviews, with the same ID | Never read by statistics |
| | `outbox_message` | Review events waiting for Kafka | Written in the same transaction as the review |

The Review Cache (Redis) keeps the shard of each provider, the calculated statistics for 5 minutes, and each answer already sent to the Provider Portal or the PMS for one hour.

### 1.3 Feature coverage

| Requirement | Where it is covered |
|---|---|
| CP-RATING-S01 review from the first day of the stay, eligibility from PP | Workflow 1.4, steps 1 and 3; `review.booking_id` |
| CP-RATING-S02 list, view and edit own reviews; Overall 1 to 5 | `customer_review`; `review.overall_score`; My Reviews in Review Components |
| CP-RATING-S03 comment up to 1,000 words | `review.comment`; Review Form |
| CP-RATING-S04 delete by moving to an archive | `archived_review`, `archived_review_selected_option` |
| CP-RATING-M01 Service, Friendliness and Room scores | `review` score columns; Star Rating |
| CP-RATING-M02 two preset options per star group | `preset_option`, `review_selected_option`; Option Picker |
| CP-RATING-M03 statistics, counts and option percentages | Workflow 1.5, step 4; Rating Statistics in Review Components |
| CP-RATING-U01 answer PP on the correlated response topic | Workflow 1.5 |
| CP-RATING-U02 read only the relevant shard | `provider_directory`; workflow 1.4, step 5 and workflow 1.5, step 4 |
| CP-BOOK-S02b "Not Reviewed" and "Past" booking groups | Workflow 1.4, step 6 |

### 1.4 Workflow: a customer writes a review

Steps 1 and 4 follow "Component Diagram: Review Components (Headless)" and "Component Diagram: Headless Components (Headless)". Steps 2, 3, 5 and 6 follow "Container Diagram: Backend (Microservices)" and the Review Service data model.

1. On the provider page, or under "Not Reviewed" on the Bookings page, Page renders Review Form. useReviewEligibility checks with Security that the customer is signed in. It then calls Review Submission API, which calls the eligibility endpoint through HttpUtil to the API Gateway (Make API Calls, REST over HTTPS). The browser adds the HttpOnly session cookie, so no page script handles the token.
2. The API Gateway checks the JWE token and the Token Revocation Store. It looks up a healthy Review Service instance in Service Discovery and routes `/api/review/**` to it. Review Service checks the token again and reads the customer's ID and display name from it.
3. Review Service asks the Provider Portal whether this customer may review this provider, on `rs.booking.eligibility.request`. The answer arrives on `rs.booking.eligibility.response` with the same `correlationId`. The form opens only when the stay has started (CP-RATING-S01).
4. useReviewForm loads the preset options and keeps the two of each subcategory's star group. Review Form passes the star and option templates to the headless Star Rating and Option Picker. The customer scores, selects options, writes a comment, and submits. Review Submission API calls the create endpoint, with the `X-XSRF-TOKEN` header that the API Gateway checks on every `POST` (K68).
5. Review Service checks eligibility again and finds the provider's shard: first in the Review Cache, then in `provider_directory`. A provider with no row yet goes to the shard with the lowest count in `shard_load`. In one transaction on that Review Shard Database, it writes `review`, the `review_selected_option` rows and an `outbox_message` for `cp.review.created`. It then adds the `customer_review` row and updates `shard_load` in the Review Routing Database, and deletes the provider's statistics from the Review Cache.
6. The outbox relay publishes `cp.review.created` to Order Service. Order Service adds the provider to `reviewed_provider_replica`, so the booking moves from "Not Reviewed" to "Past" (CP-BOOK-S02b).

Patterns. The frontend follows the lecturer's layered and headless style: the UI never calls the backend, and the hook asks an API component. Security is a Facade: the hooks ask it whether the customer is signed in and never read where the session is kept. Star Rating and Option Picker are headless components, a Bridge between logic in their hooks and the look in the templates Review Form passes in, so the shared widgets hold no review rules. In the same way, the two review lists pass a loader to the Headless List (Strategy) and an item template, and the list fixes the steps of loading and rendering (Template Method). The API Gateway pattern and the Service Discovery pattern give one entry point and a healthy instance. Directory-based sharding sends the write to one shard. The Transactional Outbox pattern makes the review and its event commit together, so Order Service never misses a review even if Kafka is down at that moment.

### 1.5 Workflow: the Provider Portal asks for rating statistics

This workflow follows the Kafka arrows between Provider Portal and Review Service on "Container Diagram: Backend (Microservices)", and the Review Cache keys and tables of the Review Service data model.

1. When the Provider Portal needs a provider's ratings, for example to show an Accommodation Provider the reviews of its branches (PP-SEARCH-P02, lecturer answer in Project Discussion thread 10 on 30/11), it sends a statistics request on `rs.rating.statistics.request`. The Kafka key is `providerId`, and the envelope carries a `correlationId` (CP-RATING-U01).
2. Both Review Service instances read the request topics in one consumer group, so one of them takes the message.
3. If `review:answered:{correlationId}` is already in the Review Cache, the request is a resend, and the stored answer is sent again unchanged (contract 8.3).
4. Otherwise the instance reads `review:stats:{providerId}:{scope}`. On a miss, it finds the shard (`review:shard:{providerId}`, then `provider_directory`) and calculates the statistics from `review` and `review_selected_option` in that one Review Shard Database (CP-RATING-U02). It then caches the result for 5 minutes. A provider without a directory row has no reviews, so the answer is zero counts and no shard is read.
5. The instance stores the answer under `review:answered:{correlationId}` for one hour and publishes `RatingStatistics` on `rs.rating.statistics.response` with the same `correlationId`. The PMS asks for summaries and reviews of shared providers in the same way, on `pms.rating.*`.

Patterns. Request and reply over Kafka matched by correlation ID, with an idempotent responder, so a resend never gets different numbers. Competing consumers share the requests between the two instances, and one takes over if the other fails (CP SRS section 3). Cache-aside keeps repeated requests off the shards. Directory-based sharding keeps each calculation on one database.

## 2. Name check (DoD test)

Every name used in section 1 and where it appears.

| Name | Where it appears |
|---|---|
| Review Service, API Gateway, Service Discovery, Token Revocation Store, Review Cache, Order Service, Provider Portal, PMS | T27 boxes |
| Review Routing Database, Review Shard 1, 2 and 3 Database | T27 cylinders |
| "Runs 2 instances registered with Service Discovery" | T27, Review Service box |
| Make API Calls (REST over HTTPS, JSON); Routes `/api/review/**` | T27 arrows; T37 HttpUtil → Backend |
| `rs.booking.eligibility.request` and `.response`, `rs.rating.statistics.request` and `.response`, `pms.rating.*`, `cp.review.created` | T27 arrow labels; T35 section 7 |
| Page, Review Form, useReviewEligibility, useReviewForm, Review Submission API, Rating Statistics, My Reviews, Security, HttpUtil | T37 |
| Eligibility endpoint, create endpoint | T37, Review Submission API ("Calls the eligibility, preset options, create and edit endpoints"); paths in T35 section 5 |
| `RatingStatistics` | T34 ERD, Review Cache box (value of `review:stats:*`) |
| Outbox relay | T34, process 4 ("Outbox relay") |
| Star Rating, Option Picker, Headless List | T38 |
| `provider_directory`, `shard_load`, `customer_review`, `preset_option`, `review`, `review_selected_option`, `archived_review`, `archived_review_selected_option`, `outbox_message` | T34 ERD (T36 copies it) |
| `review:shard:*`, `review:stats:*`, `review:answered:*` | T34 section 6; T27 Review Cache description ("Shard lookups, rating statistics and answers already sent") |
| `reviewed_provider_replica` | Order-service data model (T02), section on review events |
| HttpOnly session cookie, `X-XSRF-TOKEN` | K68; T17 HttpUtil description ("with the HttpOnly session cookie and the CSRF header"); T26 infrastructure note, section 2.3 |

## 3. Patterns and where they appear

| Pattern | Workflow | Diagram or model |
|---|---|---|
| Layered frontend | Write a review, step 1 | T37 |
| Facade | Write a review, step 1 (Security) | T37 |
| Bridge (headless component) | Write a review, step 4 (Star Rating, Option Picker) | T38 |
| Strategy, Template Method | Review lists passing a loader and an item template to the Headless List | T37, T38 |
| API Gateway, Service Discovery | Write a review, step 2 | T27 |
| Directory-based sharding | Both workflows | T34 (`provider_directory`), T27 shard cylinders |
| Transactional Outbox | Write a review, steps 5 and 6 | T34 (`outbox_message`) |
| Request and reply with correlation ID, idempotent responder | Statistics, steps 1, 3 and 5 | T35 section 7, T34 (`review:answered:*`) |
| Competing consumers | Statistics, step 2 | T35 section 4 |
| Cache-aside | Statistics, step 4 | T34 section 6, T27 Review Cache |

## 4. Open points

| # | Point | Owner | Action |
|---|---|---|---|
| 1 | Frontend container names (Page, Security, HttpUtil, State Management) come from T37 until T17 is merged | Quân (T17) | Closed on 30/11: T17 (#145, merged 30/11) uses the same names and "Make API Calls [REST over HTTPS, JSON]", so section 2 keeps them; the cookie row now cites the T17 HttpUtil description |

## 🔗 Related notes
- [[technical-documents/sdd/01-review-service-data-model|Review service data model (T34)]]
- [[technical-documents/sdd/02-review-service-container|Review service container (T35)]]
- [[technical-documents/sdd/03-scalability|Scalability (T40)]]
- [[technical-documents/c4/01-container-backend|Backend container diagram (T27)]]
- [[technical-documents/c4/05-component-review-components|Review Components (T37)]]
- [[design-rationales/01-decisions-log|Decisions Log (K41, K57, K58, K68)]]
