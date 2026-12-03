---
tags: [sdd, report, search-service, notification-service, api-gateway, milestone-1, pps]
aliases: [Search, Notification and Gateway Report Section, T28]
status: in-review
source: "T28 (#29); M1-D01, M1-P02; K36, K41, K70"
---
# Search, Notifications and the Entry Point: report section (T28)

> [!abstract] Scope
> The report section for search-service, notification-service and the shared entry point of the backend: the API Gateway, Service Discovery, the gateway's Redis stores and Kafka. It gives the responsibility and main entities of each part (M1-D01), then traces a room search across the frontend, the API Gateway, Search Service, the Search Cache and the Provider Portal (M1-P02). Two shorter workflows follow: a customer finds a room of the partner squad, Squad 10, through the PMS (K36, K70), and a cancellation reaches the customer in real time or waits in the inbox. Each workflow names the patterns it applies (K41). Every name in the text is taken from a diagram, a data model or the PMS contract; section 2 shows where.

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Issue: cps-customer-portal-master#29 · Sources: [[technical-documents/sdd/07-search-service-data-model|T25 search]] · [[technical-documents/sdd/08-notification-service-data-model|T25 notification]] · [[technical-documents/sdd/11-search-service-container|T26 search]] · [[technical-documents/sdd/12-notification-service-container|T26 notification]] · [[technical-documents/sdd/13-backend-infrastructure-container|T26 infrastructure]] · [[technical-documents/c4/01-container-backend|T27]] · [[technical-documents/c4/02-container-frontend|T17]] · [[technical-documents/wireframes/04-search-provider-notifications-wireframes|T50]] · [[technical-documents/external-systems/01-pms-contract-search-operations|PMS contract, search part]] (copy of pms-master at 4c8c7d1)

## Contents
1. Report text (responsibility, entities, feature coverage, three workflows)
2. Name check (DoD test)
3. Patterns and where they appear
4. Open points

## 1. Report text

### 1.1 Responsibility

**Search Service** serves the customer's room search (CP SRS 2.4). The Provider Portal owns providers, rooms, prices and availability, so Search Service owns no database. It lists the cities a customer can search in, searches the providers of one city by provider name or room type with service filters, and returns the details of a provider, its room listings and the details of one room. Each search goes to the system that owns the city: the Provider Portal for Squad 9's cities in Vietnam and Thailand, and the shared PMS for Squad 10's cities in Korea and Japan (BE-U09). The public answers stay in the Search Cache for a short time (BE-M08). Search is open to guests, because a guest can already open a provider page, and nothing about the caller is read, shown or stored. Search Service does not check availability for a stay, quote or book: Order Service does, and the quote is the real availability check. It does not serve the reviews of the provider page either: Review Service does. On the backend container diagram it is one box, "Forwards room searches to the Provider Portal, or to the PMS for cities of the partner squad, and caches cities and result pages."

**Notification Service** delivers what other services decide to send. It turns five event topics into emails and real-time in-app notifications: the activation and unlock emails of Identity Service, the booking confirmation email and the cancellation notice of Order Service, and the event suggestions and Premium expiry email of Premium Service (CP-REG-S03, CP-LOGIN-M02, CP-MONEY-S01, CP-MONEY-M02b, CP-EVENT-M03, CP-SUB-S02). It keeps in-app notifications in an inbox while the customer is offline and sends them when the customer connects. Every field it needs arrives in the event, so it calls no other service and never talks to the Provider Portal or the PMS. It does not decide who gets a message; the producer does, for example Premium Service sends a suggestion only for an active favorite and an active Premium plan.

**The API Gateway** is the only way into the backend for the browser (BE-U05). On every request it checks the session cookie when there is one and, on writes, the CSRF token, applies the rate limits, finds a healthy instance in Service Discovery and routes `/api/<service>/**` to it. The five sign-in and session-refresh paths skip the cookie check, so an old cookie cannot block the request that replaces it. It holds no business rule and no service's data. Three Ultimo requirements live here:

