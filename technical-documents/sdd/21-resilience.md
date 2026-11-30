---
tags: [sdd, quality-attribute, resilience, order-service, pps]
aliases: [Resilience, T07 Resilience]
status: in-review
source: "T07 (#8); M1-P03; five-part frame in c4-rules/04 section 1; K37, K41, K51"
---
# Resilience: two advantages and two limitations

> [!abstract] Scope
> The Resilience section of the Milestone 1 report (M1-P03). Each paragraph follows the five-part frame in `c4-rules/04` section 1: quality, claim, evidence, explanation, context, and names the pattern it applies inside its explanation (K41). Advantage paragraphs do not mention limitations; the trade-off is shown by the separate limitation paragraphs. The examples come from the booking path of Order Service: the outbox, the booking saga with its automatic refund, the single Kafka broker of the squad (K51) and the PMS path to the partner squad (K37). Evidence comes from the backend container diagram (T27), the order-service component diagram (T04), the order-service and notification-service data models (T02, T25), the API contract 1.0.0 and the brief.

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Issue: cps-customer-portal-master#8 · Related: [[technical-documents/sdd/03-scalability|Scalability (T40)]] · [[technical-documents/sdd/09-order-service-data-model|Order-service data model (T02)]] · [[technical-documents/sdd/10-order-service-container|Order-service container (T03)]]

## Contents
1. Report text
2. Five-part breakdown
3. Evidence check
4. Definition of Done coverage
5. Interview questions
6. Points not used in the report

## 1. Report text

**Resilience, advantage 1.** A broker outage or a crash of Order Service never leaves a paid order without its booking request, or a confirmed booking without its email. On the backend container diagram the Order Database holds "Orders, payments, the outbox and copies of membership and reviews", and on the order-service component diagram Booking Saga "Saves booking, cancellation and notification messages" through Outbox Repository, while Outbox Relay "Publishes committed outbox messages". In the data model, the move of `customer_order` from `PAYMENT_PENDING` to `PAID` writes `rs.booking.create.request` to `outbox_message` in the same transaction, and `cp.order.confirmed` and `cp.order.cancelled` are written the same way. Order Service applies the Transactional Outbox pattern: once PayPal has captured the money, the order, the payment and the message commit together in PostgreSQL, and Outbox Relay sends only what has committed. If the broker on Machine 4 restarts while a customer pays for a homestay in Hoi An, the row waits in `outbox_message` and goes out when the broker is back; if Order Service itself stops after the commit, the relay finds the row when it starts again. A row sent twice does no harm: the API contract makes `orderId` the idempotency key of the booking, and in its data model Notification Service writes each message it handles to `processed_message`, so a repeated `cp.order.confirmed` creates no second notification. RoomScanner can restart the broker or redeploy Order Service at any time without finding paid orders that never reached the provider, so no staff time goes into matching PayPal captures against bookings by hand, and no customer pays for a room the hotel never heard of.

**Resilience, advantage 2.** When the provider cannot take a booking that the customer has already paid for, the customer gets the money back without anyone stepping in, and a resent booking request never reserves a room twice. The API contract describes the booking as "a saga across the two subsystems": when the Provider Portal rejects a paid booking with `NOT_ENOUGH_ROOMS` or `QUOTE_EXPIRED`, "CP runs the compensating step and refunds its own payment", and CP "uses its `orderId` as the key when it creates a booking, so a resent request never reserves rooms twice". In the data model the order moves from `PAID` to `REJECTED` with a `rejection_code`, and the payment from `CAPTURED_HELD` to `REFUND_PENDING` and then `REFUNDED`; a `REFUND_FAILED` payment goes back to `REFUND_PENDING` and is retried. On the backend container diagram Order Service "Authorizes, captures and refunds booking payments" with PayPal, and on the component diagram Booking Saga "Pays first, then books" and "refunds a rejected booking". Order Service applies the Saga pattern, with the refund as the compensating transaction and the idempotency key as the guard against repeats. If two customers pay for the last deluxe room of a Da Nang hotel in the same minute, the Provider Portal books the first, answers the second with `NOT_ENOUGH_ROOMS`, and Booking Saga refunds the second through PayPal. If the Provider Portal's booking instance fails halfway, the answer is `BOOKING_UNAVAILABLE` or a timeout; Booking Saga resends with the same `orderId`, and the Provider Portal returns the booking it already stored instead of holding a second room. A Squad 10 room booked through the PMS follows the same steps, and Order Service refunds a rejected one itself, because Squad 10 holds no escrow. Customers who lose the race for the last room do not have to chase support for their money, receptionists never cancel duplicate reservations, and RoomScanner avoids the payment disputes that a charge with no booking would bring in busy seasons such as Tet.

