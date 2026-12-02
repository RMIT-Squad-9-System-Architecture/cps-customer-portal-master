---
tags: [wireframes, ux-ui, order-service, milestone-1, pps]
aliases: [Checkout and Bookings Wireframes, T47]
status: in-review
---
# 🖼️ Checkout and bookings — Wireframes (T47)

> [!abstract] Summary
> Low-fidelity wireframes of the checkout and booking slice (CP SRS 2.7): checkout and payment, the booking page after payment, and My bookings with its three groups and a cancellation. Black and white, primary buttons filled, as in the UI style rationale (Flat Design), with the booking stepper that the rationale lists for the Customer Portal. Each screen has numbered callouts; the table under each image says which requirement each callout serves and which shared component it reuses. Endpoints are those of T03 section 5, statuses those of the T02 data model, and the feature box is Booking Components of the frontend container diagram (T17). Wireframes are not an M1 deliverable; they count as UX/UI contribution (TW-S07).

**Navigation:** ⬆ [[technical-documents/wireframes/00-index|Wireframes]] · Issue: cps-customer-portal-master#48 · Endpoints: [[technical-documents/sdd/10-order-service-container|Order service container (T03)]] · Statuses: [[technical-documents/sdd/09-order-service-data-model|Order service data model (T02)]] · Style: [[design-rationales/frontend-design-rationales/01-ui-styles-rationale|UI style rationale]]

## Contents
1. Checkout and payment
2. The booking page after payment
3. My bookings
4. Walk-through of the feature
5. Design choices
6. Open points

## 1. Checkout and payment

![Checkout and payment](images/T47-wireframe-1-checkout.png)

Page: checkout page. Feature box: Booking Components (T17); Browser Router asks Security before the page opens.

| # | What it shows | Requirement | Reuses |
|---|---|---|---|
| 1 | The stay of the quote from `POST /api/order/quotes`. Order Service asks the Provider Portal that owns the room, or the PMS for a Squad 10 room. Dates are local dates of the branch | PP-API-06, CP-BOOK-S01 | Reusable card |
| 2 | The time the price is held, from `quote_snapshot.expires_at` (15 minutes). The text says that the room is not held | K67 | |
| 3 | Adults, children and rooms; rooms may not exceed adults plus children, and Order Service checks it again | CP-BOOK-S02a | Reusable select |
| 4 | Main guest prefilled from the profile and confirmed here; saved as `customer_order.guest`. Only these four fields go to the provider. Linh's email is `linh_nguyen@mail.example`, as in the T49 profile and the contract examples: a local account has no dot before the @ (A2) | CP-BOOK-S01; N2, A2 | Reusable inputs |
| 5 | Price per night, nights, rooms, discount and total of the quote. The discount line has a value only for a Premium member (`membership_replica`); a Squad 10 room has no discount | CP SRS section 3 (Premium room discounts) | |
| 6 | `POST /api/order/orders` creates the order (`PAYMENT_PENDING`) and the PayPal order; the browser goes to PayPal to approve. The text explains pay first and, for a Squad 9 room, the escrow hold; a Squad 10 room has no escrow (callout 11) | CP-MONEY-M01, CP-MONEY-U04; K67 | Booking Components → PayPal arrow (T17) |
| 7 | The quote expired before checkout, or while the customer was on PayPal (callout 10); a new quote keeps the stay and the guests | PP-API-06 | |
| 8 | Too few guests for the rooms: the Pay button stays off until the numbers fit | CP-BOOK-S02a evidence | |
| 9 | PayPal declined: PayPal's exact reason from `payment.failure_code` and `failure_message`; the order is `PAYMENT_FAILED` and nothing goes to the Provider Portal. `PAYMENT_FAILED` is final (T02 section 8.1), so Try again with PayPal creates a new order: `POST /api/order/orders` again with the same quote, or with a new quote (callout 7) if it has expired | CP-MONEY-M01 evidence: exact error, booking only after success | |
| 10 | Back from PayPal: `POST /api/order/orders/{orderId}/capture` runs, then the booking page opens. If the quote expired while the customer was on PayPal, the capture is refused with `QUOTE_EXPIRED` before PayPal is called, nothing is charged, and the page shows callout 7 (T03 section 5) | CP-MONEY-M01, CP-MONEY-U04 | Status View (T38) |
| 11 | A Squad 10 room (`quote_snapshot.room_squad_code`): `payment.mode` is `PARTNER_COLLECTED` and there is no escrow, so the text under Pay leaves out the hold until check-in. The rest of the checkout is the same | CP SRS section 3 (cross-ecosystem PMS); K63 | |
| 12 | The customer cancelled on PayPal and came back through PayPal's cancel link: the page says that nothing was charged and calls nothing. Try again creates a new order with the same quote, as in callout 9, and Order Service ends the old order at once (`PAYMENT_FAILED`, `NOT_APPROVED`), so it can no longer be paid. If PayPal has already authorized the old payment, Try again is refused with `QUOTE_IN_USE`, and the card says that a payment for this price has already started and that nothing more was charged, with a link to My bookings (section 3), where the booking appears once that payment is recorded. If the customer does not try again, or closes the tab on PayPal, the job of T03 section 5 ends the order 5 minutes after the quote expired. Same screen as T48 section 1, callout 6 | CP-MONEY-M01 | |