- Rate limits (BE-U04). Counters in the Rate Limit Store use a sliding window. A guest on a public route may send 20 requests a second per IP address, and a signed-in customer 20 requests a second per account, which is more than twice what the busiest page sends when it opens. Sign-in allows 20 requests a minute per IP address, and sign-up (local and Google), activation and its resend, and password reset allow 5, because each of those can send an email. Above a limit the gateway answers `429 RATE_LIMITED` with `Retry-After`.
- Unavailable destinations (BE-U07). The gateway routes only to instances that Service Discovery lists as `UP` and refreshes that list every 5 seconds. When the connection fails it tries one other instance, and only when the connection was never made, so a write is never applied twice. When no instance is left it answers `503 SERVICE_UNAVAILABLE` with `Retry-After: 5`.
- Sign-in circuit breaker (BE-U08). Password sign-in (`POST /api/identity/sessions`) has one breaker for each of the two Identity Service instances. It opens when half of the last 10 calls failed or 80% of them took longer than 2 seconds; while it is open, password sign-ins go to the other instance. After 10 seconds two trial calls decide whether the instance gets sign-ins again. Only when both breakers are open does the customer get `503 LOGIN_UNAVAILABLE`, a message that differs from wrong credentials. A wrong password is a `4xx` answer and never opens a breaker. The three Google sign-in paths have no breaker, so a slow answer from Google cannot close password sign-in on a healthy instance.

**Service Discovery** runs 2 Eureka peers shared with the Provider Portal. A CP service registers only with CP's credentials and under a name that starts with `cp-`, so an untrusted process cannot add itself to CP's routes and a CP route never reaches a Provider Portal instance (BE-U06). An instance sends a heartbeat every 5 seconds, and its lease expires 15 seconds after the last one. **Kafka** is one broker on Machine 4, shared by CP, the Provider Portal and the PMS. Each CP service connects with its own SASL/SCRAM user over TLS, and its topic ACLs let it write only the topics it produces and read only those it consumes. The diagram draws no broker box: each arrow carries the names of its topics.

### 1.2 Main entities and relationships

Search Service has no table. Its data model ("[Data Model - Crow's Foot ERD] Customer Portal - Search Service") is the Search Cache in Redis, which holds whole contract objects as JSON, so no field is renamed between the Provider Portal, the PMS and the frontend.

| Key | Value | Expiry | Relationship |
|---|---|---|---|
| `search:cities` | `CityRef[]`, the 12 cities of Squad 9 (PP-API-01) | 24 hours | Decides which city goes to the Provider Portal |
| `search:providers:{criteriaHash}:{cursor}` | One `ProviderSearchResponse` page (PP-API-02) | 60 seconds | One key per page; `cursor` is the `nextCursor` of the previous page, or `first` |
| `search:provider:{providerId}:{cityCode}` | `ProviderDetails` (PP-API-03) | 60 seconds | Opened from a result by `providerId` |
| `search:rooms:{providerId}:{criteriaHash}:{cursor}` | One `RoomListingsResponse` page (PP-API-04) | 60 seconds | The rooms of one provider for the searched stay |
| `search:room:{roomId}:{stayHash}` | `RoomDetails` (PP-API-05) | 60 seconds | Opened from a room listing by `roomId` |
| `search:pms:cities` | `CityRef[]` of Squad 10 (PMS-API-01) | 24 hours | Decides which city goes to the PMS |
| `search:pms:providers:{listingHash}:{cursor}`, `search:pms:provider:{providerId}:{cityCode}`, `search:pms:rooms:{providerId}:{listingHash}:{cursor}`, `search:pms:room:{roomId}` | The same four types from the PMS (PMS-API-02 to PMS-API-05) | 60 seconds | Same chain; `listingHash` and the room key leave out the stay, because PMS searches carry no dates |

`criteriaHash` is the SHA-256 of the normalised criteria (`cityCode`, `q` in lower case, the sorted filters, `matchMode`, the stay and `limit`), so two customers with the same search share one page. Quotes, bookings, reviews and anything about a customer are never cached.

