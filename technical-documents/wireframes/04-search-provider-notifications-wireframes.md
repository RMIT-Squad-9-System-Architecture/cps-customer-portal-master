---
tags: [wireframes, ux-ui, search-service, notification-service, milestone-1, pps]
aliases: [Search, Provider Page and Notifications Wireframes, T50]
status: in-review
---
# 🖼️ Search, provider page and notifications — Wireframes (T50)

> [!abstract] Summary
> Low-fidelity wireframes of the search slice (CP SRS 2.4) and the in-app notifications (CP-MONEY-M02, CP-EVENT-M03): search with its results on desktop and on a phone, the provider page with room details, and the notification inbox with the toast and the bell. Black and white, primary buttons filled, as in the UI style rationale (Flat Design). Each screen has numbered callouts; the table under each image says which requirement each callout serves and which shared component it reuses. Endpoints are those of T26 (search-service and notification-service container descriptions), and the feature boxes are Search Components and Notification Components of the frontend container diagram (T17). Wireframes are not an M1 deliverable; they count as UX/UI contribution (TW-S07).

**Navigation:** ⬆ [[technical-documents/wireframes/00-index|Wireframes]] · Issue: cps-customer-portal-master#51 · Endpoints: [[technical-documents/sdd/11-search-service-container|Search service container (T26)]], [[technical-documents/sdd/12-notification-service-container|Notification service container (T26)]] · Style: [[design-rationales/frontend-design-rationales/01-ui-styles-rationale|UI style rationale]]

## Contents
1. Search and results (desktop)
2. Search on a phone
3. Provider page and room details
4. Notification inbox, toast and bell
5. Walk-through of the feature
6. Design choices
7. Open points

## 1. Search and results (desktop)

![Search and results on desktop](images/T50-wireframe-1-search-desktop.png)

Page: search page, open to guests (T26). Feature box: Search Components (T17). Every search calls `GET /api/search/providers` with `cityCode`, `q`, `matchMode`, `roomTypes`, `providerCategories`, `amenities`, `checkIn`, `checkOut`, `rooms`, `limit` and `cursor`, the names of the contract's `ProviderSearchRequest`.

| # | What it shows | Requirement | Reuses |
|---|---|---|---|
| 1 | Match mode. "Any word" sends `matchMode=ANY`, and the Provider Portal searches the words and the ticked filters with OR, so partial matches still appear. "Name contains" sends `ALL`: part of the provider name in any letter case, and every ticked filter must match | CP-SEARCH-S01, S02, M01 | Reusable tabs |
| 2 | Filters: room type, accommodation type and the seven services, several at a time. The values are the contract lists `RoomType`, `ProviderCategory` and `Amenity` | CP-SEARCH-S01, S03 | Option Picker (T38) with a checkbox template and no limit |
| 3 | The chip shows `matchScore`, the number of matched terms and filters. Results keep the Provider Portal's order | CP-SEARCH-M01; K14 | |
| 4 | When the last card comes into view, the next page is asked for with the last `nextCursor`. There are no page numbers | CP-SEARCH-M02 | Headless List (T38) |
| 5 | City list from `GET /api/search/cities`: the cities of both squads, cached for 24 hours | CP-SEARCH-S01 | Reusable select |
| 6 | Result card: accommodation type, room types, services, lowest price per night, Premium discount flag and the rating that the Provider Portal copies from CP (CP-API-02). Show rooms opens the provider page | CP-SEARCH-M03, PP-SEARCH-S02 | Headless List with the Provider Card template; Star Rating (T38) in display mode |
| 7 | After the fourth attempt gets no answer, search-service returns `503 SEARCH_UNAVAILABLE`. The results already shown stay, and Retry calls the reload of the list | Contract 8.3; T26 section 5 | Status View (T38) |
| 8 | A city with `partnerSquad` true is searched through the PMS without dates. The cards say "Availability is checked when you book", and `hasPremiumDiscount` is always false for them | CP-SEARCH-S01, BE-U09; K70 | Same Provider Card |

## 2. Search on a phone

![Search on a phone](images/T50-wireframe-2-search-mobile.png)

Same page and calls as section 1, laid out for a phone. CP-SEARCH-M03 asks for a responsive search interface, so this is the one slice drawn in both sizes.

| # | What it shows | Requirement | Reuses |
|---|---|---|---|
| 1 | The filter panel becomes a Filters button with the number of ticked filters | CP-SEARCH-M03 | |
| 2 | Cards in one column keep the classification, rating, lowest price, Premium discount and match chip | CP-SEARCH-M03 | Headless List with a smaller Provider Card template |
| 3 | Lazy loading with `nextCursor`, as on desktop | CP-SEARCH-M02 | Headless List |
| 4 | The filter sheet. The same Option Picker renders the filters with its default Option Chip template, where the desktop panel passes a checkbox template | CP-SEARCH-M03, FE-U01 | Reusable dialog shown as a bottom sheet; Option Picker with Option Chip (T38) |
| 5 | Show results closes the sheet and searches again from the first page. Words, match mode and filters stay in the address, so Back returns to the same results | CP-SEARCH-S01 | |

