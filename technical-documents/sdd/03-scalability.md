---
tags: [sdd, quality-attribute, scalability, review-service, pps]
aliases: [Scalability, T40 Scalability]
source: "T40 (#41); M1-P03; five-part frame in c4-rules/04 section 1; K41"
---
# Scalability: two advantages and two limitations

> [!abstract] Scope
> The Scalability section of the Milestone 1 report (M1-P03). Each paragraph follows the five-part frame in `c4-rules/04` section 1: quality, claim, evidence, explanation, context, and names the pattern it applies inside its explanation (K41). Advantage paragraphs do not mention limitations; the trade-off is shown by the separate limitation paragraphs. Evidence comes from the backend container diagram (T27), the CP data model (T36, from the review-service data model T34), the API contract and the SRS.

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Related: [[technical-documents/sdd/01-review-service-data-model|Review-service data model]] · [[technical-documents/sdd/02-review-service-container|Review-service container]]

## 1. Report text

**Scalability, advantage 1.** Review storage grows by adding shards, not by moving to a bigger database. CP-RATING-U02 and BE-M07 require review data to be sharded and read only from the relevant shards, and the backend container diagram draws three Review Shard databases next to one Review Routing Database. In the data model, the `provider_directory` table maps each provider to one shard, `shard_load` counts the active reviews in each shard, and the shard key `provider_id` is carried by every rating request from the Provider Portal. Review-service applies sharding with the directory pattern: when a newly listed hotel in Vietnam or Thailand gets its first review, review-service places it on the shard with the fewest active reviews and records the choice in `provider_directory`. A fourth shard needs only a new database and one new row in `shard_load`; new providers are then placed on it, and no existing provider has to move. As more providers join RoomScanner and customers write more reviews, the team can add review capacity one database at a time, and each rating request still reads a single shard, so customers comparing hotels before booking do not see rating pages slow down as the total number of reviews grows.

**Scalability, advantage 2.** Review-service can grow from two to three instances without any change to its code or to the partner contract. On the backend container diagram, the Review Service box says "Runs 2 instances registered with Service Discovery", and the API Gateway has the arrow "Looks up healthy instances" to Service Discovery. The API contract gives every Kafka topic 3 partitions so that instances of the consuming service share the load, and both review-service instances read the `rs.rating.*.request` topics in one consumer group. Review-service relies on the Service Discovery pattern for HTTP and on competing consumers for Kafka: a third instance registers with Service Discovery, the gateway starts routing `/api/review/**` calls to it, and Kafka gives it one partition of each request topic. No instance keeps customer or review data of its own: each request carries its JWE token, and the shard lookups and rating statistics sit in the shared Review Cache (Redis), which review-service fills by cache-aside. RoomScanner can therefore pay for the extra instance only in busy seasons such as Tet in Vietnam and Songkran in Thailand, and the Provider Portal still gets rating statistics quickly when it adds ratings to the room search results it shows Accommodation Providers (PP-SEARCH-S02).

**Scalability, limitation 1.** The load of one very popular provider cannot be spread over several shards. In the data model, `provider_id` is the primary key of `provider_directory`, so all reviews of a provider sit in exactly one Review Shard database, and the statistics for that provider (CP-API-01) are calculated from that shard alone. The directory pattern maps a whole provider to one shard, so if a large resort in Phu Quoc collects far more reviews than other providers, its shard holds more rows, and every statistics query that misses the cache reads more of them, while the other two shards stay lightly used. Moving the resort to another shard does not help, because it still lives on a single database. The most viewed providers are usually the ones that sell the most rooms, so their rating pages are the first to slow down as RoomScanner grows. Keeping them fast would need extra work, such as a precomputed statistics table, which takes development time from other features.

**Scalability, limitation 2.** The Review Routing Database does not grow with the shards. The backend container diagram shows one Review Routing Database beside three Review Shard databases, and in the data model it holds `provider_directory` and `shard_load`, plus one `customer_review` row for every review in the system. Because the directory pattern keeps the directory, the shard counters and the customer index in this one database, each new review adds a row to `customer_review` and updates `shard_load`, each deleted review removes that row and updates `shard_load` again, and each Redis miss on a shard lookup reads `provider_directory`. `shard_load` has one row per shard, so with three shards every create and delete in the whole system updates one of three rows, and those rows start to contend before the size of `customer_review` matters. Adding a fourth or fifth shard does not help, because every new or deleted review still writes to the same routing database. As reviews grow, this database becomes the ceiling of review-service. Splitting it later means changing the routing design and migrating the customer index while customers are writing reviews, which costs RoomScanner development time and puts the review feature at risk of downtime.

