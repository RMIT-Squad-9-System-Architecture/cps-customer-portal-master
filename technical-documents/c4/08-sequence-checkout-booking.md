---
tags: [c4, sequence, checkout, order-service, milestone-1, pps]
aliases: [Checkout Sequence Diagram, Pay First Sequence]
status: draft
---
# 🔁 Sequence Diagram: Checkout and Booking of a Squad 9 Room (Microservices)

> [!abstract] Summary
> The checkout of a Squad 9 room drawn as a sequence diagram in Excalidraw: Order Service takes the payment into escrow first and then books the room with the Provider Portal (K67). It shows the six steps of the main flow (quote, pay, book, check, approve, notify) and, in an `alt` frame, the case where the last room went while the customer paid, which ends in a refund of Order Service's own capture. It was drawn on 27 November 2026 for slide 14 of the Milestone 1 Progress Meeting. A sequence diagram is not one of the diagrams Common Requirements 2.1 asks Team 18 to submit and does not replace a C4 diagram (`c4-rules/02`, section 2); every name on it follows the backend container diagram (T27).

**Navigation:** ⬆ [[technical-documents/c4/00-index|C4 Architecture]] · Containers: [[technical-documents/c4/01-container-backend|Container Diagram: Backend (T27)]] · Data: [[technical-documents/sdd/09-order-service-data-model|Order Service Data Model (T02)]]

## Contents
1. Diagram
2. Spec: participants
3. Spec: messages
4. Checks after drawing
5. Open points

## 1. Diagram

![[technical-documents/c4/08-sequence-checkout-booking.excalidraw]]

*Source: `08-sequence-checkout-booking.excalidraw.md`, exported as `08-sequence-checkout-booking.excalidraw.svg` for readers outside Obsidian ([SVG](08-sequence-checkout-booking.excalidraw.svg)). The legend is under the diagram. Slide 14 of the Progress Meeting deck shows the diagram without its title and legend, with the legend as text beside it.*

| Item | Content |
|---|---|
| Kind | Sequence diagram of one feature flow, drawn in Excalidraw as `c4-rules/03` section 1 requires for every C4 drawing, Sequence included (K65) |
| Flow | Checkout and booking of a Squad 9 room through the Provider Portal: pay first, then book (K67, contract 1.0.0) |
| Time | Top to bottom. The numbers on the left are the six steps of the main flow, as on the slide |
| Not drawn | The API Gateway, which every Frontend call passes (T27); the Kafka broker (`c4-rules/03`, section 3); creating the PayPal order before the approval; the order list the Frontend reads afterwards |
| Use | Slide 14 of the Progress Meeting deck; the reasons for paying first are on slide 15 ([[documents/presentations/00-index\|Presentations]]) |

## 2. Spec: participants

The headers carry the name and the label only. The description of each box is on T27; repeating it here would make the header row taller than the slide allows.

| Participant | Label | Colour | Source |
|---|---|---|---|
| Customer | `[Person]` | Dark blue | CP SRS section 2 |
| Frontend | `[Software System]` | Blue | T27 |
| Order Service | `[Container: Spring Boot]` | Blue | T02, T27 |
| Notification Service | `[Container: Spring Boot]` | Blue | T25, T27 |
| Email Provider | `[Software System]` | Grey | T27 |
| PayPal | `[Software System]` | Grey | T27, K15 |
| Provider Portal | `[Partner system]` | Grey | CP SRS section 3, T27 |

## 3. Spec: messages

