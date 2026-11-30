---
tags: [sdd, container, notification-service, milestone-1, pps]
aliases: [Notification Service Container, T26 notification]
status: in-review
---
# 📦 Notification Service — Container Description (T26)

> [!abstract] Summary
> Input for the backend container diagram (T27). notification-service is a Spring Boot microservice that turns the events of other CP services into emails and real-time in-app notifications (R4-A of the bounded-context proposal). It reads five `cp.*` topics, keeps every message in its own PostgreSQL database `notification_db`, pushes in-app notifications over one WebSocket per browser tab through the API Gateway, keeps them in an inbox while the customer is offline (C6), and sends emails through the Email Provider over SMTP. It publishes nothing, calls no other service and has no Redis. Data model: [[technical-documents/sdd/08-notification-service-data-model|T25]]. The gateway side of the WebSocket is in [[technical-documents/sdd/13-backend-infrastructure-container|the infrastructure note]] of the same task.

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Issue: cps-customer-portal-master#27 · Diagram that uses this note: T27 (#28) · Same task: [[technical-documents/sdd/11-search-service-container|Search Service]], [[technical-documents/sdd/13-backend-infrastructure-container|Backend Infrastructure]]

## Contents
1. Box on the backend container diagram
2. Responsibility
3. Technology and data stores
4. Instances
5. HTTP endpoints, the WebSocket and token checks
6. Kafka topics
7. Connections to PP, the PMS and external systems
8. Behaviour per integration level
9. Relationships for the container diagram
10. Open points
11. Consistency check

## 1. Box on the backend container diagram

```text
Notification Service
[Container: Spring Boot]

Sends emails and real-time in-app notifications, and keeps them in an inbox for customers who are offline.
```

This is the text already drawn on T27, so the box does not change. It carries no instance count (MI-5, section 4). The Security Filter is a component and is not named on the container box.

## 2. Responsibility

notification-service delivers what other services decide to send. It:

1. sends the activation email after a local registration and, after a lockout, the email with the password-reset link that unlocks the account early (CP-REG-S03, CP-LOGIN-M02, C1), from identity-service's events;
2. sends the email that confirms a booking (CP-MONEY-S01) and pushes the cancellation notice in real time, with the refund state (CP-MONEY-M02, CP-MONEY-U02), from order-service's events;
3. pushes event suggestions in real time with the event, its city, the two best-rated providers and the city-search link (CP-EVENT-M03, CP-EVENT-U02), and sends the Premium expiry email (CP-SUB-S02), from premium-service's requests;
4. keeps in-app notifications while the customer is offline and sends them when the customer connects, after dropping event suggestions whose Premium has ended or whose favorite was removed (C6, K71);
5. retries a failed email after 1, 5 and 30 minutes, then marks it `FAILED` (T25 section 2.2).

| Does not | Owner |
|---|---|
| Decide who gets a notification | The producer. premium-service sends a suggestion only for an active favorite and active Premium (T09, T10); order-service publishes only the confirmed or cancelled state, not a request (T03) |
| Ask another service for data | Nobody: every field it needs arrives in the event (N7) |
| Keep customer profiles | identity-service. notification-service keeps only the address of each email, deleted after 30 days (T25 section 2.2) |
| Talk to PP or the PMS | Nobody: PP's event suggestions reach it only through premium-service, which checks them first (CP-EVENT-U02) |
| Issue or revoke tokens | identity-service |

## 3. Technology and data stores

| Item | Choice |
|---|---|
| Runtime | Spring Boot 3 on Java 21: Spring Web, Spring WebSocket, Spring Security, Spring Data JPA, Spring Kafka, Spring Mail, Spring scheduling for the email retry job, Flyway, and the Eureka client |
| WebSocket | A Spring WebSocket handler at `/api/notification/ws`: plain WebSocket, one JSON message per notification (section 5). Open sessions are kept in the memory of the instance, keyed by `accountId` (T25 section 5); a customer with several tabs has several sessions and each gets the push |
| Database | `Notification Database [Container: PostgreSQL Database]`, the database `notification_db` with its own connection string used only by notification-service (BE-U03). It holds `notification`, `email_delivery` and `processed_message` (T25). Not sharded, because notifications are not the Primary Resource (BE-M07, T25 section 3) |
| Cache | None. The inbox is read from `notification_db` by index (T25 section 5) |
| Token revocation | Reads `Token Revocation Store [Container: Redis]`, owned by identity-service (K59) |
| Email | `Email Provider [Software System]`, an SMTP relay reached with STARTTLS on port 587. The provider is chosen when M2 is configured; its host and credentials are deployment variables and never stored in the vault |
| Discovery | Registers with `Service Discovery x 2 [Container: Eureka]` as `cp-notification-service` and sends heartbeats (BE-U06, K76) |

