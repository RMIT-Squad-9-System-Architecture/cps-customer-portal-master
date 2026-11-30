---
tags: [sdd, container, api-gateway, service-discovery, redis, kafka, milestone-1, pps]
aliases: [Backend Infrastructure Container, T26 infrastructure]
status: in-review
---
# 📦 Backend Infrastructure — Container Description (T26)

> [!abstract] Summary
> Input for the backend container diagram (T27). This note describes the shared parts of the CP backend that the lead holds (K20): the API Gateway, Service Discovery, the six Redis instances and Kafka. The gateway runs on Machine 4, opens TLS for `api-cp` itself behind the squad's Edge Proxy (K77), checks the session cookie and the CSRF token first (O2, K68), applies rate limits (BE-U04), routes `/api/<service>/**` to healthy instances listed in a Eureka registry shared with PP (K58, K76), answers `503` when none is available (BE-U07) and fails fast on sign-in with a circuit breaker (BE-U08). Kafka is one broker on Machine 4 shared with PP and the PMS (K51, K62). T27 draws it as topic names on the arrows, and section 5 lists the topics of every arrow. The two services of the same task are in [[technical-documents/sdd/11-search-service-container|Search Service]] and [[technical-documents/sdd/12-notification-service-container|Notification Service]].

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Issue: cps-customer-portal-master#27 · Diagram that uses this note: T27 (#28) · Same task: [[technical-documents/sdd/11-search-service-container|Search Service]], [[technical-documents/sdd/12-notification-service-container|Notification Service]]

## Contents
1. Boxes on the backend container diagram
2. API Gateway
3. Service Discovery
4. Redis instances
5. Kafka
6. Relationships for the container diagram
7. Open points
8. Consistency check

## 1. Boxes on the backend container diagram

```text
API Gateway
[Container: Spring Cloud Gateway]

Single entry: routes requests to healthy instances and answers 503 when none is available, rate limits, first token check, circuit breaker for login.
```

```text
Service Discovery x 2
[Container: Eureka]

Where each microservice instance runs. Registration needs credentials. Runs 2 instances, shared with the Provider Portal.
```

| Redis box | Text on T27 | Owner |
|---|---|---|
| `Rate Limit Store [Container: Redis]` | Request counters of the gateway's rate limits. | API Gateway |
| `Token Revocation Store [Container: Redis]` | Dedicated store of revoked tokens, checked on every signed-in request. | identity-service |
| `Identity Cache [Container: Redis]` | Email and phone to account shard; failed-login counters. | identity-service |
| `Search Cache [Container: Redis]` | Cities for 24 hours, result pages for 60 seconds. | search-service |
| `Review Cache [Container: Redis]` | Shard lookups, rating statistics and answers already sent. | review-service |
| `Premium Cache [Container: Redis]` | Published events list, 5 minutes. | premium-service |

All texts are the ones already drawn on T27. One changes: guests on public routes send no token, so the Token Revocation Store is checked on every signed-in request, not on every request (section 6). Kafka has no box: `c4-rules/01` says "Kafka không vẽ thành hộp. Mũi tên mang tên topic".

## 2. API Gateway

### 2.1 Responsibility and technology

| Item | Choice |
|---|---|
| Responsibility | The only way into CP's backend for browsers and, at Simplex and Medium, for PP (BE-U05). It opens TLS for `api-cp`, checks the session and the CSRF token, applies rate limits, finds a healthy instance in Service Discovery and routes the request. It answers `503` when no instance is available and fails fast on sign-in (BE-U04 to BE-U08). It holds no business rule and no service's data |
| Runtime | Spring Cloud Gateway on Java 21 (Reactor Netty), Spring Cloud LoadBalancer with the Eureka client, Spring Security for WebFlux for the cookie and the CSRF token, Resilience4j for the circuit breaker, and the reactive Redis client for the Rate Limit Store and the Token Revocation Store |
| Where it runs | Machine 4, with Kafka and Service Discovery (DEP-U04), in CP's own Compose file. The lead restarts it without notice to PP; the shared parts of Machine 4 are restarted only by the owner of account C (K80) |
| TLS | The gateway holds the certificate and private key of `api-cp.<domain>` and opens TLS itself. The squad's Edge Proxy forwards the encrypted stream by SNI and adds the PROXY protocol header, so the gateway sees the real client IP that the per-IP rate limits need (K77) |
| Browser rules | CORS allows only the CP frontend origin, `https://app-cp.<domain>`, with credentials. `app-cp` and `api-cp` share one site, so the `SameSite=Strict` cookies reach the gateway (K68, K76) |
| Instances | One, as T27 draws it (MI-5). The gateway keeps no session and its counters live in Redis, so a second instance would need no code change |

