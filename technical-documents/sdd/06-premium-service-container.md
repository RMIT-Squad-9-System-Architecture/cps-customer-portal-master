---
tags: [sdd, container, premium-service, milestone-1, pps]
aliases: [Premium Service Container, T10]
status: in-review
---
# 📦 Premium Service — Container Description (T10)

> [!abstract] Summary
> Input for the backend container diagram (T27). premium-service is a Spring Boot microservice that owns CP SRS section 2.5. It sells the annual Premium plan, ends it at expiry, lets admins manage regional events, and lets active Premium customers favorite events. It sends each favorite to the Provider Portal and forwards PP's suggestions as notifications, while order-service receives every Premium change and notification-service receives notification requests. One PostgreSQL database owns all of its data, and one Redis cache holds the published event list. At Ultimo, PP traffic uses Kafka; the REST and WebSocket variants at Simplex and Medium are recorded in section 8. Data model: [[technical-documents/sdd/05-premium-service-data-model|T09]].

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Issue: cps-customer-portal-master#11 · Diagram that uses this note: T27 (#28)

## Contents
1. Box on the backend container diagram
2. Responsibility
3. Technology and data stores
4. Instances
5. HTTP endpoints and token checks
6. Kafka topics
7. Connections to PP and external systems
8. Behaviour per integration level
9. Relationships for the container diagram
10. Open points
11. Consistency check

## 1. Box on the backend container diagram

```text
Premium Service
[Container: Spring Boot]

Sells the annual Premium plan, manages regional events and favorites, and forwards event suggestions from the Provider Portal.
```

The name and label are copied exactly onto T27. The Security Filter is a component and is drawn only on the backend component diagram of premium-service (T11), not on this container box. No instance count is written in the box (MI-5 in `c4-rules/03`); see section 4.

## 2. Responsibility

premium-service owns the Premium and Event block of CP SRS section 2.5. It:

1. sells the USD 100 annual Premium plan through PayPal, activates it only after a successful capture, and ends a purchase that the customer did not finish on PayPal (CP-SUB-S01, section 5);
2. ends Premium at annual expiry with a daily job and asks for the expiry email (CP-SUB-S02);
3. lets admins create, edit, archive and restore regional events, using only cities that PP supports (CP-EVENT-S01);
4. lets active Premium customers favorite events, sends every favorite to PP, and receives PP's suggestions of the two best-rated providers (CP-EVENT-M01, CP-EVENT-M02, CP-EVENT-U01, CP-EVENT-U02);
5. forwards a suggestion only if the favorite still exists and Premium is still active, and publishes each Premium change so order-service can request discounted quotes (CP-EVENT-U02, N3).

| Does not | Owner |
|---|---|
| Own bookings, payments for bookings or escrow | order-service (R2-A) |
| Own reviews or rating statistics | review-service; PMS rating sharing is also review-service (K57) |
| Own email delivery or the WebSocket connection to the browser | notification-service |
| Store customer profiles or issue tokens | identity-service; `accountId`, `role` and `email` arrive as JWE claims (N1, T16 section 6) |
| Connect to the PMS | K36, K57 and K61 name search-service and order-service for CP |

## 3. Technology and data stores

| Item | Choice |
|---|---|
| Runtime | Spring Boot 3 on Java 21: Spring Web, Spring Security, Spring Data JPA, Spring Kafka, Spring scheduling for the expiry job and the job that ends unpaid purchases (section 5), Flyway per database |
| Payment client | Shared `payment-client` library, also used by order-service, calling PayPal Orders v2 (R2-A) |
| Partner client at Medium | Spring WebSocket STOMP client for the suggestion pushed by PP; recorded in section 8, never drawn as an arrow on the Ultimo container diagram |
| Database | `Premium Database [Container: PostgreSQL Database]`, owned only by premium-service with its own connection string `PREMIUM_DB_URL` (BE-U03). It holds memberships, premium purchases, regional events, favorites, PP suggestions, the copy of supported cities, `outbox_message` and `processed_message` (T09). One database, no shard, because Premium data is not the Primary Resource (BE-M07) |
| Cache | `Premium Cache [Container: Redis]`: `premium:events:published`, a JSON list of published events with a 5-minute expiry, deleted when an admin creates, edits, archives or restores an event (BE-M08, T09 section 5) |
| Token revocation | `Token Revocation Store [Container: Redis]`, the dedicated instance owned by identity-service (CP-LOGIN-M04, K59); premium-service only reads it |
| Discovery | Registers with `Service Discovery [Container: Eureka]` using credentials and sends heartbeats (BE-U06) |