**Resilience, limitation 1.** The squad's single Kafka broker is a single point of failure: while it is down, no customer can start a booking. DEP-U04 places Kafka on Machine 4 with the API Gateway and Service Discovery and lets the two teams share the machine, and the API contract says "Both teams use one Kafka broker on Machine 4". The legend of the backend container diagram says that the broker is not drawn and that every arrow labelled `[Kafka over SASL, <topic>]` is a message through it; the arrows that carry searches, quotes, bookings and ratings to the Provider Portal and the PMS are all of this kind. In the data model `rs.booking.quote.request` is "Sent without the outbox, because no business row is written before the answer". These calls use request-reply over Kafka, and with one broker they have no second path. When the broker stops, a customer who asks for a price waits 10 seconds for each of four attempts, with pauses of 2, 4 and 8 seconds, and sees an error after almost a minute (API contract section 8.3); room searches that miss the Search Cache and every call to the PMS fail in the same way. One broker also keeps a single copy of each partition, so a failed disk on Machine 4 could lose messages that were published but not yet read. The squad runs one broker because DEP-U04 gives one machine for it, and a cluster that survives a broker failure needs brokers on separate machines. The quote that starts every booking is not kept in any outbox, so it cannot wait for the broker to return. For as long as the broker is down, RoomScanner sells no rooms in Vietnam or Thailand, Squad 10's customers cannot book Squad 9 rooms through the PMS, and customers who wait a minute for an error may book on another site.

**Resilience, limitation 2.** A customer can pay and still be left without a room for hours, and for a room of the partner squad for as long as the PMS or Squad 10 cannot be reached. In the data model `PAID` is a pending status that stays in the "Pending and Active" group whatever the date, and for a partner room whose result is unknown "the order stays `PAID` and CP does not refund"; after 30 minutes the order page can only offer to keep waiting or to cancel. PP-BOOK-S02 has the Provider Portal reserve the requested rooms "while pending receptionist approval, with no automatic expiry". On the backend container diagram the PMS is a separate system, "Shared by Squad 9 and Squad 10 on Machine 5", reached only through `pms.booking.*` topics, and on the component diagram Booking Status Client reads booking status from the Provider Portal only. The Saga pattern gives up one transaction across CP, PayPal and the provider, so the three agree only later. For a Squad 9 room the quote holds no room, so the room can go while the customer is in the PayPal window; the refund then starts at once, but some banks return the money only a few hours or a day later. For a Squad 10 room the PMS relays the booking to Squad 10's Provider Portal. When either of them is down, the PMS answers `OUTCOME_UNKNOWN` or nothing, and Booking Saga must not refund, because Squad 10 may already have made the booking; it cannot look the booking up either, since the PMS offers no status lookup. The order ends only when the PMS sends its final outcome, and a cancellation by the customer also waits for the PMS to answer before CP refunds. RoomScanner then holds customers' money with no booking to show for it, which brings complaints and support work, and the platform pays PayPal's fee on every refunded capture (3.98 USD on a 100 USD booking in the sandbox test).

## 2. Five-part breakdown

