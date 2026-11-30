---
tags: [sdd, data-model, search-service, milestone-1, pps]
aliases: [Search Service Data Model, T25 search]
status: in-review
---
# 🗄️ Search Service — Data Model (T25)

> [!abstract] Summary
> Data model of search-service, the CP service that receives the customer's room search and asks the system that owns the rooms: the Provider Portal for the squad's own cities, and the PMS for the cities of the partner squad (CP SRS 2.4, BE-U09). search-service owns no database, because PP owns providers, rooms, prices and availability. Its data model is the Search Cache in Redis: cache-aside copies of the public answers of PP and the PMS, each with an expiry (BE-M08). Nothing about a customer is stored. The diagram follows the squad's data model conventions (K45): one Excalidraw file, `images/search-service-erd.excalidraw.md`, exported as SVG, with the Redis box drawn as conventions B3 require.

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Contract: `squad-9-room-scanner-api-contract/pp-provided/01-search-catalogue.md` · Issue: cps-customer-portal-master#26 · Conventions: [[technical-documents/sdd/04-data-model-conventions|Data model conventions]]

## Contents
1. Data owned by search-service
2. Search Cache keys
3. Access path and invalidation
4. Shard key
5. Kafka topics and replicated data
6. Field names against the API contract
7. Requirement walk-through (M1-P01)
8. Design decisions and trade-offs
9. Open points

## 1. Data owned by search-service

| Store | Technology | Holds | Sharded |
|---|---|---|---|
| Search Cache | Redis | Cities, result pages, provider details and room details from PP and the PMS (section 2) | No |
| Database | None | | |

search-service has no database, so it has no connection string of its own to declare under BE-U03 and no table that refers to another service. Pending Kafka requests are kept in memory by `correlationId` (Spring Kafka `ReplyingKafkaTemplate`), with the 10-second timeout and the resend rule of contract section 8.3. They are not stored: if an instance restarts, the customer searches again.

![Search service: data model](images/search-service-erd.excalidraw.svg)

*Source: `images/search-service-erd.excalidraw.md`. The legend on top is the squad legend copied from the review-service file (T34). search-service has no table, so the diagram has no stub and no line; the Redis box lists every key with its value and expiry. The service colour is magenta, different from review-service (brown), the identity-service frame (indigo) and every PP service.*

## 2. Search Cache keys

| Key | Value | Source | Expiry | Why this expiry |
|---|---|---|---|---|
| `search:cities` | `CityRef[]`, the 12 cities of K50 | PP-API-01, REST only | 24 hours | The contract lets CP cache the list for 24 hours; it changes only when the squad changes its cities |
| `search:providers:{criteriaHash}:{cursor}` | One `ProviderSearchResponse` page | PP-API-02, `rs.search.providers.request` | 60 seconds | Pages carry availability and price; lazy loading asks for the next page within seconds. PP caches its own pages for 60 seconds too |
| `search:provider:{providerId}:{cityCode}` | `ProviderDetails` | PP-API-03, `rs.search.providers.request` with `providerId` | 60 seconds | The answer carries `availableQuantity` and `lowestPricePerNight` |
| `search:rooms:{providerId}:{criteriaHash}:{cursor}` | One `RoomListingsResponse` page | PP-API-04, `rs.search.rooms.request` | 60 seconds | Availability for the requested stay |
| `search:room:{roomId}:{stayHash}` | `RoomDetails` | PP-API-05, `rs.search.rooms.request` with `roomId` | 60 seconds | Same |
| `search:pms:cities` | `CityRef[]` of the partner squad | PMS-API-01, `pms.search.cities.request` (PMS contract, T65, open point 1) | 24 hours | Same reason as `search:cities` |
| `search:pms:providers:{listingHash}:{cursor}` | One `ProviderSearchResponse` page, searched without dates (section 3) | PMS-API-02, `pms.search.providers.request` (K64) | 60 seconds | Not for availability, which the PMS copy does not hold. The PMS holds a copy of shared rooms (K37); a withdrawn room disappears within a minute, matching the PMS job that withdraws rooms every minute (PM10) |
| `search:pms:provider:{providerId}:{cityCode}` | `ProviderDetails` of a partner-squad provider, asked without dates (section 3) | PMS-API-03, `pms.search.providers.request` with `providerId` | 60 seconds | Same as `search:pms:providers:*`. `cityCode` is part of the key because PMS-API-03 requires it and answers only for the provider's branches in that city |
| `search:pms:rooms:{providerId}:{listingHash}:{cursor}` | One `RoomListingsResponse` page, searched without dates (section 3) | PMS-API-04, `pms.search.rooms.request` (K64) | 60 seconds | Same |
| `search:pms:room:{roomId}` | `RoomDetails` | PMS-API-05, `pms.search.rooms.request` with `roomId` | 60 seconds | The PMS copy has no availability (PM6), so the key has no stay part |