Notification Service owns `notification_db` in PostgreSQL, which is not sharded ("[Data Model - Crow's Foot ERD] Customer Portal - Notification Service").

| Entity | What it holds | Relationships |
|---|---|---|
| `notification` | One message for one customer, whatever the channel: `channel` (`EMAIL` or `IN_APP`), `type`, `title`, `body`, a `payload` snapshot of the event with the contract's field names, `link_url` and `status` | Refers to the customer (`customer_account` of Identity Service) by `customer_id`, a dashed line because PostgreSQL cannot check another service's table. In-app rows with status `PENDING` are the inbox |
| `email_delivery` | The address and retry state of one email: `to_email`, `status`, `attempt_count`, `next_attempt_at` | Belongs to exactly one `EMAIL` notification, a foreign key inside `notification_db` |
| `processed_message` | The `messageId` of every event already handled, per consumer group | Written in the same transaction as the `notification` row |

Email addresses are deleted after 30 days and notifications after 180 days. The activation and reset links carry a one-time token, so `link_url` is cleared as soon as their email is sent or has failed.

The API Gateway keeps its counters in the Rate Limit Store, which only the gateway reads and writes. It reads the Token Revocation Store, which only Identity Service writes, with a read-only user. Service Discovery keeps the registry of the six CP names: `cp-identity-service`, `cp-search-service`, `cp-order-service`, `cp-premium-service`, `cp-review-service` and `cp-notification-service`.

### 1.3 Feature coverage

| Requirement | Where it is covered |
|---|---|
| CP-SEARCH-S01 search at a selected city by room type or provider name, case-insensitive substring; send the term to PP and show the providers | Workflow 1.4, steps 1, 2 and 5; `matchMode` `ALL` |
| CP-SEARCH-S02 keyword search with filters on services | Workflow 1.4, steps 2 and 5; `amenities` |
| CP-SEARCH-S03 provider room listings and room details | Workflow 1.4, step 7; `search:provider:*`, `search:rooms:*`, `search:room:*` |
| CP-SEARCH-M01 full-text search with OR semantics (a bonus in Milestone 1) | Workflow 1.4, step 2; `matchMode` `ANY`, ordered by `matchScore` |
| CP-SEARCH-M02 lazy loading | Workflow 1.4, step 6; one cache key per `cursor` |
| CP-SEARCH-M03 responsive interface with classifications | Search Components ("Room search, filters, results and room details") |
| BE-M08 cached data with an access path and expiry | Section 1.2; workflow 1.4, steps 4 to 6 |
| INT-U01 to INT-U03 Kafka request and response with resend | Workflow 1.4, step 5 |
| BE-U09 rooms of the partner squad through the PMS | Workflow 1.5 |
| BE-U04 to BE-U08 rate limits, gateway, discovery, unavailable destinations, circuit breaker | Section 1.1; workflow 1.4, step 3 |
| CP-LOGIN-M03, CP-LOGIN-M04 revoked tokens rejected, dedicated store | Workflow 1.4, step 3; Token Revocation Store |
| CP-REG-S03, CP-LOGIN-M02, CP-MONEY-S01, CP-SUB-S02 emails | Workflow 1.6, step 5; `email_delivery` |
| CP-MONEY-M02b real-time cancellation (Medium), CP-MONEY-U02 refund shown to the customer | Workflow 1.6, steps 1 to 4; `payload.funds` |
| CP-EVENT-M03, CP-EVENT-U02 event suggestion only to eligible Premium customers | Workflow 1.6, step 4; `premium_valid_until` |
| Inbox for customers who are offline (team decision, no SRS ID) | Workflow 1.6, step 4; `notification` rows with status `PENDING` |

### 1.4 Workflow: a customer searches for a room in a Squad 9 city

Steps 1, 2, 6 and 7 follow "Container Diagram: Frontend (Headless)". Steps 1 and 3 to 7 follow "Container Diagram: Backend (Microservices)" and the Search Service data model.