## 3. Provider page and room details

![Provider page and room details](images/T50-wireframe-3-provider-room.png)

Pages: provider page and room page, both open to guests. Feature boxes: Search Components; the reviews block belongs to Review Components (T37) and is drawn in full in T51 section 3.

| # | What it shows | Requirement | Reuses |
|---|---|---|---|
| 1 | Provider header from `GET /api/search/providers/{providerId}` (PP-API-03): name, accommodation type, logo, branches with their room count, public contact and description. The login email and phone are never sent | CP-SEARCH-S03, PP-SEARCH-S02 | Star Rating in display mode |
| 2 | Rooms in the searched city and dates from `GET /api/search/providers/{providerId}/rooms` (PP-API-04): room type, services, guests per room, rooms left, price per night and Premium discount. More rooms with `nextCursor` | CP-SEARCH-S03 | Headless List with a Room Card template |
| 3 | Reviews block of T51: overall average, the three subcategories and the newest reviews, from review-service through `/api/review/**`, never from the Provider Portal. Write a review and its states (guest, already reviewed) are T51 section 3, callouts 7 to 9. Linh opens this page on 30 November, so the block counts 125 reviews; T51 draws it after 28 December, with three more reviews written in December, so it shows 128 and the same averages | CP-RATING-M03 | Provider Review List of Review Components (T37) |
| 4 | Room details from `GET /api/search/providers/{providerId}/rooms/{roomId}` (PP-API-05). The first image is the cover. The browser loads images straight from the Provider Portal's storage | CP-SEARCH-S03, PP-ROOM-S05 | |
| 5 | Rooms left and guests per room come from `availableQuantity` and `maxGuests`. Adults and children are entered at checkout, where rooms may not exceed adults plus children (T47 section 1, callout 3) | CP-SEARCH-S03, CP-BOOK-S02a | Reusable select |
| 6 | Book this room asks order-service for a quote (`POST /api/order/quotes`, T03) and opens the checkout of T47. A guest is asked to sign in first, because search is public and checkout is not | CP-BOOK-S01 | |
| 7 | No room left for the chosen dates: the button is off and the page offers other dates. The count holds no room: the quote checks the nights again before payment (PP-API-06, and K70 for a Squad 10 room) but holds nothing (T47 section 1, callout 2), and the Provider Portal checks the rooms again when it creates the booking, after payment, which can still end in a refund (PP-API-07, T47 section 2, callout 7) | CP-SEARCH-S03; K67, K70 | |

## 4. Notification inbox, toast and bell

![Notification inbox, toast and bell](images/T50-wireframe-4-notifications.png)

Page: notification page, for a signed-in customer. Feature box: Notification Components (T17), which the Layout renders as the bell. Endpoints and the WebSocket message are those of T26, notification-service section 5.

| # | What it shows | Requirement | Reuses |
|---|---|---|---|
| 1 | The inbox from `GET /api/notification/notifications`: rows already `DELIVERED` or `READ`, newest first. An unread row (`DELIVERED`) has a dot and a dark frame; opening it calls `POST /api/notification/notifications/{notificationId}/read` | CP-EVENT-M03, CP-MONEY-U02 | Headless List with a Notification Card template |
| 2 | `BOOKING_CANCELLED`, pushed at once: `title` and `body` as stored by notification-service, the reason and the refund state from `payload`, View booking opens `linkUrl`, the booking page of T47 section 2. The refund state uses the labels of that page: Refund in progress, Refunded or Refund failed (T02 section 8.1). The chip is the refund state when the notice was sent: notification-service stores `payload` once and consumes no event when the refund ends, so View booking shows the current one. The payload has no hotel name or dates, so the booking page shows them | CP-MONEY-M02, CP-MONEY-U02 | |
| 3 | `EVENT_SUGGESTION`: the event, its city and dates, and the two best-rated providers with name, branch, type, logo, rating and price per night. Only for an active Premium customer who still favorites the event | CP-EVENT-M02, M03, U02 | |
| 4 | The button opens `searchLink`, the CP search of every provider in the event city | CP-EVENT-M03 | |
| 5 | Older rows with `limit` and `cursor`. Rows are kept for 180 days (T25 section 2); only the two in-app types appear here, never emails | CP-EVENT-M03 | Headless List |
| 6 | One WebSocket per tab at `/api/notification/ws`. Each message is one JSON notification; it shows a toast on any page and raises the bell count | CP-MONEY-M02, CP-EVENT-M03 | Reusable toast |
| 7 | The bell count from `GET /api/notification/notifications/unread-count`; the menu lists the latest rows, See all opens the page | CP-EVENT-M03 | |
| 8 | When the socket closes, Notification Components reconnect, refreshing the session first when the token has expired. Rows that arrived meanwhile wait as `PENDING` and come on connect; a suggestion whose Premium has ended is dropped | C6, CP-EVENT-U02, CP-LOGIN-M03 | Status View |

