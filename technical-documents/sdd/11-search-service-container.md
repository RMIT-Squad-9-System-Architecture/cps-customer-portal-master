---
tags: [sdd, container, search-service, milestone-1, pps]
aliases: [Search Service Container, T26 search]
status: in-review
---
# 📦 Search Service — Container Description (T26)

> [!abstract] Summary
> Input for the backend container diagram (T27). search-service is a Spring Boot microservice that serves the customer's room search (CP SRS 2.4). It owns no database: the Provider Portal owns the catalogue and its availability, and the PMS holds the copy of the partner squad's rooms (K37). For each search it picks the source from the city, asks that source over Kafka, keeps the public answer for a short time in the Search Cache and returns it through the API Gateway. Search is open to guests, because the provider page already is (T37). Data model: [[technical-documents/sdd/07-search-service-data-model|T25]]. The gateway, Service Discovery, Redis and Kafka are described in [[technical-documents/sdd/13-backend-infrastructure-container|the infrastructure note]] of the same task.

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Issue: cps-customer-portal-master#27 · Diagram that uses this note: T27 (#28) · Same task: [[technical-documents/sdd/12-notification-service-container|Notification Service]], [[technical-documents/sdd/13-backend-infrastructure-container|Backend Infrastructure]]

## Contents
1. Box on the backend container diagram
2. Responsibility
3. Technology and data stores
4. Instances
5. HTTP endpoints and token checks
6. Kafka topics
7. Connections to PP, the PMS and external systems
8. Behaviour per integration level
9. Relationships for the container diagram
10. Open points
11. Consistency check

## 1. Box on the backend container diagram

```text
Search Service
[Container: Spring Boot]

Forwards room searches to the Provider Portal, or to the PMS for cities of the partner squad, and caches cities and result pages.
```

This is the text already drawn on T27, so the box does not change. It carries no instance count (MI-5 in `c4-rules/03`, section 4 below). The Security Filter is a component, so it is not named on the container box.

## 2. Responsibility

search-service owns the customer side of CP SRS 2.4 and the search part of BE-U09. It:

1. lists the cities a customer can search in: the 12 cities of the Provider Portal (PP-API-01, K50) and the cities of the partner squad, which the PMS serves (CP-SEARCH-S01, K44);
2. searches the providers of one city by provider name or room type, with service filters, in the substring mode of Simplex or the OR full-text mode of Medium, one page at a time (CP-SEARCH-S01 to S03, CP-SEARCH-M01, CP-SEARCH-M02);
3. returns the details of a provider, its room listings and the details of one room (CP-SEARCH-S03);
4. sends each search to the system that owns the city: the Provider Portal for Squad 9's cities, and the PMS module Listing Search for Squad 10's cities, without dates (K61, K64, K70);
5. keeps the public answers in the Search Cache with an expiry (BE-M08, T25 sections 2 and 3).

| Does not | Owner |
|---|---|
| Own providers, rooms, prices or availability | Provider Portal (CP SRS 2.4). For Squad 10's rooms, the PMS copy (K37) and the Provider Portal that owns the room |
| Check that rooms are free for a stay, quote or book | order-service. The quote is the real availability check (PP-API-06, K70) |
| Store or read anything about the caller | Nobody: answers are the same for every caller, which is why they can be shared in the cache |
| Serve the reviews and rating statistics of the provider page | review-service (T35); the frontend calls `/api/review/**` for them |
| Send notifications or emails | notification-service |

## 3. Technology and data stores

