---
tags: [wireframes, ux-ui, premium-service, milestone-1, pps]
aliases: [Premium and Events Wireframes, T48]
status: in-review
---
# 🖼️ Premium and events — Wireframes (T48)

> [!abstract] Summary
> Low-fidelity wireframes of the Premium and event slice (CP SRS 2.5): buying Premium through PayPal, the regional events and one event's page, the customer's favorite events with the suggestions from the Provider Portal, and event management for admins. Black and white, primary buttons filled, as in the UI style rationale (Flat Design). Each screen has numbered callouts; the table under each image says which requirement each callout serves and which shared unit it reuses. The endpoints are those of the premium-service container note (T10 section 5), and the screens belong to Premium Components on the frontend container diagram (T17).

**Navigation:** ⬆ [[technical-documents/wireframes/00-index|Wireframes]] · Issue: cps-customer-portal-master#49 · Service: [[technical-documents/sdd/06-premium-service-container|Premium service container (T10)]] · Components: [[technical-documents/c4/06-component-headless-components|Headless Components (T38)]]

## Contents
1. Buying Premium
2. Regional events and event details
3. My favorite events and suggestions
4. Event management for admins
5. Walk-through of the feature
6. Open points

## 1. Buying Premium

![Buying Premium](images/T48-wireframe-1-premium.png)

Page: Premium page, for a signed-in customer. Feature box: Premium Components, which redirect the browser to PayPal (T17).

| # | What it shows | Requirement | Reuses |
|---|---|---|---|
| 1 | Current plan from `GET /api/premium/membership`: `tier` and `validUntil`. premium-service does not cache the membership, so an ended plan is never shown as active (T09 section 5) | CP-SUB-S02 | Security guards the page |
| 2 | The one annual plan, USD 100.00. The discount line depends on the provider: order-service passes the tier to the Provider Portal, which applies the discount in the quote (N3) | CP-SUB-S01 | |
| 3 | `POST /api/premium/purchases` creates the PayPal order (`premium_purchase` in `CREATED`); the browser goes to PayPal sandbox to approve | CP-SUB-S01 | |
| 4 | Back from PayPal, the page calls `POST /api/premium/purchases/{purchaseId}/capture` and waits | CP-SUB-S01 | Status View (T38) |
| 5 | The capture fails: the purchase becomes `FAILED` with PayPal's message in `failure_message`; `membership` does not change, so no benefit is given | CP-SUB-S01 | Status View |
| 6 | The customer cancels on PayPal: nothing is captured. Try again sends `POST /api/premium/purchases`, which ends the unfinished purchase and creates a new one; a closed tab is ended by a job after 3 hours (T10 section 5) | CP-SUB-S01 | |
| 7 | The capture succeeds: one transaction sets the purchase `CAPTURED` and the membership `PREMIUM` until one year after capture (`validUntil` = capture date + 1 year − 1 day). No Pay button, because a second purchase is refused while the plan is active; CP-SUB-S02 does not ask for renewal ("Renewal and automatic-renewal features are not required") | CP-SUB-S01, S02 | |
| 8 | The daily expiry job ends the plan after `validUntil` and requests the `MEMBERSHIP_EXPIRED` email. The page shows Standard and offers a new purchase | CP-SUB-S02 | |

## 2. Regional events and event details

![Regional events and event details](images/T48-wireframe-2-events.png)

Pages: events page and event page, for an active Premium customer. Feature box: Premium Components.

| # | What it shows | Requirement | Reuses |
|---|---|---|---|
| 1 | Published events, soonest first, from `GET /api/premium/events`, read from `Premium Cache` (5 minutes) or the database | CP-EVENT-S01 | Headless List with an Event Card template (T38) |
| 2 | Name, city, local dates in the time zone of the event city, and the summary, the same brief text the Provider Portal and the notification use | CP-EVENT-S01, M03 | |
| 3 | Favorite sends `POST /api/premium/events/{eventId}/favorite`; the favorite is saved and stays after a reload. Clicking Favorited again sends `DELETE` and withdraws a suggestion that is still waiting (K71) | CP-EVENT-M01, U01 | |
| 4 | Read more opens the event page | CP-EVENT-S01 | |
| 5 | `GET /api/premium/events/{eventId}`: the full description, given only to an active Premium customer | CP-EVENT-S01 | |
| 6 | The search link the favorite carries to PP, `/search?cityCode=VN-PTO`, opens the search of T50 | CP-EVENT-M03 | |
| 7 | A Standard customer, or one whose plan has ended: the API refuses event content, so the page shows the offer and links to section 1. A guest is asked to sign in first | CP-EVENT-S01 | Security |
| 8 | premium-service checks Premium again on every favorite. If the plan ended after the page loaded, the favorite is refused and the heart stays empty | CP-EVENT-M01 | |
| 9 | Loading, or the error with Try again; an empty list says "No events yet" | All | Status View, reload of Headless List (T38) |