## 4. Instances

One instance, so the box carries no count (MI-5). WebSocket sessions live in the memory of the instance (T25 section 5), so with one instance every push finds its session.

If notification-service stops, no notification is lost. Events stay in Kafka, because the consumer commits an offset only after the row is written (contract 8.3). Open WebSockets close; the frontend reconnects through the gateway, which answers `503` while no instance is registered, and on the next connection every `PENDING` row is sent (T25 section 4). Notifications arrive late, not never. The one exception is a stop of more than 24 hours: activation and lock emails written in that time can leave their topics before they are sent (section 6).

A second instance would need a way to send a push to the instance that holds the customer's session. M1 does not design it, so this is a known limitation of the single instance.

## 5. HTTP endpoints, the WebSocket and token checks

Gateway route: `/api/notification/**` (K58). Every endpoint is for a signed-in customer. The paths are proposed until the owner of the notification bell confirms them (open point 2).

| Method | Path | Purpose | Requirement |
|---|---|---|---|
| `GET` | `/api/notification/ws` | Opens the WebSocket (HTTP upgrade). On connect, the customer's `PENDING` in-app rows are sent oldest first, except event suggestions whose Premium has ended, which become `DROPPED`. A withdrawn suggestion is already `DROPPED` when the withdrawal arrives (K71) | CP-MONEY-M02, CP-EVENT-M03, C6 |
| `GET` | `/api/notification/notifications` | The bell: in-app notifications already `DELIVERED` or `READ`, newest first, with `limit` and `cursor` (contract, conventions section 5) | CP-EVENT-M03, CP-MONEY-U02 |
| `GET` | `/api/notification/notifications/unread-count` | Number of `DELIVERED` rows, for the badge on the bell | CP-EVENT-M03 |
| `POST` | `/api/notification/notifications/{notificationId}/read` | Marks one notification `READ` | CP-EVENT-M03 |

**Message on the WebSocket.** The server sends one JSON object per notification. The fields are those of the `notification` row: `notificationId`, `type`, `title`, `body`, `payload` with the contract's field names (T25 section 6), `linkUrl` and `createdAt`. The browser sends nothing on the socket; it marks a notification read with the `POST` above. Example of a cancellation pushed while the customer is online, with the IDs of T03's example:

```json
{
  "notificationId": "9f3b7d21-4c8e-4a6f-b2d5-7e1c0a9f4b38",
  "type": "BOOKING_CANCELLED",
  "title": "Your booking was cancelled",
  "body": "The hotel cancelled your booking. A refund of 200.00 USD is on its way.",
  "payload": {
    "bookingId": "2e8b5f1c-6a3d-4b9e-8f7a-1c4d9e2b6a50",
    "orderId": "4c9e2a7f-3d1b-4f8e-a6c2-9b0d5e1f7a38",
    "status": "CANCELLED",
    "cancelledBy": "RECEPTIONIST",
    "reason": "Room under maintenance",
    "funds": {
      "movement": "ESCROW_REFUND",
      "status": "PENDING",
      "amount": { "currency": "USD", "value": "200.00" }
    }
  },
  "linkUrl": "/bookings/4c9e2a7f-3d1b-4f8e-a6c2-9b0d5e1f7a38",
  "createdAt": "2026-12-20T09:15:00Z"
}
```

Token check, following O2 in `c4-rules/01`, K32 and K68:

| Step | Who | Check |
|---|---|---|
| 1 | API Gateway | Reads the JWE from the session cookie, decrypts it, verifies its signature and checks expiry and revocation in `Token Revocation Store`. On `POST` it also checks the CSRF token. On the WebSocket upgrade it also checks that `Origin` is the CP frontend, because browsers do not apply CORS to WebSockets. Then it routes `/api/notification/**`, and the upgrade to `lb:ws://cp-notification-service` (infrastructure note, section 2.3) |
| 2 | Notification Security Filter inside notification-service | Checks the JWE and its revocation again and requires role `CUSTOMER`. On the upgrade it binds the WebSocket session to the token's `accountId`, and it closes the session when that token expires; the frontend refreshes the session and reconnects, and anything that arrived meanwhile waits as `PENDING` (CP-LOGIN-M03, CP-LOGIN-U02) |
| 3 | Notification logic | Reads, counts and marks only rows whose `customer_id` equals the caller's `accountId` |

The filter is a component of notification-service, not a separate container on T27.

## 6. Kafka topics

notification-service consumes five CP-internal topics in the consumer group `cp-notification` and publishes none. Under K54 the consumer creates `cp.*` topics, so notification-service creates all five, with 3 partitions each (T25 section 4).