| Paragraph | Quality | Claim | Evidence | Explanation | Context |
|---|---|---|---|---|---|
| Advantage 1 | Resilience, advantage | No paid order loses its booking request, and no confirmed booking loses its email, when the broker or Order Service stops | Order Database box "Orders, payments, the outbox …" (T27); Booking Saga → Outbox Repository "Saves booking, cancellation and notification messages", Outbox Relay "Publishes committed outbox messages" (T04); `PAYMENT_PENDING` → `PAID` writes the booking request to `outbox_message` in the same transaction (T02 section 8.1); `orderId` as idempotency key (contract section 7); `processed_message` written with the `notification` row (T25 section 4) | Transactional Outbox: order, payment and message commit together; the relay sends only committed rows and resumes after a broker restart or a crash; a repeat is handled once | Broker restarts and redeploys at any time; no manual matching of captures and bookings; no customer pays for a booking the hotel never received |
| Advantage 2 | Resilience, advantage | A paid booking the provider cannot take is refunded with no one stepping in; a resend never reserves twice | Contract `pp-provided/02-booking-payment.md` saga sentence and section 7; `PAID` → `REJECTED`, `CAPTURED_HELD` → `REFUND_PENDING` → `REFUNDED`, `REFUND_FAILED` retried (T02 section 8.1); "Authorizes, captures and refunds booking payments" (T27); Booking Saga box (T04); `BOOKING_UNAVAILABLE` retryable (contract) | Saga with the refund as compensating transaction; idempotency key `orderId`; same steps for a Squad 10 room, refunded by CP | No support chase for money; no duplicate reservations; fewer payment disputes in busy seasons |
| Limitation 1 | Resilience, limitation | The single broker is a single point of failure; no booking can start while it is down | DEP-U04; contract section 8.4 "Both teams use one Kafka broker on Machine 4"; T27 legend and Kafka arrows to PP and PMS; quote "Sent without the outbox" (T02 section 4); contract section 8.3 timings | Request-reply over Kafka with no second path; about 54 seconds before the error; one copy per partition; one broker because DEP-U04 gives one machine (K51) | No rooms sold in Vietnam or Thailand during the outage, none to Squad 10's customers through the PMS; customers leave |
| Limitation 2 | Resilience, limitation | A customer can pay and wait without a room, for hours, or for a partner room as long as the PMS or Squad 10 is unreachable | `PAID` pending and in "Pending and Active" (T02 sections 8.1, 8.3); unknown partner result stays `PAID` with no refund (T02 section 8.1); PP-BOOK-S02 "no automatic expiry" (brief); PMS box and `pms.booking.*` arrows (T27); Booking Status Client reads PP only (T04) | Saga without a global transaction; quote holds no room; bank delay on refunds; unknown partner result cannot be refunded or looked up (K37, K81 to K84) | Customer money held with no booking; complaints and support work; PayPal fee on every refunded capture |

## 3. Evidence check

Every piece of evidence must be visible in a submitted diagram, the data model, the API contract or the brief (DoD item 3).