1. The customer opens the app. Main sets up Browser Router and renders Page, and HttpUtil calls `GET /api/search/cities`, which also gives the browser the CSRF cookie before its first write. Search Service answers from `search:cities` and `search:pms:cities`; about once a day `search:cities` has expired, and Search Service asks the Provider Portal again over REST ("Gets supported cities"). The list holds the cities of both squads, and Squad 10's cities have `partnerSquad` set to true.
2. Page renders Search Components. The customer picks Da Nang (`VN-DAD`), types "Double Bed Free WiFi Hotel", keeps the full-text mode (`matchMode` `ANY`), ticks Private Bathroom, and searches 24 to 27 December 2026 for 1 room. Search Components read the base URL from URL Config, and HttpUtil sends `GET /api/search/providers` with `cityCode`, `q`, `matchMode`, `amenities`, `checkIn`, `checkOut` and `rooms` to the Backend ("Make API Calls", REST over HTTPS, JSON). A signed-in customer's browser adds the HttpOnly session cookie; a guest sends none.
3. The API Gateway counts the request in the Rate Limit Store. If the session cookie is present, it decrypts the JWE, verifies its signature and checks the Token Revocation Store; an invalid, revoked or expired token gets `401`, and HttpUtil refreshes the session once and repeats the call. A guest passes, because `/api/search/**` is a public route for `GET`. The gateway looks up a healthy Search Service instance in Service Discovery and routes `/api/search/**` to it with a 60-second timeout.
4. Search Service checks the token again when one is present. It finds `VN-DAD` in `search:cities`, so the Provider Portal is the source. It builds the `criteriaHash` and reads `search:providers:{criteriaHash}:first` from the Search Cache ("Reads/Writes cities and result pages"). On a hit the page goes back at once.
5. On a miss, Search Service publishes a `ProviderSearchRequest` on `rs.search.providers.request`, keyed by `cityCode`, with a new `correlationId` ("Searches providers and rooms"). The Provider Portal searches the words and the filter with OR and answers on `rs.search.providers.response` with the same `correlationId` ("Returns search results"). If no answer arrives within 10 seconds, Search Service resends after 2, 4 and 8 seconds with the same `correlationId`. After the fourth attempt it answers `503 SEARCH_UNAVAILABLE` with `retryable` true; the worst case is 54 seconds, inside the gateway's 60 seconds, so the gateway never cuts a search that is still being resent. While it waits, Search Service holds no request thread.
6. Search Service stores the page for 60 seconds and returns it. Sunrise Residence comes first, with all four terms and filters matched (`matchScore` 4). When the customer scrolls to the end, Search Components ask for the next page with its `nextCursor`, which is cached under its own key (CP-SEARCH-M02).
7. Show rooms opens the provider page: `GET /api/search/providers/{providerId}` (PP-API-03, cached as `search:provider:*`), then its rooms for the stay on `rs.search.rooms.request` (PP-API-04, `search:rooms:*`) and the chosen room (PP-API-05, `search:room:*`). Search Components load the room images straight from the Provider Portal's storage ("Loads room images"). The ratings and reviews on that page come from Review Service, and Book this room continues in Booking Components and Order Service.

Patterns. The frontend keeps every REST call to the backend in HttpUtil, a Facade over the HTTP client: Search Components never add a cookie, a CSRF header or an error rule themselves (FE-S03). The API Gateway pattern gives one entry point, and its checks run as a Chain of Responsibility: the session check, the CSRF check and the rate limit each either answer (`401`, `403`, `429`) or pass the request to the next check and then to the route. The Service Discovery pattern lets the gateway route by name to a healthy instance. Cache-aside keeps repeated searches off the Provider Portal; a stale page lasts at most 60 seconds and cannot cause a wrong booking, because the Provider Portal checks availability and price again at the quote. Request and reply over Kafka, matched by correlation ID, with retries after 2, 4 and 8 seconds, follows the squad contract (INT-U02, INT-U03). The Search Cache connects only to Search Service (Database per Service).

### 1.5 Workflow: a customer finds a room of the partner squad through the PMS