| Part of a key | Meaning |
|---|---|
| `criteriaHash` | SHA-256 of the normalised request: `cityCode`, `q` trimmed and in lower case, sorted `roomTypes`, `providerCategories` and `amenities`, `matchMode`, `checkIn`, `checkOut`, `rooms`, `limit`. Two customers with the same search share one page |
| `stayHash` | SHA-256 of `checkIn`, `checkOut` and `rooms` |
| `listingHash` | `criteriaHash` without `checkIn`, `checkOut` and `rooms`, for the `search:pms:*` keys. PMS searches carry no dates (section 3), so customers with the same criteria but different stays share one page |
| `cursor` | The opaque cursor of PP or the PMS, or `first` for the first page |

## 3. Access path and invalidation

**Choosing the source.** The customer picks one city before searching (CP-SEARCH-S01). search-service looks the `cityCode` up in the two city lists it caches: a city from `search:cities` (PP-API-01) goes to the Provider Portal, and a city from `search:pms:cities` goes to the PMS. Nothing is hard-coded, so a city that either squad adds needs no change in CP; today the lists hold Vietnam and Thailand for Squad 9 and Korea and Japan for the partner squad (K44, K50). Each search reads one source, so a slow partner squad never slows down a search in our own cities.

**Partner-squad searches carry no dates.** The PMS keeps static listings only: base price and total number of rooms, no availability (PM6, section 3 of the PMS plan). search-service therefore sends `pms.search.*` requests without `checkIn`, `checkOut` and `rooms`, even when the customer chose a stay. The contract already defines this case: `availableQuantity` is "the listed quantity when no dates are given", and prices are before any discount. The search page shows "Availability is checked when you book" next to partner-squad results. The real check is the quote: for a partner room the PMS passes it to the owning Provider Portal (PM6), which answers `NOT_ENOUGH_ROOMS` before the customer pays. Example: a search in Tokyo for 24 to 27/12 shows "Sakura Hotel: 10 Double rooms, from 120 USD a night"; if 9 of them are booked for those nights, the quote for 2 rooms fails and the customer has paid nothing. Decided by the lead on 27/11 (K70), on Quân's review of PR #93 (point 1).

**Cache-aside.** The Search Controller passes the criteria to the Search Service component, which reads the key first. On a miss it sends the request to PP or the PMS over Kafka (REST for PP-API-01), stores the answer with its expiry and returns it. A resend after the 10-second timeout keeps the same `correlationId` (contract 8.3).

**Invalidation.** CP sees no change event from PP or the PMS, so keys are never deleted on change; they expire. A stale page cannot cause a wrong booking: quotes and bookings are never cached, and the Provider Portal that owns the room checks availability and price again at quote time (PP-API-06) and when the booking is created. For a partner-squad room the PMS passes the quote to the owning Provider Portal (PM6), so the same check applies.

**Images.** PP's `imageUrls` and `logoUrl` are public URLs that do not expire (K49), so a cached page never shows a broken image.

**Not cached.** Quotes, bookings, reviews, comments on the provider page (read from review-service) and anything about a customer. A Search Cache leak exposes only public catalogue data.

## 4. Shard key