| ID | Evidence | Where it must appear | Status |
|---|---|---|---|
| EV-01 | Order Database "Orders, payments, the outbox and copies of membership and reviews" | T27 backend container diagram | On `main` |
| EV-02 | Booking Saga → Outbox Repository "Saves booking, cancellation and notification messages"; Outbox Relay "Publishes committed outbox messages"; Booking Saga "Pays first, then books: … refunds a rejected booking"; Booking Status Client "Reads the status of a Squad 9 booking from the Provider Portal" | T04 order-service component diagram | In PR #142; check when it merges |
| EV-03 | `outbox_message`; `PAYMENT_PENDING` → `PAID` writes the booking request in the same transaction; `cp.order.confirmed` and `cp.order.cancelled` via `outbox_message`; quote "Sent without the outbox" | T02 sections 4 and 8.1 | On `main` |
| EV-04 | `PAID` → `REJECTED` with `rejection_code`; `CAPTURED_HELD` → `REFUND_PENDING` → `REFUNDED`; `REFUND_FAILED` → `REFUND_PENDING` (retried); a partner room's `REJECTED` and `CANCELLED` start CP's refund | T02 section 8.1 | On `main`; PR #146 (K88) keeps these moves and only adds `CREATE_RESOLVED` |
| EV-05 | Partner room with unknown result: "the order stays `PAID` and CP does not refund"; the 30-minute choice on the order page; "Pending and Active" group | T02 sections 8.1 and 8.3 | On `main` |
| EV-06 | Booking saga sentence: "CP runs the compensating step and refunds its own payment"; `BOOKING_UNAVAILABLE` 503 retryable, resend with the same key | Contract `pp-provided/02-booking-payment.md` | On the contract's `main`; unchanged in 1.0.0 (contract PR #3) |
| EV-07 | `orderId` as idempotency key, "a resent request never reserves rooms twice"; stored result returned for a repeated key | Contract `00-conventions.md` section 7 | On the contract's `main`; unchanged in 1.0.0 (contract PR #3) |
| EV-08 | 10-second wait, resends after 2, 4 and 8 seconds, error after the fourth attempt; responder handles each `correlationId` once | Contract `00-conventions.md` section 8.3 | On the contract's `main`; unchanged in 1.0.0 (contract PR #3) |
| EV-09 | "Both teams use one Kafka broker on Machine 4 (DEP-U04)" | Contract `00-conventions.md` section 8.4; DEP-U04 in Common Requirements | Contract PR #3; DEP-U04 present |
| EV-10 | Legend "The Kafka broker is not drawn. An arrow labelled [Kafka over SASL, <topic>] is a message on that topic"; Kafka arrows to the Provider Portal and the PMS; PMS box "Shared by Squad 9 and Squad 10 on Machine 5"; Order Service → PayPal "Authorizes, captures and refunds booking payments" | T27 | On `main`; `pms.*` names provisional until T65 and T66 merge |
| EV-11 | PP-BOOK-S02: "Reserve the requested rooms while pending receptionist approval, with no automatic expiry" | Provider Portal SRS v1.2 (brief) | In the brief. The bank delay on refunds is explanation, not evidence; it agrees with the lecturer's answer in Canvas Project Discussion thread 8 (26/11), which the report does not quote |
| EV-12 | `OUTCOME_UNKNOWN`, the PMS relaying to Squad 10's Provider Portal, no status lookup through the PMS | PMS contract part 2 (T66, `pms-master` PR #6); T02 section 8.1 | Provisional until T66 merges and Squad 10 agrees |
| EV-13 | Hoi An, Da Nang, Tet | Context only (squad countries Vietnam and Thailand, K44) | Not evidence; used only in explanation and context |
| EV-14 | 3.98 USD fee on a 100 USD refunded capture | Saga row of T27 section 8 (`technical-documents/c4/01-container-backend.md`, the note, not the drawing), on `main` since dbafbad; measured in the PayPal sandbox spike (PR #89), capture and refund breakdown in `design-rationales/integration-design-rationales/01-cp-pp-integration-and-payment-positions.md` section 5 | Context only, not evidence |
| EV-15 | `processed_message` written in the same transaction as the `notification` row, "so a redelivered event creates nothing new" | T25 notification-service data model section 4 | On `main` |

## 4. Definition of Done coverage

| DoD item of #8 | Where it is met |
|---|---|
| Two advantages and two limitations, each with a concrete example from the CP design | Section 1 |
| Five-part frame; advantage paragraphs do not mention limitations | Section 2; no "however" or trade-off sentence in the two advantages |
| Every piece of evidence can be pointed to | Section 3 |
| What CP does when the PMS or the partner squad is unavailable (K37) | Advantage 2 (a rejected Squad 10 room is refunded by CP) and limitation 2 (unknown result: the order stays `PAID`, no refund on a timeout, the order ends on the PMS's final outcome, the customer may cancel). The local Provider Portal path does not use the PMS, so Squad 9 rooms stay bookable (T03 section 8) |
| Trade-off of the single Kafka broker on Machine 4, and what CP does while it is down (K51) | Limitation 1 (single point of failure, one copy per partition, why one broker) and advantage 1 (critical messages wait in `outbox_message` and go out when the broker returns) |

## 5. Interview questions

Patterns per paragraph (K41): Transactional Outbox (advantage 1), Saga with a compensating transaction and an idempotency key (advantage 2), request-reply over Kafka (limitation 1), Saga without a global transaction (limitation 2).

| Question | Short answer, starting from the diagram |
|---|---|
| What happens to a paid order if Kafka is down? | Order Database on T27 holds the outbox; on T04 Booking Saga saves the message through Outbox Repository in the payment transaction, and Outbox Relay sends it when the broker returns |
| Why does Order Service refund, and not the Provider Portal? | No Provider Portal booking exists after a rejection, so there is no escrow for PP to refund; Booking Saga runs the compensating step through PayPal Client (contract saga sentence) |
| Why not refund when the PMS does not answer? | A timeout is not a rejection: Squad 10 may have made the booking. The order stays `PAID` until the PMS's final outcome (T02 section 8.1) |
| Why only one Kafka broker? | DEP-U04 gives one machine shared by both teams; a cluster that survives a broker failure needs brokers on separate machines. The cost is limitation 1 |

## 6. Points not used in the report

| Point | Why it is not one of the four paragraphs |
|---|---|
| Order Service runs one instance (T27, MI-5), so a crash stops checkout until it restarts | The DoD asks for the broker (K51) and the PMS (K37). Keep it as a spoken answer: the outbox and Kafka's stored offsets mean nothing is lost while it restarts, and T03 section 4 lists what a second instance needs |
| Missed outcome of a Squad 9 booking repaired through PP-API-09 | Already part of the contract's own Resilience section (`03-quality-attributes.md` section 5), which covers the CP–PP boundary; this section covers CP's internal design |

## 🔗 Liên kết kiến thức
- [[technical-documents/sdd/03-scalability|Scalability (T40)]]
- [[technical-documents/sdd/09-order-service-data-model|Order service data model (T02)]]
- [[technical-documents/sdd/10-order-service-container|Order service container (T03)]]
- [[technical-documents/sdd/08-notification-service-data-model|Notification service data model (T25)]]
- [[technical-documents/c4/01-container-backend|Backend container diagram (T27)]]
- [[c4-rules/04-c4-review-and-discussion|Design discussion frame (c4-rules/04)]]
- [[design-rationales/01-decisions-log|Decisions Log (K37, K41, K51, K67, K81 to K84)]]