## 2. The booking page after payment

![The booking page after payment](images/T47-wireframe-2-booking-page.png)

Page: booking page, from `GET /api/order/orders/{orderId}`. Feature box: Booking Components; the cancellation notice comes through Notification Components.

| # | What it shows | Requirement | Reuses |
|---|---|---|---|
| 1 | `PAID` and `PENDING_APPROVAL` both read "Waiting for the hotel": paid, not final yet | CP-MONEY-U02 (pending distinct from final) | Reusable badge |
| 2 | Tracker of `customer_order.status` and `funds_movement`: paid, sent to the hotel, confirmed, paid to the hotel on the check-in day. A Squad 10 room stops at confirmed (callout 11) | CP-MONEY-U02, CP-MONEY-U04 | Reusable stepper |
| 3 | Squad 9 room (`payment.mode` `ESCROW`): `payment` `CAPTURED_HELD` and `payment_reference`; escrow authorize and capture are done, and the Provider Portal releases the money on the check-in day | CP-MONEY-U04; K48 | |
| 4 | The confirmation email comes from `cp.order.confirmed` through Notification Service | CP-MONEY-S01 | |
| 5 | Cancel, allowed while today, in the branch time zone, is before the check-in day. The confirm dialog is in section 3 | CP-MONEY-M03, CP-MONEY-U03 | |
| 6 | `BOOKING_CONFIRMED` on `rs.booking.outcome`; the order is `CONFIRMED` | CP-MONEY-U02 | |
| 7 | The room went while the customer paid: `NOT_ENOUGH_ROOMS`, the order is `REJECTED`, and Order Service refunds its own capture. The bank delay is the lecturer's warning in thread 8 | K67 | |
| 8 | Squad 10 room through the PMS whose result is unknown (`OUTCOME_UNKNOWN`): the order stays `PAID` with no refund; after 30 minutes the page offers to keep waiting or to cancel for a refund. Order Service never cancels by itself | BE-U09; K81, K84 | |
| 9 | Cancellation by the receptionist: `BOOKING_CANCELLED`, then `cp.order.cancelled` pushed over the WebSocket of Notification Components; the bell and a toast show it at once. Refund status from `funds_movement` `ESCROW_REFUND` for a Squad 9 room, from `payment` for a Squad 10 room (callout 11). The page then reads Cancelled with the rooms the hotel released ("1 room released"), from `customer_order.released_quantity`, which T02 fills from `inventory.releasedQuantity` of the `BOOKING_CANCELLED` outcome (R-07). It is only shown and never used to calculate money | CP-MONEY-M02b, CP-MONEY-U02; CP SRS section 3 (inventory outcomes); R-07 | Notification Components (T17) |
| 10 | Squad 9 room: `FUNDS_UPDATED` with `ESCROW_RELEASE` on the check-in day. From then on the customer cannot cancel online | CP-MONEY-U04; K48 | |
| 11 | Variant for a Squad 10 room (Sakura Inn): `payment.mode` `PARTNER_COLLECTED`, `payment.status` `CAPTURED`, not `CAPTURED_HELD`. Squad 10 holds no escrow and PP sends no `ESCROW_RELEASE` (K63), so the payment box says the customer paid RoomScanner, the tracker ends at confirmed, and the check-in day only removes Cancel. When the hotel rejects or cancels, or the PMS reports `FAILED`, Order Service refunds its own capture; the refund shows from `payment` `REFUND_PENDING`, `REFUNDED` or `REFUND_FAILED`, not from `funds_movement`. Provisional until T66 (open point 3) | CP SRS section 3 (cross-ecosystem PMS), CP-MONEY-U02; K63, K83 | Reusable stepper |

