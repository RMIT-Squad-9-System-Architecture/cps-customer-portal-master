---
tags: [c4, container, frontend, headless, milestone-1, pps]
aliases: [Frontend Container Diagram, T17]
status: draft
---
# 📦 Container Diagram: Frontend (Headless) — T17

> [!abstract] Summary
> The one frontend container diagram of the Customer Portal (ARCH-D01), drawn in Excalidraw with the lecturer's headless template as written in `c4-rules/02` section 2.3. Seven feature containers (Review, Auth, Profile, Notification, Booking, Premium and Search Components) form one group around the shared containers Headless Components, Reusable, State Management, Security, HttpUtil and URL Config. The frontend reaches the backend over REST through HttpUtil and over one WebSocket for notifications. The browser also goes to PayPal to approve payments and loads room images from the Provider Portal, or from Squad 10's Provider Portal for rooms in the partner squad's cities. FE-U01 is met by Star Rating and Option Picker (two common UI elements) and by Provider Review List and My Review List (two business components sharing Headless List).

**Navigation:** ⬆ [[technical-documents/c4/00-index|C4 Architecture]] · Issue: cps-customer-portal-master#18 · Component diagrams: [[technical-documents/c4/05-component-review-components|T37]], [[technical-documents/c4/06-component-headless-components|T38]] · Backend: [[technical-documents/c4/01-container-backend|T27]] · Session handling: [[design-rationales/frontend-design-rationales/02-session-token-in-httponly-cookie|F1 (accepted, K68)]]

![[technical-documents/c4/02-container-frontend.excalidraw]]

*Source: `02-container-frontend.excalidraw.md`, exported as [SVG](02-container-frontend.excalidraw.svg) for readers outside Obsidian. Requirement IDs stay in this note, not on the drawing (`c4-rules/02` section 3).*

## Contents
1. Spec: elements
2. Spec: relationships
3. Layers and headless use
4. Feature workflows traced on the diagram
5. Design decisions on the drawing
6. Consistency check
7. Open points

## 1. Spec: elements

Title and level: Container Diagram: Frontend (Headless)
Boundaries, outer to inner: `Frontend [Software System]`, `Components [Container Group]`

| Name | Label | Responsibility | Position | Requirements |
|---|---|---|---|---|
| Customer | `[Person]` | Searches, books and pays for rooms, writes reviews, buys Premium | Top | CP SRS 2 |
| Admin | `[Person]` | Creates and manages regional events | Top | CP-EVENT-S01 |
| Main | `[Container: React]` | Root component of the app | Row 1 | FE-L01 |
| Browser Router | `[Container: React Router]` | Routes and authorizes page access | Row 1 | FE-L01 |
| Page | `[Container: React]` | Pages that compose feature components | Row 1 | FE-L01 |
| Security | `[Container: React]` | Guards pages by sign-in and role; tells who is signed in | Row 2 | CP-LOGIN-S02, CP-EVENT-S01 |
| State Management | `[Container: Redux]` | Holds the signed-in session: customer ID, role and display name | Row 2 | FE-L05, K68 |
| Layout | `[Container: React]` | Page templates, navbar and footer | Row 2 | FE-M01 |
| Review Components | `[Container: React]` | Provider reviews, review form and my reviews; its two review lists share headless logic | Group | CP SRS 2.6; FE-M02, FE-U01 |
| Auth Components | `[Container: React]` | Sign-up, activation, local and Google sign-in, password reset; restores the session | Group | CP SRS 2.1, 2.2 |
| Profile Components | `[Container: React]` | Own profile, avatar, account menu and sign-out | Group | CP SRS 2.3; CP-LOGIN-M03 |
| Notification Components | `[Container: React]` | Notification bell and inbox; shows real-time pushes and reconnects | Group | CP-MONEY-M02, CP-EVENT-M03 |
| Booking Components | `[Container: React]` | Checkout, payment approval, booking list and cancellation | Group | CP SRS 2.7 |
| Premium Components | `[Container: React]` | Premium purchase, events and favorites; event management for admins | Group | CP SRS 2.5 |
| Search Components | `[Container: React]` | Room search, filters, results and room details | Group | CP SRS 2.4 |
| Headless Components | `[Container: React]` | Shared logic and templates with no business concepts: Headless List, Star Rating, Option Picker, Status View | Left, below the group | FE-U01, FE-U02 |
| Reusable | `[Container: React]` | Atomic UI elements used by components of pages | Below Headless Components | FE-M01 |
| Assets | `[Container: Static Files]` | Images, icons, fonts | Left of Reusable | FE-M01 |
| HttpUtil | `[Container: Axios]` | Send REST requests and store responses from the backend, with the HttpOnly session cookie and the CSRF header; gets the CSRF cookie at start-up; refreshes an expired session once; turns HTTP errors into one error shape | Below the group | FE-S03, K68, CP-LOGIN-U02 |
| URL Config | `[Container: React]` | Global Configuration of Backend URL | Right, below the group | FE-S02 |
| Backend | `[Software System]` | Customer Portal microservices behind the API Gateway | Bottom, outside Frontend | ARCH-D01 |
| PayPal | `[Software System]` | Sandbox page where the customer approves a payment | Bottom, outside Frontend | CP-SUB-S01, CP-MONEY-M01 |
| Provider Portal | `[Partner system]` | Team 17 subsystem; its object storage serves the public room images | Bottom right, outside Frontend | CP-SEARCH-S03; contract 1.0.0 (`imageUrls`) |
| Squad 10 Provider Portal | `[Software System]` | Partner squad's subsystem; its storage serves the public images of its rooms | Right of the Provider Portal, outside Frontend | ARCH-D01, BE-U09; PMS contract, search part (`imageUrls`) |

