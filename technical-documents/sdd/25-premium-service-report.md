---
tags: [sdd, report, premium-service, milestone-1, pps]
aliases: [Premium Service Report Section, T12]
status: in-review
source: "T12 (#13); M1-D01, M1-P02; K41"
---
# Premium Service: report section (T12)

> [!abstract] Scope
> The premium-service section of the Milestone 1 report. It gives the service's responsibility and main entities (M1-D01), then traces two workflows through the frontend, the gateway, the service, its stores and PayPal or the Provider Portal (M1-P02): buying Premium, and favoriting an event. Patterns are named where the mechanism appears (K41), and section 2 shows where every name used here comes from.

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Issue: cps-customer-portal-master#13 · Sources: [[technical-documents/sdd/05-premium-service-data-model|T09]] · [[technical-documents/sdd/06-premium-service-container|T10]] · [[technical-documents/c4/04-component-premium-service|T11]] · [[technical-documents/c4/02-container-frontend|T17]] · [[technical-documents/c4/01-container-backend|T27]]

## Contents
1. Report text (responsibility, entities, feature coverage, two workflows)
2. Name check (DoD test)
3. Patterns and where they appear
4. Open points

## 1. Report text

### 1.1 Responsibility

Premium Service owns the Premium and Event block of CP SRS section 2.5. It sells the USD 100 annual Premium plan through PayPal and activates it only after a successful capture (CP-SUB-S01), ends the plan at annual expiry (CP-SUB-S02), lets admins create, edit, archive and restore regional events (CP-EVENT-S01), and lets active Premium customers favorite events and receive the two best-rated providers in the event city from the Provider Portal (CP-EVENT-M01 to CP-EVENT-M03). Membership and events are one service because every event rule depends on the Premium state: who may read an event, who may favorite it and who may be notified.

Premium Service does not own bookings or the payments for them (Order Service), reviews and rating statistics (Review Service), email delivery or the WebSocket to the browser (Notification Service), or customer profiles and tokens (Identity Service), and it has no connection to the PMS. On the backend container diagram it is one box, `Premium Service [Container: Spring Boot]`, with no fixed number of instances: it registers with Service Discovery, and the API Gateway looks up a healthy instance before routing.

### 1.2 Main entities and relationships

The entities are drawn in the premium-service part of the CP data model.

| Store | Entity | What it holds | Relationships |
|---|---|---|---|
| Premium Database (PostgreSQL, one database, not sharded) | `membership` | One row per customer: `tier` (`STANDARD` or `PREMIUM`), `valid_from`, `valid_until`, `contact_email`, and `version` for optimistic locking | Refers to the customer by `customer_id` (`customer_account`, owned by Identity Service); every event rule reads it |
| | `premium_purchase` | One row per attempt to buy Premium: `paypal_order_id`, `status`, `amount_value`, `currency`, `failure_message`, and the period once `CAPTURED` | Belongs to one customer; a failed attempt is kept and never changes `membership` |
| | `regional_event` | An event created by an admin: `name`, `summary`, `description`, `start_date`, `end_date`, `status` | Belongs to one city in `city_replica` through `city_code`; `description` is read only after the active-Premium check |
| | `city_replica` | The cities the Provider Portal supports: `city_code`, `name`, `country_code`, `time_zone`, `refreshed_at` | Refreshed from `GET {PP}/locations/cities` every 24 hours; limits which city an event can use |
| | `event_favorite` | One customer's favorite of one event: `favorite_id`, `status`, `favorited_at`, `removed_at` | Refers to one `regional_event` and one customer; a partial unique index allows only one `ACTIVE` favorite per customer and event |
| | `event_suggestion_replica` | The suggestion PP sent back: `providers` (JSONB, up to two, best first), `display_status`, `generated_at`, `received_at` | Exactly one row per `favorite_id`; `FORWARDED` or `DROPPED` |
| | `outbox_message`, `processed_message` | The two common tables every CP service has: messages waiting for Kafka, and the IDs of messages already handled | Written in the same transaction as the business change; `processed_message` makes the consumer idempotent |
| Premium Cache (Redis) | `premium:events:published` | JSON list of the published events, with a 5-minute expiry | Deleted when an admin creates, edits, archives or restores an event |