| Direction | Topic | Producer | Key | Fields it uses | What it creates | Requirement |
|---|---|---|---|---|---|---|
| Consumes | `cp.account.registered` | identity-service | `customerId` | `customerId`, `email`, `activationUrl`, `expiresAt` | Email `ACCOUNT_ACTIVATION` | CP-REG-S03 |
| Consumes | `cp.account.locked` | identity-service | `customerId` | `customerId`, `email`, `lockedUntil`, `resetUrl` | Email `ACCOUNT_LOCKED` with the reset link | CP-LOGIN-M02, C1 |
| Consumes | `cp.order.confirmed` | order-service | `orderId` | `orderId`, `bookingId`, `customerId`, `guestEmail`, the stay fields and `total` | Email `BOOKING_CONFIRMED` to `guestEmail` | CP-MONEY-S01 |
| Consumes | `cp.order.cancelled` | order-service | `orderId` | `orderId`, `bookingId`, `customerId`, `status`, `cancelledBy`, `reason`, `funds` | In-app `BOOKING_CANCELLED`, pushed at once | CP-MONEY-M02, CP-MONEY-U02 |
| Consumes | `cp.notification.requested` | premium-service | `customerId`, carried in the payload as `recipientId` | `recipientId`, `type`, `channel`, `email`, `premiumValidUntil`, `title`, `data` | In-app `EVENT_SUGGESTION`; email `MEMBERSHIP_EXPIRED`; for `EVENT_SUGGESTION_WITHDRAWN`, no row: the waiting suggestions of `data.favoriteId` become `DROPPED` (K71) | CP-EVENT-M03, CP-EVENT-U02, CP-SUB-S02 |

**Event names.** Each `cp.*` topic carries one event and is named after it (O3, K52): account registered, account locked, order confirmed, order cancelled. `cp.notification.requested` carries three request types in `type`: `EVENT_SUGGESTION`, `MEMBERSHIP_EXPIRED` and `EVENT_SUGGESTION_WITHDRAWN`.