## 2. Spec: relationships

| From | To | Label with [protocol] | Requirements |
|---|---|---|---|
| Customer | Main | Searches, books, pays and reviews `[HTTPS]` | CP SRS 2 |
| Admin | Main | Creates and manages regional events `[HTTPS]` | CP-EVENT-S01 |
| Main | Browser Router | Sets up routing | |
| Main | Page | Renders the current page | |
| Main | Auth Components | Restores the session at start-up | CP-LOGIN-U02, K68 |
| Browser Router | Security | Checks page access | CP-LOGIN-S02 |
| Browser Router | Layout | Wraps pages in the layout | |
| Security | State Management | Reads the signed-in session | K68 |
| Layout | Profile Components | Renders the account menu | CP-LOGIN-M03 |
| Layout | Notification Components | Renders the notification bell | CP-EVENT-M03 |
| Page | Components group | Renders feature components | |
| Review Components | Security | Checks that the customer is signed in | CP-RATING-S01, S02, S04 |
| Auth Components | State Management | Saves the signed-in session | CP-LOGIN-S01, U01 |
| Profile Components | State Management | Updates and clears the session | CP-PROFILE-S01, CP-LOGIN-M03 |
| Review Components | Headless Components | Passes loaders, templates and options | FE-U01 |
| Headless Components | Review Components | Renders each item with the passed template | FE-U01 |
| Headless Components | Reusable | Uses atomic UI elements | FE-M01 |
| Components group | Reusable | Uses atomic UI elements | FE-M01 |
| Reusable | Assets | Loads images and icons | |
| Components group | HttpUtil | Sends REST requests | FE-L04, FE-S03 |
| Components group | URL Config | Reads backend URL | |
| HttpUtil | Backend | Make API Calls `[REST over HTTPS, JSON]` | ARCH-D05 |
| Notification Components | Backend | Opens the notification channel `[WebSocket, JSON]` | CP-MONEY-M02, CP-EVENT-M03 |
| Auth Components | Backend | Starts Google sign-in `[HTTPS]` | CP-REG-U01, CP-LOGIN-U01 |
| Booking Components | PayPal | Redirects the browser to approve payments `[HTTPS]` | CP-MONEY-M01 |
| Premium Components | PayPal | Redirects the browser to approve payments `[HTTPS]` | CP-SUB-S01 |
| Search Components | Provider Portal | Loads room images `[HTTPS]` | CP-SEARCH-S03 |
| Search Components | Squad 10 Provider Portal | Loads room images `[HTTPS]` | CP-SEARCH-S03, BE-U09 |

Legend: Person, Container, Software System and Partner system; solid frame for a boundary, dashed frame for a group; arrows without a protocol are in-process; the Partner system sentence and the lecturer's two group sentences word for word (`c4-rules/03` section 5).

## 3. Layers and headless use

The style is headless components (D2): modularized components plus a shared headless container. The container diagram shows the business capabilities; the layers inside a feature appear on its component diagram.

| Rule | Where on the design |
|---|---|
| UI, hook and service layers (FE-L01 to FE-L04) | Inside every feature container; T37 shows them for Review Components |
| Global state in its own layer (FE-L05) | State Management holds only the session; feature data stays in the hooks of its feature |
| Shared REST helper (FE-S03) | HttpUtil is the one way to call the REST API |
| Reusable display elements (FE-M01) | Reusable, with Assets |
| Feature packages (FE-M02, FE-M03) | The seven containers of the Components group |
| Two common UI elements with headless components (FE-U01) | **Star Rating** and **Option Picker** in Headless Components, used by Review Form |
| Two business components that share templates or actions (FE-U01) | **Provider Review List** and **My Review List** in Review Components share **Headless List** |
| Presentation customized per page, behaviour separate (FE-U01, FE-U02) | Review Components pass loaders, templates and options; Headless Components render with them and call no API |