| Item | Choice |
|---|---|
| Runtime | Spring Boot 3 on Java 21: Spring Web, Spring Security, Spring Kafka, Spring Data Redis and the Eureka client. No Spring Data JPA and no Flyway, because there is no database |
| Waiting for Kafka | Request and reply with Spring Kafka `ReplyingKafkaTemplate` (T25 section 1). The controller returns the `CompletableFuture` of the reply, so a search that waits for PP or the PMS holds no request thread |
| REST client | Spring `RestClient` for PP-API-01, which stays REST at every level (K17), with the partner headers `X-Partner-Id`, `X-Api-Key` and `X-Request-Id` (contract, conventions section 3) |
| Database | None. search-service owns no data, so it has no connection string to declare under BE-U03 (T25 section 1) |
| Cache | `Search Cache [Container: Redis]`: `search:cities` and `search:pms:cities` for 24 hours; `search:providers:*`, `search:provider:*`, `search:rooms:*`, `search:room:*` and the four PMS keys `search:pms:providers:*`, `search:pms:provider:*`, `search:pms:rooms:*` and `search:pms:room:*` for 60 seconds. Keys, values and expiry are those of T25 section 2. Only search-service connects to it |
| Token revocation | Reads `Token Revocation Store [Container: Redis]`, owned by identity-service (K59), when a request carries a session (section 5) |
| Discovery | Registers with `Service Discovery x 2 [Container: Eureka]` as `cp-search-service` and sends heartbeats (BE-U06, K76) |

## 4. Instances

No SRS requirement or decision fixes a number of search-service instances, so the box carries no count (MI-5), as T27 draws it. The service is stateless: the Search Cache is shared, and pending Kafka requests live only in memory, so an instance that restarts loses only the searches it was waiting for, and the customer searches again (T25 section 1).

A second instance can be added without a code change. To make that safe, each instance reads the response topics in its own consumer group, named after the instance, so it receives every response and keeps only the `correlationId`s it is waiting for; an unknown `correlationId` is dropped (contract 8.3). review-service uses the same rule for its eligibility replies (T35 section 4 and open point 3).

## 5. HTTP endpoints and token checks

Gateway route: `/api/search/**` (K58). Every endpoint is a `GET` and is open to guests. The paths are proposed until the owner of the search pages confirms them (open point 2).

| Method | Path | Purpose | Source | Requirement |
|---|---|---|---|---|
| `GET` | `/api/search/cities` | Cities of both squads, each with `partnerSquad` set to true when the PMS answers for it. The search form shows all of them and marks partner-squad results with "Availability is checked when you book" (K70). The admin's event form uses only Squad 9's cities (N8) | PP-API-01; PMS-API-01 on `pms.search.cities.request` (T65) | CP-SEARCH-S01, CP-EVENT-S01 |
| `GET` | `/api/search/providers` | Provider search in one city. Also the target of the city-search link in an event notification, called with `cityCode` only | PP-API-02 on `rs.search.providers.request`, or `pms.search.providers.request` without dates | CP-SEARCH-S01, S02, S03, M01, M02, CP-EVENT-M03 |
| `GET` | `/api/search/providers/{providerId}` | Provider details for the provider page | PP-API-03 on `rs.search.providers.request` with `providerId` | CP-SEARCH-S03, M03 |
| `GET` | `/api/search/providers/{providerId}/rooms` | One page of the provider's room listings | PP-API-04 on `rs.search.rooms.request` | CP-SEARCH-S03 |
| `GET` | `/api/search/providers/{providerId}/rooms/{roomId}` | Details of one room | PP-API-05 on `rs.search.rooms.request` with `providerId` and `roomId` | CP-SEARCH-S03 |

Every call takes `cityCode`, because the city selects the source (T25 section 3). The other query parameters keep the names of the contract's request fields: `q`, `roomTypes`, `providerCategories`, `amenities`, `matchMode`, `checkIn`, `checkOut`, `rooms`, `limit` and `cursor`, with lists separated by commas (contract, conventions section 4). Each answer is the contract object that T25 caches: `ProviderSearchResponse`, `ProviderDetails`, `RoomListingsResponse` or `RoomDetails`. For a city of Squad 10, search-service drops `checkIn`, `checkOut` and `rooms` before it asks the PMS (K70). The room path carries `providerId` because PP-API-05 needs it on Kafka, where it is the key of `rs.search.rooms.request`.

Errors reach the frontend in the contract's error object with the code that PP or the PMS returned. When the fourth attempt of contract 8.3 gets no answer, search-service answers `503 SEARCH_UNAVAILABLE` with `retryable` true.

