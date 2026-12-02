---
tags: [sdd, data-model, squad, customer-portal, provider-portal, milestone-1, pps]
aliases: [Squad Data Model, Squad 9 Data Model, T05]
status: in-review
---
# 🗄️ Squad 9 — Squad Data Model (T05)

> [!abstract] Summary
> The data model of the whole squad for the Milestone 1 submission: the six Customer Portal services (Team 18) and the seven Provider Portal services (Team 17) in one Excalidraw file, `images/squad-erd.excalidraw.md`, with one legend and one copy of the common tables. Each team's ERD is copied from its own all-services file without redrawing, inside a frame that marks which team owns each table. Every link between the two subsystems is a reference by ID to a grey stub that names the service holding the real table. The trace test in section 7 follows a booking, a review and an event favorite across both subsystems: no identifier is missing, and every identifier has its contract name. All 21 rows pass: the one gap it found on the PP side, withdrawn favorites, was closed by PP on 30/11. Some non-key columns have names that differ from the contract. Section 12 records the cross-check of 02/12 against both `main` branches and the contracts.

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Issue: cps-customer-portal-master#6 · PR #126 · PP task: S2-04 (pps-provider-portal-master#33) · CP model: [[technical-documents/sdd/15-cp-data-model|T36]] · Conventions: [[technical-documents/sdd/04-data-model-conventions|Data model conventions]]

## Contents
1. The diagram
2. How the file is built
3. Subsystems and owners
4. Cross-team references
5. Data copied from the other team
6. PMS columns, proposed and waiting for Squad 10
7. Trace test
8. Column names that differ from the contract
9. Checks
10. Design decisions and trade-offs
11. Open points
12. Cross-check on `main` (Staging)

## 1. The diagram

![Squad 9: squad data model, Customer Portal and Provider Portal](images/squad-erd.excalidraw.svg)

