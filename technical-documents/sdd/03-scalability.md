---
tags: [sdd, quality-attribute, scalability, review-service, pps]
aliases: [Scalability, T40 Scalability]
source: "T40 (#41); M1-P03; five-part frame in c4-rules/04 section 1"
---
# Scalability: two advantages and two limitations

> [!abstract] Scope
> The Scalability section of the Milestone 1 report (M1-P03). Each paragraph follows the five-part frame in `c4-rules/04` section 1: quality, claim, evidence, explanation, context. Advantage paragraphs do not mention limitations; the trade-off is shown by the separate limitation paragraphs. Evidence comes from the backend container diagram (T27), the CP data model (T36, from the review-service data model T34), the API contract and the SRS.

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Related: [[technical-documents/sdd/01-review-service-data-model|Review-service data model]] · [[technical-documents/sdd/02-review-service-container|Review-service container]]

## 1. Report text

**Scalability, advantage 1.** Review storage grows by adding shards, not by moving to a bigger database. CP-RATING-U02 and BE-M07 require review data to be sharded and read only from the relevant shards, and the backend container diagram draws three Review Shard databases next to one Review Routing Database. In the data model, the `provider_directory` table maps each provider to one shard, and `shard_load` counts the active reviews in each shard. When a newly listed hotel in Vietnam or Thailand gets its first review, review-service places it on the shard with the fewest active reviews. A fourth shard needs only a new database and new rows in `provider_directory`, and no existing provider has to move. As more providers join RoomScanner and customers write more reviews, the team can add review capacity one database at a time, and each rating request still reads a single shard of about the same size, so customers comparing hotels before booking see ratings as quickly as on launch day.

**Scalability, advantage 2.** More review-service instances can be added without changing its code or the partner contract. On the backend container diagram, the Review Service box says "Runs 2 instances registered with Service Discovery", and the API Gateway has the arrow "Looks up healthy instances" to Service Discovery. The API contract gives every Kafka topic 3 partitions so that instances of the consuming service share the load, and both review-service instances read the `rs.rating.*.request` topics in one consumer group. A new instance registers with Service Discovery, the gateway starts routing `/api/review/**` calls to it, and Kafka hands it a share of the request partitions. No instance keeps state of its own: each request carries its JWE token, and the shard lookups and rating statistics sit in the shared Cache Redis. RoomScanner can therefore pay for extra instances only in busy seasons such as Tet in Vietnam and Songkran in Thailand, and the Provider Portal still gets rating statistics quickly when it shows hotels to its own customers.

**Scalability, limitation 1.** The load of one very popular provider cannot be spread over several shards. In the data model, `provider_id` is the primary key of `provider_directory`, so all reviews of a provider sit in exactly one Review Shard database, and the statistics for that provider (CP-API-01) are calculated from that shard alone. If a large resort in Phu Quoc collects far more reviews than other providers, its shard holds more rows, and every statistics query that misses the cache reads more of them, while the other two shards stay lightly used. Moving the resort to a new shard changes one row in `provider_directory` and copies its reviews, but the resort still lives on a single database. The most viewed providers are usually the ones that sell the most rooms, so their rating pages are the first to slow down as RoomScanner grows. Keeping them fast would need extra work, such as a precomputed statistics table, which takes development time from other features.

**Scalability, limitation 2.** The Review Routing Database does not grow with the shards. The backend container diagram shows one Review Routing Database beside three Review Shard databases, and in the data model it holds `provider_directory`, `shard_load` and `customer_review` for every review in the system. Every new review adds a row to `customer_review` and updates `shard_load` in this one database. Every Redis miss on a shard lookup reads `provider_directory` from it. Adding a fourth or fifth shard raises the room for reviews, but every write still passes through the same routing database. As reviews grow, this database becomes the ceiling of review-service. Splitting it later means changing the routing design and migrating the customer index while customers are writing reviews, which costs RoomScanner development time and puts the review feature at risk of downtime.

Patterns applied: database sharding with a lookup directory (`provider_directory`), Service Discovery with gateway load balancing, and competing consumers on partitioned Kafka topics (K41).

## 2. Five-part breakdown

| Paragraph | Quality | Claim | Evidence | Explanation | Context |
|---|---|---|---|---|---|
| Advantage 1 | Scalability, advantage | Storage grows by adding shards | CP-RATING-U02, BE-M07; three shard cylinders and one routing cylinder (T27); `provider_directory`, `shard_load` (T36) | New provider goes to the least-loaded shard; a new shard adds rows, moves no provider | More providers and reviews without slower rating pages; capacity bought one database at a time |
| Advantage 2 | Scalability, advantage | Instances added without code or contract changes | "Runs 2 instances registered with Service Discovery"; "Looks up healthy instances" (T27); contract section 8.4, 3 partitions | New instance registers, gets gateway traffic and Kafka partitions; no local state (JWE, shared Redis) | Pay for instances only at Tet and Songkran; PP keeps getting statistics |
| Limitation 1 | Scalability, limitation | One popular provider cannot be split | PK `provider_directory.provider_id` (T36); statistics from one shard (CP-API-01) | Hot resort fills one shard while others stay idle; moving it keeps it on one database | Best-selling providers slow down first; extra work needed |
| Limitation 2 | Scalability, limitation | Routing database does not grow with shards | One routing cylinder (T27); `customer_review`, `shard_load`, `provider_directory` (T36) | Every write and every cache miss passes through it; more shards do not help it | Becomes the ceiling; later split costs time and risks downtime |

## 3. Evidence check

Every piece of evidence must be visible in a submitted diagram, the data model, the contract or the SRS (DoD item 3).

| ID | Evidence | Where it must appear | Status |
|---|---|---|---|
| EV-01 | Three Review Shard databases and one Review Routing Database | T27 backend container diagram (one cylinder per shard, O4) | In the T35 relationships table for T27; check when T27 is drawn |
| EV-02 | "Runs 2 instances registered with Service Discovery" | T27, Review Service box (MI-2) | In the T35 box text; check when T27 is drawn |
| EV-03 | API Gateway → Service Discovery "Looks up healthy instances" | T27 (`c4-rules/02`, L2 Discovery mandatory) | Mandatory arrow; check when T27 is drawn |
| EV-04 | Cache Redis with shard lookups and rating statistics | T27 | In the T35 relationships table |
| EV-05 | `provider_directory` (PK `provider_id`), `shard_load`, `customer_review` | T36 CP data model, review-service boundary | On `main` in T34, section 2; T36 copies it |
| EV-06 | Every topic has 3 partitions; consumer group per consuming service | API contract `00-conventions.md` section 8.4 | On the contract's `main` |
| EV-07 | CP-RATING-U02, BE-M07 | CP SRS 2.6.3, Common Requirements page 10 | Present |
| EV-08 | Tet, Songkran, Phu Quoc | Context only (squad countries Vietnam and Thailand, K44) | Not evidence; used only in explanation and context |

## 🔗 Related notes
- [[technical-documents/sdd/01-review-service-data-model|Review service data model (T34)]]
- [[technical-documents/sdd/02-review-service-container|Review service container (T35)]]
- [[c4-rules/04-c4-review-and-discussion|Design discussion frame (c4-rules/04)]]
- [[design-rationales/01-decisions-log|Decisions Log (K41, K44, K45)]]