The Redis names follow K59 and must match T26 and T27 exactly.

## 4. Instances

No SRS requirement or architecture decision fixes a number of instances for premium-service, so the box carries no count (MI-5). The service follows the group-level arrows on T27: it registers with Service Discovery on start-up and sends heartbeats, and the API Gateway looks up a healthy instance before routing. If the team later chooses two instances, the count is added to the box description, the component diagram (T11) and the design discussion together (MI-9).

## 5. HTTP endpoints and token checks

Gateway route: `/api/premium/**` (K58). The endpoint paths below are proposed until the frontend owners (T37, T38) and the gateway owner (T26) confirm them.

| Method | Path | Who | Purpose | Requirement |
|---|---|---|---|---|
| `GET` | `/api/premium/membership` | Customer | Current tier and `validUntil` | CP-SUB-S01, CP-SUB-S02 |
| `POST` | `/api/premium/purchases` | Customer | Create a PayPal order for USD 100 | CP-SUB-S01 |
| `POST` | `/api/premium/purchases/{purchaseId}/capture` | Customer | Capture after approval and activate Premium | CP-SUB-S01 |
| `GET` | `/api/premium/events` | Active Premium customer | List published events | CP-EVENT-S01 |
| `GET` | `/api/premium/events/{eventId}` | Active Premium customer | Read the full description of one event | CP-EVENT-S01 |
| `POST` | `/api/premium/events/{eventId}/favorite` | Active Premium customer | Add a favorite | CP-EVENT-M01, CP-EVENT-U01 |
| `DELETE` | `/api/premium/events/{eventId}/favorite` | Active Premium customer | Remove a favorite | CP-EVENT-M01 |
| `GET` | `/api/premium/favorites` | Active Premium customer | Favorites with suggestions, also for a customer who was offline | CP-EVENT-M03, C6 |
| `GET`, `POST` | `/api/premium/admin/events` | Admin | List and create events | CP-EVENT-S01 |
| `PUT`, `DELETE` | `/api/premium/admin/events/{eventId}` | Admin | Edit or archive an event | CP-EVENT-S01 |
| `POST` | `/api/premium/admin/events/{eventId}/restore` | Admin | Restore an archived event to `PUBLISHED` | CP-EVENT-S01 |

**Purchase that is never paid.** When the customer cancels on PayPal, PayPal sends the browser back through the cancel link, and nothing calls premium-service. A customer who closes the tab on PayPal never comes back at all. order-service has the same problem and ends such an order with the rules of T03 section 5. premium-service has no quote, so its time limit is the age of the purchase. Three rules end such a purchase:
1. The Premium page says that nothing was charged and offers Try again (T48 section 1, callout 6). Try again, like a purchase started from another tab, sends `POST /api/premium/purchases`. In one transaction it first ends every earlier `CREATED` purchase of the same customer, as described below, then creates the new one. If the customer has an `APPROVED` purchase, a capture is running, so the new purchase is refused with `409 PURCHASE_IN_PROGRESS`. A customer whose Premium is active is already refused (T09 section 8.2). When two requests start a purchase at the same time, for example from two tabs, neither sees the other's new row, so a partial unique index on `premium_purchase.customer_id` while `CREATED` or `APPROVED` (T09 section 2.2) makes the second insert wait for the first transaction and then fail; that request is refused with `409 PURCHASE_IN_PROGRESS`, and its PayPal order is never captured. A customer therefore has at most one open purchase and pays at most once.
2. `POST /api/premium/purchases/{purchaseId}/capture` first moves the purchase from `CREATED` to `APPROVED`, only while it is still `CREATED`, and only then asks PayPal to capture. If the purchase is no longer `CREATED`, rule 1 or 3 has ended it, so the endpoint returns `409 PURCHASE_ENDED` without calling PayPal. The PayPal order is never captured, so nothing is taken, and the page offers Try again.
3. A scheduled job runs every 15 minutes. It ends every purchase that is still `CREATED` 3 hours after its `created_at`: the customer closed the tab on PayPal and did not try again.