One PostgreSQL database, `Premium Database`, holds every table, because Premium data is small and is not the Primary Resource that BE-M07 shards. `outbox_message` and `processed_message` have the same columns in every CP service, so the data model names them in the boundary text instead of drawing them.

### 1.3 Feature coverage

| Requirement | Where it is covered |
|---|---|
| CP-SUB-S01 purchase through the sandbox, Premium only after payment | Workflow 1.4, steps 1 to 5; `premium_purchase.status`; `membership.tier` changes only in the capture transaction |
| CP-SUB-S02 annual period that ends at expiry | Workflow 1.4, step 6; `membership.valid_from`, `valid_until`; `Expiry Job`; `cp.notification.requested` with `MEMBERSHIP_EXPIRED` |
| CP-EVENT-S01 admin manages events, content only for Premium | Section 1.5, "Admin event management"; `regional_event`; `Event Admin Controller`; `city_replica` |
| CP-EVENT-M01 favorite individual events, saved | Workflow 1.5, steps 1 and 2; `event_favorite`, partial unique index |
| CP-EVENT-M02 event and city to PP, two providers back | Workflow 1.5, steps 3 to 5; `rs.event.favorite`, `rs.event.notification`; `event_suggestion_replica.providers` |
| CP-EVENT-M03 real-time notification with the event, its city, the providers and the search link | Workflow 1.5, step 6; `cp.notification.requested`; `Notification Components` |
| CP-EVENT-U01 Kafka message on a favorite, Kafka answer from PP | Workflow 1.5, steps 3 and 4, and the date-change resend in "Admin event management" |
| CP-EVENT-U02 dedicated consumer, only eligible active Premium customers who favorited | Workflow 1.5, step 5; `Suggestion Listener`; `processed_message`; `DROPPED` |
| CP-EVENT-U03 immediate or 60-day notification (bonus in Milestone 1) | Workflow 1.5, step 4 |

### 1.4 Workflow: buying Premium

Steps 1, 2 and 4 follow the frontend container diagram and the backend container diagram. Steps 2, 3, 5 and 6 follow the Premium Service component diagram and the data model.

1. The customer opens the Premium page. `Page` renders `Premium Components`, which read the session through `Security` and `State Management` and send every request through `HttpUtil`. The token stays in an HttpOnly cookie, so no page script handles it.
2. `HttpUtil` calls `POST /api/premium/purchases` on the backend. The API Gateway decrypts the JWE, checks expiry and revocation in the `Token Revocation Store`, and finds a healthy instance through `Service Discovery` before it routes `/api/premium/**` (API Gateway pattern). `Premium Security Filter` checks the same token again and enforces the `CUSTOMER` role; `Premium Dispatcher` routes the call through `Membership Controller` and `Internal Interface` to `Membership Service`.
3. Membership Service refuses a second purchase while the current plan is still active, and refuses a new purchase with `409 PURCHASE_IN_PROGRESS` while an earlier one is `APPROVED`. Otherwise, in one transaction, it ends every earlier `CREATED` purchase of the customer as `FAILED` with "Payment not finished on PayPal", and `PayPal Client`, an Adapter over PayPal Orders v2 from the shared `payment-client` library, creates a PayPal order for USD 100.00 for which Membership Service writes a new `premium_purchase` row in `CREATED`.
4. `Premium Components` redirect the browser to `PayPal`, where the customer approves the payment, and the return page calls `POST /api/premium/purchases/{purchaseId}/capture`. Membership Service moves the purchase from `CREATED` to `APPROVED`, only while it is still `CREATED`, before it asks PayPal to capture; a purchase that has already ended is refused with `409 PURCHASE_ENDED` and nothing is taken. If the capture fails, the row becomes `FAILED` with PayPal's message in `failure_message`, and `membership` is not touched (CP-SUB-S01). A customer who cancels or closes the tab on PayPal is not charged: a new purchase ends the open one, or a job ends it as `FAILED` 3 hours after `created_at` (T10 section 5).
5. When the capture succeeds, one transaction on `Premium Database` marks the purchase `CAPTURED` with its period, sets `membership` to `PREMIUM` with `valid_until` as the last day of that period, and writes `cp.membership.changed` to `outbox_message` (Transactional Outbox). `Outbox Relay` publishes it; Order Service stores it in `membership_replica`, and its next quote request sends the tier and `validUntil` to the Provider Portal, which applies the Premium discount; `quote_snapshot` keeps them.
6. Every day, `Expiry Job` asks Membership Service to end the plans whose period has passed. The service changes the membership and writes `cp.membership.changed` with reason `EXPIRED` and a `cp.notification.requested` of type `MEMBERSHIP_EXPIRED` on channel `EMAIL` to the same outbox table, in the same transaction (CP-SUB-S02). Notification Service sends the email.