This workflow follows the two PMS arrows of Search Service on "Container Diagram: Backend (Microservices)", the arrow from Search Components to Squad 10 Provider Portal on "Container Diagram: Frontend (Headless)" (step 6), the `search:pms:*` keys of the Search Service data model and the search part of the PMS contract. The PMS runs on Machine 5 and is shared by both squads; its module Listing Search, which answers these searches, is built by Team 18.

1. The city list of step 1 above also holds Squad 10's cities, read from `search:pms:cities`. About once a day Search Service asks the PMS for them on `pms.search.cities.request` (PMS-API-01) and gets them on `pms.search.cities.response`.
2. The customer picks Tokyo (`JP-TYO`), ticks Double Bed and searches 24 to 27 December. The request reaches Search Service exactly as in steps 2 and 3 above.
3. Search Service finds `JP-TYO` in `search:pms:cities`, so the PMS is the source. Each search reads one source only, so a slow partner squad never slows down a search in Squad 9's cities. The PMS copy holds static listings without availability, so Search Service drops `checkIn`, `checkOut` and `rooms`. It reads `search:pms:providers:{listingHash}:first`, a key without the stay, so customers who search the same criteria for different nights share one page.
4. On a miss, Search Service publishes a `ProviderSearchRequest` on `pms.search.providers.request` to Squad 9's own broker, with `squadCode` `SQUAD-9` in the envelope ("Searches the partner squad's providers and rooms"). The PMS connects to that broker with its own SASL/SCRAM user, which may use only `pms.*` topics and only from Machine 5.
5. Listing Search answers from the PMS copy and asks no Provider Portal, so it aims to answer within one second. It returns only Squad 10's listings, because Squad 9 gets its own rooms from its own Provider Portal, and it leaves out every listing whose provider's PMS subscription has ended, even before the job that withdraws such listings has run. In `ALL` mode a room type and every ticked amenity must be on the same listing, as in Squad 9's cities. The answer arrives on `pms.search.providers.response` ("Returns partner-squad search results") in the same `ProviderSearchResponse` type that the Provider Portal uses, with `squadCode` `SQUAD-10` on each provider. `availableQuantity` is the listed number of rooms, prices are base prices and `hasPremiumDiscount` is false.
6. Search Service caches the page for 60 seconds and returns it. Search Components show "Sakura Hotel: 10 Double rooms, from 120 USD a night" with "Availability is checked when you book". The provider page and its rooms come the same way on `pms.search.providers.request` with `providerId` and on `pms.search.rooms.request` (PMS-API-03 to PMS-API-05), cached under `search:pms:provider:*`, `search:pms:rooms:*` and `search:pms:room:*`. The image URLs in these answers point to Squad 10's storage, so Search Components load the photos of Sakura Hotel's rooms from Squad 10 Provider Portal ("Loads room images"), not from Team 17's Provider Portal or the PMS.
7. Book this room sends the quote through Order Service and the PMS to Squad 10's Provider Portal, which checks the chosen nights before the customer pays. If 9 of the 10 Double rooms are booked for those nights, the quote for 2 rooms fails with `NOT_ENOUGH_ROOMS` and the customer has paid nothing. The booking itself is traced in the order-service section.

If the PMS cannot answer after four attempts, the customer gets `503 SEARCH_UNAVAILABLE` and can search again; Search Service never turns a timeout into an empty list, so "no room matches" and "search again" stay apart. A provider whose subscription ended a moment ago can stay on a cached page for up to 60 seconds, but the PMS refuses its quote with `ROOM_NOT_FOUND`, so nobody can pay for it.

Patterns. Choosing the source by city is the Strategy pattern: the Provider Portal and the PMS answer the same request and response types in the search part of the PMS contract, so Search Service picks one requester from the city list and the rest of the search, the cache and the frontend do not change. The PMS keeps a copy of the shared listings and answers from it, so a search never waits for Squad 10's Provider Portal, and the quote stays the one place where availability is decided. Cache-aside with a key that leaves out the stay shares pages across customers. Request and reply over Kafka with a correlation ID crosses the squads through the PMS's own restricted user.

### 1.6 Workflow: a cancellation reaches the customer