## 3. My bookings

![My bookings and its three groups](images/T47-wireframe-3-my-bookings.png)

Page: My bookings, from `GET /api/order/orders`. Feature box: Booking Components, with a Booking Card template.

| # | What it shows | Requirement | Reuses |
|---|---|---|---|
| 1 | One page with the three groups and a separate Cancelled tab (T02 section 8.3) | CP-BOOK-S02b | Headless List (T38) with the Booking Card template, one list per group |
| 2 | Pending and Active: `PAID`, `PENDING_APPROVAL` and `CANCELLATION_REQUESTED` whatever the date, and `CONFIRMED` until check-out, in the branch time zone | CP-BOOK-S02b | |
| 3 | A Squad 10 room booked through the PMS looks like any other booking; the badge comes from the status | BE-U09 | Reusable badge |
| 4 | From the first day of the stay the card offers Write a review, which opens the review form of T51 | CP-RATING-S01 | Review Form (T37, T51) |
| 5 | Not Reviewed: `CONFIRMED`, check-out passed, no `reviewed_provider_replica` row for the provider | CP-BOOK-S02b | |
| 6 | Past: the same with a review. A booking moves here on `cp.review.created` and back on `cp.review.archived` | CP-BOOK-S02b; N4 | |
| 7 | Confirm dialog; `POST /api/order/orders/{orderId}/cancellation`. For a Squad 9 room the Provider Portal refunds the escrow; for a Squad 10 room Order Service refunds | CP-MONEY-M03; K63 | Reusable dialog |
| 8 | `CANCELLATION_REQUESTED` until the hotel answers; the booking stays in Pending and Active, then moves to the Cancelled tab | CP-MONEY-U03 | |
| 9 | `CHECK_IN_REACHED`: the order returns to its earlier status (T02 section 8.1) | CP-MONEY-U03 | |
| 10 | Cancelled tab: `CANCELLED` and `REJECTED` orders with the refund status from `funds_movement` or `payment`. A `CANCELLED` order also shows the rooms released ("1 room released") from `customer_order.released_quantity` (R-07), only for display; a `REJECTED` order has none, because the contract sends `inventory.releasedQuantity` only with `BOOKING_CANCELLED` | CP-MONEY-U02; CP SRS section 3 (inventory outcomes); R-07 | Headless List |
| 11 | Loading, empty and error states; Try again calls the reload of the list | All | Status View, reload of Headless List (T38) |

## 4. Walk-through of the feature

Linh, a Standard customer in Vietnam, books the stay that T51 later reviews.

1. On 30 November Linh picks a Deluxe Double Room at Sunrise Residence Riverside, Da Nang, for 24 to 27 December. The checkout shows the quote and the time it is held (section 1, callouts 1 and 2). CP-BOOK-S01.
2. Linh sets 2 adults and 1 room (callout 3), confirms the guest details from the profile (callout 4), and pays 180.00 USD with PayPal (callouts 5 and 6). Back from PayPal, the capture runs (callout 10). CP-MONEY-M01, CP-MONEY-U04.
3. The booking page shows "Waiting for the hotel" with the money held (section 2, callouts 1 to 3). The booking is in Pending and Active (section 3, callout 2).
4. The receptionist approves; the page shows Confirmed and Linh gets the email (section 2, callouts 6 and 4). CP-MONEY-S01, CP-MONEY-U02.
5. On 24 December the escrow is paid to the hotel and Cancel is gone (section 2, callout 10). On 25 December the card offers Write a review (section 3, callout 4); Linh writes it in T51's form, so after check-out the booking goes to Past, not Not Reviewed (callouts 5 and 6). CP-BOOK-S02b.
6. Variants: if the last room had gone while Linh paid, the booking page would show the refund (section 2, callout 7). If Linh had cancelled before 24 December, the dialog and "Cancellation requested" would appear (section 3, callouts 7 and 8), and the refund would show in the Cancelled tab (callout 10). For a Squad 10 room such as Sakura Inn in Osaka, the same screens apply except for the money: there is no escrow, so the text under Pay and the payment box, tracker and refund of the booking page follow callout 11 of sections 1 and 2. If Squad 10 does not answer, the 30-minute choice appears (section 2, callout 8). If Linh had cancelled on PayPal, the checkout would say that nothing was charged and offer Try again (section 1, callout 12).