## 4. Feature workflows traced on the diagram

**Book and pay for a room** (CP-SEARCH-S01 to S03, CP-BOOK-S01, CP-MONEY-M01, M02):

1. **Customer** opens the app: **Main** sets up **Browser Router**, asks **Auth Components** to restore the session and renders **Page**. HttpUtil gets the CSRF cookie with `GET /api/search/cities`.
2. **Page** renders **Search Components**. They read the base URL from **URL Config**, search through **HttpUtil** → **Backend** `/api/search/**`, show the rooms and load their images from **Provider Portal**. For a city of the partner squad the search goes through the PMS behind **Backend**, and the images come from **Squad 10 Provider Portal**.
3. For checkout, **Browser Router** asks **Security**, which reads the session in **State Management**. **Layout** wraps the page.
4. **Booking Components** create the order through **HttpUtil** → **Backend** `POST /api/order/orders` and redirect the browser to **PayPal**.
5. PayPal sends the browser back to a checkout page of the app, so step 1 runs again. **Booking Components** call `POST /api/order/orders/{orderId}/capture`, and the booking list shows it as pending.
6. A later cancellation is pushed from **Backend** over the WebSocket that **Notification Components** opened, and their bell, which **Layout** renders, shows it.

**Sign in** (CP-LOGIN-S01, U01):

1. **Page** renders **Auth Components**. For a password sign-in they call `POST /api/identity/sessions` through **HttpUtil**; **Backend** sets the `HttpOnly` cookies and returns the ID, role and display name, which Auth Components save in **State Management**.
2. For Google, **Auth Components** open `GET /api/identity/sso/google` on **Backend** as a page navigation. Backend redirects the browser to Google and back to the app. The app starts again, and **Main** asks **Auth Components** to restore the session with `GET /api/identity/me`.
3. **Notification Components** open the WebSocket for the signed-in customer. Sign-out in **Profile Components** calls `DELETE /api/identity/sessions/current` and clears **State Management**.

**Write a review** (CP-RATING-S01 to S03): **Page** renders **Review Components**; they ask **Security** whether the customer is signed in, pass the star and option templates to **Headless Components**, which use **Reusable**, and save through **HttpUtil** → **Backend** `POST /api/review/reviews`. The steps inside the two containers are in T37 section 3 and T38 section 3.

## 5. Design decisions on the drawing

