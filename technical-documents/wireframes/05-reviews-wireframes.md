---
tags: [wireframes, ux-ui, review-service, milestone-1, pps]
aliases: [Reviews Wireframes, T51]
status: in-review
---
# 🖼️ Reviews — Wireframes (T51)

> [!abstract] Summary
> Low-fidelity wireframes of the review feature (CP SRS 2.6): writing a review, the customer's own reviews with delete, and the reviews block of a provider page. Black and white, primary buttons filled, as in the UI style rationale (Flat Design). Each screen has numbered callouts; the table under each image says which requirement each callout serves and which component of T37 or headless component of T38 it reuses. The endpoints are those of T35 section 5 (K58).

**Navigation:** ⬆ [[technical-documents/wireframes/00-index|Wireframes]] · Issue: cps-customer-portal-master#52 · Components: [[technical-documents/c4/05-component-review-components|Review Components (T37)]], [[technical-documents/c4/06-component-headless-components|Headless Components (T38)]]

## Contents
1. Write a review
2. My reviews and deleting a review
3. Reviews of a provider
4. Walk-through of the feature
5. Open points

## 1. Write a review

![Write a review](images/T51-wireframe-1-review-form.png)

Page: review form page (T37 Page). Component: Review Form, with useReviewEligibility, useReviewForm and Review Submission API.

| # | What it shows | Requirement | Reuses |
|---|---|---|---|
| 1 | Opened from the Not Reviewed group of My bookings; the form opens only when `GET /api/review/eligibility?providerId=` confirms a stay that has started. The name is the profile's display name, saved with the review | CP-RATING-S01, CP-BOOK-S02; N6 | Security guards the page |
| 2 | Overall 1 to 5, entered on its own, no preset options | CP-RATING-S02 | Star Rating (T38), larger template |
| 3 | The two options of the star group that matches each subcategory score; zero to two chosen. Options from `GET /api/review/preset-options` | CP-RATING-M01, M02 | Option Picker with Option Chip (T38) |
| 4 | Comment with a live word count, at most 1,000 words; review-service checks again. Submit sends `POST /api/review/reviews` | CP-RATING-S03 | Reusable text area |
| 5 | Before the first day of the stay: the form is closed and shows the date it opens | CP-RATING-S01 evidence: pre-stay creation is rejected | |
| 6 | A score moved to another star group clears the options of the old group | CP-RATING-M02 | Option Picker |
| 7 | With two options chosen, a third click is refused | CP-RATING-M02 | Option Picker (limit 2) |
| 8 | Typing stops at the word limit | CP-RATING-S03 | |
| 9 | The eligibility check is running or PP does not answer: nothing is saved and the text is kept | CP-RATING-S01 | Status View (T38) |

## 2. My reviews and deleting a review

![My reviews](images/T51-wireframe-2-my-reviews.png)

Page: My Reviews page. Components: My Review List, My Review Card, useMyReviews, My Review API.

| # | What it shows | Requirement | Reuses |
|---|---|---|---|
| 1 | Edit opens the form of section 1 with the saved values; Save sends `PUT /api/review/reviews/{reviewId}` | CP-RATING-S02 | Review Form |
| 2 | The customer's reviews, newest first, from `GET /api/review/reviews/me`; review-service finds them through `customer_review` and reads only the shards that hold them | CP-RATING-S02, U02 | Headless List with the My Review Card template (T38) |
| 3 | Delete asks first. `DELETE /api/review/reviews/{reviewId}` moves the review to `archived_review` in the same shard, so it leaves the lists and the statistics | CP-RATING-S04 | Confirm dialog from Reusable |
| 4 | The list cannot load: error with Try again, which calls the reload of the list | All | Status View, reload of Headless List (T38) |

## 3. Reviews of a provider

![Reviews of a provider](images/T51-wireframe-3-provider-reviews.png)

Page: provider page (T50 draws the whole page; this is its reviews block). Components: Provider Review List, Rating Statistics, Review Card, useProviderReviews, Provider Review API. The block is public: guests see it without signing in (T26 section 2.2).

| # | What it shows | Requirement | Reuses |
|---|---|---|---|
| 1 | Overall average and the count of each score, from `GET /api/review/providers/{providerId}/rating-statistics`; the same numbers as CP-API-01, cached 5 minutes | CP-RATING-M03 | Rating Statistics; Star Rating in display mode |
| 2 | Average of each subcategory and how many reviews rated it | CP-RATING-M01, M03 | Rating Statistics |
| 3 | Percentage of each preset option within its star group | CP-RATING-M02, M03 | Rating Statistics |
| 4 | Reviews newest first from `GET /api/review/providers/{providerId}/reviews`, with the name saved with the review | CP-RATING-M03; N6 | Headless List with the Review Card template; Star Rating |
| 5 | More reviews with the cursor of the last page | CP-RATING-M03 | Headless List |
| 6 | A provider with no reviews: counts of 0 and no averages, as the contract says | CP-RATING-M03 | Status View |

## 4. Walk-through of the feature

Linh stays at Sunrise Residence Riverside from 24 to 27 December 2026.

1. On 23 December Linh opens the review from My bookings. The form is closed and says it opens on 24 December (section 1, callout 5). CP-RATING-S01.
2. On 25 December the booking is in the Not Reviewed group (CP-BOOK-S02). The eligibility check passes and the form opens (callout 1).
3. Linh gives Overall 5 (callout 2) and Service 5, then picks "The food is delicious" (callout 3). Lowering Service to 3 clears that choice (callout 6). With Service back at 5, Linh writes a comment (callout 4) and submits. review-service writes the review in the provider's shard and publishes `cp.review.created`, so the booking moves from Not Reviewed to Past (T34, T02).
4. The provider page now counts Linh's review in its statistics and lists it first (section 3, callouts 1 and 4). PP asking for the same provider over Kafka gets the same numbers (CP-RATING-U01).
5. On 14 January Linh edits the review from My reviews (section 2, callout 1).
6. Later Linh deletes it (callout 3). It moves to the archive, leaves the provider's list and statistics, and `cp.review.archived` returns the booking to Not Reviewed.

Every step uses only the screens above and the endpoints of T35 section 5.

## 5. Open points

| # | Point | Owner |
|---|---|---|
| 1 | The provider page around the reviews block is T50's; the block here should match it when T50 is drawn | Lam (T50), Ngoc |
| 2 | Mobile layouts are not drawn; the blocks stack in one column (CP-SEARCH-M03 asks for a responsive search interface only) | Ngoc |

## 🔗 Liên kết kiến thức
- [[design-rationales/frontend-design-rationales/01-ui-styles-rationale|UI style rationale]]
- [[technical-documents/c4/05-component-review-components|Review Components (T37)]]
- [[technical-documents/c4/06-component-headless-components|Headless Components (T38)]]
- [[technical-documents/sdd/02-review-service-container|Review service container (T35), endpoints]]
- [[technical-documents/sdd/01-review-service-data-model|Review service data model (T34)]]