Steps 1 and 4 follow "Container Diagram: Frontend (Headless)". Steps 1 to 5 follow "Container Diagram: Backend (Microservices)" and the Notification Service data model.

1. After sign-in, Layout renders Notification Components as the bell, and they open one WebSocket per browser tab at `/api/notification/ws` through the API Gateway ("Opens the notification channel", WebSocket and JSON). The gateway checks the session, the revocation and the `Origin` of the page, because browsers apply no CORS rule to WebSockets, and routes the upgrade to a Notification Service instance. Notification Service checks the token again and binds the session to the customer's account.
2. The receptionist cancels the booking because the room is under maintenance. The Provider Portal sends `rs.booking.outcome` to Order Service, which publishes `cp.order.cancelled` with the refund state ("Reports booking results").
3. Notification Service reads the event in the consumer group `cp-notification`. In one transaction on the Notification Database ("Reads/Writes notifications and email deliveries") it inserts the event's `messageId` into `processed_message` and writes a `notification` row with `channel` `IN_APP`, `type` `BOOKING_CANCELLED` and a `payload` holding `bookingId`, `cancelledBy`, `reason` and `funds`. If Kafka delivers the same event again, the insert into `processed_message` fails and nothing new is created.
4. If the customer has an open WebSocket, the row is pushed at once and becomes `DELIVERED`: Notification Components show a toast on the current page with the title "Your booking was cancelled" and the body "The hotel cancelled your booking. A refund of 200.00 USD is on its way.", and raise the count on the bell. If the customer is offline, the row waits as `PENDING`; on the next connection every pending row is sent, oldest first, except event suggestions whose Premium has ended, which become `DROPPED` (CP-EVENT-U02).
5. Emails take the same path with an `email_delivery` row. A booking confirmation from `cp.order.confirmed` is sent to the Email Provider over SMTP ("Sends emails"). A failed attempt is retried after 1, 5 and 30 minutes, then the email is marked `FAILED`.

If Notification Service stops, no notification is lost: the events stay in Kafka until a row is written, the browser reconnects through the gateway, and pending rows arrive late, not never. The one exception is a stop of more than 24 hours. The two account topics keep a message for about 25 hours, because the activation link lasts 24 hours, so activation and lock emails written in that time are not sent. The customer then asks for a new activation link, and a lock ends after 15 minutes anyway.

Patterns. Publish and subscribe on `cp.*` topics (the Observer idea between services): Order Service publishes that a booking was cancelled and does not know who reacts, so a new kind of message needs no change in Order Service. The idempotent consumer, with `processed_message`, makes a redelivered event harmless. The inbox is persistent asynchronous communication: a message waits in the Notification Database until the receiver is connected, so an offline customer still sees the cancellation. Emails retry with growing waits, so a short outage of the Email Provider delays an email instead of losing it.

## 2. Name check (DoD test)

Every name used in section 1 and where it appears.