Rules 1 and 3 end a purchase in the same way: one conditional update sets it to `FAILED` with `failure_message` "Payment not finished on PayPal", only while it is still `CREATED` (T09 section 8.1). This covers each case in which the customer did not finish the payment on PayPal: they cancelled, closed the tab, or approved and left before the return page loaded. Unlike order-service, premium-service does not read the PayPal order before it ends a purchase. Order Service calls PayPal before it writes the result, so a `CREATED` payment there can hide an authorization (T03 section 5). premium-service writes `APPROVED` before it calls PayPal (rule 2), so a purchase that is still `CREATED` was never sent to PayPal for capture, and nothing was taken. Rules 1 to 3 change the same row only while it is `CREATED`, so exactly one of them wins: either the capture runs, or the purchase is ended and the capture is refused. The 3 hours only decide how long an unfinished purchase stays open. A customer who approves on PayPal later is refused by rule 2 and is not charged, so the limit does not affect money. It is a proposal; any value is safe. A purchase that stays `APPROVED` because premium-service stopped during the capture is open point 5. The error codes `PURCHASE_IN_PROGRESS` and `PURCHASE_ENDED` are proposed; buying Premium is not part of the PP contract (T09 section 6).

Token check, following O2 in `c4-rules/01` and K32:

| Step | Who | Check |
|---|---|---|
| 1 | API Gateway | Decrypts the JWE, checks expiry and revocation in `Token Revocation Store`, then routes `/api/premium/**` |
| 2 | Premium Security Filter inside premium-service | Checks the JWE and revocation again, then reads `accountId` and `role` from the claims, and `email` to keep `membership.contact_email` current (T16 section 6). Role `ADMIN` for `/api/premium/admin/**`, role `CUSTOMER` for the other paths |
| 3 | Event logic | For `/api/premium/events/**` and `/api/premium/favorites`, reads the active-Premium state from `Premium Database` in the same request. A favorite is accepted only while Premium is active (CP-EVENT-M01) |

The filter is a component on T11, not a separate container on T27. Requests authenticated with a partner API key do not reach premium-service: the Provider Portal enters CP through the gateway's partner route (`/api/v1/partner`) at Simplex and Medium, and the event flow at Ultimo runs over Kafka, as section 8 describes.

## 6. Kafka topics

Topic names come from the API contract. Topics shared with PP keep the `rs.` prefix; internal CP topics use `cp.<domain>.<event>` (K52). CP creates both event topics with three partitions; each internal `cp.*` topic is created by its receiving service, not by premium-service (K54).