| # | Step | From | To | Label | Source |
|---|---|---|---|---|---|
| 1 | 1 Quote | Customer | Frontend | Chooses a room and dates `[HTTPS]` | CP SRS 2.7 |
| 2 | 1 Quote | Frontend | Order Service | Asks for a quote `[REST over HTTPS, JSON]` | T27 |
| 3 | 1 Quote | Order Service | Provider Portal | Requests a quote `[Kafka, rs.booking.quote.request]` | PP-API-06, T02 section 4 |
| 4 | 1 Quote | Provider Portal | Order Service | Returns the quote, which holds no room `[Kafka, rs.booking.quote.response]` | PP-API-06, K67 |
| 5 | 1 Quote | Order Service | Frontend | Returns the quote `[REST over HTTPS, JSON]` | T02, `quote_snapshot` |
| 6 | 2 Pay | Customer | PayPal | Approves the payment in the PayPal window `[HTTPS]` | K15, PayPal sandbox test (PR #89) |
| 7 | 2 Pay | Frontend | Order Service | Checks out the quote `[REST over HTTPS, JSON]` | T02 |
| 8 | 2 Pay | Order Service | PayPal | Authorizes and captures into the platform account (escrow) `[REST over HTTPS, JSON]` | CP-MONEY-U04, K47 |
| 9 | 3 Book | Order Service | Provider Portal | Books the rooms, idempotency key orderId `[Kafka, rs.booking.create.request]`; note: the order, the payment and an outbox message are written in one transaction | PP-API-07, CP-MONEY-U01, K51, T02 section 4 |
| 10 | 4 Check | Provider Portal | Order Service | Checks the rooms again under a row lock and keeps them pending approval `[Kafka, rs.booking.create.response]` | K67 |
| 11 | 5 Approve | Provider Portal | Order Service | Confirms the booking after the receptionist approves `[Kafka, rs.booking.outcome]`; note: the Provider Portal releases the escrow on the check-in day | CP-API-04, CP-MONEY-U02, K48 |
| 12 | 6 Notify | Order Service | Notification Service | Reports the order `[Kafka, cp.order.confirmed]` | CP-MONEY-S01, T25 |
| 13 | 6 Notify | Notification Service | Email Provider | Emails the customer `[SMTP]` | T27 |
| 14 | Refund | Provider Portal | Order Service | Rejects the booking with NOT_ENOUGH_ROOMS `[Kafka, rs.booking.create.response]` | K67, T02 `rejection_code` |
| 15 | Refund | Order Service | PayPal | Refunds its own capture `[REST over HTTPS, JSON]` | K67, K63, PayPal sandbox test check 5 |

Messages 10 to 13 form the first part of the `alt` frame, under the condition "the rooms are still free". Messages 14 and 15 form the `else` part. Each arrow is bound at both ends to a small activation box on the lifeline, so the arrows stay attached when a lifeline is moved.

## 4. Checks after drawing

| Check | Source | Result |
|---|---|---|
| Drawn in Excalidraw, file in `technical-documents/c4/` | `c4-rules/03`, section 1; K65 | `08-sequence-checkout-booking.excalidraw.md` with its SVG, this note and an index row |
| Labels | `c4-rules/03`, section 2 | Every participant has `[Kind]` or `[Kind: Technology]` as on T27 |
| Arrows | `c4-rules/03`, section 3 | 15 arrows from sender to receiver; line 1 starts with a verb, line 2 gives the protocol; one solid line style; no broker box; topic names from the contract (`rs.`) and CP events (`cp.`) |
| Binding | `c4-rules/03`, section 3 | All 15 arrows are bound at both ends and have three points |
| Legend | `c4-rules/03`, section 5 | Colours, lifelines, the Partner system sentence, the Kafka sentence, the API Gateway, the `alt` frame and the step numbers are explained |
| Names | `c4-rules/02`, U1 | Every name matches T27 |
| File | `c4-rules/03`, section 1 | Uncompressed JSON, light SVG exported next to it |

## 5. Open points

| # | Point | Proposed handling |
|---|---|---|
| 1 | The diagram is not one of the six diagrams Common Requirements 2.1 asks for (`c4-rules/02`, section 2, row Sequence) | Used for the Progress Meeting. Whether it goes into the M1 report as an explanation of the flow is decided after the meeting |
| 2 | A room of the partner squad is booked through the PMS with the same saga (K63) | Not drawn. The `pms.booking.*` topics are provisional until the PMS contract (T65, T66) is merged |
| 3 | The Order Service flow follows the T02 draft and contract 1.0.0, which is not merged yet | The diagram changes with T02 and the contract if PP's review changes the booking messages |

## 🔗 Liên kết kiến thức
- [[technical-documents/c4/01-container-backend|Container Diagram: Backend (T27)]]
- [[technical-documents/sdd/09-order-service-data-model|Order Service Data Model (T02)]]
- [[c4-rules/02-c4-level-rules|C4 Level Rules]]
- [[c4-rules/03-excalidraw-c4-drawing|Excalidraw C4 Drawing]]
- [[design-rationales/01-decisions-log|Decisions Log]]
- [[documents/presentations/00-index|Presentations]]