### 1.5 Workflow: favoriting an event and receiving the suggestion

Step 1 follows the frontend container diagram, the backend container diagram, the Premium Service component diagram and the Premium Cache. Step 2 follows the component diagram and the data model. Steps 3 to 6 follow the Kafka arrows between the Provider Portal and Premium Service and the transaction that consumes the suggestion. Step 7 follows the K71 row of the Decisions Log and section 5 of the backend container diagram note. `EVENT_SUGGESTION_WITHDRAWN` and the row lock in step 5 come from PR #111 (T10 K71 withdrawal), which is still open (open point 5).

1. An active Premium customer opens the events page. `Page` renders `Premium Components`; `HttpUtil` calls `GET /api/premium/events` through the API Gateway. `Premium Security Filter` checks the token, and `Event Controller` asks Event Service. The list is read cache-aside: `Premium Cache` first and `regional_event` only on a miss, and it holds published events for 5 minutes.
2. The customer clicks the heart of Hung King's Temple Festival, held in Viet Tri, whose city is `VN-PTO` in `city_replica`. Event Service asks `Membership Service` whether Premium is active, loads the event through `Event Repository`, and in one transaction saves the `event_favorite` as `ACTIVE` with `favorited_at` and an `EventFavorite` message in `outbox_message` (CP-EVENT-M01). A partial unique index allows only one `ACTIVE` favorite per customer and event.
3. `Outbox Relay` publishes the message on `rs.event.favorite`, keyed by `eventId`, with the envelope `correlationId` equal to the opaque `favoriteId` (CP-EVENT-U01). It carries the event, its city and the search link, never the customer's identity.
4. The Provider Portal stores the favorite and generates the suggestion: immediately if the event is ongoing or starts within 60 days, otherwise at the 60-day mark before the start date, in the event city's time zone (CP-EVENT-U03, a bonus in Milestone 1; PP owns the schedule). It publishes `EventSuggestion` on `rs.event.notification`.
5. `Suggestion Listener`, the dedicated consumer of `rs.event.notification`, calls `Partner Interface`, which Event Service implements. Event Service records the envelope `messageId` in `processed_message` through `Event Repository`, so a repeat is skipped, reads the favorite with a row lock, and checks again that the favorite is `ACTIVE` and Premium is still active (CP-EVENT-U02). If both hold, it saves the suggestion in `event_suggestion_replica` as `FORWARDED` and writes `cp.notification.requested` of type `EVENT_SUGGESTION` on `IN_APP`, with the up-to-two providers, the city search link and `premiumValidUntil`. If not, it saves the row as `DROPPED` and sends nothing.
6. `Outbox Relay` publishes the request. Notification Service pushes the notification over the WebSocket `Notification Components` opened through the gateway, or keeps it in the inbox until the customer connects, and shows the event, its city, the two providers and the link to the city search (CP-EVENT-M03). `premiumValidUntil` lets it drop a suggestion whose Premium has expired by display time.
7. If the customer removes the favorite while the suggestion waits, `DELETE /api/premium/events/{eventId}/favorite` marks `event_favorite` as `REMOVED` and writes two messages in the same transaction: `rs.event.favorite` with action `REMOVED`, and `cp.notification.requested` of type `EVENT_SUGGESTION_WITHDRAWN`. Notification Service drops the matching waiting suggestion, and a suggestion that arrives after the removal is saved as `DROPPED` (K71).