| Item | Decision | Reason |
|---|---|---|
| Sharding | None | search-service owns no data. BE-M07 shards the Primary Resource, which CP SRS section 2.6 defines as reviews and rating statistics (review-service, T34). PP shards its own catalogue by the country of the branch (contract, "Shard routing at Ultimo") |
| Redis | One instance | Keys are short-lived copies; losing the instance only means the next searches go to PP or the PMS |

## 5. Kafka topics and replicated data

| Direction | Topic | Payload | Purpose |
|---|---|---|---|
| Sends | `rs.search.providers.request` | `ProviderSearchRequest` | Provider search and provider details (PP-API-02, PP-API-03) |
| Receives | `rs.search.providers.response` | `ProviderSearchResponse` | Answers, matched by `correlationId` |
| Sends | `rs.search.rooms.request` | `RoomListingsRequest` | Room listings and room details (PP-API-04, PP-API-05) |
| Receives | `rs.search.rooms.response` | `RoomListingsResponse` | Answers, matched by `correlationId` |
| Sends | `pms.search.cities.request` | `CityListRequest`, an empty payload (PMS-API-01) | The partner squad's cities, through the PMS module Listing Search (K61) |
| Receives | `pms.search.cities.response` | `CityListResponse` | Answers, matched by `correlationId` |
| Sends | `pms.search.providers.request`, `pms.search.rooms.request` | The same request types (K64) | Partner-squad search, provider details, room listings and room details through Listing Search (PMS-API-02 to PMS-API-05) |
| Receives | `pms.search.providers.response`, `pms.search.rooms.response` | The same response types (K64) | Answers, matched by `correlationId` |

Under contract rule 8.4 the consumer creates a topic, so search-service creates the two `rs.search.*.response` topics. The `pms.*` topics, their keys and who creates them are fixed in the PMS contract (T65).

No `outbox_message`: search-service publishes no event. No `processed_message`: it reads only response topics, and a response is matched to the request waiting for its `correlationId`; an unknown or repeated `correlationId` is dropped. Replicated data held by search-service: none, only the expiring cache copies of section 2.

## 6. Field names against the API contract

Every cached value is the whole contract object, stored as JSON with the contract's field names. search-service maps nothing, so its names cannot drift from the contract.

| Key | Contract object |
|---|---|
| `search:cities`, `search:pms:cities` | `CityRef` (`cityCode`, `name`, `countryCode`, `timeZone`), `01-shared-types.md` |
| `search:providers:*`, `search:pms:providers:*` | `ProviderSearchResponse` (`items[]` of `ProviderSummary`, `nextCursor`) |
| `search:provider:*`, `search:pms:provider:*` | `ProviderDetails` |
| `search:rooms:*`, `search:pms:rooms:*` | `RoomListingsResponse` (`items[]` of `RoomListing`, `nextCursor`) |
| `search:room:*`, `search:pms:room:*` | `RoomDetails` |
| Key parts `providerId`, `roomId`, `cityCode`, `cursor` | The request fields of the same names |

In `search:pms:*` values, `availableQuantity` is the listed quantity, as the contract defines it for a search without dates (section 3). The PMS contract adds one field to these types, `squadCode` on every city, provider and room, and it is stored as received.

## 7. Requirement walk-through (M1-P01)

| Requirement | Key and field |
|---|---|
| CP-SEARCH-S01 search at a selected city, by room type or provider name, case-insensitive substring | `search:cities` for the city list; `search:providers:*` with `cityCode`, `q`, `roomTypes` and `matchMode` `ALL` in the criteria hash |
| CP-SEARCH-S02 send the term to PP and show the providers | `search:providers:*` holds PP's `ProviderSummary` list |
| CP-SEARCH-S03 filters on services, provider room listings, room details | `amenities` in the criteria hash; `search:provider:*`, `search:rooms:*`, `search:room:*`, and for the partner squad `search:pms:provider:*`, `search:pms:rooms:*`, `search:pms:room:*` |
| CP-SEARCH-M01 full-text search with OR semantics (bonus in M1) | `matchMode` `ANY` is part of the criteria hash, so ALL and ANY pages are cached apart |
| CP-SEARCH-M02 lazy loading | One key per page, keyed by `cursor` |
| CP-SEARCH-M03 responsive interface with classifications | Frontend; the cached `category`, `roomTypes` and `amenities` are shown as they are |
| CP SRS 2.4 private data never public search data | Only PP's partner DTOs are cached; no customer data (section 3) |
| CP-EVENT-M03 the notification link opens the city search | The link `/search?cityCode=` reads `search:providers:*` with only `cityCode` in the criteria |
| BE-M08 cached data, access path, expiry or invalidation | Sections 2 and 3 |
| BE-U09 and CP SRS section 1, rooms of the partner squad visible on CP | `search:pms:*` keys, filled through the PMS (K61, K64) |