### 2.2 Routes (BE-U05, BE-U06, K58)

Each route sends the request to `lb://<Eureka name>`, so the gateway always routes with the instances that Service Discovery lists (BE-U06).

| Route | Eureka name | Access | Response timeout |
|---|---|---|---|
| `/api/identity/**` | `cp-identity-service` | Public: exactly the ten paths that T16 section 5 marks "Public". They are sign-up, activation and its resend, password sign-in, the start and the callback of Google sign-in, the Google sign-up, session refresh, password reset and the country list (`GET /api/identity/countries`). Every other path needs a session | 10 s; `POST /api/identity/sessions` also has the circuit breaker of section 2.5 |
| `/api/search/**` | `cp-search-service` | Public, `GET` only | 60 s |
| `/api/order/**` | `cp-order-service` | Session | 60 s |
| `/api/premium/**` | `cp-premium-service` | Session | 10 s |
| `/api/review/**` | `cp-review-service` | Session, except `GET /api/review/providers/{providerId}/reviews` and `GET /api/review/providers/{providerId}/rating-statistics`, which are public (T37 section 7) | 60 s |
| `/api/notification/**` | `cp-notification-service` | Session. `/api/notification/ws` is upgraded to a WebSocket (`lb:ws://`) | 10 s; an open WebSocket has none |
| `/api/v1/partner/**` | `cp-review-service` for CP-API-01 to CP-API-03, `cp-order-service` for CP-API-04 | Simplex and Medium only, with the partner key (INT-M03). Closed at Ultimo, where PP uses Kafka | 10 s |

The gateway checks only that a session is valid. Roles and ownership are checked by the Security Filter and the logic of each service, for example role `ADMIN` on `/api/premium/admin/**` (T10 section 5) and the owner of an order (T03 section 5).

A public route lets a request without a session through as a guest. These routes are public because a guest can open the provider page, which shows the provider, its rooms, its rating statistics and its reviews (T37 section 7, search note section 5).