**Admin event management.** Admins use a separate area of the frontend. `Event Admin Controller` takes the requests under `/api/premium/admin/**` after `Premium Security Filter` has checked the `ADMIN` role, and Event Service saves `regional_event` through `Event Repository`. The city must exist in `city_replica`, which `City Client` refreshes from `GET {PP}/locations/cities` once every 24 hours, so an event can only use a city the Provider Portal supports. Creating, editing, archiving or restoring an event deletes `premium:events:published`, and changing an event's dates writes `ADDED` again on `rs.event.favorite` for every active favorite, so PP recomputes the publication time.

**Integration levels.** The backend container diagram draws the designed level, Ultimo, where the favorite and the suggestion travel on `rs.event.favorite` and `rs.event.notification`. At Simplex the favorite is `POST {PP}/event-suggestions` over REST and the suggestion comes back in the `200` response. At Medium the call is answered with `202 Accepted` and the suggestion arrives as a STOMP message matched by `favoriteId`; a missed one is fetched with `GET {PP}/event-suggestions/{favoriteId}`, which returns `SUGGESTION_NOT_READY` until PP has generated it.

## 2. Name check (DoD test)

Every name used in section 1 and where it appears.

| Name | Where it appears |
|---|---|
| Premium Service, API Gateway, Service Discovery, Token Revocation Store, Premium Database, Premium Cache, Order Service, Notification Service, Provider Portal, PayPal, Frontend | T27 boxes and arrows |
| Page, Premium Components, Security, State Management, HttpUtil, Notification Components | T17 (merged) |
| Premium Security Filter, Premium Dispatcher, Membership Controller, Event Controller, Event Admin Controller, Internal Interface, Membership Service, Event Service, Membership Repository, Event Repository, Outbox Repository, Partner Interface, Partner DTO In, Partner DTO Out, Suggestion Listener, City Client, PayPal Client, Expiry Job, Outbox Relay | T11 (PR open at the time of writing; see open point 1) |
| `/api/premium/**`, `/api/premium/purchases`, `/api/premium/purchases/{purchaseId}/capture`, `/api/premium/events`, `/api/premium/events/{eventId}/favorite`, `/api/premium/admin/**` | T10 section 5 (paths proposed), T27 gateway arrows |
| `membership`, `premium_purchase`, `regional_event`, `city_replica`, `event_favorite`, `event_suggestion_replica`, `outbox_message`, `processed_message`; every column named above | T09 ERD and section 2 |
| `premium:events:published` | T09 section 5; T27 Premium Cache box |
| `rs.event.favorite`, `rs.event.notification`, `cp.membership.changed`, `cp.notification.requested` | T27 arrow labels; T09 section 4; T10 section 6 |
| Values of the columns and payloads above: `CREATED`, `APPROVED`, `CAPTURED`, `FAILED`, `ACTIVE`, `REMOVED`, `FORWARDED`, `DROPPED`, `EXPIRED`, `EVENT_SUGGESTION`, `MEMBERSHIP_EXPIRED`, `IN_APP`, `EMAIL`, `ADDED`, `STANDARD`, `PREMIUM` | T09 sections 2, 2.1, 2.5, 4 and 8.1 |
| Roles `CUSTOMER`, `ADMIN` | T10 section 5 |
| `PURCHASE_IN_PROGRESS`, `PURCHASE_ENDED`, "Payment not finished on PayPal", the 3-hour job that ends unpaid purchases | T10 section 5 (error codes proposed); T09 section 8.1; the job is not drawn on T11 yet (T10 open point 6) |
| `payment-client`, `PayPal Orders v2` | T10 section 3; label of `PayPal Client` on T11 |
| `GET {PP}/locations/cities` | T09 section 2.4; T10 section 7 |
| `POST {PP}/event-suggestions`, `GET {PP}/event-suggestions/{favoriteId}` | T10 section 8 |
| `EventFavorite`, `EventSuggestion`, `favoriteId`, `premiumValidUntil`, `SUGGESTION_NOT_READY`, `202 Accepted` | Contract 1.0.0, as mapped in T09 section 6 and described in T10 section 8 |
| `membership_replica`, `quote_snapshot` | Order Service data model (T02), sections 2.6 and 4 |
| K71 withdrawal, `EVENT_SUGGESTION_WITHDRAWN`, row lock on `event_favorite` | K71 row of the Decisions Log; T27 section 5; PR #111 (open) for `EVENT_SUGGESTION_WITHDRAWN` and the lock; see open point 5 |