| Decision | Reason |
|---|---|
| State Management holds only the session, and no box stores it across reloads | The tokens are in `HttpOnly` cookies (K68). After a reload the session is read again with `GET /api/identity/me` (T16), so nothing about the customer is kept in Web Storage and no stale role survives a reload. This closes the point T37 left to T17 |
| Arrows to State Management start at Security, Auth Components and Profile Components, not at the group | Only these three read or write the session. A group arrow would say that every feature does (lecturer's legend rule), which T37 contradicts |
| Assets is reached through Reusable, not from the group | T37 shows no Assets neighbour for Review Components, so a group arrow would break consistency between the two levels |
| PayPal has arrows from Booking and Premium Components | The browser leaves the app for PayPal to approve a payment; ARCH-D01 asks for directly used external systems |
| Google Identity is not on this diagram | The frontend never calls Google: it navigates to Backend, which redirects. identity-service is the caller on T27 |
| Provider Portal appears with one arrow | Room images are public URLs in PP's storage that the browser loads itself; every other PP call goes through the backend |
| Squad 10 Provider Portal appears as a Software System with one arrow | Rooms in the partner squad's cities come through the PMS, which keeps only their image URLs. The PMS contract says each URL points to "public images in the owning squad's storage", so the browser loads those images from Squad 10, not from Team 17 or the PMS. ARCH-D01 asks for directly used external systems. The legend says "A Partner system is the subsystem of the other team in the squad", and Squad 10 is another squad, so its box is a Software System. The PMS itself is not drawn here because only the backend talks to it (T27) |
| API Gateway is not shown | It is inside `Backend [Software System]`; T27 draws the two arrows from Frontend to the gateway |
| One line crossing | `Checks that the customer is signed in` crosses `Restores the session at start-up` at a right angle |

**Coupling and cohesion.** Feature containers have no arrow to each other, so a change in one does not reach another; Page and Layout compose them. Shared concerns have one owner each: session (State Management, read through Security), HTTP (HttpUtil), base URL (URL Config), shared behaviour (Headless Components). The accepted costs are common coupling on the one session store, and a Layout that knows two feature containers (account menu and bell).

## 6. Consistency check

| Check | Result |
|---|---|
| T37 neighbours and labels: Page, Headless Components, Reusable, Security, State Management, URL Config, HttpUtil, Backend | All present with the same names; `Reads backend URL`, `Sends REST requests`, `Make API Calls`, `Reads the signed-in session` and `Checks that the customer is signed in` are word for word. The three arrows from T37's UI components to Headless Components are one arrow here |
| T38 neighbours: Review Components, Reusable | Same names; `Uses atomic UI elements` and the render-back arrow match (see open point 2) |
| T27 frontend arrows | `Make API Calls [REST over HTTPS, JSON]` and `Opens the notification channel [WebSocket, JSON]` match. `Starts Google sign-in [HTTPS]` is a page navigation that T27 does not draw as a separate arrow |
| PMS contract, search part (T65), `imageUrls` and `logoUrl` | Public URLs in the owning squad's storage that do not expire, so the browser loads Squad 10's images itself. `[HTTPS]` follows draft 0.2 (pms-master#7, merged on 30/11, section 3, open point 8; Group 20 accepted it for images, [[technical-documents/external-systems/01-pms-contract-search-operations\|copy in External Systems]]). T27 has no Squad 10 Provider Portal box because no backend service calls it |
| K68 and T26 section 2.3 | Cookies, CSRF header, cities call at start-up, one refresh on `401` |
| T16 section 5 (identity paths) | Match, merged in #140: `POST /api/identity/sessions`, `GET /api/identity/sso/google`, `GET /api/identity/me`, `DELETE /api/identity/sessions/current` and the refresh path. T16 closes its open point 4 (endpoint paths) against this diagram in #162 |
| T12 section 5 (notification paths) and T03, T10 (order and premium paths) | Used as proposed |
| T49 feature boxes | Auth Components and Profile Components, same names |
| Every element has at least one relationship | Yes; feature containers also through the group arrows |
| `c4-rules/` critic checklist: title, boundary labels, technology on every container, labels on every arrow, legend | Yes |

## 7. Open points

| # | Point | Owner |
|---|---|---|
| 1 | PayPal approval is drawn as a full-page redirect, as in the sandbox spike (T52). T03 and T10 say only "approval"; confirm that neither uses the PayPal JavaScript SDK | Dat (T03), Bach (T10) |
| 2 | The T49 wireframes reuse Status View in Auth and Profile Components, and D2 names search filters, the favorite button and the room count check as further headless candidates. T38 draws only the review feature, so this diagram has no arrow for them; add arrows to T17 and T38 together | Quan, Ngoc, feature owners |
| 3 | Rooms of the partner squad's cities carry image URLs in the partner squad's storage (PMS contract, T65). The drawing shows only Team 17's Provider Portal. Closed on 30/11: Lam decided to draw `Squad 10 Provider Portal [Software System]`, with its own `Loads room images [HTTPS]` arrow from Search Components (sections 1, 2 and 5) | Lam (T27, T65) |
| 4 | Which container clears State Management when the one refresh fails. Proposal: Auth Components register a handler that HttpUtil calls, so HttpUtil does not know the store | Quan |
| 5 | Names of Search, Booking, Premium and Notification Components are new here; the wireframes and report sections of those features use the same names | Lam (T28, T50), Dat (T06, T47), Bach (T12, T48) |
| 6 | Closed (#152): T37 sections 4, 5 and 7 now name Auth Components (save the session at sign-in) and Profile Components (update the display name, clear it at sign-out), and say the session comes back from `GET /api/identity/me` after a reload | Ngoc (T37), Quan |

## 🔗 Liên kết kiến thức
- [[technical-documents/c4/00-index|C4 Architecture]]
- [[technical-documents/c4/05-component-review-components|Review Components (T37)]]
- [[technical-documents/c4/06-component-headless-components|Headless Components (T38)]]
- [[technical-documents/c4/01-container-backend|Backend Container Diagram (T27)]]
- [[c4-rules/02-c4-level-rules|C4 Level Rules]]
- [[c4-rules/03-excalidraw-c4-drawing|Excalidraw C4 Drawing]]
- [[design-rationales/frontend-design-rationales/02-session-token-in-httponly-cookie|Session Token in an HttpOnly Cookie (F1)]]
- [[design-rationales/architecture-design-rationales/01-cp-architecture-levels-and-stack|CP Architecture Levels and Stack (D2 headless)]]