## 3. My favorite events and suggestions

![My favorite events and suggestions](images/T48-wireframe-3-favorites.png)

Page: favorite events page, for an active Premium customer. Feature boxes: Premium Components; the toast belongs to Notification Components (T50 section 4).

| # | What it shows | Requirement | Reuses |
|---|---|---|---|
| 1 | Active favorites with their suggestion, from `GET /api/premium/favorites` | CP-EVENT-M01 | Headless List with a Favorite Card template |
| 2 | The suggestion PP sent back: up to two providers, best first, with name, branch, type, logo, rating, review count and price per night. It is kept in `event_suggestion_replica`, so a customer who was offline still sees it here (C6) | CP-EVENT-M02, M03 | Star Rating in display mode could show the rating (T38) |
| 3 | `searchLink`: the CP search of every provider in the event city | CP-EVENT-M03 | |
| 4 | No suggestion yet. PP sends it at once when the event is on or starts within 60 days, otherwise at the 60-day mark in the event city's time zone | CP-EVENT-U03 (bonus) | |
| 5 | Remove asks first. `DELETE /api/premium/events/{eventId}/favorite` sends `REMOVED` to PP and an `EVENT_SUGGESTION_WITHDRAWN` request, so a waiting suggestion is not shown (K71) | CP-EVENT-M01, U01 | Confirm dialog from Reusable |
| 6 | `EVENT_SUGGESTION` arrives over the WebSocket: toast on any page and the bell count, as T50 section 4 callouts 3, 4 and 6. Sent only while the favorite is active and Premium is valid | CP-EVENT-M03, U02 | Reusable toast (T50) |
| 7 | `providers` can be empty: the card says so and keeps the search link | CP-EVENT-M02 | |
| 8 | No favorites: a link to the events page. Plan ended: the offer of section 2, callout 7 | CP-EVENT-M01 | Status View |

## 4. Event management for admins

![Event management for admins](images/T48-wireframe-4-admin-events.png)

Pages: admin event list and event form, for the `ADMIN` role. Admin accounts sign in on the same page as customers (T49 section 2). Feature box: Premium Components, admin area.

| # | What it shows | Requirement | Reuses |
|---|---|---|---|
| 1 | Published and archived events from `GET /api/premium/admin/events`; the Published, Archived or All filter runs on the page | CP-EVENT-S01 | Security for role `ADMIN`; Headless List with an Event Row template |
| 2 | New event opens the empty form; Save sends `POST /api/premium/admin/events` and the event is `PUBLISHED` at once | CP-EVENT-S01 | |
| 3 | Edit opens the form with the saved values; Save sends `PUT /api/premium/admin/events/{eventId}`. Name up to 120 characters, summary up to 300, description shown only to Premium customers (T09 section 2.3). Every save deletes `premium:events:published` | CP-EVENT-S01 | Reusable text inputs |
| 4 | Only Squad 9 cities, from `GET /api/search/cities` with `partnerSquad` false (N8, T26). premium-service checks the city again against `city_replica` | CP-EVENT-S01 | |
| 5 | End date on or after the start date (`CHECK` in T09). Save stays enabled: the check runs on submit, and the error is shown under End date with the values kept. New dates send `ADDED` again on `rs.event.favorite` for every active favorite, so PP moves the 60-day mark | CP-EVENT-S01, U01, U03 | |
| 6 | Archive asks first. `DELETE /api/premium/admin/events/{eventId}` sets `ARCHIVED`; customers no longer see the event (open point 4) | CP-EVENT-S01 | Confirm dialog from Reusable |
| 7 | Restore sends `POST /api/premium/admin/events/{eventId}/restore` and the event is `PUBLISHED` again | CP-EVENT-S01 | |
| 8 | The save is refused, for example a city PP no longer supports: the error is shown and the form keeps the values | CP-EVENT-S01 | Status View |

## 5. Walk-through of the feature