## 2. Five-part breakdown

| Paragraph | Quality | Claim | Evidence | Explanation | Context |
|---|---|---|---|---|---|
| Advantage 1 | Scalability, advantage | Storage grows by adding shards | CP-RATING-U02, BE-M07; three shard cylinders and one routing cylinder (T27); `provider_directory`, `shard_load`, shard key `provider_id` in every PP rating request (T34, T36) | Directory pattern: a new provider goes to the least-loaded shard; a new shard adds one `shard_load` row and moves no provider | Capacity bought one database at a time; rating pages do not slow down as the number of reviews grows |
| Advantage 2 | Scalability, advantage | Two to three instances without code or contract changes | "Runs 2 instances registered with Service Discovery"; "Looks up healthy instances" (T27); contract section 8.4, 3 partitions | Service Discovery and competing consumers: a third instance gets gateway traffic and one partition of each request topic; no customer or review data per instance (JWE, shared Review Cache filled by cache-aside) | Pay for the extra instance only at Tet and Songkran; PP keeps getting statistics for the room search results of Accommodation Providers |
| Limitation 1 | Scalability, limitation | One popular provider cannot be split | PK `provider_directory.provider_id` (T36); statistics from one shard (CP-API-01) | Directory pattern maps a whole provider to one shard: a hot resort fills one shard while the others stay idle; moving it does not help | Best-selling providers slow down first; extra work needed |
| Limitation 2 | Scalability, limitation | Routing database does not grow with shards | One routing cylinder (T27); `provider_directory`, `shard_load`, one `customer_review` row per review (T36) | Directory pattern keeps routing in one database: every new or deleted review writes to it, every cache miss reads it, and the three `shard_load` rows contend first; more shards do not help | Becomes the ceiling; a later split costs time and risks downtime |

## 3. Evidence check

Every piece of evidence must be visible in a submitted diagram, the data model, the contract or the SRS (DoD item 3).

| ID | Evidence | Where it must appear | Status |
|---|---|---|---|
| EV-01 | Three Review Shard databases and one Review Routing Database | T27 backend container diagram (one cylinder per shard, O4) | On `main`: T27 draws Review Routing Database and Review Shard 1, 2 and 3 Database |
| EV-02 | "Runs 2 instances registered with Service Discovery" | T27, `Review Service x 2` stack of two boxes, sentence in the top box (MI-1, MI-3) | On `main`: T27, top box of `Review Service x 2` |
| EV-03 | API Gateway → Service Discovery "Looks up healthy instances" | T27 (`c4-rules/02`, L2 Discovery mandatory) | On `main`: T27 arrow "Looks up healthy instances" |
| EV-04 | Review Cache (Redis) with shard lookups and rating statistics | T27 | On `main`: T27 Review Cache box, "Shard lookups, rating statistics and answers already sent" |
| EV-05 | `provider_directory` (PK `provider_id`), `shard_load`, `customer_review`; shard key `provider_id` carried by every PP rating request | T36 CP data model, review-service boundary | On `main` in T34, sections 2 and 4; T36 copies it |
| EV-06 | Every topic has 3 partitions; consumer group per consuming service | API contract `00-conventions.md` section 8.4 | On the contract's `main` |
| EV-07 | CP-RATING-U02, BE-M07 | CP SRS 2.6.3, Common Requirements page 10 | Present |
| EV-08 | Tet, Songkran, Phu Quoc | Context only (squad countries Vietnam and Thailand, K44) | Not evidence; used only in explanation and context |

## 🔗 Related notes
- [[technical-documents/sdd/01-review-service-data-model|Review service data model (T34)]]
- [[technical-documents/sdd/02-review-service-container|Review service container (T35)]]
- [[c4-rules/04-c4-review-and-discussion|Design discussion frame (c4-rules/04)]]
- [[design-rationales/01-decisions-log|Decisions Log (K41, K44, K45)]]
