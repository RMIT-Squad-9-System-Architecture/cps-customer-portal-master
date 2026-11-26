---
tags: [c4, component, frontend, review, milestone-1, pps]
aliases: [Review Components, T37]
status: draft
---
# 🧩 Component Diagram: Review Components (Headless) (T37)

> [!abstract] Summary
> Frontend component diagram of the business-domain component chosen at kickoff (ARCH-D03): the customer reviews of a provider (CP SRS 2.6). `Review Components [Container]` is split into three sub-features, each with its own UI, hook and API component: Provider Reviews, Write Review and My Reviews. The shared, business-free logic (star rating, option picker, remote data) lives in `Headless Components`, drawn in T38.

**Navigation:** ⬆ [[technical-documents/c4/00-index|C4 Architecture]] · Issue: cps-customer-portal-master#38 · Container diagram: T17 (#18) · Headless diagram: T38 (#39) · Endpoints: [[technical-documents/sdd/02-review-service-container|T35]] section 5

![[technical-documents/c4/05-component-review-components.excalidraw]]

## Contents
1. Spec
2. Endpoints per sub-feature
3. Feature workflow (test)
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
| Rating Statistics | `[Component: React]` | Shows Overall and subcategory averages, rating counts and preset option percentages; display only, its data comes from Provider Review List | Provider Reviews group, top | CP-RATING-M03 |
| Provider Review List | `[Component: React]` | Shows the provider's reviews, newest first | Provider Reviews group, top | CP SRS 2.4 provider page |
| useProviderReviews | `[Component: React]` | Loads the statistics and reviews of one provider | Provider Reviews group, middle | CP-RATING-M03 |
| Provider Review API | `[Component: React]` | Calls the rating-statistics and provider reviews endpoints | Provider Reviews group, bottom | CP-RATING-M03 |
| Review Form | `[Component: React]` | Stars for Overall, Service, Friendliness and Room, preset options and comment; creates or edits a review | Write Review group, top | CP-RATING-S01, S02, S03, M01, M02 |
| useReviewEligibility | `[Component: React]` | Checks that the customer is signed in and may review this provider | Write Review group, middle left | CP-RATING-S01 |
| useReviewForm | `[Component: React]` | Holds and validates the form, saves the review | Write Review group, middle right | CP-RATING-S02, S03, M01, M02 |
| Review Submission API | `[Component: React]` | Calls the eligibility, preset options, create and edit endpoints | Write Review group, bottom | CP-RATING-S01, S02, M02 |
| My Review List | `[Component: React]` | Lists the customer's reviews with Edit and Delete | My Reviews group, top | CP-RATING-S02, S04 |
| useMyReviews | `[Component: React]` | Loads and deletes the customer's reviews | My Reviews group, middle | CP-RATING-S02, S04 |
| My Review API | `[Component: React]` | Calls the my reviews and delete endpoints | My Reviews group, bottom | CP-RATING-S02, S04 |
| Page | `[Container: React]` | Pages of the application: provider page, review form page and My Reviews page | Above the boundary | All |
| Headless Components | `[Container: React]` | Shared logic and templates with no business concepts: Star Rating, Option Picker, Remote Data with loading and error views | Right of the boundary | CP-RATING-M01, M02 |
| Reusable | `[Container: React]` | Atomic UI elements used by components of pages | Left of the boundary, level with the UI row | All |
| URL Config | `[Container: React]` | Global Configuration of Backend URL | Below the boundary | All |
| HttpUtil | `[Container: Axios]` | Send REST requests and store responses from the backend; turns HTTP errors into one error shape; the browser adds the HttpOnly session cookie | Below the boundary | All |
| Security | `[Container: React]` | Tells whether a customer is signed in and guards the review form and My Reviews pages | Right of the boundary, below Headless Components | CP-RATING-S01, S02, S04 |
| State Management | `[Container: Redux]` | Holds the signed-in session for the whole frontend; holds no review data | Right of the boundary, below Security | CP-RATING-S01, S02, S04 |
| Session Storage | `[Container: Session Storage]` | Keeps the signed-in customer's id, role and display name for the tab; holds no token | Bottom right | CP-RATING-S01, S02, S04 |
| Backend | `[Software System]` | Customer Portal microservices behind the API Gateway | Bottom, outside Frontend | All |

