---
tags: [c4, component, frontend, review, milestone-1, pps]
aliases: [Review Components, T37]
status: draft
---
# 🧩 Component Diagram: Review Components (Headless) (T37)

> [!abstract] Summary
> Frontend component diagram of the business-domain component chosen at kickoff (ARCH-D03): the customer reviews of a provider (CP SRS 2.6). `Review Components [Container]` is split into three sub-features, each with its own UI, hook and API component: Provider Reviews, My Reviews and Write Review. Following the lecturer's Headless Table example (W3, pages 16 to 18), Provider Review List and My Review List share one headless list and pass it their own loader and card template; Review Form passes its star and option templates to the headless Star Rating and Option Picker. The headless components are drawn in T38.

**Navigation:** ⬆ [[technical-documents/c4/00-index|C4 Architecture]] · Issue: cps-customer-portal-master#38 · Container diagram: T17 (#18) · Headless diagram: [[technical-documents/c4/06-component-headless-components|T38]] (#39) · Endpoints: [[technical-documents/sdd/02-review-service-container|T35]] section 5 · Session handling: [[design-rationales/frontend-design-rationales/02-session-token-in-httponly-cookie|F1 (accepted, K68)]]

![[technical-documents/c4/05-component-review-components.excalidraw]]

## A4 views

The full diagram is too dense for an A4 page. These views stay at the same level and keep its names, boundaries and labels, as the lecturer allowed in the email answer to Team 17 on 30/11/2026 (PP note CL-03). Together they show all 33 arrows; an arrow can appear in more than one view. A box without a description is described on the full diagram. When a box or an arrow of the full diagram changes, the same change goes into every view that shows it.

| View | Boxes | Arrows | File |
|---|---|---|---|
| View 0: Overview | 14 | 18 | [[technical-documents/c4/05-review-components-view-0-overview.excalidraw\|Excalidraw]] ([SVG](05-review-components-view-0-overview.excalidraw.svg)) |
| View 1: Provider Reviews | 11 | 12 | [[technical-documents/c4/05-review-components-view-1-provider-reviews.excalidraw\|Excalidraw]] ([SVG](05-review-components-view-1-provider-reviews.excalidraw.svg)) |
| View 2: My Reviews | 12 | 12 | [[technical-documents/c4/05-review-components-view-2-my-reviews.excalidraw\|Excalidraw]] ([SVG](05-review-components-view-2-my-reviews.excalidraw.svg)) |
| View 3: Write Review | 12 | 12 | [[technical-documents/c4/05-review-components-view-3-write-review.excalidraw\|Excalidraw]] ([SVG](05-review-components-view-3-write-review.excalidraw.svg)) |

## Contents
1. Spec
2. Endpoints per sub-feature
3. Feature workflows (test)
4. Design justification
5. State Management holds the session, not review data
6. Error handling
7. Security in the frontend
8. Open points
9. Consistency check

## 1. Spec

Title and level: Component Diagram: Review Components (Headless)
Boundaries, outer to inner: `Frontend [Software System]`, `Review Components [Container]`, `Review Module [Component Group]`