Every step uses only the screens above and the endpoints of T03 section 5.

## 5. Design choices

| Choice | Why |
|---|---|
| The checkout says that the price, not the room, is held, and, for a Squad 9 room, that the money is held until check-in | The quote holds no room (K67) and a Squad 9 room's payment is escrow (K47). Saying it on the page sets the customer's expectation before a rare `NOT_ENOUGH_ROOMS` refund |
| One "Waiting for the hotel" badge for `PAID` and `PENDING_APPROVAL` | The customer cannot act on the difference; the tracker shows the step |
| The three groups on one page, cancelled orders in a tab | CP-BOOK-S02b names three groups; cancelled and rejected orders belong to none of them (T02 section 8.3) |
| Write a review on the active card from the first day of the stay | CP-RATING-S01 allows a review from the first day of the stay, while Not Reviewed starts only after check-out |
| Squad 10 bookings use the same screens; only the money copy and the unknown-result state differ | The customer books a room, not a squad, so the list, the badges and the cancel flow stay the same. The money does not: a Squad 10 room is `PARTNER_COLLECTED` with no escrow (K63), so its pages must not promise a hold until check-in or a payment to the hotel. The copy depends on `payment.mode`, and at checkout, before the payment exists, on `quote_snapshot.room_squad_code` |

## 6. Open points

| # | Point | Owner |
|---|---|---|
| 1 | T51's walk-through (step 2) has the booking in Not Reviewed on 25 December, during the stay. By T02 section 8.3 a booking is in Not Reviewed only after check-out; this slice offers Write a review on the Pending and Active card instead (section 3, callout 4). T51 and this note should tell the same story. **Closed on 1/12:** T51 merged in #133 with step 2 changed in 119ed27: on 25 December the booking is in Pending and Active, and Not Reviewed starts only after check-out (T02 section 8.3), as in section 4 of this note | Ngoc (T51), Dat |
| 2 | Customer endpoint paths are proposed in T03 section 5 and not yet agreed with the frontend (T03 open point 1) | Dat, Quân |
| 3 | The PMS states (`OUTCOME_UNKNOWN`, the 30-minute choice) and the Squad 10 money copy (`PARTNER_COLLECTED`, callout 11 of sections 1 and 2) are provisional until the PMS contract (T66) is merged | Dat (T66) |
| 4 | Cancellation refunds show the full amount paid; whether PP refunds gross or net is T03 open point 5 | PP and CP |
| 5 | Mobile layouts are not drawn; the two columns of the checkout stack into one | Dat |
| 6 | Cancel on PayPal (section 1, callout 12) follows the rules proposed in T03 section 5, found in the cross-check with T48 (#177). premium-service has the same gap (T48 open point 2) and needs the same rule in T10 | Dat (T03), Bach (T10) |

## 🔗 Liên kết kiến thức
- [[design-rationales/frontend-design-rationales/01-ui-styles-rationale|UI style rationale]]
- [[technical-documents/sdd/10-order-service-container|Order service container (T03), endpoints]]
- [[technical-documents/sdd/09-order-service-data-model|Order service data model (T02), statuses and booking groups]]
- [[technical-documents/c4/06-component-headless-components|Headless Components (T38)]]
- [[technical-documents/c4/08-sequence-checkout-booking|Sequence diagram: checkout and booking]]
