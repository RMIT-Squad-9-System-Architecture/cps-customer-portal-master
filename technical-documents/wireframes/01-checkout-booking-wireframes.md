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
| 4 | Main guest prefilled from the profile and confirmed here; saved as `customer_order.guest`. Only these four fields go to the provider | CP-BOOK-S01; N2 | Reusable inputs |
| 5 | Price per night, nights, rooms, discount and total of the quote. The discount line has a value only for a Premium member (`membership_replica`); a Squad 10 room has no discount | CP SRS section 3 (Premium room discounts) | |
| 6 | `POST /api/order/orders` creates the order (`PAYMENT_PENDING`) and the PayPal order; the browser goes to PayPal to approve. The text explains pay first and the escrow hold | CP-MONEY-M01, CP-MONEY-U04; K67 | Booking Components → PayPal arrow (T17) |
| 7 | The quote expired before checkout; a new quote keeps the stay and the guests | PP-API-06 | |
| 8 | Too few guests for the rooms: the Pay button stays off until the numbers fit | CP-BOOK-S02a evidence | |
| 9 | PayPal declined or the customer left PayPal: PayPal's exact reason from `payment.failure_code` and `failure_message`; the order is `PAYMENT_FAILED` and nothing goes to the Provider Portal | CP-MONEY-M01 evidence: exact error, booking only after success | |
| 10 | Back from PayPal: `POST /api/order/orders/{orderId}/capture` runs, then the booking page opens | CP-MONEY-M01, CP-MONEY-U04 | Status View (T38) |

## 2. The booking page after payment

![The booking page after payment](images/T47-wireframe-2-booking-page.png)

Page: booking page, from `GET /api/order/orders/{orderId}`. Feature box: Booking Components; the cancellation notice comes through Notification Components.

| # | What it shows | Requirement | Reuses |
|---|---|---|---|
| 1 | `PAID` and `PENDING_APPROVAL` both read "Waiting for the hotel": paid, not final yet | CP-MONEY-U02 (pending distinct from final) | Reusable badge |
| 2 | Tracker of `customer_order.status` and `funds_movement`: paid, sent to the hotel, confirmed, paid to the hotel on the check-in day | CP-MONEY-U02, CP-MONEY-U04 | Reusable stepper |
| 3 | `payment` `CAPTURED_HELD` and `payment_reference`: escrow authorize and capture are done; the Provider Portal releases the money on the check-in day | CP-MONEY-U04; K48 | |
| 4 | The confirmation email comes from `cp.order.confirmed` through Notification Service | CP-MONEY-S01 | |
| 5 | Cancel, allowed while today, in the branch time zone, is before the check-in day. The confirm dialog is in section 3 | CP-MONEY-M03, CP-MONEY-U03 | |
| 6 | `BOOKING_CONFIRMED` on `rs.booking.outcome`; the order is `CONFIRMED` | CP-MONEY-U02 | |
| 7 | The room went while the customer paid: `NOT_ENOUGH_ROOMS`, the order is `REJECTED`, and Order Service refunds its own capture. The bank delay is the lecturer's warning in thread 8 | K67 | |
| 8 | Squad 10 room through the PMS whose result is unknown (`OUTCOME_UNKNOWN`): the order stays `PAID` with no refund; after 30 minutes the page offers to keep waiting or to cancel for a refund. Order Service never cancels by itself | BE-U09; K81, K84 | |
| 9 | Cancellation by the receptionist: `BOOKING_CANCELLED`, then `cp.order.cancelled` pushed over the WebSocket of Notification Components; the bell and a toast show it at once. Refund status from `funds_movement` `ESCROW_REFUND` | CP-MONEY-M02b, CP-MONEY-U02 | Notification Components (T17) |
| 10 | `FUNDS_UPDATED` with `ESCROW_RELEASE` on the check-in day; from then on the customer cannot cancel online | CP-MONEY-U04; K48 | |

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
| 10 | Cancelled tab: `CANCELLED` and `REJECTED` orders with the refund status from `funds_movement` or `payment` | CP-MONEY-U02 | Headless List |
| 11 | Loading, empty and error states; Try again calls the reload of the list | All | Status View, reload of Headless List (T38) |