| Name | Where it appears |
|---|---|
| Search Service, Notification Service, API Gateway, Service Discovery x 2, Rate Limit Store, Token Revocation Store, Search Cache, Notification Database, Identity Service, Order Service, Premium Service, Review Service, Provider Portal, Property Management System (PMS), Email Provider, Frontend | T27 boxes |
| Search Service box text "Forwards room searches to the Provider Portal, or to the PMS for cities of the partner squad, and caches cities and result pages." | T27, Search Service box |
| "Make API Calls", "Opens the notification channel", "Looks up healthy instances", "Registers on start-up and sends heartbeats", "Reads/Writes request counters", "Checks token revocation", "Routes `/api/search/**`", "Routes `/api/notification/**`" | T27 arrows; T26 infrastructure note section 6 |
| "Reads/Writes cities and result pages", "Gets supported cities", "Searches providers and rooms", "Returns search results", "Searches the partner squad's providers and rooms", "Returns partner-squad search results" | T27 arrows of Search Service; T26 search note section 9 |
| "Reads/Writes notifications and email deliveries", "Reports booking results", "Sends emails" | T27 arrows of Notification Service; T26 notification note section 9 |
| `rs.search.providers.request` and `.response`, `rs.search.rooms.request`, `pms.search.cities.request` and `.response`, `pms.search.providers.request` and `.response`, `pms.search.rooms.request`, `cp.order.cancelled`, `cp.order.confirmed`, `rs.booking.outcome` | T27 arrow labels; T26 infrastructure note section 5.2 |
| Main, Browser Router, Page, Layout, Search Components, Notification Components, HttpUtil, URL Config, Backend, Squad 10 Provider Portal; "Loads room images", "Renders the notification bell"; "Make API Calls" and "Opens the notification channel" also on T17 | T17 frontend container diagram, sections 1 and 2 |
| Booking Components | T17, the next step of workflow 1.4 |
| "Your booking was cancelled" and its body | T26 notification note section 5, the WebSocket message |
| `search:cities`, `search:providers:*`, `search:provider:*`, `search:rooms:*`, `search:room:*`, `search:pms:cities`, `search:pms:providers:*`, `search:pms:provider:*`, `search:pms:rooms:*`, `search:pms:room:*`, `criteriaHash`, `stayHash`, `listingHash` | T25 search ERD, Search Cache box |
| `notification`, `email_delivery`, `processed_message`, `customer_account`, `notification_db` and their columns | T25 notification ERD (T36 copies it) |
| `CityRef`, `ProviderSearchRequest`, `ProviderSearchResponse`, `ProviderDetails`, `RoomListingsResponse`, `RoomDetails`, `availableQuantity`, `hasPremiumDiscount`, `matchMode`, `matchScore`, `nextCursor`, `partnerSquad` | Contract types cached as T25 section 6 lists them; `partnerSquad` in T26 search note section 5 |
| `cp-identity-service` to `cp-notification-service` | T26 infrastructure note section 3 |
| `/api/search/cities`, `/api/search/providers`, `/api/search/providers/{providerId}`, `/api/notification/ws` | T26 search and notification notes, section 5 |
| `429 RATE_LIMITED`, `503 SERVICE_UNAVAILABLE`, `503 LOGIN_UNAVAILABLE`, `503 SEARCH_UNAVAILABLE` | T26 infrastructure note sections 2.4 and 2.5; T26 search note section 5 |
| Listing Search, `squadCode`, `SQUAD-9`, `SQUAD-10`, `ROOM_NOT_FOUND`, `NOT_ENOUGH_ROOMS`, Sakura Hotel | PMS contract, search part, sections 1, 3, 4.1, 7 and 11 ([[technical-documents/external-systems/01-pms-contract-search-operations\|copy in External Systems]]) |
| `POST /api/identity/sessions`, the Google sign-in paths, the session-refresh path | T26 infrastructure note sections 2.3 and 2.5; T16 section 5 |
| Machine 4, Machine 5 | DEP-U04, DEP-U05; T27 note section 6 |
| Sunrise Residence, Da Nang (`VN-DAD`), the search "Double Bed Free WiFi Hotel" with Private Bathroom for 24 to 27 December | T50 walk-through, section 5, steps 1 and 2; K50 |
| "Availability is checked when you book", the toast and the bell count | T50 section 1, callout 8; T50 section 4, callouts 6 and 7 |

## 3. Patterns and where they appear