## 8. Design decisions and trade-offs

| Decision | Advantage | Limitation |
|---|---|---|
| No database, Redis only | Nothing to keep in step with PP; the service stays stateless and any instance can answer | Every cache miss is a Kafka round trip to PP or the PMS |
| Short expiry instead of change events | No coupling to PP's internal events; a stale page lasts at most 60 seconds | A room can show as available for up to a minute after it filled up; the quote then refuses it |
| Source chosen by the city list the city comes from | One source per search, so the partner squad's latency never reaches a search in our own cities; no country is hard-coded | A city must belong to exactly one squad, which holds because each squad serves its own sub-region (K44) |
| PMS searches without dates | The PMS keeps a static copy (PM6) and needs no availability feed from the partner squad; the contract's no-date case covers it, so no type changes | A partner-squad room can look free for nights that are full; the customer learns it at the quote, before paying |
| Whole contract objects as values | Field names identical to the contract; PMS answers reuse the same types (K64) | Each page is stored whole, so similar searches do not share entries |

## 9. Open points

| # | Point | Why it matters | Proposed handling |
|---|---|---|---|
| 1 | The city list (PMS-API-01) and the provider details (PMS-API-03) of the partner squad are defined in the search part of the PMS contract (T65, merged in pms-master on 30/11: draft 0.1 in PR #5, draft 0.2 in PR #7, [[technical-documents/external-systems/01-pms-contract-search-operations\|copy in External Systems]]), and section 5 of the PMS plan lists their topics `pms.search.cities` and `pms.search.providers` (merged in pms-master PR #3 on 30/11). Both are still Proposed by Squad 9 | The customer must pick a city before searching (CP-SEARCH-S01), so CP needs the Korean and Japanese city codes; the provider page of a partner-squad provider needs its details (CP-SEARCH-S03) | The draft shapes them like PP-API-01 and PP-API-03; they are cached under `search:pms:cities` (24 hours) and `search:pms:provider:*` (60 seconds). Closed when Squad 10 agrees to the PMS contract |
| 2 | Topic names, keys and creator of the `pms.search.*` topics | Fixed only when Squad 10 agrees (K62, K64) | The keys of this note follow K64 and change with the PMS contract |
| 3 | The PMS contract must say that Listing Search answers without dates | Squad 10's Customer Portal reads the same answers, so both squads must read `availableQuantity` the same way | The rule of section 3 is in section 3 of the search part of the PMS contract (T65, draft 0.2, merged in pms-master PR #7 on 30/11, [[technical-documents/external-systems/01-pms-contract-search-operations\|copy in External Systems]]), and section 5 of the PMS plan states it (merged in pms-master PR #3 on 30/11). Closed on 30/11: Group 19, Squad 10's Customer Portal, confirmed the reading on pms-master PR #5: "we'll treat catalogue counts and base prices as indicative. The owning PP quote confirms availability and the final amount before CP charges." (search part, section 12, open point 3). The rule stays Proposed by Squad 9 in the PMS contract until Squad 10 signs off the search part |

## 🔗 Liên kết kiến thức
- [[technical-documents/sdd/04-data-model-conventions|Data model conventions of the squad]]
- [[technical-documents/sdd/01-review-service-data-model|Review service data model (T34), the CP example]]
- [[technical-documents/sdd/08-notification-service-data-model|Notification service data model (T25)]]
- [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|Bounded-context proposal (R3)]]
- [[design-rationales/01-decisions-log|Decisions Log (K37, K44, K49, K50, K61, K64, K70)]]