## 3. Patterns and where they appear

| Pattern | Where it appears | Diagram or model |
|---|---|---|
| Layered service with Controller, Internal Interface, Service, Repository and DTOs | Both workflows, inside Premium Service | T11 component groups |
| API Gateway | Buy Premium, step 2; favorite, step 1 | T27 gateway arrows |
| Service Discovery | Both, same steps | T27 group arrows; T10 section 4 |
| Adapter (ports and adapters) | `PayPal Client` over PayPal Orders v2; `Partner Interface` with `Partner DTO In` and `Partner DTO Out` over the PP payloads | T11 |
| Repository | `Membership Repository`, `Event Repository`, `Outbox Repository` | T11 |
| Transactional Outbox | Buy Premium, steps 5 and 6; favorite, step 2 and step 7 | T09 `outbox_message`; T11 `Outbox Relay` |
| Publish-subscribe over Kafka | All four topics | T27 arrow labels |
| Idempotent consumer | Suggestion, step 5: `processed_message` and the `event_suggestion_replica` primary key | T09 section 4 |
| Dedicated consumer | `Suggestion Listener` | T11; CP-EVENT-U02 |
| Cache-aside | Favorite, step 1: `premium:events:published` | T09 section 5; T27 Premium Cache |
| Scheduled job | `Expiry Job`, `City Client` refresh | T11 |

## 4. Open points

| # | Point | Owner | Action |
|---|---|---|---|
| 1 | T11 is not merged when this section is written, so component names come from its spec | Bach (T11) | Recheck section 2 and the pattern table after T11 merges; no name changes expected |
| 2 | The `/api/premium/**` paths are still proposals | T10 open point 1 | Confirm with the gateway owner and the frontend owners before the report is assembled |
| 3 | Figure and section numbers | Lam (T30) | Renumber when the report is assembled; this note cites diagrams by name |
| 4 | No instance count on the Premium Service box (MI-5) | Team | If the team runs two instances, add the competing-consumer wording to section 3 |
| 5 | `EVENT_SUGGESTION_WITHDRAWN` and the row lock come from PR #111, which is not merged | Bach (T10) | Recheck step 5 and step 7 of 1.5 after #111 merges |

## 🔗 Liên kết kiến thức
- [[technical-documents/sdd/05-premium-service-data-model|Premium service data model (T09)]]
- [[technical-documents/sdd/06-premium-service-container|Premium service container (T10)]]
- [[technical-documents/c4/04-component-premium-service|Premium Service component diagram (T11)]]
- [[technical-documents/c4/01-container-backend|Backend container diagram (T27)]]
- [[technical-documents/c4/02-container-frontend|Frontend container diagram (T17)]]
- [[technical-documents/sdd/16-review-service-report|Review service report section (T39), the template]]
- [[design-rationales/01-decisions-log|Decisions Log (K41, K71)]]