**Why search is open to guests.** CP SRS 2.4 treats search results as public data: "private customer/provider data must not be public search data". The frontend design already lets a guest open a provider page, where statistics and reviews are public and the review form asks the guest to sign in (T37 section 7). A guest who can open a provider page must be able to search for it. Nothing about the caller is read, shown or stored.

Token check, following O2 in `c4-rules/01` and K32:

| Step | Who | Check |
|---|---|---|
| 1 | API Gateway | `/api/search/**` is a public route for `GET` (infrastructure note, section 2.2). A request without the session cookie passes as a guest. A request with it has its JWE decrypted, its signature verified and its expiry and revocation checked in `Token Revocation Store` first, as on every route; an invalid, expired or revoked token gets `401`, and the frontend refreshes the session (K68) |
| 2 | Search Security Filter inside search-service | Allows only `GET` on `/api/search/**`. When the request carries the JWE, it checks the token and its revocation again, like every CP service; otherwise it treats the caller as a guest |
| 3 | Search logic | Uses no identity. The same criteria give the same answer for every caller |

The filter is a component of search-service, not a separate container on T27. Signed-in customers send the session cookie with every call to `api-cp`, so the group arrow "Checks token revocation" on T27 also holds for search-service.

## 6. Kafka topics

Topic names come from the API contract (`02-kafka-topics.md`) and K64. Under contract rule 8.4 the consumer creates a topic, so search-service creates the two `rs.search.*.response` topics with 3 partitions, and PP creates the two request topics. The `pms.search.*` rows follow section 4.2 of the PMS contract (T65, draft 0.1, merged in pms-master on 30/11, [[technical-documents/external-systems/01-pms-contract-search-operations|copy in External Systems]]), which applies the same rule: the PMS creates the request topics, and search-service creates the response topics on Squad 9's broker, 3 partitions each. They stay provisional until Squad 10 agrees.

| Direction | Topic | Key | Payload | Created by | Purpose |
|---|---|---|---|---|---|
| Publishes to PP | `rs.search.providers.request` | `cityCode` | `ProviderSearchRequest`; with `providerId` for provider details | PP | PP-API-02, PP-API-03 |
| Consumes from PP | `rs.search.providers.response` | `cityCode` | `ProviderSearchResponse`; one item shaped as `ProviderDetails` for provider details | search-service | Answers, matched by `correlationId` |
| Publishes to PP | `rs.search.rooms.request` | `providerId` | `RoomListingsRequest`; with `roomId` for room details | PP | PP-API-04, PP-API-05 |
| Consumes from PP | `rs.search.rooms.response` | `providerId` | `RoomListingsResponse`; one item for room details | search-service | Answers, matched by `correlationId` |
| Publishes to the PMS | `pms.search.cities.request` | `squadCode` of the envelope | `CityListRequest`, an empty object | PMS | Cities of Squad 10, PMS-API-01 |
| Consumes from the PMS | `pms.search.cities.response` | `squadCode` of the envelope | `CityListResponse` | search-service | Answers, matched by `correlationId` |
| Publishes to the PMS | `pms.search.providers.request` | `cityCode` | `ProviderSearchRequest` without `checkIn`, `checkOut` and `rooms` (K70) | PMS | Search of Squad 10's providers by the module Listing Search (K61, K64), PMS-API-02 and PMS-API-03 |
| Consumes from the PMS | `pms.search.providers.response` | `cityCode` | `ProviderSearchResponse` | search-service | Answers, matched by `correlationId` |
| Publishes to the PMS | `pms.search.rooms.request` | `providerId` | `RoomListingsRequest` without dates | PMS | Room listings and room details of Squad 10, PMS-API-04 and PMS-API-05 |
| Consumes from the PMS | `pms.search.rooms.response` | `providerId` | `RoomListingsResponse` | search-service | Answers, matched by `correlationId` |

**Event names.** search-service publishes and consumes no event: it uses only the request and response pairs above. It has no `outbox_message`, because a search changes nothing, and no `processed_message`, because a response is matched to the request waiting for its `correlationId` and a repeated or unknown one is dropped (T25 section 5).