*Source: `images/squad-erd.excalidraw.md` (plain JSON), 1,898 elements on a canvas of about 12,640 × 8,840. The image is too wide for a report page, so the report shows it scaled to the page width and links to the full-size SVG in the submission folder (T05 DoD; done with #33 (T32)).*

| Part | Taken from | Version |
|---|---|---|
| Customer Portal | `images/cp-erd-all-services.excalidraw.md` (T36), which holds the six CP service ERDs (K55) | CP `main` at `8eda0d3`, 29/11 |
| Provider Portal | `d04-service-data-model/01-provider-portal-erd-all-services-v02.excalidraw.md` in the PP vault, plain JSON. This is the file CP called "ERD v03" on #6: PP drew the changes into v0.2.1 and kept the `-v02` file name (PP #102, #103) | PP `main` at `bb86693`, 30/11. The file last changed in `343ba6d` (PP #107, D18-7 to D18-12). The first copy (29/11) was taken at `d21b58e` (PP #103); section 2 lists what changed since |

Header row, left to right: one legend for both teams, one copy of `outbox_message` and `processed_message`, and the cross-team box (references, PMS columns, copied data). Below it, the Customer Portal frame on the left and the Provider Portal frame on the right.

## 2. How the file is built

The service elements are copied, not redrawn: each keeps its id, text, style and group and is only moved. The CP part keeps its T36 position. The PP services are moved by (6660, 120) as one block, and PP's common tables by (430, 0) to sit next to the legend. A script compares the result with both sources and lists every element that differs other than by the move. It lists only the changes below.

| Change | Where | Why |
|---|---|---|
| Removed: CP title and subtitle, CP common tables; PP title, subtitle and legend | Header | One title, one legend and one copy of the common tables for the squad (#6) |
| Legend: CP's legend, widened to two text columns. The header tags and patterns of both teams (`shard: vn \| th`, `reference data, copied to every shard`, `deleted_at`, `version`, `*_object_key`), the `JSONB` type, and one line on cross-team stubs | Header | Both teams use the same notation (K45); the tags differ because the shard designs differ |
| Common tables: PP's framed copy, with a note that the columns are the same in both teams | Header | Same columns on both sides (conventions section 7, PP HO-M1-03) |
| Cross-team box, new | Header | Sections 4 to 6 of this note, on the canvas |
| Provider Portal frame and label, new; both frames end at the same height | Body | T05 DoD: "marks which subsystem owns each one" |
| Second line of the 10 cross-team stubs: `ref only - Provider Portal` becomes `ref only - PP Account`, `PP Booking` or `PP Catalogue`; `ref only - Customer Portal` becomes `ref only - CP Order`, `CP Identity`, `CP Review` or `CP Premium`. Stub frames: `Provider Portal (Team 17)`, `Customer Portal (Team 18)` | Stubs | Each stub names the service that holds its real table, which is now in the same file (section 4). The prefix is needed because both teams have a Search Service |
| One row `(proposed, waiting for Squad 10)` under `quote_snapshot.room_squad_code`, `customer_order.pms_booking_id`, and the `PARTNER_COLLECTED` value of `payment.mode` | CP order-service | Agreed on #6 for the merged model; PP labels its PMS columns the same way (section 6) |

Every text id is 8 characters long (conventions B6), which closes open point 5 of T36.

**PP part copied again on 30/11.** PP changed its all-services file after the first copy (`d21b58e`). The PP part was copied again from PP `main` at `bb86693` by the same script, and the CP part was left as it was: CP's all-services file has not changed on `main` since `8eda0d3`. Compared with the first copy, only these PP elements differ:

| PP change | Service | PP source |
|---|---|---|
| New tables `listing_replica`, `branch_replica`, `provider_replica`, with a `branch` stub of the Catalogue Service and their lines | PMS Integration | `343ba6d` (PP #107, D18-7 to D18-12) |
| `booking_quote`: new column `source ENUM(CUSTOMER_PORTAL, PMS_PARTNER)`; `membership_tier` becomes `NULL` | Booking | `343ba6d` (PP #107) |
| `pms_forwarded_booking`: `publication_id`, `guest_snapshot`, `check_in`, `check_out`, `quantity`, `adults`, `children`, `total_amount`, `currency` become `NULL` | PMS Integration | `9a8cbd7` (PP #100, D18) |

The PMS Integration Service grew downwards, so both frames now end 968 units lower. The subtitle names the new PP version. Each of PP's seven per-service ERDs on `bb86693` has the same tables as the all-services file. None of these changes touches a cross-team key, so sections 4 to 8 stay the same.

## 3. Subsystems and owners

| Team | Services in the frame | Owners, tasks | Detailed notes |
|---|---|---|---|
| Team 18, Customer Portal | order-, review-, premium-, notification-, search- and identity-service | Dat (T02), Ngoc (T34), Bach (T09), Lam (T25), Quan (T15); overall model Ngoc (T36) | [[technical-documents/sdd/15-cp-data-model\|T36]] and the six service notes |
| Team 17, Provider Portal | Account, Catalogue, Search, Booking (Primary Resource: `reservation`), Rating, Event Notification, PMS Integration | Bach Luong Chi, owner of the drawings and of S2-04 (PP #103); Tran Dinh Hai drew the D18 changes to PMS Integration and Booking (PP #100, #107) | PP vault: `d04-service-data-model/erd-per-service/` field guides 01 to 08 |

Each service keeps its own boundary, colour and database (BE-U03, conventions B7). No table is shared between the teams: the common tables are drawn once because their columns are the same, and every database still owns its own copy.

## 4. Cross-team references

A stub is a grey dashed table outside the boundary of the service that draws it, with only its key row (conventions section 8). Inside one team, a stub says `ref only - <Service>`. Across teams, the second line now names the other team and the service: the real table is drawn in that team's frame of this file.

| Stub | Drawn by | Real table | Key | Contract field | Columns that point at it |
|---|---|---|---|---|---|
| `provider_account` | CP order-service, CP review-service | PP Account Service | `provider_id UUID` | `providerId` | CP `customer_order.provider_id`, `reviewed_provider_replica.provider_id`; `provider_directory.provider_id`, `review.provider_id`, `archived_review.provider_id` |
| `reservation` | CP order-service, CP review-service | PP Booking Service | `booking_id UUID` | `bookingId` | CP `customer_order.booking_id`, `review.booking_id`, `archived_review.booking_id` |
| `booking_quote` | CP order-service | PP Booking Service | `quote_id UUID` | `quoteId` | CP `quote_snapshot.quote_id` |
| `room_listing` | CP order-service | PP Catalogue Service | `room_id UUID` | `roomId` | CP `quote_snapshot.room_id` |
| `customer_order` | PP Booking | CP order-service | `order_id UUID` | `orderId` | PP `reservation.order_id` |
| `customer_account` | PP Booking | CP identity-service | `customer_id UUID` | `customerId` | PP `reservation_guest.customer_id` |
| `review` | PP Rating | CP review-service | `review_id UUID` | `reviewId` | PP `review_snapshot.review_id` |
| `event_favorite` | PP Event Notification | CP premium-service | `favorite_id UUID` | `favoriteId` | PP `event_favorite_schedule.favorite_id` |

Every stub has the name, key column and type of the real table in the other frame. The names PP uses for CP tables were sent on #6 on 29/11 and applied in PP #103.

## 5. Data copied from the other team

T05 DoD: "Data copied from the other subsystem, such as booking snapshots or rating statistics, is marked with its source". The cross-team box lists the same rows on the canvas.

| Copy | Held by | Source (contract) | Kept up to date |
|---|---|---|---|
| `quote_snapshot` | CP order-service | PP-API-06 `Quote`, `rs.booking.quote.response` | Snapshot, never updated |
| `customer_order.stay_snapshot` | CP order-service | PP-API-07 `Booking`, `rs.booking.create.response` | Snapshot |
| `city_replica` | CP premium-service | PP-API-01 cities, REST | Replaced every 24 hours |
| `event_suggestion_replica` | CP premium-service | PP-API-12 `EventSuggestion`, `rs.event.notification` | One row per favorite |
| Search Cache (Redis) | CP search-service | PP-API-01 to PP-API-05 answers | Expiry per key (T25) |
| `reservation_guest` | PP Booking | PP-API-07 `BookingRequest.customer` and `BookingRequest.membership` from CP | Snapshot at booking time |
| `booking_quote.membership_tier`, `booking_quote.membership_valid_until` | PP Booking | PP-API-06 `QuoteRequest.membership` | Snapshot at quote time |
| `event_favorite_schedule` | PP Event Notification | CP-API-05 `EventFavorite`, `rs.event.favorite` | Updated by a resent `ADDED` |
| `rating_stats_result`, `review_snapshot`, `provider_rating_summary` | PP Rating | CP-API-01 to CP-API-03, `rs.rating.*` | Per answered request |
| `rating_summary_snapshot` | PP Search | CP rating summaries, forwarded by PP Rating on `pp.rating.summary-updated` | Refreshed when PP Rating sends a new summary |

In each case the team that publishes the data owns it; the copy is never written back.

## 6. PMS columns, proposed and waiting for Squad 10

Agreed with Team 17 on #6 (29/11). The names come from the booking part of the PMS contract (pms-master PR #6, T66). It was merged on 02/12 as draft 0.1 at the announced fallback time, and Squad 10 has not approved it, so every point is still proposed. Team 17's part 3 of the PMS contract (pms-master PR #11, merged on 02/12 as draft 0.1) uses the same `pmsBookingId` and `squadCode` (section 12). In the drawing, both teams label the PMS booking reference and the squad-code columns `(proposed, waiting for Squad 10)`; CP also labels the value `PARTNER_COLLECTED` of `payment.mode`, as agreed on #6. PP did not label the same value of `reservation.payment_mode`, which #6 did not ask for.

| Item | Customer Portal | Provider Portal | PMS contract |
|---|---|---|---|
| PMS booking reference | `customer_order.pms_booking_id VARCHAR(64) NULL`, `UK` | `reservation.pms_booking_id VARCHAR(64) NULL`, `RF,UK`; `pms_forwarded_booking.pms_booking_id`, `PK` | `pmsBookingId`, at most 64 characters, issued by Booking Relay |
| Squad code | `quote_snapshot.room_squad_code VARCHAR(10)`: the squad that owns the room | `pms_forwarded_booking.partner_squad_code`: the requesting squad. `partner_rating_snapshot.partner_squad_code VARCHAR(10)`: the partner squad whose customers wrote the reviews | `squadCode`, values `SQUAD-<n>`: the payload names the room's squad and the envelope names the requesting squad |
| Payment collected by the partner squad | `payment.mode` value `PARTNER_COLLECTED` | `reservation.payment_mode` value `PARTNER_COLLECTED` | Not in `PaymentMode` of contract 1.0.0 (`SIMULATED`, `DIRECT`, `ESCROW`) |

The two squad-code columns keep different names because they mean different things (#6).

## 7. Trace test

T05 DoD: "trace booking, review and event favorite across both subsystems with no missing identifier, with every field name matching the API contract". Each row follows one message of the contract (Contract 1.0.0, PR #3 of `pps-api-contract`, branch `feature/contract-1.0.0`, merged unchanged into `main` as d290c63 on 1/12; PMS contract draft, pms-master PR #6). It checks that the identifier is stored on both sides, with the snake_case form of its contract name and the same type. Section 8 lists the non-key columns whose names differ from the contract.

### 7.1 Booking

| # | Step and message | Identifier | Customer Portal | Provider Portal | Result |
|---|---|---|---|---|---|
| B1 | Quote, PP-API-06 `Quote` | `quoteId` | `quote_snapshot.quote_id` (`PK,RF`) | `booking_quote.quote_id` (`PK`) | Pass |
| B2 | | `roomId` | `quote_snapshot.room_id` (`RF`) | `booking_quote.room_id` (`FK`), `room_listing.room_id` (`PK`) | Pass |
| B3 | Create, PP-API-07 `BookingRequest` | `orderId` | `customer_order.order_id` (`PK`) | `reservation.order_id` (`RF,UK`) | Pass |
| B4 | | `quoteId` | `customer_order.quote_id` (`FK` to `quote_snapshot`) | `reservation.quote_id` (`FK,UK`) | Pass |
| B5 | | `customer.customerId` | `customer_order.customer_id` (`RF`), `customer_account.customer_id` | `reservation_guest.customer_id` (`RF`) | Pass |
| B6 | Answer, PP-API-07 `Booking` | `bookingId` | `customer_order.booking_id` (`RF,UK`) | `reservation.booking_id` (`PK`) | Pass |
| B7 | | `provider.providerId` | `customer_order.provider_id` (`RF`) | `reservation.provider_id` (`FK`), `provider_account.provider_id` (`PK`) | Pass |
| B8 | | `payment.reference` | `payment.payment_reference` | `reservation.payment_reference` | Pass |
| B9 | Outcome, PP-API-11 `BookingOutcome` | `outcomeId`, `bookingId`, `orderId` | `booking_outcome.outcome_id` (`PK`), `booking_outcome.order_id` (`FK`) | Sent from PP's `outbox_message`; `reservation.booking_id`, `reservation.order_id` | Pass |
| B10 | Partner-squad room, PMS-API-06 and PMS-API-07 (draft) | `squadCode`, `pmsBookingId` | `quote_snapshot.room_squad_code`, `customer_order.pms_booking_id` | `reservation.pms_booking_id`, `pms_forwarded_booking.pms_booking_id`, `partner_squad_code` | Pass, proposed (section 6) |

### 7.2 Review

| # | Step and message | Identifier | Customer Portal | Provider Portal | Result |
|---|---|---|---|---|---|
| R1 | Eligibility, PP-API-10 `EligibilityRequest` and `ReviewEligibility` | `customerId`, `providerId` | `review.customer_id`, `review.provider_id` | `reservation_guest.customer_id`, `reservation.provider_id` | Pass |
| R2 | | `bookings[].bookingId` | `review.booking_id` (`RF`) | `reservation.booking_id` (`PK`) | Pass |
| R3 | Statistics and summaries, CP-API-01 and CP-API-02 | `providerId` | `review.provider_id` (`SK,RF,UK`), `provider_directory.provider_id` | `rating_request.provider_id` (`RF`), `provider_rating_summary.provider_id` (`PK,RF`) | Pass |
| R4 | Reviews, CP-API-03 `ReviewPage` | `items[].reviewId` | `review.review_id` (`PK`) | `review_snapshot.review_id` (`PK,RF`) | Pass |
| R5 | Delete (CP-RATING-S04) | `reviewId` | `archived_review.review_id` keeps the same ID | `review_snapshot.review_id` | Pass: an ID that PP already holds still resolves in CP |

### 7.3 Event favorite

| # | Step and message | Identifier | Customer Portal | Provider Portal | Result |
|---|---|---|---|---|---|
| E1 | Favorite, CP-API-05 `EventFavorite` (`correlationId` = `favoriteId`, key `eventId`) | `favoriteId` | `event_favorite.favorite_id` (`PK`) | `event_favorite_schedule.favorite_id` (`PK,RF`) | Pass |
| E2 | | `event.eventId` | `event_favorite.event_id` (`FK,UK`), `regional_event.event_id` | Inside `event_favorite_schedule.event_snapshot` (`JSONB`) | Pass: PP keeps the event only for display, so the ID stays in the snapshot and is not an `RF` column (conventions section 4) |
| E3 | | `event.city.cityCode`, `startDate`, `endDate`, `favoritedAt`, `searchLink` | `regional_event.city_code`, `start_date`, `end_date`; `event_favorite.favorited_at` | `event_favorite_schedule.city_code`, `start_date`, `end_date`, `favorited_at`, `search_link` | Pass |
| E4 | Suggestion, PP-API-12 `EventSuggestion` | `favoriteId` | `event_suggestion_replica.favorite_id` (`PK,FK`) | `event_suggestion.favorite_id` (`FK,UK`) | Pass |
| E5 | | `providers[].providerId`, `generatedAt` | `event_suggestion_replica.providers` (`JSONB`), `generated_at` | `suggested_provider.provider_id` (`RF`), `event_suggestion.generated_at` | Pass |
| E6 | Withdrawal, CP-API-05 with `action` `REMOVED` (K71) | `favoriteId` | `event_favorite.status` `REMOVED`, `removed_at` | `event_favorite_schedule.favorite_id`: a schedule that is not yet published is deleted; a published one is kept and the message is ignored | Pass. The contract says "`REMOVED`, not yet published: cancel the scheduled publication". On 30/11 PP chose to delete the row, so `status` needs no new value and the ERD does not change (PQ-66, Tran Nhat Minh; PP `17d9f86`, field guide 08 section 3.1). This closes the finding of 29/11 (section 12) |

Result: 21 of 21 rows pass. No identifier is missing, and every identifier has the snake_case form of its contract name and the same type on both sides. On 29/11, E6 was a finding for PP, because PP's model had no state for a favorite withdrawn before publication; PP closed it on 30/11 without changing the ERD.

Checked again against PP `main` at `bb86693` (30/11): the PP changes listed in section 2 do not touch any column in these rows. `booking_quote.quote_id` and `room_id`, `pms_forwarded_booking.pms_booking_id` and `partner_squad_code`, and the whole Event Notification Service are the same as before, so the results do not change.

## 8. Column names that differ from the contract

The conventions require contract names for keys (section 6: "PK: `<entity>_id`, keep the contract field name"; FK and RF use the name of the PK). They do not require them for other columns. These non-key columns of the traced flows have a different name from their contract field. The meaning is the same, so they are listed for the owners and are not failures.

| Team | Column | Contract field | Note |
|---|---|---|---|
| PP | `reservation_guest.phone_e164` | `customer.phone` (E.164) | The suffix states the format |
| PP | `booking_quote.applied_discount` | `Quote.discount` | CP's `quote_snapshot.discount` uses the contract name |
| PP | `review_snapshot.overall_rating`, `reviewed_at` | `items[].overall`, `createdAt` | |
| PP | `suggested_provider.logo_object_key` | `logoUrl` | By design: PP stores the object key and builds the public URL (PP legend) |
| CP | `review.overall_score` | `items[].overall` | Same for `service_score`, `friendliness_score`, `room_score` against `subcategoryScores` |
| CP | `payment.mode`, `payment.status` | `payment.mode`, `payment.status` | Same names. CP's `payment.status` holds the payment lifecycle; CP sends one of the three `PaymentStatus` values |

## 9. Checks

| Check | Result |
|---|---|
| Element-by-element comparison with both sources | CP: 753 of 777 elements copied (24 removed: title, subtitle, common tables). PP (`bb86693`): 1,135 of 1,166 copied (31 removed: title, subtitle, legend). Each team's part is moved by one offset only. Every copied element is identical apart from the move, except the changes in section 2 |
| Plain JSON | `grep -c compressed-json` returns 0 |
| Text ids | All 8 characters long (B6) |
| No id or group clash between the two files | None |
| Cross-team stub text fits in its stub header | Checked for all 10 stubs |
| SVG | Exported with Excalidraw's own `exportScene`, the exporter behind Obsidian's auto-export. Run on `cp-erd-all-services`, it gives the same bytes as the SVG committed for T36 in `cdfc1b2`, so the output matches an Obsidian export. Opening and saving the file in Obsidian with `excalidraw-autoexport: svg` writes the same image again |
| Lines and tables | A script tests every line segment against the 94 table boxes (91 before the PP update of 30/11, plus PP's three new replica tables), including the three that grew by one row: no line crosses a table. T05 adds and moves no line, so every `RF` still ends at its stub and no solid line crosses a boundary (conventions section 10) |

## 10. Design decisions and trade-offs

| Decision | Benefit | Cost |
|---|---|---|
| Cross-team stubs stay and name the service of the real table, instead of being deleted and replaced by lines that run to the real table in the other frame. K46 says "thay stub bằng bảng thật" (replace the stub with the real table); this PR proposes this reading of it, and reviewers can ask for lines instead | Such lines would run 5,000 to 8,000 units across the canvas and cross many tables, against conventions section 3 ("Không đường nào cắt qua bảng"). Cross-team references look the same as references between services of one team, which both teams already draw as stubs (K55, PP's all-services file). The lecturer asked only that "the references are expressed consistently in your diagram" (23/11, 17:19) | A reader follows a stub to the other frame by name, with the cross-team box as the index |
| Copy both all-services files instead of the 14 per-service files | One copy step per team; positions and stubs as each team already reviewed them | When a service ERD changes, its owner updates their team's all-services file first (K55 on the CP side), then T05 copies it again |
| PMS labels only in the squad file on the CP side | Follows the agreement on #6 ("drawn in the merged model") and leaves T02's own ERD unchanged while T66 is a draft | T02's ERD and T36 do not show the label; section 6 lists the items |

## 11. Open points

| # | Point | Owner |
|---|---|---|
| 1 | Closed on 30/11: E6, how PP's Event Notification records a favorite withdrawn before publication. PP deletes the row of a schedule that is not yet published, so no status value is added and the ERD does not change (PQ-66, PP `17d9f86`, field guide 08 section 3.1) | Bach Luong Chi (PP) |
| 2 | PP's PQ-46, PQ-54 and PQ-62 are not drawn (PP #103) and are still open on PP `main` at `bb86693`. When PP approves them and updates its all-services file, T05 copies the PP part again, as it did on 30/11 for D18 | Bach Luong Chi, Dat |
| 3 | PMS items of section 6 stay proposed until Squad 10 approves the booking part of the PMS contract (T66). pms-master PR #6 was merged on 02/12 as draft 0.1 without that approval | Dat (T66) |
| 4 | Non-key name differences of section 8: owners decide whether to rename. No change is needed for the trace test | PP owners, Ngoc (T34) |
| 5 | The same file goes into both team folders of the submission (#33 (T32)) | Dat |

## 12. Cross-check on `main` (Staging)

T05 DoD: "Merged into `main` and cross-checked with the related parts owned by others". #126 was merged on 01/12 as `80baa6c`. On 02/12 the squad file on CP `main` (`2f55647`) was compared with the current version of each source, element by element by id, with the script of section 9.

| # | Compared with | Version checked | Result |
|---|---|---|---|
| 1 | Overall CP ERD, `images/cp-erd-all-services.excalidraw.md` (T36, #37) | CP `main` `2f55647`. The file last changed in `cdfc1b2` (29/11), before the copy | Match. 753 of its 777 elements are in the squad file at the same place; the other 24 are the title, subtitle and common tables removed in section 2. The 26 copied elements that differ are the changes of section 2: the legend, the height of the CP frame, the labels of the two PP stub frames, the six PP stub labels and the three tables that get a PMS row. In those tables, the 21 row stripes below the new row are moved down by one row and are otherwise the same |
| 2 | The six CP service ERDs: T02, T09, T15, T25 (search and notification), T34 | CP `main` `2f55647`. Last changes on 29/11: `bfd4c2b`, `9d630c7`, `8d6e548`, `f0cd6b7`, `2537f7f` | Match. Every table, line and stub of each service ERD is in T36 with the same text; only the per-service titles and legends differ. No open CP pull request changes an ERD |
| 3 | CP data model notes changed after the copy: T02 (note 09), T09 (05), T15 (14), T25 (07) | CP `main` `2f55647`, checked again at `04b26e9` | No new table, column or enum value. The changes are rules (K88, K90, a checkout that is never paid, the order of the K71 outbox) and wording. `payment.failure_code` gets the value `NOT_APPROVED`, but it is a `VARCHAR`, not an enum. At `04b26e9`, T10 section 5 (#190) adds a partial unique index on `premium_purchase.customer_id` while `status` is `CREATED` or `APPROVED`. Like PP's partial index of D18-16 (row 6), the ERD does not draw it: note 05 keeps the key `RF` and names the index in the rule, so T09's ERD, T36 and the squad file do not change |
| 4 | PP all-services ERD, `01-provider-portal-erd-all-services-v02.excalidraw.md` | PP `main` `0119044`. The file last changed in `343ba6d`, which is part of the copied `bb86693` | Match. 1,135 of its 1,166 elements are in the squad file, moved by one offset; the other 31 are PP's title, subtitle and legend. The 8 copied elements that differ are the four CP stub labels, the labels of the three CP stub frames and the note on the common tables (section 2) |
| 5 | PP's seven per-service ERDs | PP `main` `0119044`, unchanged since `bb86693` | Match with PP's all-services file: same tables, columns and keys; only titles, layout and per-service legends differ. The Excalidraw files PP changed after `bb86693` are C4 and sequence diagrams, not ERDs |
| 6 | PP field guides changed after `bb86693`: 03 Catalogue, 04 Search, 05 PMS Integration, 08 Event Notification | PP `80615b2`, `17d9f86`, `46ecadb`, `e8815ff`, `2ffc583`, `33489f1` | No table or column change. The changes are rules on existing columns: 1 to 10 room images (R16); at most one `PENDING_PAYMENT` subscription per provider, by a partial unique index that the ERD does not draw (D18-16); closed-key rows of `pms_forwarded_booking` (D18-14); the `ALL` amenity search; providers search rooms too (CL-04). Field guide 08 answers E6 (below) |
| 7 | Common tables `outbox_message` and `processed_message` | T36 and PP's legend file | Same columns, types and keys on both sides, so one copy is still right |
| 8 | Contract 1.0.0 | `squad-9-room-scanner-api-contract` `main` `d290c63`, no open pull request | Every contract field named in sections 4 to 8 exists with that name: PP-API-06, -07, -10, -11 and -12, CP-API-01 to -03 and CP-API-05 (`favoriteId` as `correlationId`, key `eventId`). `PaymentMode` is still `SIMULATED`, `DIRECT`, `ESCROW` |
| 9 | PMS contract | pms-master `main` `33fcc45` (part 1, search); PR #6 at `9b1248b` (part 2, booking, T66); PR #11 at `c8b51d9` (part 3, Team 17). Checked again on `main` `feeb30d`: both PRs were merged on 02/12 as draft 0.1 (`d72b5fa`, `feeb30d`), without Squad 10's approval, and the fields below did not change | `squadCode` has the pattern `^SQUAD-[0-9]+$` (part 1, used by parts 2 and 3), so `VARCHAR(10)` holds it. `pmsBookingId` is "string, at most 64 characters" in part 2 and the key of PMS-API-13 and PMS-API-14 in part 3, which fill PP's `pms_forwarded_booking`. `PARTNER_COLLECTED` exists only in the PMS contract. The items of section 6 stay proposed |

What the cross-check changed:

| Change | Where | Source |
|---|---|---|
| E6 passes. PP deletes the schedule of a favorite withdrawn before publication, and a resent `ADDED` with new dates recomputes `due_at` and keeps `favorited_at`. PP rejected a `CANCELLED` status, so neither PP's ERD nor the squad file changes. This also answers the SM-13 point of Minh's review of #126 | Sections 7.3 and 11 (open point 1) | PQ-66, decided by Tran Nhat Minh on 30/11; PP `17d9f86`, field guide 08 section 3.1 |
| The PMS sources name part 3 of the PMS contract, and both PMS parts are merged as draft 0.1 but still proposed | Sections 6 and 11 (open point 3) | pms-master PR #6 and PR #11 |
| The partial unique index on `premium_purchase.customer_id` is written in the rule, not as a key, as PP does for D18-16 | Note 05, section 2.2 | Row 3 above, T10 section 5 (#190) |
| Open points 4 and 6 of T02 closed: the identity stub is `customer_account` (T15, #127 merged), and PP's stub of CP's order is `customer_order` on PP `main` (PP #103) | Note 09, section 9 | Rows 1, 2 and 4 above |

The diagram and its SVG do not change. Open points 2 to 5 of section 11 stay open: none of them depends on a part that changed.

## 🔗 Liên kết kiến thức
- [[technical-documents/sdd/04-data-model-conventions|Data model conventions of the squad]]
- [[technical-documents/sdd/15-cp-data-model|Overall CP data model (T36)]]
- [[technical-documents/sdd/09-order-service-data-model|Order service data model (T02)]]
- [[technical-documents/sdd/01-review-service-data-model|Review service data model (T34)]]
- [[technical-documents/sdd/05-premium-service-data-model|Premium service data model (T09)]]
- [[technical-documents/sdd/14-identity-service-data-model|Identity service data model (T15)]]
- [[design-rationales/01-decisions-log|Decisions Log (K24, K45, K46, K55, K71, K81)]]