**Where the fields come from.** The order events follow T03 section 6 (PR #106); its peer review found them equal to T25 field for field. `cp.notification.requested` follows T10 section 6, and the withdrawal follows T10's PR #111: `recipientId` and `data.favoriteId`, no `title` and no `email`. The two account events follow T15 section 5 and T16 section 7 (#140), which publish the same four fields each, keyed by `customerId`.

**Retention of the two account topics.** notification-service creates `cp.account.registered` and `cp.account.locked` with `retention.ms` of 24 hours, the lifetime of the activation link. The reset link of the lock email lasts only 1 hour (T16 section 6), so an older message carries only dead tokens. One-time tokens then stay in as few places as possible, as with `link_url`, which T25 clears once the email is sent (T25 section 2.2). Kafka deletes whole log segments, and a segment goes only when its newest message is past the retention. With the default `segment.ms` of 7 days, a link could stay in the topic for a week, so both topics also get `segment.ms` of 1 hour. A message is then deleted about 25 hours after it was written, when its link has already expired. If notification-service is down for longer than that, these emails are not sent. The customer asks for a new activation link (`POST /api/identity/activations/resends`), and a lock ends after 15 minutes anyway (T16 section 10). The other three topics keep the broker's retention.

**Delivery rules.** Before handling a message, the consumer inserts `(message_id, consumer_group)` into `processed_message` in the same transaction as the `notification` row, so a redelivered event creates nothing new (T25 section 4). There is no `outbox_message`, because the service publishes nothing. A suggestion and its withdrawal have the same key on the same topic, so they reach the same partition in the order premium-service wrote them, and a withdrawal never overtakes the suggestion it cancels (K71).

**Kafka user.** notification-service connects with its own SASL/SCRAM user over TLS. Its ACLs let it read and create its five topics and use the group `cp-notification`; it may write no topic (K75, K78).

## 7. Connections to PP, the PMS and external systems

| With | Purpose | Protocol | Notes |
|---|---|---|---|
| Email Provider | Activation, unlock, booking confirmation and Premium expiry emails | `[SMTP]` with STARTTLS | Retries after 1, 5 and 30 minutes, then `FAILED` (T25 section 2.2) |
| Frontend, through the API Gateway | Real-time in-app notifications | `[WebSocket, JSON]` | One connection per browser tab, opened at sign-in (T25 section 4) |
| Provider Portal | None | | Event suggestions come through premium-service on `cp.notification.requested` (T10) |
| PMS | None | | |

## 8. Behaviour per integration level

The integration level changes only how PP's answers reach order-service and premium-service: a REST callback or response at Simplex and Medium, Kafka at Ultimo (T03 section 8, T10 section 8). Those services then publish the same `cp.*` events at every level, so notification-service consumes, stores and pushes the same way at every level. The real-time cancellation of CP-MONEY-M02 is a Medium requirement and is met by the same WebSocket.

## 9. Relationships for the container diagram

| From | To | Label | T27 today |
|---|---|---|---|
| API Gateway | Notification Service | Routes `/api/notification/**` `[REST, JSON]` | Same |
| API Gateway | Notification Service | Opens the notification channel `[WebSocket, JSON]` | Same |
| Notification Service | Service Discovery | Registers on start-up and sends heartbeats `[REST, JSON]` (via the Microservices group) | Same, group arrow |
| Notification Service | Token Revocation Store | Checks token revocation (via the Microservices group) | Same, group arrow |
| Notification Service | Notification Database | Reads/Writes notifications and email deliveries | Same |
| Identity Service | Notification Service | Requests activation and unlock emails `[Kafka over SASL, cp.account.registered, cp.account.locked]` | Same |
| Premium Service | Notification Service | Requests event and expiry notifications `[Kafka over SASL, cp.notification.requested]` | Same; the withdrawal of K71 travels on this arrow |
| Order Service | Notification Service | Reports booking results `[Kafka over SASL, cp.order.confirmed, cp.order.cancelled]` | Same |
| Notification Service | Email Provider | Sends emails `[SMTP]` | Same |

Every row is already on T27 with these words, so T27 needs no change for notification-service. The frontend half of the channel, "Frontend to API Gateway: Opens the notification channel `[WebSocket, JSON]`", is in the infrastructure note.

## 10. Open points

| # | Point | Why it matters | Proposed handling |
|---|---|---|---|
| 1 | Payload of `cp.account.registered` and `cp.account.locked` | identity-service's data model (T15, merged in #127) publishes both events in its section 5 with the fields of section 6 above, keyed by `customerId`. Its container description (T16) is not written yet | Closed on 30/11: T16 section 7 (#140) publishes both events with the same four fields and the key `customerId`, and sets the 24-hour retention of section 6. T36 still checks the seam in Staging (K56) |
| 2 | The four paths and the WebSocket message | Proposed here; the bell has no wireframe yet | Closed on 30/11: T50 section 4 (#150) uses the four paths and the WebSocket message as written here, and T17 (#145) draws the bell as Notification Components with its own WebSocket |
| 3 | `status` is missing from T25's topic row for `cp.order.cancelled` | T25 section 6 and T03 section 6 both have it (peer review of PR #106, point 5) | Closed on 29/11: T25 section 4 lists `status` (#134), and so does T02 section 4 (#136) |
| 4 | `EVENT_SUGGESTION_WITHDRAWN` is not yet on `main` in T10 | This note follows T10's open PR #111 | Cross-checked again in Staging after #111 is merged |

## 11. Consistency check

| ID | Check | Source | Result |
|---|---|---|---|
| CC-01 | Name, label and box text `Notification Service [Container: Spring Boot]` | `c4-rules/02` section 2.1, T27 | Same |
| CC-02 | One notification-service for every channel; the frontend opens one WebSocket | Bounded-context proposal R4-A | Same |
| CC-03 | Every field arrives in the event; no call to another service | N7, T25 section 2.2 | Same |
| CC-04 | Own database `notification_db`, not sharded, no Redis | T25 sections 1, 3 and 5, BE-U03 | Same |
| CC-05 | Five topics with their producers, keys, consumer group, creator and 3 partitions; 24-hour retention on the two account topics | T25 section 4, T03 section 6, T10 section 6, T15 section 5, T16 section 7, K52, K54 | Same |
| CC-06 | Withdrawal on the same topic and key as the suggestion | K71, T10 PR #111 | Same |
| CC-07 | Inbox for offline customers; a suggestion is dropped when Premium has ended | C6, CP-EVENT-U02, T25 section 4 | Same |
| CC-08 | Gateway route and the WebSocket arrows | K58, `c4-rules/02` section 2.1 | Same |
| CC-09 | Session checked by the gateway, then by the service; cookie and CSRF | O2, K32, K68 | Same |
| CC-10 | No connection to PP or the PMS | Bounded-context split A, K36, K57 | Same |

## 🔗 Liên kết kiến thức
- [[technical-documents/sdd/08-notification-service-data-model|Notification service data model (T25)]]
- [[technical-documents/sdd/11-search-service-container|Search service container description (T26)]]
- [[technical-documents/sdd/13-backend-infrastructure-container|Backend infrastructure container description (T26)]]
- [[technical-documents/sdd/06-premium-service-container|Premium service container description (T10)]]
- [[technical-documents/c4/01-container-backend|Backend container diagram (T27)]]
- [[c4-rules/01-c4-modeling-rules|C4 modeling rules (O2, O3)]]
- [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|Bounded-context proposal (R4, N7)]]
- [[design-rationales/01-decisions-log|Decisions Log (C1, C6, K54, K58, K68, K71)]]