| Direction | Topic | Key | Payload | Created by | Purpose |
|---|---|---|---|---|---|
| Publishes to PP | `rs.event.favorite` | `eventId` | `EventFavorite` with `favoriteId`, `action` (`ADDED` or `REMOVED`), event fields, `favoritedAt` and `searchLink` | premium-service, as agreed for both event topics | CP-EVENT-U01; an admin date change resends `ADDED` with the new dates |
| Consumes from PP | `rs.event.notification` | `eventId` | `EventSuggestion` with `favoriteId`, `providers` and `generatedAt` | premium-service | CP-EVENT-U02; a dedicated consumer stores the suggestion in `event_suggestion_replica` and requests a notification only when the favorite is still active and Premium is still valid, reading the favorite with `SELECT ... FOR UPDATE` so the check and a concurrent removal serialize (K71) |
| Publishes to order-service | `cp.membership.changed` | `customerId` | `customerId`, `tier`, `validUntil`, `reason` (`PURCHASED` or `EXPIRED`) and `changedAt`, as fixed in T09 section 4 | order-service (K54) | N3: order-service keeps `membership_replica` for discounted quotes; `changedAt` lets it drop a stale event |
| Publishes to notification-service | `cp.notification.requested` | `customerId` | `recipientId`, `type` (`EVENT_SUGGESTION`, `EVENT_SUGGESTION_WITHDRAWN` or `MEMBERSHIP_EXPIRED`), `channel` (`IN_APP` or `EMAIL`), `email`, `premiumValidUntil`, `title` and `data`, as proposed | notification-service (K54) | CP-EVENT-M03 and CP-SUB-S02: requests event-suggestion notifications and the expiry email; `EVENT_SUGGESTION_WITHDRAWN` asks notification-service to drop matching waiting suggestions after favorite removal (K71). `premiumValidUntil` lets notification-service drop a suggestion that is stale when displayed (C6). |

**`EVENT_SUGGESTION_WITHDRAWN` (K71).** The request includes the usual `recipientId` and `data.favoriteId` for the removed favorite; `channel` is `IN_APP`, and `premiumValidUntil`, `title` and `email` are omitted. When `DELETE /api/premium/events/{eventId}/favorite` removes a favorite, premium-service writes this request and the `rs.event.favorite` `REMOVED` message to `outbox_message` in the same database transaction. It uses `cp.notification.requested` with the same `customerId` key as `EVENT_SUGGESTION`. The relay sends `outbox_message` rows in `created_at` order, and the `rs.event.notification` consumer locks the `event_favorite` row before it checks it, so the withdrawal follows the suggestion it cancels on the same Kafka partition.

Every published message is first written to `outbox_message` in the same transaction as the business change (K51). The consumer of `rs.event.notification` records each envelope `messageId` in `processed_message`, because delivery is at least once (T09 section 4). PP owns the dead-letter topic `rs.event.favorite.dlt` and reads it (R-09); premium-service does not publish to it or draw an arrow to it.

## 7. Connections to PP and external systems

| With | Purpose | Protocol at Ultimo | Earlier levels |
|---|---|---|---|
| Provider Portal | Send a favorite and receive a suggestion | `[Kafka over SASL, rs.event.favorite]` out; `[Kafka over SASL, rs.event.notification]` in | `[REST over HTTPS, JSON]` at Simplex and Medium; at Medium the answer arrives by `[WebSocket, JSON]` and can be fetched again with `GET {PP}/event-suggestions/{favoriteId}` (R-08) |
| Provider Portal | Refresh the supported cities used to validate events | `[REST over HTTPS, JSON]` to `GET {PP}/locations/cities` once per day | Same; PP-API-01 stays REST at every level (K17) |
| Provider Portal | Security and rate limits | Each service of a subsystem has its own SASL/SCRAM user over TLS and topic ACLs (contract conventions section 3, K75); CP is limited to 5 event-suggestion requests per second (R-12) | At Simplex and Medium the partner key is checked at the gateway |
| PayPal sandbox | Create, approve and capture the Premium payment | `[REST over HTTPS, JSON]` through the shared `payment-client` | Same |
| Order Service | Tell order-service that Premium was bought or expired | `[Kafka, cp.membership.changed]` | Same internal topic at every level (BE-U02) |
| Notification Service | Ask for the in-app suggestion notification and the expiry email | `[Kafka, cp.notification.requested]` | Same internal topic at every level |
| PMS | None | No connection. K57 gives PMS rating sharing to review-service, and K61 gives CP only Listing Search and Booking Relay in the PMS | No connection |