## 5. Walk-through of the feature

Linh, the customer of T47 and T51, finds the stay that T47 books and T51 reviews.

1. On 30 November Linh opens Search, picks Da Nang (section 1, callout 5), types "Double Bed Free WiFi Hotel", ticks Private Bathroom (callout 2), keeps Any word (callout 1) and searches 24 to 27 December for 1 room. The page calls `GET /api/search/providers?cityCode=VN-DAD&q=double+bed+free+wifi+hotel&matchMode=ANY&amenities=PRIVATE_BATHROOM&checkIn=2026-12-24&checkOut=2026-12-27&rooms=1`; the gateway routes it to search-service, which asks the Provider Portal on `rs.search.providers.request` (T26). CP-SEARCH-S01, M01.
2. Sunrise Residence comes first, matching 4 of 4 (callout 3). Linh scrolls and the next page loads with `nextCursor` (callout 4). CP-SEARCH-M02.
3. On the phone the same search works through the filter sheet (section 2, callouts 1 and 4). CP-SEARCH-M03.
4. Show rooms opens the provider page: the header from PP-API-03, two rooms free for the three nights from PP-API-04, and the reviews block from review-service (section 3, callouts 1 to 3). CP-SEARCH-S03.
5. Linh opens the Deluxe Double Room (callout 4) and presses Book this room (callout 6). order-service makes the quote and T47's checkout opens, where Linh sets 2 adults and pays (T47 section 4, steps 1 and 2).
6. Variant: had Linh picked Tokyo, search-service would have asked the PMS without dates, and every card would say that availability is checked when booking (section 1, callout 8). K70.
7. In January Linh buys Premium and favorites the Hung King's Temple Festival (T48's slice). On 11 February 2027 the suggestion arrives over the WebSocket as a toast and in the inbox (section 4, callouts 3 and 6). See all stays in Phu Tho (callout 4) opens step 1 again with `cityCode=VN-PTO`. CP-EVENT-M03.
8. Linh books Lotus Garden Viet Tri for 10 to 13 April. On 12 February the receptionist cancels: the toast appears at once, the bell shows 1, and the inbox row shows the refund of 96.00 USD as in progress (callouts 2, 6 and 7). View booking opens T47's booking page. Had Linh been offline, the row would have waited as `PENDING` and arrived on the next connection (callout 8). CP-MONEY-M02, C6.

Every step uses only the screens above, the endpoints of T26 and the quote of T03.

## 6. Design choices

| # | Choice | Reason |
|---|---|---|
| 1 | Infinite scroll for search results; a Show more button for rooms, reviews and the inbox | Search is where customers browse and where CP-SEARCH-M02 asks for lazy loading; the other lists are short. All of them page with the same `limit` and `cursor`, so the backend does not change |
| 2 | "Name contains" stays visible next to the full-text mode | CP-SEARCH-S01 (substring, any letter case) is a Simplex requirement; hiding it would leave nothing to show for it in the demo |
| 3 | No Unread tab and no Mark all as read in the inbox | T26 offers one read call per row, and only two in-app types reach the inbox. Both can be added in Milestone 2 without changing the data model |
| 4 | Adults and children are entered at checkout, not on the room page | T47 already has them on the checkout page with the rooms-against-guests rule, so the customer enters them once |
| 5 | Ratings on result cards come from the copy the Provider Portal returns; the provider page reads review-service | The result list needs one call, and the copy is CP's own statistics (CP-API-02). Comments are never part of a search result (PP-API-02 in contract 1.0.0, contract PR #3) |

## 7. Open points

| # | Point | Owner |
|---|---|---|
| 1 | T26 asked the owner of these wireframes to confirm its proposed paths (open point 2 of both the search-service and the notification-service notes). The screens use the five search paths, `partnerSquad`, the four notification paths and the WebSocket message unchanged, so both points can close in a T26 follow-up | Lam (T26) |
| 2 | The partner-squad cities and their label depend on PMS-API-01, which stays provisional until Squad 10 agrees | Lam (T65) |
| 3 | Search Components and Notification Components are named as in T17 (#145, open point 5); the links resolve once #145 is merged | Quan (T17) |

## 🔗 Liên kết kiến thức
- [[design-rationales/frontend-design-rationales/01-ui-styles-rationale|UI style rationale]]
- [[technical-documents/sdd/11-search-service-container|Search service container (T26)]]
- [[technical-documents/sdd/12-notification-service-container|Notification service container (T26)]]
- [[technical-documents/sdd/07-search-service-data-model|Search service data model (T25)]]
- [[technical-documents/sdd/08-notification-service-data-model|Notification service data model (T25)]]
- [[technical-documents/c4/06-component-headless-components|Headless Components (T38)]]
- [[technical-documents/c4/05-component-review-components|Review Components (T37)]]