| From | To | Label with [protocol] | Requirements |
|---|---|---|---|
| Page | Provider Review List | Renders Provider Review List | SRS 2.4 |
| Page | Review Form | Renders Review Form for a provider or a review to edit | S01, S02 |
| Page | My Review List | Renders My Review List | S02, S04 |
| Provider Review List | Rating Statistics | Includes Rating Statistics and passes the provider's statistics | M03 |
| Provider Review List | useProviderReviews | Loads the statistics and reviews | M03, SRS 2.4 |
| Review Form | useReviewEligibility | Asks whether to show the form | S01 |
| Review Form | useReviewForm | Submits the review | S02, S03, M01, M02 |
| My Review List | useMyReviews | Deletes a review | S04 |
| useProviderReviews | Provider Review API | Gets the provider's statistics and reviews | M03 |
| useReviewEligibility | Review Submission API | Checks eligibility | S01 |
| useReviewForm | Review Submission API | Gets preset options, saves the review | S02, M02 |
| useMyReviews | My Review API | Lists and deletes the customer's reviews | S02, S04 |
| Each API component | URL Config | Reads backend URL | All |
| Each API component | HttpUtil | Sends REST requests | All |
| Review Form | Headless Components | Passes the star and option templates | M01, M02 |
| useProviderReviews, useReviewEligibility, useReviewForm, useMyReviews | Headless Components | Passes fetch functions | All |
| Rating Statistics, Provider Review List, Review Form, My Review List | Reusable | Uses atomic UI elements | All |
| useReviewEligibility | Security | Checks that the customer is signed in | S01 |
| useMyReviews | Security | Checks that the customer is signed in | S02, S04 |
| Security | State Management | Reads the signed-in session | S01, S02, S04 |
| State Management | Session Storage | Persists the signed-in session | S01, S02, S04 |
| HttpUtil | Backend | Make API Calls [REST over HTTPS, JSON] | All |

Legend: Component, neighbouring Container and Software System boxes; solid frame for a boundary, dashed frame for a group. Arrows without a protocol are in-process: React props between UI components and to Headless Components, function calls elsewhere (the team rule in `c4-rules/03` section 3 writes no protocol on in-process arrows, so the legend states it once).