**Why 60 seconds.** A service that waits for a Kafka reply may wait 54 seconds before the fourth attempt fails: four waits of 10 seconds and pauses of 2, 4 and 8 seconds (contract 8.3). search-service waits on every request; order-service waits for a quote (T03 sections 5 and 6, PR #106) and review-service for an eligibility answer (T35 section 10, point 4). Their routes get 60 seconds, so the gateway never cuts a request that the service is still resending. The other routes get 10 seconds, enough for a PayPal call and a database write.

### 2.3 Session and CSRF checks (O2, K32, K68)

| Step | Check | When it fails |
|---|---|---|
| 1 | The JWE access token comes from the `HttpOnly`, `Secure`, `SameSite=Strict` cookie that identity-service sets (K68), never from a header that a script wrote | |
| 2 | If the cookie is present, the gateway decrypts the JWE, verifies its signature with identity-service's public key, checks its expiry and looks its ID up in `Token Revocation Store` (CP-LOGIN-M03, CP-LOGIN-M04). This happens on public routes too, except on the five sign-in and refresh paths below. Every service holds the decryption key, so a service could build a token that decrypts. Only the signature, made with the private key that identity-service alone holds, shows that identity-service issued it (T16 section 6) | `401` in the contract's error object; the frontend refreshes the session once and repeats the call (CP-LOGIN-U02). If the refresh is refused with `401` too, identity-service clears both session cookies and the browser goes on as a guest (T16 section 6) |
| 3 | If the cookie is missing, a route that needs a session refuses the request; a public route lets it through as a guest | `401` |
| 4 | On `POST`, `PUT`, `PATCH` and `DELETE`, the `X-XSRF-TOKEN` header must equal the `XSRF-TOKEN` cookie. The gateway sets that cookie on its first answer to a browser, for the CP root domain so the frontend on `app-cp` can read it; it is `Secure` and `SameSite=Strict` and, by design, readable by scripts. The check covers sign-in and sign-up too. The frontend calls `GET /api/search/cities` when it starts, before it shows any page, so a browser that opens the sign-in page directly already has the cookie before its first `POST` | `403` |
| 5 | On a WebSocket upgrade, `Origin` must be the CP frontend, because browsers do not apply CORS to WebSockets | `403` |
| 6 | The request goes to the service with the same cookie, so the Security Filter of the service checks the JWE again (O2). The gateway adds `X-Request-Id` when the request has none, and both sides log it | |
| 7 | Partner routes, Simplex and Medium only: `X-Partner-Id` and `X-Api-Key` must match the key CP issued to PP (contract, conventions section 3). No session and no CSRF token | `401` for a missing or unknown key, `403` for an endpoint PP may not use |

If `Token Revocation Store` does not answer within 100 milliseconds, the gateway does not guess. A request with a session gets `503 AUTH_STATE_UNAVAILABLE` with `retryable` true, the same code the Provider Portal's gateway uses. CP-LOGIN-M03 requires rejecting revoked tokens, and without the store the gateway cannot show that a token is not revoked. Guests on public routes are not affected.

**Paths that ignore `cp_access`.** On `POST /api/identity/sessions`, the three `/api/identity/sso/google` paths and `POST /api/identity/sessions/refresh`, the gateway does not read the access cookie, so step 2 does not apply. An old cookie that no longer decrypts therefore cannot block the request that replaces it. Step 6 still forwards the cookie, so the Identity Security Filter skips it on the same paths (T16 section 5). The CSRF check of step 4 and the rate limits of section 2.4 still apply.

**Why a cookie set by a PP page does not pass step 4.** `app-pp` and `api-pp` share the root domain with `api-cp` (K76), so a page on a PP host is same-site with `api-cp`. `SameSite=Strict` therefore lets the session cookie through, and such a page could also set its own `XSRF-TOKEN` cookie on the root domain. It still cannot pass step 4, because the token must arrive in the `X-XSRF-TOKEN` header. A browser adds a custom header to a request for another origin only after a CORS preflight, and the gateway's CORS rule accepts only `https://app-cp.<domain>` (section 2.1). A plain HTML form cannot set a header at all. This holds only while the CORS rule names that one origin exactly, never a wildcard or a pattern on the root domain, so the gateway configuration keeps it that way. Step 4 does not stop a script that runs on `app-cp` itself (cross-site scripting), and a token bound to the session would not stop it either, because that script reads the token the same way the frontend does. Binding the token to the session, for example with an HMAC of the token ID, is therefore not added at M1. It becomes worth adding if another origin ever needs CORS access with credentials.

### 2.4 Rate limits (BE-U04)

BE-U04 asks for the request scope, the threshold, the time window and the response when the limit is exceeded. The gateway counts requests in the Rate Limit Store with a sliding window, the window type of the contract's partner limits. A request with a valid session counts against its `accountId`; a request without one counts against the client IP from the PROXY protocol (K77).

| ID | Scope | Threshold | Window | Basis |
|---|---|---|---|---|
| RL-1 | Per client IP: sign-in, local and Google SSO | 20 requests | 60 s | The account lock stops guessing one account after 5 failures in 60 seconds (CP-LOGIN-M02). This limit stops one client from trying many accounts, and 20 still lets several people behind one router sign in |
| RL-2 | Per client IP: sign-up (local and Google), activation and its resend, and password reset | 5 requests | 60 s | Each of these can send an email, so the limit stops one client from flooding inboxes and the email provider |
| RL-3 | Per client IP: session refresh | 60 requests | 60 s | One refresh per access token per browser tab; 60 covers many tabs and devices behind one router |
| RL-4 | Per client IP: guests on public routes | 20 requests | 1 s | A provider page sends about five calls when it opens (cities, provider, rooms, statistics, reviews), so 20 allows several pages a second |
| RL-5 | Per `accountId`: every request with a session, WebSocket upgrades included | 20 requests | 1 s | The busiest page, the provider page of a signed-in customer, sends about eight calls when it opens (the five above plus eligibility, membership and the bell). 20 allows two such pages a second, far above a person's pace |
| RL-6 | Per partner key, Simplex and Medium only | CP-API-02: 25; CP-API-01 and CP-API-03: 10; CP-API-04: 30 | 1 s | Contract `03-quality-attributes.md` section 4, as proposed by CP (B6, R-12) |

**When a limit is exceeded.** The gateway answers `429` with the contract's error object, code `RATE_LIMITED`, `retryable` true, and the `Retry-After` header in seconds (contract, conventions section 6). The frontend tells the customer to wait and repeats the call after that time.

**If the Rate Limit Store is down.** The gateway lets requests through without counting them and logs the failure, so one Redis failure does not stop the portal. The account lock and the revocation check do not use this store, so they still hold.

**Kafka.** At Ultimo, PP's requests reach CP's services through Kafka and never pass the gateway. They are limited by the producer quota of PP's users, 5 MiB per second in total (B6, K75, contract `03-quality-attributes.md` section 4). The PMS user gets 5 MiB per second on Squad 9's broker (PMS contract section 4.4, T65, draft), until Squad 10 agrees (open point 2).

### 2.5 Unavailable destinations and the sign-in circuit breaker (BE-U07, BE-U08)

**No healthy instance (BE-U07).** Spring Cloud LoadBalancer picks among the instances that Service Discovery lists as `UP`, and the gateway refreshes that list every 5 seconds. The connect timeout is 500 milliseconds. If the connection fails, the gateway tries one other instance; it repeats a request only when the connection was never made, so a write is never applied twice. If no instance is left, it answers `503 SERVICE_UNAVAILABLE` with `retryable` true and `Retry-After: 5`.

**Sign-in (BE-U08, CP-LOGIN-U06).** Password sign-in, `POST /api/identity/sessions`, has one Resilience4j circuit breaker for each instance of identity-service, which runs two (`Identity Service x 2`).

| Setting | Value |
|---|---|
| Window | The last 10 calls to that instance; at least 5 calls before the breaker can open |
| Opens when | 50% of the calls failed, or 80% took longer than 2 seconds. A failure is a connection error, a timeout or a `5xx` answer |
| Not a failure | A `4xx` answer, such as wrong credentials or a locked account. CP-LOGIN-U06 asks to keep invalid credentials apart from unavailability |
| While open | The load balancer skips that instance, so sign-in goes on with the other one |
| Probe | After 10 seconds the breaker lets 2 trial calls through. If they succeed, the instance gets sign-ins again |
| Both open | `503 LOGIN_UNAVAILABLE`, `retryable` true, `Retry-After: 10`. The sign-in page says sign-in is unavailable for a moment, which differs from the message for wrong credentials |

The breaker is per instance because CP-LOGIN-U06 asks to "resume requests to healthy/recovered destinations". With one breaker for the whole route, one failing instance of two gives a failure rate near 50% and closes sign-in on the healthy instance too. The Provider Portal's gateway made the same choice. These values are configuration and are measured at M2 (open point 4).

The breaker covers only password sign-in. The three Google paths keep RL-1 and the rule for an instance that is down (BE-U07, above), so a slow answer from Google cannot close password sign-in on a healthy instance (T16 section 5).

## 3. Service Discovery

| Item | Choice |
|---|---|
| Responsibility | The registry of where each CP service instance runs. The gateway reads it to route (BE-U06) |
| Technology | Spring Cloud Netflix Eureka Server with Spring Security, HTTP Basic over TLS |
| Instances | 2 peers on Machine 4 that copy each other's registry, drawn as `Service Discovery x 2` (K72, K76) |
| Shared with PP | One Eureka for the squad. Each team has its own user. CP's app names start with `cp-` and PP's with `pp-`, so a CP route never reaches a PP instance. A team that changes the server's configuration tells the other team first (K76). The server is in the squad's shared Compose file, and the owner of account C restarts it with 30 minutes' notice (K80) |
| Credentials (BE-U06) | A service without CP's Eureka user cannot register, so an untrusted process cannot add itself to CP's routes. The user and its password are deployment variables, never stored in the vault |
| TLS | HTTPS with a certificate signed by PP's internal CA. CP trusts that CA in a truststore used only for Kafka and Eureka (K78) |
| CP's names | `cp-identity-service`, `cp-search-service`, `cp-order-service`, `cp-premium-service`, `cp-review-service` and `cp-notification-service`. The gateway reads the registry and does not register, because no request is routed to it through Eureka |
| Timing | Each CP instance sends a heartbeat every 5 seconds, and its lease expires after 15 seconds without one. The shared server evicts expired leases every 5 seconds and runs with self-preservation off; these are the values recorded for the shared server in the Provider Portal's SDD Edge, section 10. The gateway refreshes its copy every 5 seconds |
| If both peers stop | The gateway keeps routing with its last copy of the registry and the services keep running. Only a newly started instance cannot register until a peer is back |

## 4. Redis instances

Each Redis instance has one role and one box (`c4-rules/02` section 2.1, K59). Four belong to one service and connect only to it (BE-M08, Database per Service). The other two are shared infrastructure stores: the gateway's Rate Limit Store, and identity-service's Token Revocation Store, which the gateway and every service read (T27 sections 7 and 8).

| Box | Writes | Reads | Holds | Expiry | Defined in |
|---|---|---|---|---|---|
| Rate Limit Store | API Gateway | API Gateway | One sliding-window counter per rule of section 2.4 and per account, IP or partner key | The window of the rule | Section 2.4 |
| Token Revocation Store | identity-service | API Gateway and the Security Filter of every service | Revoked tokens, on logout and when a session ends (CP-LOGIN-M03); a dedicated instance (CP-LOGIN-M04) | Each entry until the token would have expired anyway, so the store does not grow | T15, T16 |
| Identity Cache | identity-service | identity-service | Email and phone to account shard (CP-LOGIN-U04, C2); failed-login counters (CP-LOGIN-M02) | Set by identity-service | T15, T16 |
| Search Cache | search-service | search-service | Cities, result pages, provider details and room details from PP and the PMS | 24 hours for cities, 60 seconds for the rest | T25 section 2 |
| Review Cache | review-service | review-service | Shard of each provider, rating statistics and summaries, answers already sent to PP or the PMS | None for the shard; 5 minutes for statistics; 1 hour for answers | T34, T35 section 3 |
| Premium Cache | premium-service | premium-service | The list of published events | 5 minutes, and deleted when an admin changes an event | T09 section 5, T10 section 3 |

Each instance has its own password. Only the owner gets a user that can write. The Token Revocation Store also has a read-only user for the gateway and the other services, so only identity-service can revoke a token or remove a revocation.

## 5. Kafka

### 5.1 Broker, users and limits

| Item | Choice |
|---|---|
| Broker | One Kafka broker on Machine 4, shared by CP, PP and the PMS (K51, K62, DEP-U04). CP writes important messages to `outbox_message` first, so a stopped broker delays them and loses none (K51) |
| On the diagram | No broker box. Each arrow between a producer and a consumer carries the names of its topics (`c4-rules/01`, `c4-rules/03` section 3) |
| Connection | `SASL_SSL` on port 9093. The broker certificate is signed by PP's internal CA, which CP trusts in its Kafka and Eureka truststore (K78) |
| Users | One SASL/SCRAM user per CP service. Topic ACLs let it write only the topics its service produces and read only those it consumes (K75, contract conventions section 3). Section 5.3 derives each user's ACLs. The PMS has its own user, limited to `pms.*` topics and to Machine 5's address (K62) |
| Quotas (BE-U04, B6) | `producer_byte_rate` per user. CP's users together may produce at most 1 MiB per second, and PP's users together at most 5 MiB per second (K75, contract `03-quality-attributes.md` section 4). The PMS user may produce 5 MiB per second on Squad 9's broker (PMS contract section 4.4, T65, draft; open point 2) |
| Topics | 3 partitions each. The consumer creates the topic (contract 8.4, K54), except the two event topics, which CP creates (PP-EVENT-U01) |
| Names | `rs.*` for topics shared with PP, `cp.*` for CP's internal events named after the event, `pms.*` for topics with the PMS (K52, K64). PP's internal `pp.*` topics are closed to CP's users |
| Messages | The contract envelope. Requests and responses are matched by `correlationId`; a requester waits 10 seconds and resends after 2, 4 and 8 seconds (contract 8.2 and 8.3, INT-U02, INT-U03) |

### 5.2 Topics on each connection

This is every Kafka arrow of T27 with its topics, so the diagram shows Kafka through the topics on each connection. Topic names come from the contract (`02-kafka-topics.md`), K52, K57 and K64. Payloads and keys are in the note of the service that owns the arrow, named in the last column. The `pms.*` names are provisional until the PMS contract (T65, T66) is merged.

| From | To | Topics | Defined in |
|---|---|---|---|
| Search Service | Provider Portal | `rs.search.providers.request`, `rs.search.rooms.request` | Search note |
| Provider Portal | Search Service | `rs.search.providers.response`, `rs.search.rooms.response` | Search note |
| Search Service | PMS | `pms.search.cities.request`, `pms.search.providers.request`, `pms.search.rooms.request` | Search note, T65 |
| PMS | Search Service | `pms.search.cities.response`, `pms.search.providers.response`, `pms.search.rooms.response` | Search note, T65 |
| Order Service | Provider Portal | `rs.booking.quote.request`, `rs.booking.create.request`, `rs.booking.cancel.request` | T03 |
| Provider Portal | Order Service | `rs.booking.quote.response`, `rs.booking.create.response`, `rs.booking.cancel.response`, `rs.booking.outcome` | T03 |
| Order Service | PMS | `pms.booking.quote.request`, `pms.booking.create.request`, `pms.booking.cancel.request` | T03, T66 |
| PMS | Order Service | `pms.booking.quote.response`, `pms.booking.create.response`, `pms.booking.cancel.response`, `pms.booking.outcome` | T03, T66 |
| Provider Portal | Review Service | `rs.rating.statistics.request`, `rs.rating.summaries.request`, `rs.rating.reviews.request` | T35 |
| Review Service | Provider Portal | `rs.rating.statistics.response`, `rs.rating.summaries.response`, `rs.rating.reviews.response` | T35 |
| Review Service | Provider Portal | `rs.booking.eligibility.request` | T35 |
| Provider Portal | Review Service | `rs.booking.eligibility.response` | T35 |
| PMS | Review Service | `pms.rating.summaries.request`, `pms.rating.reviews.request` | T35 |
| Review Service | PMS | `pms.rating.summaries.response`, `pms.rating.reviews.response` | T35 |
| Premium Service | Provider Portal | `rs.event.favorite` | T10 |
| Provider Portal | Premium Service | `rs.event.notification` | T10 |
| Identity Service | Notification Service | `cp.account.registered`, `cp.account.locked` | Notification note, T16 |
| Premium Service | Notification Service | `cp.notification.requested` | T10, notification note |
| Order Service | Notification Service | `cp.order.confirmed`, `cp.order.cancelled` | T03, notification note |
| Premium Service | Order Service | `cp.membership.changed` | T10, T03 |
| Review Service | Order Service | `cp.review.created`, `cp.review.archived` | T35, T03 |

The 21 arrows carry 46 topics: 21 `rs.*`, 8 `cp.*` and 17 `pms.*`. Two of them, `pms.search.cities.request` and `.response` (PMS-API-01, T65), were added to the two existing PMS arrows of search-service by the T27 follow-up (#132). `rs.event.favorite.dlt` is written and read only by PP (R-09), so it has no arrow on CP's diagram.

### 5.3 ACLs of each CP user

Each CP service's user may write the topics of the rows where its service is in the From column, and read and create the topics of the rows where it is in the To column. Two kinds of topics are exceptions to the creation rule: premium-service also creates `rs.event.favorite` (section 5.1), and the PMS contract decides who creates each `pms.*` topic (T65, T66). It may also use consumer groups whose names start with its own name, which covers the per-instance reply groups of search-service and review-service (search note section 4, T35 section 4). The PMS user reads and writes only the `pms.*` topics of the rows where the PMS appears.

## 6. Relationships for the container diagram

| From | To | Label | T27 today |
|---|---|---|---|
| Frontend | API Gateway | Make API Calls `[REST over HTTPS, JSON]` | Same |
| Frontend | API Gateway | Opens the notification channel `[WebSocket, JSON]` | Same |
| API Gateway | Service Discovery | Looks up healthy instances `[REST, JSON]` | Same |
| Microservices group | Service Discovery | Registers on start-up and sends heartbeats `[REST, JSON]` | Same |
| API Gateway | Rate Limit Store | Reads/Writes request counters | Same |
| API Gateway | Token Revocation Store | Checks token revocation | Same |
| Microservices group | Token Revocation Store | Checks token revocation | Same |
| Identity Service | Token Revocation Store | Writes revoked tokens | Same |
| Identity Service | Identity Cache | Reads/Writes shard routing and failed-login counters | Same |
| API Gateway | each of the six services | Routes `/api/<service>/**` `[REST, JSON]` | Same |
| API Gateway | Notification Service | Opens the notification channel `[WebSocket, JSON]` | Same |

The Kafka arrows are listed in section 5.2, and each service's other arrows in its own note. The partner route `/api/v1/partner/**` is used only at Simplex and Medium, so the Ultimo diagram does not draw it.

What the T27 follow-up takes from this task:

1. The text of `Token Revocation Store` becomes "Dedicated store of revoked tokens, checked on every signed-in request.", because guests on public routes send no token (section 2.2).
2. The input table of T27 (section 2) lists T26 as written, and the sentence on the draft status no longer waits for T26.
3. Nothing else: every box name, label and arrow that T26 covers is already on T27 with the same words (sections 1 and 6, and section 9 of the search and notification notes).

## 7. Open points

| # | Point | Why it matters | Proposed handling |
|---|---|---|---|
| 1 | T35 section 6 says the gateway checks a token before routing every review endpoint | T37 section 7 makes the provider's statistics and reviews public, and section 2.2 of this note opens those two `GET` routes to guests | Closed on 29/11: T35 section 6 names the two public reads (#130) |
| 2 | The Kafka quota of the PMS user | BE-U04 covers every request that enters CP, and the PMS sends its rating requests to review-service over Kafka | Proposed in T65 section 4.4 (draft 0.1, merged in pms-master on 30/11, [[technical-documents/external-systems/01-pms-contract-search-operations\|copy in External Systems]]): 5,242,880 bytes per second on Squad 9's broker, the total of PP's users, because `pms.search.*` reuses the types of PP's search answers (K64). Stays open until Squad 10 agrees |
| 3 | The public paths of identity-service | T16 is not written | Closed on 30/11: T16 section 5 (#140) marks ten paths "Public", and section 2.2 opens exactly those. The three changes to the checks that T16 asked for on #140 are in sections 2.3 and 2.5: the signature check, the five paths that ignore `cp_access`, and the breaker on password sign-in only |
| 4 | Thresholds of section 2.4 and the values of section 2.5 | Chosen from the calls each page sends, not measured | Kept as configuration and measured at M2 |
| 5 | The squad's domain behind `app-cp` and `api-cp` | The certificate, the CORS origin and the cookie domain need it | Waits for the domain owner (PP's PQ-106); K77 already asks for a DNS-01 token or a certificate for `api-cp` |

## 8. Consistency check

| ID | Check | Source | Result |
|---|---|---|---|
| CC-01 | Box names and labels: `API Gateway [Container: Spring Cloud Gateway]`, `Service Discovery x 2 [Container: Eureka]`, six `[Container: Redis]` boxes | `c4-rules/02` section 2.1, K59, K72, K76, T27 | Same |
| CC-02 | L2: one arrow from the group to Service Discovery and one from the gateway, with the lecturer's labels | `c4-rules/01` section 3 | Same |
| CC-03 | One route `/api/<service>/**` per service, routed with discovered instances | K58, BE-U05, BE-U06 | Same |
| CC-04 | Session checked by the gateway first and by each service again; cookie and CSRF token | O2, K32, K68 | Same |
| CC-05 | Scope, threshold, window and response for every rate limit; Kafka quotas for PP and the PMS | BE-U04, B6, K75, contract `03-quality-attributes.md` section 4, PMS contract section 4.4 | Same; the PMS quota waits for Squad 10 (open point 2) |
| CC-06 | `503` when no instance is left; a breaker per instance on sign-in that probes and resumes | BE-U07, BE-U08, CP-LOGIN-U06 | Same |
| CC-07 | Eureka shared with PP, `cp-` names, one user per team, TLS with PP's CA | K76, K78; PP's deployment rationale D15 (V5, V7) records the same | Same |
| CC-08 | Edge Proxy passes `api-cp` through by SNI; the gateway holds its own certificate | K77; PP's D15 (V7) | Same |
| CC-09 | One broker, `SASL_SSL`, one user per service, 3 partitions, the consumer creates the topic | K51, K54, K75, K78, contract 8.4 | Same |
| CC-10 | 21 Kafka arrows and 46 topics, every name in the contract, K52, K57, K64 or the PMS contract (T65) | Contract `02-kafka-topics.md`, T03, T10, T35, T65, the search and notification notes | Same since the T27 follow-up (#132); `pms.*` provisional until Squad 10 agrees |
| CC-11 | Two shared Redis stores and four owned by one service each | K59, BE-M08, T27 sections 7 and 8 | Same |
| CC-12 | The public paths of identity-service and their rate limits, the signature check, the five paths that ignore `cp_access`, the breaker on password sign-in only | T16 sections 5 and 6 (#140) | Same |

## 🔗 Liên kết kiến thức
- [[technical-documents/sdd/11-search-service-container|Search service container description (T26)]]
- [[technical-documents/sdd/12-notification-service-container|Notification service container description (T26)]]
- [[technical-documents/c4/01-container-backend|Backend container diagram (T27)]]
- [[technical-documents/sdd/02-review-service-container|Review service container description (T35)]]
- [[technical-documents/sdd/06-premium-service-container|Premium service container description (T10)]]
- [[c4-rules/01-c4-modeling-rules|C4 modeling rules (O2, L2)]]
- [[c4-rules/02-c4-level-rules|C4 level rules, section 2.1]]
- [[design-rationales/frontend-design-rationales/02-session-token-in-httponly-cookie|Session token in an HttpOnly cookie (F1, K68)]]
- [[design-rationales/01-decisions-log|Decisions Log (B6, K51, K58, K59, K62, K75 to K80)]]