Linh, the customer of T47, T50 and T51, buys Premium and favorites the Hung King's Temple Festival, the event that T50's notification shows.

1. On 10 January 2027 the admin creates Hung King's Temple Festival in Phu Tho, 12 to 14 April 2027 (section 4, callouts 2 to 5). The city comes from the Squad 9 list (callout 4). CP-EVENT-S01.
2. On 15 January Linh, still Standard, opens Events and sees the offer (section 2, callout 7), then the Premium page (section 1, callout 1). The first payment is declined: the purchase is `FAILED` and the plan stays Standard (callout 5). Try again, approve on PayPal, and the capture succeeds: Premium until 14 January 2028 (callouts 3, 4 and 7). `cp.membership.changed` lets order-service ask for the Premium discount in later quotes (T47). CP-SUB-S01.
3. On 20 January Linh opens Events (section 2, callout 1), reads the festival (callout 5) and favorites it (callout 3). The favorite goes to PP on `rs.event.favorite`. The event is more than 60 days away, so PP waits for the 60-day mark. CP-EVENT-M01, U01, U03.
4. On 11 February the suggestion arrives as a toast and in the inbox (section 3, callout 6; T50 section 4). The favorites page shows Lotus Garden Hospitality and Hill View Homestay (callout 2). See all stays in Phu Tho opens the search of T50 (callout 3), where Linh books Lotus Garden Viet Tri. CP-EVENT-M02, M03, U02.
5. On 12 February Linh favorites the Da Nang International Fireworks Festival. It starts on 5 June, so the card waits for 6 April (section 3, callout 4). Linh then removes it (callout 5): PP gets `REMOVED`, and no suggestion for it will be shown. K71.
6. Variant: had the admin moved the festival to 17 to 19 April, PP would get `ADDED` again with the new dates and move the 60-day mark (section 4, callout 5).
7. After the Lunar New Year street ends, the admin archives it (section 4, callout 6); customers no longer see it, and Restore brings it back (callout 7).
8. On 15 January 2028 the expiry job ends Linh's plan and sends the email (section 1, callout 8). Events and favorites show the offer again (section 2, callout 7). CP-SUB-S02.

Every step uses only the screens above, the endpoints of T10 section 5, and the notification and search screens of T50.

## 6. Open points

| # | Point | Owner |
|---|---|---|
| 1 | Closed: the festival starts on 12 April 2027 (CP SRS v1.2, CP-EVENT-U03), so the 60-day mark is 11 February 2027, as in T50 and `24-performance` (EV-13) | — |
| 2 | Closed: T10 section 5 ends a purchase the customer did not finish on PayPal. Try again ends it at once, and otherwise a job ends it 3 hours after `created_at` (T09 section 8.1) | — |
| 3 | Closed: refusing a second purchase while the plan is active meets CP-SUB-S02, "end Premium entitlement at annual expiry unless a new subscription is purchased ... Renewal and automatic-renewal features are not required" | — |
| 4 | Archiving an event with active favorites: T09 and T10 do not say whether the favorites become `REMOVED`, whether PP gets `REMOVED`, and whether a waiting suggestion is withdrawn. The dialog in section 4 promises only that customers no longer see the event | Bach (T09, T10) |
| 5 | Endpoint paths are still proposed (T10 open point 1). These screens use them unchanged, so the point can close once the frontend owners (T37, T38) and the gateway owner (T26) have seen this note | Bach, Lam (T26) |
| 6 | Premium Components has no component diagram, so Event Card, Favorite Card and Event Row are template names proposed here, in the way T37 names Review Card | Bach |
| 7 | Mobile layouts are not drawn. M1 does not ask for wireframes; the M2 UX/UI rubric asks for responsive design on mobile and desktop at Good and Excellent | Bach, M2 |

## 🔗 Liên kết kiến thức
- [[design-rationales/frontend-design-rationales/01-ui-styles-rationale|UI style rationale]]
- [[technical-documents/sdd/06-premium-service-container|Premium service container (T10), endpoints]]
- [[technical-documents/sdd/05-premium-service-data-model|Premium service data model (T09)]]
- [[technical-documents/sdd/25-premium-service-report|Premium service report (T12), workflows]]
- [[technical-documents/c4/02-container-frontend|Frontend container diagram (T17)]]
- [[technical-documents/c4/06-component-headless-components|Headless Components (T38)]]
- [[technical-documents/wireframes/04-search-provider-notifications-wireframes|Search, provider page and notifications (T50)]]