| Pattern | Workflow | Diagram or model |
|---|---|---|
| Facade (HttpUtil) | Search, step 2 | T17, HttpUtil |
| API Gateway | Search, step 3; cancellation, step 1 | T27, API Gateway box |
| Chain of Responsibility (the gateway's checks) | Search, step 3 | T26 infrastructure note sections 2.3 and 2.4 |
| Service Discovery | Search, step 3 | T27, Service Discovery x 2 and its two arrows |
| Rate limiting with a sliding window | Section 1.1 | T27, Rate Limit Store; T26 infrastructure note section 2.4 |
| Circuit Breaker | Section 1.1, sign-in | T27, API Gateway box ("circuit breaker for login"); T26 infrastructure note section 2.5 |
| Cache-aside | Search, steps 4 to 6; partner squad, steps 3 and 6 | T25, Search Cache; T27, Search Cache |
| Request and reply with correlation ID, retry with backoff | Search, step 5; partner squad, step 4 | T27 paired request and response arrows; T26 search note section 6 |
| Strategy (source chosen by city) | Partner squad, step 3 | T27, the Provider Portal and PMS arrows of Search Service; K64 |
| Database per Service | Search, step 4; cancellation, step 3 | T27, Search Cache and Notification Database connect only to their owner |
| Publish and subscribe | Cancellation, step 2 | T27, `cp.*` arrows into Notification Service |
| Idempotent consumer | Cancellation, step 3 | T25, `processed_message` |
| Persistent asynchronous communication (inbox) | Cancellation, step 4 | T25, `notification` with status `PENDING` |

## 4. Open points

| # | Point | Owner | Action |
|---|---|---|---|
| 1 | Main, Browser Router, Layout, Search Components, Notification Components and URL Config come from T17 (open point 5 of T17 asks the report sections to use these names) | Quân (T17) | Closed on 30/11: rechecked after #145 was merged. Every name and arrow label of section 2 is in T17 sections 1 and 2; the Facade sentence of workflow 1.4 now says REST calls, because T17 draws the WebSocket from Notification Components, not through HttpUtil |
| 2 | The search example (Sunrise Residence, Da Nang) and the screens of the search slice are in T50 | Lam (T50) | Closed on 30/11: rechecked after #150 was merged. Workflow 1.4 uses the same city, words, filter, dates and first result as the T50 walk-through, and workflow 1.6 shows the toast of T50 section 4. The cancellation keeps the 200.00 USD message of T26, where T50 tells a later booking of 96.00 USD |
| 3 | Images of Squad 10's rooms are public URLs in Squad 10's storage, while T17 draws only "Loads room images" to the Provider Portal (T17 open point 3) | Lam (T27, T65) | Closed on 30/11: T17 now draws `Squad 10 Provider Portal [Software System]` with its own "Loads room images" arrow from Search Components (T17 open point 3). Workflow 1.5 step 6 says where the Tokyo photos come from. Step 7 of workflow 1.4 keeps the Provider Portal, because Da Nang is a Squad 9 city |
| 4 | The reviews and the rating of a Squad 10 provider. The rating in PMS answers is provisional until the Ratings part of the PMS contract is reviewed (search part section 3 and open point 7, draft 0.2, merged in pms-master PR #7 on 30/11, [[technical-documents/external-systems/01-pms-contract-search-operations\|copy in External Systems]]), and where reviews of the other squad's providers are stored is open point 6 of the PMS plan | Team 18, Ratings part of the PMS contract | Workflow 1.5 names no rating until that part is agreed |
| 5 | Every `pms.*` name and rule of workflow 1.5 is Proposed by Squad 9. Group 20 agreed to the topic names, keys and creators as an initial answer on 29/11; Group 19 confirmed the no-date reading and the `ALL` rule on 30/11 (search part open points 3 and 6, draft 0.2, merged in pms-master PR #7, [[technical-documents/external-systems/01-pms-contract-search-operations\|copy in External Systems]]) | Lam (T65) | Recheck workflow 1.5 when Squad 10 agrees to the search part |

## 🔗 Liên kết kiến thức
- [[technical-documents/sdd/07-search-service-data-model|Search service data model (T25)]]
- [[technical-documents/sdd/08-notification-service-data-model|Notification service data model (T25)]]
- [[technical-documents/sdd/11-search-service-container|Search service container description (T26)]]
- [[technical-documents/sdd/12-notification-service-container|Notification service container description (T26)]]
- [[technical-documents/sdd/13-backend-infrastructure-container|Backend infrastructure container description (T26)]]
- [[technical-documents/c4/01-container-backend|Backend container diagram (T27)]]
- [[technical-documents/external-systems/01-pms-contract-search-operations|PMS contract, search part (T65 copy)]]
- [[technical-documents/sdd/16-review-service-report|Review service report section (T39)]]
- [[design-rationales/01-decisions-log|Decisions Log (C6, K36, K41, K61, K64, K70)]]