| Name | Label | Description | Position | Requirements |
|---|---|---|---|---|
| Provider Review List | `[Component: React]` | Shows the provider's reviews, newest first, through the headless list | Provider Reviews group, top middle | CP-RATING-M03; CP SRS 1 ("read provider ratings and reviews") |
| Rating Statistics | `[Component: React]` | Shows the averages, rating counts and preset option percentages | Provider Reviews group, top left | CP-RATING-M03 |
| Review Card | `[Component: React]` | Item template: one public review with its scores and comment | Provider Reviews group, top right | CP-RATING-M03 |
| useProviderReviews | `[Component: React]` | Loads the statistics and gives the loader of the provider's reviews | Provider Reviews group, middle | CP-RATING-M03 |
| Provider Review API | `[Component: React]` | Calls the statistics and provider reviews endpoints | Provider Reviews group, bottom | CP-RATING-M03 |
| My Review List | `[Component: React]` | Shows the customer's reviews through the headless list | My Reviews group, top left | CP-RATING-S02, S04 |
| My Review Card | `[Component: React]` | Item template: one own review with Edit and Delete | My Reviews group, top right | CP-RATING-S02, S04 |
| useMyReviews | `[Component: React]` | Gives the loader of the customer's reviews and deletes a review | My Reviews group, middle | CP-RATING-S02, S04 |
| My Review API | `[Component: React]` | Calls the my reviews and delete endpoints | My Reviews group, bottom | CP-RATING-S02, S04 |
| Review Form | `[Component: React]` | Stars, preset options and comment of one review; creates or edits it | Write Review group, top | CP-RATING-S01, S02, S03, M01, M02 |
| useReviewEligibility | `[Component: React]` | Checks that the customer is signed in and may review this provider | Write Review group, middle left | CP-RATING-S01 |
| useReviewForm | `[Component: React]` | Holds and validates the form, saves the review | Write Review group, middle right | CP-RATING-S02, S03, M01, M02 |
| Review Submission API | `[Component: React]` | Calls the eligibility, preset options, create and edit endpoints | Write Review group, bottom | CP-RATING-S01, S02, M02 |
| Page | `[Container: React]` | Pages of the application: provider page, Bookings page (Not Reviewed), review form page and My Reviews page | Top | All; CP-BOOK-S02 for the Bookings entry |
| Headless Components | `[Container: React]` | Shared logic and templates with no business concepts: Headless List, Star Rating, Option Picker, Status View | Right, top | CP-RATING-M01, M02, FE-U01 |
| Reusable | `[Container: React]` | Atomic UI elements used by components of pages | Left, level with the UI row | All |
| Security | `[Container: React]` | Tells whether a customer is signed in and guards the review form and My Reviews pages | Right, middle | CP-RATING-S01, S02, S04 |
| State Management | `[Container: Redux]` | Holds the signed-in session for the whole frontend; holds no review data | Right, below Security | CP-RATING-S01, S02, S04 |
| URL Config | `[Container: React]` | Global Configuration of Backend URL | Bottom right | All |
| HttpUtil | `[Container: Axios]` | Send REST requests and store responses from the backend; turns HTTP errors into one error shape | Bottom | All |
| Backend | `[Software System]` | Customer Portal microservices behind the API Gateway | Bottom, outside Frontend | All |

| From | To | Label with [protocol] | Requirements |
|---|---|---|---|
| Page | Provider Review List | Renders Provider Review List | M03 |
| Page | My Review List | Renders My Review List | S02, S04 |
| Page | Review Form | Renders Review Form for a provider, a booking or a review to edit | S01, S02; CP-BOOK-S02 |
| Provider Review List | Rating Statistics | Includes and passes the statistics | M03 |
| Provider Review List | Review Card | Uses as the item template | M03 |
| My Review List | My Review Card | Uses as the item template | S02, S04 |
| Provider Review List | Headless Components | Passes the review loader and the Review Card template | M03, FE-U01 |
| My Review List | Headless Components | Passes the my reviews loader and the My Review Card template | S02, FE-U01 |
| Review Form | Headless Components | Passes the star and option templates, options, limits, loading state | M01, M02 |
| Headless Components | Review Card | Renders each item with this template | M03 |
| Headless Components | My Review Card | Renders each item with this template | S02, S04 |
| Rating Statistics, Review Card, My Review Card, Review Form | Reusable | Uses atomic UI elements | All |
| Provider Review List | useProviderReviews | Gets the statistics and the review loader | M03 |
| My Review List | useMyReviews | Gets the review loader, deletes a review | S02, S04 |
| Review Form | useReviewEligibility | Asks whether to show the form | S01 |
| Review Form | useReviewForm | Submits the review | S02, S03, M01, M02 |
| useProviderReviews | Provider Review API | Gets the provider's statistics and reviews | M03 |
| useMyReviews | My Review API | Lists and deletes the customer's reviews | S02, S04 |
| useReviewEligibility | Review Submission API | Checks eligibility | S01 |
| useReviewForm | Review Submission API | Gets preset options, saves the review | S02, M02 |
| useMyReviews, useReviewEligibility | Security | Checks that the customer is signed in | S01, S02, S04 |
| Security | State Management | Reads the signed-in session | S01, S02, S04 |
| Each API component | HttpUtil | Sends REST requests | All |
| Each API component | URL Config | Reads backend URL | All |
| HttpUtil | Backend | Make API Calls [REST over HTTPS, JSON] | All |