premium-service sends no email itself and opens no WebSocket to the browser; notification-service owns both.

## 8. Behaviour per integration level

| Level | Favorite to PP | Suggestion back |
|---|---|---|
| Simplex | `POST {PP}/event-suggestions` over REST; a PP mock is allowed | In the `200` response |
| Medium | The same REST call, answered with `202 Accepted` | A STOMP message on `/topic/partner/event-suggestions`, matched by `favoriteId`; a missed message is fetched with `GET {PP}/event-suggestions/{favoriteId}` (R-08) |
| Ultimo, the designed level | `rs.event.favorite` | `rs.event.notification`, published immediately or at the 60-day mark before the event (CP-EVENT-U03, K13) |

The recovery path is confirmed in `pp-provided/03-event-suggestions.md`: `GET {PP}/event-suggestions/{favoriteId}` returns `404 SUGGESTION_NOT_READY` until PP has generated the suggestion, so a retry after the `202` is safe.

The container diagram shows the chosen level, Ultimo, so the Medium WebSocket is described here and in T11's note but is not drawn as an arrow on T27 (ARCH-D06).

## 9. Relationships for the container diagram

| From | To | Label |
|---|---|---|
| API Gateway | Premium Service | Routes `/api/premium/**` `[REST, JSON]` |
| Premium Service | Service Discovery | Registers on start-up and sends heartbeats `[REST, JSON]` (via the Microservices group) |
| Premium Service | Premium Database | Reads/writes memberships, purchases, events, favorites, suggestions, the city copy and the outbox |
| Premium Service | Premium Cache | Reads/writes the published event list |
| Premium Service | Token Revocation Store | Checks token revocation (via the Microservices group) |
| Premium Service | Provider Portal | Sends event favorites `[Kafka over SASL, rs.event.favorite]` |
| Provider Portal | Premium Service | Publishes event suggestions `[Kafka over SASL, rs.event.notification]` |
| Premium Service | Provider Portal | Gets supported cities `[REST over HTTPS, JSON]` |
| Premium Service | Order Service | Reports membership changes `[Kafka over SASL, cp.membership.changed]` |
| Premium Service | Notification Service | Requests event and expiry notifications `[Kafka over SASL, cp.notification.requested]` |
| Premium Service | PayPal | Creates and captures Premium payments `[REST over HTTPS, JSON]` |

No Kafka broker box and no PMS arrow. The two group-level arrows to Service Discovery and Token Revocation Store are drawn once on T27, in the wording of `c4-rules/02` section 2.1; the rows above only state that premium-service uses them.

## 10. Open points