No arrow starts or ends at a group. An arrow from `Review Module` would mean that all ten components have the relationship (lecturer's legend rule), but hooks and API components have no UI and API components pass nothing to Headless Components. Each arrow therefore starts at the components that really have the relationship, as `c4-rules/02` section 2.4 lists them (UI to Reusable, feature to Headless Components). This splits the single "Group Components" arrows of the container diagram (rule U1).

UI to UI: Provider Review List includes Rating Statistics and passes it the statistics as props, so Rating Statistics is a display-only component with no hook (container and presentational components, as in the lecturer's `Product Table → Product Card`). The arrow stays inside one sub-feature, so the sub-features remain independent.

Layout: Write Review is the right-most group so that Review Form reaches Headless Components without crossing another sub-feature.

## 2. Endpoints per sub-feature

The eight endpoints are the official list in T35 section 5 (K58). The gateway routes `/api/review/**` to review-service. Each endpoint belongs to exactly one API component.

| API component | Method and path | Requirement |
|---|---|---|
| Provider Review API | `GET /api/review/providers/{providerId}/rating-statistics` | CP-RATING-M03 |
| Provider Review API | `GET /api/review/providers/{providerId}/reviews` | CP SRS 2.4 provider page |
| Review Submission API | `GET /api/review/eligibility?providerId=` | CP-RATING-S01 |
| Review Submission API | `GET /api/review/preset-options` | CP-RATING-M02 |
| Review Submission API | `POST /api/review/reviews` | CP-RATING-S01, S02, S03, M01, M02 |
| Review Submission API | `PUT /api/review/reviews/{reviewId}` | CP-RATING-S02 |
| My Review API | `GET /api/review/reviews/me` | CP-RATING-S02 |
| My Review API | `DELETE /api/review/reviews/{reviewId}` | CP-RATING-S04 |

## 3. Feature workflow (test)

A customer writes a review of a provider (CP-RATING-S01 to S03, M01, M02):

1. The customer opens the provider page. **Page** renders **Provider Review List**; **useProviderReviews** loads the statistics and reviews through **Provider Review API**, and the list passes the statistics to **Rating Statistics**.
2. **Page** renders **Review Form** for this provider. **useReviewEligibility** asks **Security** whether the customer is signed in (Security reads the session held in **State Management**), then asks **Review Submission API** for eligibility (`GET /eligibility`). The form shows "Write a review" only when the customer is eligible.
3. **useReviewForm** gets the 18 preset options (`GET /preset-options`). **Review Form** passes its star and option templates to **Headless Components** (Star Rating, Option Picker).
4. The customer enters the Overall score, optional subcategory scores, preset options and comment, then submits. **useReviewForm** validates the form: Overall 1 to 5 is required, each option matches the star group of its subcategory, at most two options per subcategory, comment up to 1,000 words.
5. **Review Submission API** reads the base URL from **URL Config** and sends `POST /api/review/reviews` through **HttpUtil** to **Backend** [REST over HTTPS, JSON]. The browser adds the HttpOnly session cookie; no frontend code touches the token.
6. Backend side: API Gateway, review-service, eligibility from PP through `rs.booking.eligibility.request` (T35, T27). Not drawn here.

Edit path: **My Review List** opens the edit route with the selected review; **Page** renders **Review Form** with it, and **useReviewForm** saves with `PUT`. The backend has no `GET /reviews/{reviewId}`, so the review travels as a parameter.

## 4. Design justification

### SOLID

| Principle | Where it shows |
|---|---|
| Single Responsibility | UI components render and raise events; hooks hold state and rules; API components only call HTTP. Writing a review is split into two hooks with one reason to change each: `useReviewEligibility` changes when the eligibility rule or PP's answer changes (S01), `useReviewForm` when the form rules change (S02, S03, M01, M02). Rating Statistics only displays what it is given |
| Open/Closed | Preset options come from `GET /preset-options` and the form renders that list, so a new option needs no code change. A new look for the stars is a new template passed to the headless component, with no change to the logic |
| Liskov Substitution | Weak in React, which has no inheritance: any template that follows the props of Star Rating or Option Picker can replace another |
| Interface Segregation | Three small API components instead of one: each hook depends only on the calls it uses |
| Dependency Inversion | Two places. (1) The headless Remote Data hook declares that it needs a fetch function and each feature hook passes one in, so the shared hook never imports a business service. (2) The hooks ask Security, an abstraction of the session, instead of reading where the session is kept. Hooks importing their API component is plain layering with a facade, not dependency inversion |

### Coupling and cohesion

| Where | Level | Reason |
|---|---|---|
| Between the three sub-features | No interaction | Only Page composes them |
| Page to Review Form | Control coupling, mild (accepted) | Passing a review or not decides whether the form edits or creates, so the parameter acts as a flag. Accepted to keep one form for both (DRY): `useReviewForm` sends `PUT` when the review has a `reviewId` and `POST` otherwise, and the UI only changes the button text |
| Security to State Management | Common coupling (accepted, contained) | The signed-in session is one global structure. Only Security reads it in this diagram and only the sign-in feature (outside this diagram) writes it, so no review component depends on its shape |
| Review Module to Headless Components | Data coupling | Templates and fetch functions are passed in |
| Inside each chain | Sequential cohesion | The output of the UI is the input of the hook, and the output of the hook is the input of the API component |
| Provider Reviews (list includes statistics) | Communicational cohesion | One hook loads the review data of one `providerId`; the list shows the reviews and hands the statistics to Rating Statistics |
| Review Module seen from outside | Encapsulation | The module exports only its three page-level UI components; hooks and API components stay internal (modularized style) |
| useReviewEligibility, useReviewForm, Review Submission API | Sequential and procedural cohesion | Eligibility opens the form and the form saves the review: the steps of one task. Splitting the eligibility hook out removed the mix of rules that made `useReviewForm` close to logical cohesion |
| Headless Components and Reusable (containers) | Logical cohesion (lecturer's template) | Grouped as "shared, no business concept". Each pair inside Headless Components (Star Rating, Option Picker, Remote Data) is functionally cohesive |

### Design patterns (K41)

| Pattern | Where | Course source |
|---|---|---|
| Layered UI, hook and service (separation of concerns) | Each chain | W3 Frontend Architecture Styles |
| Headless component (Bridge, Template Method) | Review Form passes its templates to Star Rating and Option Picker | W3 Headless Component |
| Remote data hook (`useService`) with dependency inversion | The three hooks pass their fetch functions to Remote Data | W3 Headless Component, section 6 |
| Facade | Each API component hides HttpUtil, URL Config and the endpoint paths | W5 Facade |
| MVVM (hook as view model) | The three hooks | W3 Headless Component, section 8 |

## 5. State Management holds the session, not review data

The lecturer's template links feature hooks to `State Management` when they share state (W3, `Product Card Hook` adds to the cart). Here `State Management` holds only the signed-in session, which the whole frontend shares, and Security reads it. Review data is deliberately kept out of it:

- No review data is shared between screens. Each sub-feature loads what it shows when its page opens, and the edit path passes the review as a parameter.
- Review data in the store would add common coupling between Write Review and My Reviews: two modules changing one global structure, so a change in one can break the other.
- A store entry with nothing to share goes against YAGNI and KISS.

`State Management` is still common coupling for the session: one global structure that several features read. The design accepts it, because the whole frontend needs the same signed-in customer, and contains it: the sign-in feature (outside this diagram) is the only writer, Security is the only reader here, and the review hooks reach the session only through Security and never write to `State Management`. `State Management` persists the session to `Session Storage`, so a reload keeps the customer signed in until the tab closes. If a later requirement needs shared review state, the hooks are the only place that changes.

## 6. Error handling

Every UI shows loading and error states through the headless Remote Data hook and its loading and error views (T38). HttpUtil turns HTTP errors into one error shape, so a failed eligibility check, an expired session (401) or a rejected review (400, 409) reaches the hook in the same form, and the UI shows a message instead of breaking.

## 7. Security in the frontend

The backend creates the token and makes every security decision. identity-service issues the JWE after login (CP-LOGIN-M01) and revokes it on logout or expiry (M03). The API Gateway checks the JWE and its revocation first, and the Security Filter of review-service checks it again (T35 section 6, O2, K32). review-service checks that a review belongs to the caller, and PP decides eligibility (PP-API-10). The frontend never creates, decrypts or checks a token; its checks only shape what the customer sees.

| Check | Where | How |
|---|---|---|
| The token cannot be read by page scripts | Backend sets it; the browser stores it | identity-service returns the JWE in a cookie with `HttpOnly`, `Secure` and `SameSite=Strict`. JavaScript, including a script injected by XSS, cannot read it. The browser sends it with every call to the backend; HttpUtil only sends requests with credentials |
| Forged requests from other sites (CSRF) are rejected | API Gateway | `SameSite=Strict` keeps the cookie off requests started by other sites, and the gateway checks a CSRF token on `POST`, `PUT` and `DELETE` |
| Only a signed-in customer writes, edits, lists or deletes reviews | `useReviewEligibility` and `useMyReviews` ask **Security**; the backend enforces it | A guest sees "Sign in to write a review" and the form never calls the eligibility endpoint. A call without a valid cookie is rejected by the gateway. Statistics and the provider's reviews are public, so `useProviderReviews` does not ask Security |
| Pages of the customer are guarded | Browser Router asks Security | Drawn on the frontend container diagram (T17), not repeated here |
| A customer edits or deletes only their own reviews | review-service | My Review List shows Edit and Delete only on the customer's own reviews, but review-service checks ownership from the token's `accountId`; hiding a button is not a security control |
| Review comments cannot run scripts (XSS) | Provider Review List, My Review List | Comments (up to 1,000 words, written by customers) are rendered as React text, never as HTML |

What State Management and Session Storage keep: only the customer's id, role and display name from the login response, so the pages can show the name and the right buttons after a reload. None of it is secret, and none of it lets anyone call the API. The JWE is encrypted with a key only the backend holds, so the frontend could not read these values from the token anyway.

Why a cookie and not Web Storage for the token: anything in Session Storage or Local Storage can be read by any script on the page, so one XSS flaw, for example in a third-party package, would leak the token until it expires. An `HttpOnly` cookie cannot be read by scripts. Its own risk, CSRF, is closed in the backend by `SameSite` and the CSRF token (OWASP guidance; the W3 VietRice checklist also asks for the token in an HttpOnly cookie).

Why the hooks ask Security instead of reading State Management: Security is a facade over the signed-in session. If the session data moves, only Security changes; the review hooks do not (dependency inversion, low coupling). Section 5 explains why review data stays out of State Management.

## 8. Open points

| # | Point | Owner | Status |
|---|---|---|---|
| 1 | Container names and libraries must match T17 (`Review Components`, `HttpUtil [Container: Axios]`, `State Management [Container: Redux]`) | Quân (T17) | Open |
| 2 | T17 names the review form as one of the two business components that use headless components (FE-U01) | Quân (T17) | Open |
| 3 | The internals of Headless Components (Star Rating, Option Picker, Remote Data) are drawn in T38 | Ngoc (T38) | Open |
| 4 | Session handling: identity-service sets the access and refresh tokens as `HttpOnly`, `Secure`, `SameSite=Strict` cookies (CP-LOGIN-U02), and Session Storage keeps only the non-secret id, role and display name. The names `Security [Container: React]` and `Session Storage [Container: Session Storage]` must match T17 | Quân (T16, T17) | Open |
| 5 | The API Gateway reads the JWE from the cookie instead of an `Authorization` header and checks a CSRF token on `POST`, `PUT` and `DELETE` | Lam (T26) | Open |

## 9. Consistency check

| Check | Result |
|---|---|
| Endpoints match T35 section 5 (K58) | Yes, all eight, each in one API component |
| UI never calls an API component or the backend | Yes |
| Headless Components receive templates and functions, never call a business hook or API | Yes |
| Neighbours keep their Container label and show no internals (ARCH-D04) | Yes |
| Security, State Management and Session Storage names follow the lecturer's frontend template; to be rechecked with T17 (open points 1 and 4) | Pending |
| Lab Test mandatory relationship UI Component to UI Component | Yes, Provider Review List to Rating Statistics |
| Every arrow holds for every element it connects (no group arrow claims a relationship that some members lack) | Yes |
| Arrow names reuse the container diagram labels (`Make API Calls`, `Sends REST requests`, `Reads backend URL`) | Yes, to be rechecked when T17 is merged |
| Requirement codes are in this note, not on the drawing (`c4-rules/02` section 3) | Yes |