Legend: Component, neighbouring Container and Software System boxes; solid frame for a boundary, dashed frame for a group; each group is one sub-feature. Arrows without a protocol are in-process: React props between UI components and to Headless Components, function calls elsewhere (the team rule in `c4-rules/03` section 3 writes no protocol on in-process arrows, so the legend states it once).

No arrow starts or ends at a group. An arrow from `Review Module` would mean that every component has the relationship (lecturer's legend rule), but hooks and API components have no UI. Each arrow starts at the components that really have the relationship (`c4-rules/02` section 2.4).

UI to UI: Provider Review List includes Rating Statistics and passes it the statistics, and uses Review Card as the item template of the headless list; My Review List does the same with My Review Card. The two cards differ (a public review, and an own review with Edit and Delete), so each stays in its own sub-feature and the sub-features remain independent.

Headless placement: the lecturer's slide 17 keeps headless elements inside the `Reusable` container. CP draws them as a separate `Headless Components [Container]` because the team's frontend container template does (`c4-rules/02` section 2.3, T17); the relationships are the same.

Layout: Write Review is the right-most group so that Review Form reaches Headless Components without crossing another sub-feature. The legend sits below the drawing to keep the exported image narrow.

## 2. Endpoints per sub-feature

The eight endpoints are the official list in T35 section 5 (K58). The gateway routes `/api/review/**` to review-service. Each endpoint belongs to exactly one API component.

| API component | Method and path | Requirement |
|---|---|---|
| Provider Review API | `GET /api/review/providers/{providerId}/rating-statistics` | CP-RATING-M03 |
| Provider Review API | `GET /api/review/providers/{providerId}/reviews` | CP-RATING-M03; CP SRS 1 |
| Review Submission API | `GET /api/review/eligibility?providerId=` | CP-RATING-S01 |
| Review Submission API | `GET /api/review/preset-options` | CP-RATING-M02 |
| Review Submission API | `POST /api/review/reviews` | CP-RATING-S01, S02, S03, M01, M02 |
| Review Submission API | `PUT /api/review/reviews/{reviewId}` | CP-RATING-S02 |
| My Review API | `GET /api/review/reviews/me` | CP-RATING-S02 |
| My Review API | `DELETE /api/review/reviews/{reviewId}` | CP-RATING-S04 |

## 3. Feature workflows (test)

**Read a provider's reviews** (CP-RATING-M03):

1. The customer opens the provider page. **Page** renders **Provider Review List**.
2. **useProviderReviews** loads the statistics through **Provider Review API** and gives the list a loader for the reviews. The list passes the statistics to **Rating Statistics**.
3. The list passes the loader and the **Review Card** template to the headless list in **Headless Components**, which calls the loader and renders one Review Card per review (T38).

**Write a review** (CP-RATING-S01 to S03, M01, M02):

1. The customer starts from the provider page or from a booking in the **Not Reviewed** group of the Bookings page (CP-BOOK-S02). **Page** renders **Review Form** for that provider.
2. **useReviewEligibility** asks **Security** whether the customer is signed in (Security reads the session held in **State Management**), then asks **Review Submission API** for eligibility (`GET /eligibility`). The form shows "Write a review" only when the customer is eligible.
3. **useReviewForm** gets the 18 preset options (`GET /preset-options`). For each subcategory, **useReviewForm** keeps only the two preset options of the star group of its score (1–2, 3 or 4–5), so the rule of CP-RATING-M02 stays in this module. **Review Form** passes its star and option templates, these options and the limit 2 to **Headless Components** (Star Rating, Option Picker).
4. The customer enters the Overall score, optional subcategory scores, preset options and comment, then submits. **useReviewForm** validates the form: Overall 1 to 5 is required, each option matches the star group of its subcategory, at most two options per subcategory, comment up to 1,000 words.
5. **Review Submission API** reads the base URL from **URL Config** and sends `POST /api/review/reviews` through **HttpUtil** to **Backend** [REST over HTTPS, JSON].
6. Backend side: API Gateway, review-service, eligibility from PP through `rs.booking.eligibility.request` (T35, T27). Not drawn here.

**Edit or delete an own review** (CP-RATING-S02, S04): **My Review List** passes its loader and **My Review Card** to the headless list. The headless list gives each card its item and a `reload` function. Delete calls `useMyReviews`, which sends `DELETE`; the card then calls `reload` to refresh the list. Edit opens the edit route with the selected review; **Page** renders **Review Form** with it, and **useReviewForm** saves with `PUT`. The backend has no `GET /reviews/{reviewId}`, so the review travels in the route state: if the customer reloads the edit page, the state is gone and the page returns to My Reviews. K69 accepts this limitation for M1 and adds `GET /api/review/reviews/{reviewId}` at M2 (open point 5).

## 4. Design justification

### SOLID

| Principle | Where it shows |
|---|---|
| Single Responsibility | UI components render and raise events; hooks hold state and rules; API components only call HTTP. Writing a review is split into two hooks with one reason to change each: `useReviewEligibility` changes when the eligibility rule or PP's answer changes (S01), `useReviewForm` when the form rules change (S02, S03, M01, M02). Rating Statistics and the two cards only display what they are given |
| Open/Closed | Preset options come from `GET /preset-options` and the form renders that list, so a new option needs no code change. A new list of reviews (for example on an admin page) is a new loader and card passed to the same headless list |
| Liskov Substitution | Weak in React, which has no inheritance: any card that follows the item props of the headless list can replace another, which is how Review Card and My Review Card share it |
| Interface Segregation | Three small API components instead of one: each hook depends only on the calls it uses |
| Dependency Inversion | Two places. (1) The headless list declares that it needs a loader and an item template, and each list passes its own, so the shared component never imports a business service or card (the lecturer's `loadItemApi` and `CardComponent`). (2) The hooks ask Security, an abstraction of the session, instead of reading where the session is kept. Hooks importing their API component is plain layering with a facade, not dependency inversion |

### Coupling and cohesion

| Where | Level | Reason |
|---|---|---|
| Between the three sub-features | No interaction | Only Page composes them; each list has its own card |
| Provider Review List to Rating Statistics and Review Card | Data coupling | Statistics and review items are passed as props |
| Review Module to Headless Components | Data coupling | Loaders, templates, options and limits are passed in |
| API components to HttpUtil and URL Config | Data coupling | |
| Page to Review Form | Control coupling, mild (accepted) | Passing a review or not decides whether the form edits or creates, so the parameter acts as a flag. Accepted to keep one form for both (DRY): `useReviewForm` sends `PUT` when the review has a `reviewId` and `POST` otherwise, and the UI only changes the button text |
| Security to State Management | Common coupling (accepted, contained) | The signed-in session is one global structure. Only Security reads it in this diagram. Outside this diagram, Auth Components save it at sign-in and Profile Components update the display name and clear it at sign-out (T17), so no review component depends on its shape |
| Inside each chain | Sequential cohesion | The output of the UI is the input of the hook, and the output of the hook is the input of the API component |
| Write Review (two hooks, one API component) | Sequential and procedural cohesion | Eligibility opens the form and the form saves the review: the steps of one task |
| Provider Reviews | Communicational cohesion | All its parts work on the review data of one `providerId` |
| Review Module seen from outside | Encapsulation | The module exports only its three page-level UI components; hooks, cards and API components stay internal (modularized style) |
| Headless Components and Reusable (containers) | Logical cohesion (lecturer's template) | Grouped as "shared, no business concept"; each headless pair inside is functionally cohesive (T38) |

### Design patterns (K41)

| Pattern | Where | Course source |
|---|---|---|
| Layered UI, hook and service (separation of concerns) | Each chain | W3 Frontend Architecture Styles |
| Headless component (Bridge, Template Method) | The two lists pass a loader and a card to the headless list; Review Form passes templates to Star Rating and Option Picker | W3 Frontend Architecture Styles, pages 15 to 18 (Headless Table, User Card) |
| Container and presentational components | Provider Review List gets the data; Rating Statistics and the cards only display it | W3 (Product Table and Product Card) |
| Facade | Each API component hides HttpUtil, URL Config and the endpoint paths; Security hides where the session is kept | W5 Facade |
| MVVM (hook as view model) | The four hooks | W3 Headless Component |

### Course and test requirements

| Requirement | Source | Where it is met |
|---|---|---|
| FE-U01: headless for two common UI elements and two business components that share templates or actions | Common Requirements | Star Rating and Option Picker (common elements); Provider Review List and My Review List share the headless list with their own cards |
| Mandatory UI to UI relationship in a component diagram | Lab Test 1 | Provider Review List to Rating Statistics and Review Card; My Review List to My Review Card |
| Modularize the state management in a module whenever state management is used | Lab Test 2 rubric, Specialized Architecture, Good (frontend) | Review state lives in the module's hooks; only the session is global |
| Headless UI design for one view component and one small UI component, such as a button or a text field | Lab Test 2 rubric, Specialized Architecture, Excellent (frontend) | Headless List (view component) and Star Rating (small UI component), drawn in T38 |

## 5. State Management holds the session, not review data

The lecturer's template links feature hooks to `State Management` when they share state (W3, `Product Card Hook` adds to the cart). Here `State Management` holds only the signed-in session, which the whole frontend shares, and Security reads it. Review data is deliberately kept out of it:

- No review data is shared between screens. Each sub-feature loads what it shows when its page opens, and the edit path passes the review as a parameter.
- Review data in the store would add common coupling between Write Review and My Reviews: two modules changing one global structure, so a change in one can break the other.
- A store entry with nothing to share goes against YAGNI and KISS.

`State Management` is still common coupling for the session: one global structure that several features read. The design accepts it, because the whole frontend needs the same signed-in customer, and contains it: only Auth Components (sign-in) and Profile Components (display name, sign-out) write it, both outside this diagram (T17); Security is the only reader here, and the review hooks reach the session only through Security. How the session survives a reload belongs to the frontend container diagram (T17), so this diagram does not draw a storage box.

## 6. Error handling

The headless list shows the loading and error states of both review lists through its Status View, and Review Form passes the loading state of the eligibility check to Status View (T38). HttpUtil turns HTTP errors into one error shape, so a failed eligibility check, an expired session (401) or a rejected review (400, 409) reaches the hook in the same form, and the UI shows a message instead of breaking.

## 7. Security in the frontend

The backend creates the token and makes every security decision. identity-service issues the JWE after login (CP-LOGIN-M01) and revokes it on logout or expiry (M03). The API Gateway checks the JWE and its revocation first, and the Security Filter of review-service checks it again (T35 section 6, O2, K32). review-service checks that a review belongs to the caller, and PP decides eligibility (PP-API-10). The frontend never creates, decrypts or checks a token; its checks only shape what the customer sees.

| Check | Where | How |
|---|---|---|
| Only a signed-in customer writes, edits, lists or deletes reviews | `useReviewEligibility` and `useMyReviews` ask **Security**; the backend enforces it | A guest sees "Sign in to write a review" and the form never calls the eligibility endpoint. A call without a valid token is rejected by the gateway. Statistics and the provider's reviews are public, so `useProviderReviews` does not ask Security |
| Pages of the customer are guarded | Browser Router asks Security | Drawn on the frontend container diagram (T17), not repeated here |
| A customer edits or deletes only their own reviews | review-service | My Review Card shows Edit and Delete only on the customer's own reviews, but review-service checks ownership from the token's `accountId`; hiding a button is not a security control |
| Review comments cannot run scripts (XSS) | Review Card, My Review Card | Comments (up to 1,000 words, written by customers) are rendered as React text, never as HTML |
| Where the browser keeps the token | F1, accepted in K68 | identity-service sets the tokens as `HttpOnly`, `Secure`, `SameSite=Strict` cookies, so no page script can read them, and the gateway checks a CSRF token on `POST`, `PUT` and `DELETE`. HttpUtil sends requests with credentials and never reads a token; its description in the drawing says the browser adds the session cookie |

The JWE is encrypted with a key only the backend holds, so the frontend cannot read its claims. The customer's id, role and display name come from the login response, or from `GET /api/identity/me` after a reload (T17), and are kept in State Management.

Why the hooks ask Security instead of reading State Management: Security is a facade over the signed-in session. If the session data moves, only Security changes; the review hooks do not (dependency inversion, low coupling).

## 8. Open points

| # | Point | Owner | Status |
|---|---|---|---|
| 1 | Container names and libraries must match T17 (`Review Components`, `Headless Components`, `HttpUtil [Container: Axios]`, `State Management [Container: Redux]`, `Security [Container: React]`) | Quân (T17) | Closed (T17): the same names on [[technical-documents/c4/02-container-frontend\|the frontend container diagram]] |
| 2 | T17 shows which two common UI elements and which two business components use headless components (FE-U01); this diagram proposes Star Rating and Option Picker, and Provider Review List and My Review List | Quân (T17) | Closed (T17 section 3 takes this pair) |
| 3 | The internals of Headless Components (Headless List, Star Rating, Option Picker, Status View) are drawn in [[technical-documents/c4/06-component-headless-components\|T38]] | Ngoc (T38) | Closed (T38, #99) |
| 4 | Where the browser keeps the token: [[design-rationales/frontend-design-rationales/02-session-token-in-httponly-cookie\|F1]] (HttpOnly cookies, CSRF check at the gateway), accepted on 26/11 (K68). HttpUtil's description now says the browser adds the session cookie | Quân (T16, T17), Lam (T26) | Closed (K68) |
| 5 | Edit after a reload: the backend has no `GET /reviews/{reviewId}`, so a reload of the edit page returns to My Reviews. K69 keeps the eight endpoints of T35 section 5 for M1, so this is a known limitation, and adds `GET /api/review/reviews/{reviewId}` to T35 at M2 | Ngoc (T35, T37) | Closed (K69) |

## 9. Consistency check

| Check | Result |
|---|---|
| Endpoints match T35 section 5 (K58) | Yes, all eight, each in one API component |
| UI never calls an API component or the backend | Yes; the lists pass loaders they get from their own hooks |
| Headless Components receive loaders, templates and values, never call a business hook or API | Yes |
| The headless list renders the cards it is given; matches T38's arrow Headless List → Review Components (U1) | Yes |
| Neighbours keep their Container label and show no internals (ARCH-D04) | Yes |
| Every arrow holds for every element it connects (no group arrow) | Yes |
| Lab Test mandatory relationship UI Component to UI Component | Yes, three |
| Arrow names reuse the container diagram labels (`Make API Calls`, `Sends REST requests`, `Reads backend URL`) | Yes, rechecked with T17 |
| Security and State Management names follow the lecturer's frontend template | Yes, as on T17 |
| Requirement codes are in this note, not on the drawing (`c4-rules/02` section 3) | Yes |

## 🔗 Liên kết kiến thức
- [[technical-documents/c4/00-index|C4 Architecture]]
- [[technical-documents/c4/06-component-headless-components|Headless Components (T38)]]
- [[technical-documents/sdd/02-review-service-container|Review Service Container (T35)]]
- [[technical-documents/sdd/01-review-service-data-model|Review Service Data Model (T34)]]
- [[c4-rules/02-c4-level-rules|C4 Level Rules]]
- [[c4-rules/03-excalidraw-c4-drawing|Excalidraw C4 Drawing]]
- [[design-rationales/frontend-design-rationales/02-session-token-in-httponly-cookie|Session Token in an HttpOnly Cookie (F1)]]
- [[design-rationales/architecture-design-rationales/01-cp-architecture-levels-and-stack|CP Architecture Levels and Stack (D2 headless)]]