| # | Point | Proposed handling |
|---|---|---|
| 1 | The endpoint paths in section 5 are not agreed by the team | `/api/premium/**` follows K58. Confirm the paths with Lam (T26) and the frontend owners (T37, T38) before T27 is drawn |
| 2 | Payload fields of `cp.notification.requested` | `cp.membership.changed` is settled: `customerId`, `tier` and `validUntil` come from T09, and `reason` and `changedAt` are fixed in answer to open point 2 of T02 (T09 section 4). K71 fixes `data.favoriteId` only; T10 proposes `channel = IN_APP` and omits `premiumValidUntil`, `title` and `email`. Other notification payload fields remain proposals; cross-check them with Lam (T25) during Staging |
| 3 | Source of `membership.contact_email` | Closed on 30/11: Bach accepted the `email` claim proposed in T16 section 6 (#140). The filter of section 5 copies it into `membership.contact_email` on each authenticated call, so the daily expiry job reads the stored address and no lookup to identity-service is needed (CC-03) |
| 4 | Instance count | MI-5 says to omit it; add it only if the team agrees to run more than one instance |
| 5 | A purchase that stays `APPROVED`: premium-service stopped after rule 2 of section 5 wrote `APPROVED`, before or after PayPal captured | Proposal: the job of rule 3 also reads, by `paypal_order_id`, every purchase that has been `APPROVED` for more than 15 minutes. If PayPal shows a capture, the job completes the purchase as a normal capture does (`CAPTURED`, and `membership` in the same transaction). If not, it sets the purchase to `FAILED`. This matches T03 open point 6 for order-service |
| 6 | T11 does not draw the job that ends unpaid purchases (section 5) | Draw it next to Expiry Job on T11, or run it in Expiry Job and say so in T11's note. T03 open point 8 asks the same of T04 for order-service |

## 11. Consistency check

| ID | Check | Source | Result |
|---|---|---|---|
| CC-01 | One service owns Premium and Event; name and label `Premium Service [Container: Spring Boot]` | Bounded-context split A, R1-A; `c4-rules/02` 2.1 | Same |
| CC-02 | Payment stays in the service that is paid; shared client library, no payment-service | R2-A, K15 | Same |
| CC-03 | No PMS connection for premium-service | K36, K57, K61 | Same |
| CC-04 | order-service receives `cp.membership.changed`; notification-service receives `cp.notification.requested` | N3, N7, R4-A, K52 | Same |
| CC-05 | Gateway checks the token first and the Security Filter checks again | O2, K32 | Same |
| CC-06 | Both event topics and their payload names match the contract; `rs.event.favorite.dlt` stays with PP | `02-kafka-topics.md`, `cp-provided/03-regional-event-topics.md`, `pp-provided/03-event-suggestions.md`, R-08, R-09 | Same |
| CC-07 | Internal topics use `cp.` prefixes, three partitions, and are created by the receivers | K52, K54, contract 8.4 | Same |
| CC-08 | Redis boxes are `Premium Cache` and `Token Revocation Store` | K59, T09 section 5 | Same |
| CC-09 | Single gateway prefix `/api/premium/**` | K58 | Same |
| CC-10 | Database name, tables, cache key and topic key match the data model | [[technical-documents/sdd/05-premium-service-data-model\|T09]] | Same |
| CC-11 | The withdrawal is ordered after the suggestion it cancels: the `rs.event.notification` consumer locks the favorite row, and the relay publishes `outbox_message` in `created_at` order | K71, T09 section 4 | Same |
| CC-12 | The `email` claim is the source of `membership.contact_email`, a profile edit reissues it, and what remains is a lag on both sides | T16 sections 6 and 11, T09 section 2.1 | Same; the 15-minute lag of other sessions and the later refresh of the stored copy are accepted in T16 section 11 and T09 section 8 |
| CC-13 | A purchase that is never paid ends as an order-service checkout does: Try again ends the open attempt, and a job ends it otherwise | T03 section 5 and open point 8, T48 section 1 callout 6 and open point 2, T09 section 8.1 | Same rules 1 and 3. The time limit is the age of the purchase, since there is no quote. The PayPal read is not needed, because rule 2 writes `APPROVED` before PayPal is called (section 5) |

## 🔗 Liên kết kiến thức
- [[technical-documents/sdd/05-premium-service-data-model|Premium service data model (T09)]]
- [[technical-documents/sdd/00-index|Software Design Description]]
- [[c4-rules/01-c4-modeling-rules|C4 modeling rules (O2)]]
- [[c4-rules/02-c4-level-rules|C4 level rules]]
- [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|Bounded-context proposal]]
- [[design-rationales/architecture-design-rationales/03-be-component-diagram-selection|Component diagram selection]]
- [[design-rationales/integration-design-rationales/01-cp-pp-integration-and-payment-positions|Integration and payment positions]]
- [[design-rationales/01-decisions-log|Decisions Log]]
- [[group-contract/01-board-rules-and-definition-of-done|Board rules and Definition of Done]]