**Request rules (contract 8.2, 8.3, INT-U02, INT-U03).** Every message uses the contract envelope with `replyTo` set to the response topic. search-service waits 10 seconds for a response; on a timeout, or an `ERROR` with `retryable` true, it resends with a new `messageId`, the same `correlationId` and `attempt` increased by 1, after 2, 4 and 8 seconds. The worst case is 54 seconds before the fourth attempt fails, which is why the gateway gives `/api/search/**` a 60-second timeout (infrastructure note, section 2.2). A PMS message also carries `squadCode` (K62).

**Kafka user.** search-service connects with its own SASL/SCRAM user over TLS. Its ACLs let it write the two `rs.search.*.request` and three `pms.search.*.request` topics and read the five response topics (K75, K78, PMS contract section 4.2).

## 7. Connections to PP, the PMS and external systems

| With | Purpose | Protocol at Ultimo | Earlier levels |
|---|---|---|---|
| Provider Portal | Search providers and rooms of Squad 9 | `[Kafka over SASL, rs.search.providers.request, rs.search.rooms.request]` out; `[Kafka over SASL, rs.search.providers.response, rs.search.rooms.response]` in | `[REST over HTTPS, JSON]` to `GET {PP}/providers`, `/providers/{providerId}`, `/providers/{providerId}/rooms` and `/rooms/{roomId}`; a PP mock is allowed at Simplex (INT-S02) |
| Provider Portal | Supported cities | `[REST over HTTPS, JSON]` to `GET {PP}/locations/cities`, at most once a day because of the 24-hour cache | Same: PP-API-01 is REST only (K17). If PP answers `503 LOCATIONS_UNAVAILABLE` (K74), search-service returns the error and asks again on the next request |
| Provider Portal | Security and limits | Own SASL/SCRAM user over TLS with topic ACLs; CP's users together may produce at most 1 MiB per second (K75, contract `03-quality-attributes.md` section 4) | Partner key in `X-Api-Key`; PP's gateway allows CP 50 search calls per second (R-12) |
| PMS | Cities, providers and rooms of Squad 10 | `[Kafka over SASL, pms.search.cities.request, pms.search.providers.request, pms.search.rooms.request]` out; `[Kafka over SASL, pms.search.cities.response, pms.search.providers.response, pms.search.rooms.response]` in. Names are provisional until Squad 10 agrees to the PMS contract (T65) | None: the PMS belongs to Ultimo (BE-U09) |
| External systems | None | | |

## 8. Behaviour per integration level

| Level | Search (PP-API-02 to PP-API-05) | Cities (PP-API-01) | Squad 10's rooms |
|---|---|---|---|
| Simplex | REST over HTTP; a standalone PP mock is allowed (INT-S02) | REST | Not offered |
| Medium | REST over HTTPS to the real PP with the partner key (INT-M01, INT-M03) | REST | Not offered |
| Ultimo, the designed level | Kafka request and response (INT-U01 to INT-U03) | REST (K17) | Kafka with the PMS (BE-U09) |

The container diagram shows Ultimo, so the REST search calls of Simplex and Medium are described here and not drawn on T27.

## 9. Relationships for the container diagram

| From | To | Label | T27 today |
|---|---|---|---|
| API Gateway | Search Service | Routes `/api/search/**` `[REST, JSON]` | Same |
| Search Service | Service Discovery | Registers on start-up and sends heartbeats `[REST, JSON]` (via the Microservices group) | Same, group arrow |
| Search Service | Token Revocation Store | Checks token revocation (via the Microservices group) | Same, group arrow |
| Search Service | Search Cache | Reads/Writes cities and result pages | Same |
| Search Service | Provider Portal | Searches providers and rooms `[Kafka over SASL, rs.search.providers.request, rs.search.rooms.request]` | Same |
| Provider Portal | Search Service | Returns search results `[Kafka over SASL, rs.search.providers.response, rs.search.rooms.response]` | Same |
| Search Service | Provider Portal | Gets supported cities `[REST over HTTPS, JSON]` | Same |
| Search Service | PMS | Searches the partner squad's providers and rooms `[Kafka over SASL, pms.search.cities.request, pms.search.providers.request, pms.search.rooms.request]` | Same |
| PMS | Search Service | Returns partner-squad search results `[Kafka over SASL, pms.search.cities.response, pms.search.providers.response, pms.search.rooms.response]` | Same |