## 4. Walk-through of the feature

Linh, a Standard customer in Vietnam, books the stay that T51 later reviews.

1. On 30 November Linh picks a Deluxe Double Room at Sunrise Residence Riverside, Da Nang, for 24 to 27 December. The checkout shows the quote and the time it is held (section 1, callouts 1 and 2). CP-BOOK-S01.
2. Linh sets 2 adults and 1 room (callout 3), confirms the guest details from the profile (callout 4), and pays 180.00 USD with PayPal (callouts 5 and 6). Back from PayPal, the capture runs (callout 10). CP-MONEY-M01, CP-MONEY-U04.
3. The booking page shows "Waiting for the hotel" with the money held (section 2, callouts 1 to 3). The booking is in Pending and Active (section 3, callout 2).
4. The receptionist approves; the page shows Confirmed and Linh gets the email (section 2, callouts 6 and 4). CP-MONEY-S01, CP-MONEY-U02.
5. On 24 December the escrow is paid to the hotel and Cancel is gone (section 2, callout 10). On 25 December the card offers Write a review (section 3, callout 4); Linh writes it in T51's form, so after check-out the booking goes to Past, not Not Reviewed (callouts 5 and 6). CP-BOOK-S02b.
6. Variants: if the last room had gone while Linh paid, the booking page would show the refund (section 2, callout 7). If Linh had cancelled before 24 December, the dialog and "Cancellation requested" would appear (section 3, callouts 7 and 8), and the refund would show in the Cancelled tab (callout 10). For a Squad 10 room such as Sakura Inn in Osaka, the same screens apply; if Squad 10 does not answer, the 30-minute choice appears (section 2, callout 8).

Every step uses only the screens above and the endpoints of T03 section 5.

## 5. Design choices

| Choice | Why |
|---|---|
| The checkout says that the price, not the room, is held, and that the money is held until check-in | The quote holds no room (K67) and the payment is escrow (K47). Saying it on the page sets the customer's expectation before a rare `NOT_ENOUGH_ROOMS` refund |
| One "Waiting for the hotel" badge for `PAID` and `PENDING_APPROVAL` | The customer cannot act on the difference; the tracker shows the step |
| The three groups on one page, cancelled orders in a tab | CP-BOOK-S02b names three groups; cancelled and rejected orders belong to none of them (T02 section 8.3) |
| Write a review on the active card from the first day of the stay | CP-RATING-S01 allows a review from the first day of the stay, while Not Reviewed starts only after check-out |
| Squad 10 bookings look the same as Squad 9 bookings | The customer books a room, not a squad; only the unknown-result state is specific to the PMS path |

## 6. Open points

| # | Point | Owner |
|---|---|---|
| 1 | T51's walk-through (step 2) has the booking in Not Reviewed on 25 December, during the stay. By T02 section 8.3 a booking is in Not Reviewed only after check-out; this slice offers Write a review on the Pending and Active card instead (section 3, callout 4). T51 and this note should tell the same story | Ngoc (T51), Dat |
| 2 | Customer endpoint paths are proposed in T03 section 5 and not yet agreed with the frontend (T03 open point 1) | Dat, Quân |
| 3 | The PMS states (`OUTCOME_UNKNOWN`, the 30-minute choice) are provisional until the PMS contract (T66) is merged | Dat (T66) |
| 4 | Cancellation refunds show the full amount paid; whether PP refunds gross or net is T03 open point 5 | PP and CP |
| 5 | Mobile layouts are not drawn; the two columns of the checkout stack into one | Dat |

## 🔗 Liên kết kiến thức
- [[design-rationales/frontend-design-rationales/01-ui-styles-rationale|UI style rationale]]
- [[technical-documents/sdd/10-order-service-container|Order service container (T03), endpoints]]
- [[technical-documents/sdd/09-order-service-data-model|Order service data model (T02), statuses and booking groups]]
- [[technical-documents/c4/06-component-headless-components|Headless Components (T38)]]
- [[technical-documents/c4/08-sequence-checkout-booking|Sequence diagram: checkout and booking]]