Every row is on T27 with these words. The T27 follow-up (#132) added the city topics of PMS-API-01 (T65) to the two existing PMS arrows; the city list travels on those arrows, so no arrow was added. There is no database box for search-service and no Kafka broker box.

## 10. Open points

| # | Point | Why it matters | Proposed handling |
|---|---|---|---|
| 1 | The PMS has no operation that lists Squad 10's cities | `GET /api/search/cities` needs them, and the customer picks a city before searching (CP-SEARCH-S01) | Answered by T65 (draft 0.1, merged in pms-master on 30/11, [[technical-documents/external-systems/01-pms-contract-search-operations\|copy in External Systems]]): PMS-API-01 on `pms.search.cities.request` and `.response`, shaped like PP-API-01, on the existing PMS arrows (section 6). Stays open until Squad 10 agrees |
| 2 | The five paths and the `partnerSquad` field | Proposed here; the search pages have no wireframe yet | The owner of the search wireframes (T50) confirms them, and the M2 feature (T60) builds them |
| 3 | Keys and creators of the six `pms.search.*` topics | Fixed only with Squad 10 (K62, K64) | Proposed in T65 section 4.2 and copied into section 6; Squad 10 confirms them (T65 open point 1) |

## 11. Consistency check

| ID | Check | Source | Result |
|---|---|---|---|
| CC-01 | Name, label and box text `Search Service [Container: Spring Boot]` | `c4-rules/02` section 2.1, T27 | Same |
| CC-02 | Separate search-service that only reads PP's data | Bounded-context proposal R3-A, split A | Same |
| CC-03 | No database; Search Cache with T25's keys and expiry | T25 sections 1 and 2, BE-U03, BE-M08 | Same |
| CC-04 | The four `rs.search.*` topics: names, keys, payloads, producer, consumer and creator | Contract `02-kafka-topics.md` rows 1 to 4, rule 8.4 | Same |
| CC-05 | PP-API-01 by REST only, with the 503 code of K74 | Contract PP-API-01, K17, K74 | Same |
| CC-06 | PP-API-03 and PP-API-05 reuse the two request topics with `providerId` and `roomId` | Contract `pp-provided/01-search-catalogue.md` | Same; the room path carries `providerId` for this reason |
| CC-07 | PMS searches without dates on `pms.search.*`; the city list, keys and creators of PMS-API-01 to PMS-API-05 | K64, K70, PMS plan section 5, PMS contract sections 4.2 and 6 (T65) | Same since the T27 follow-up (#132); names provisional until Squad 10 agrees |
| CC-08 | Gateway route `/api/search/**` | K58 | Same |
| CC-09 | Gateway checks a session first and the Security Filter checks it again; guests allowed on `GET` | O2, K32, K68, T37 section 7 | Same |
| CC-10 | Resend rule, own Kafka user over TLS, CP quota | Contract 8.3, INT-U03, K75, K78 | Same |

## 🔗 Liên kết kiến thức
- [[technical-documents/sdd/07-search-service-data-model|Search service data model (T25)]]
- [[technical-documents/sdd/12-notification-service-container|Notification service container description (T26)]]
- [[technical-documents/sdd/13-backend-infrastructure-container|Backend infrastructure container description (T26)]]
- [[technical-documents/c4/01-container-backend|Backend container diagram (T27)]]
- [[technical-documents/c4/05-component-review-components|Review components (T37), public provider page]]
- [[c4-rules/01-c4-modeling-rules|C4 modeling rules (O2)]]
- [[c4-rules/02-c4-level-rules|C4 level rules]]
- [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|Bounded-context proposal (R3, N8)]]
- [[design-rationales/01-decisions-log|Decisions Log (K17, K37, K58, K64, K70, K75)]]
