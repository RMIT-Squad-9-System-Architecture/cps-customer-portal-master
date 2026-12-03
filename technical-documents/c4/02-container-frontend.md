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

## A4 views

The full diagram is too dense for an A4 page. These views stay at the same level and keep its names, boundaries and labels, as the lecturer allowed in the email answer to Team 17 on 30/11/2026 (PP note CL-03). Together they show all 28 arrows; an arrow can appear in more than one view. A box without a description is described on the full diagram. When a box or an arrow of the full diagram changes, the same change goes into every view that shows it.

| View | Boxes | Arrows | File |
|---|---|---|---|
| View 1: Shell and Session | 12 | 14 | [[technical-documents/c4/02-container-frontend-view-1-shell-session.excalidraw\|Excalidraw]] ([SVG](02-container-frontend-view-1-shell-session.excalidraw.svg)) |
| View 2: Features, Shared Parts and Systems | 15 | 14 | [[technical-documents/c4/02-container-frontend-view-2-features-backend.excalidraw\|Excalidraw]] ([SVG](02-container-frontend-view-2-features-backend.excalidraw.svg)) |

## Contents
1. Spec: elements
2. Spec: relationships
3. Layers and headless use
4. Feature workflows traced on the diagram
5. Design decisions on the drawing
6. Consistency check
7. Open points
8. Requirement trace
9. Critic checklist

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
| Main | Browser Router | Sets up routing | FE-L01 |
| Main | Page | Renders the current page | FE-L01, FE-L02 |
| Main | Auth Components | Restores the session at start-up | CP-LOGIN-U02, K68 |
| Browser Router | Security | Checks page access | CP-LOGIN-S02 |
| Browser Router | Layout | Wraps pages in the layout | FE-M01 |
| Security | State Management | Reads the signed-in session | K68 |
| Layout | Profile Components | Renders the account menu | CP-LOGIN-M03 |
| Layout | Notification Components | Renders the notification bell | CP-EVENT-M03 |
| Page | Components group | Renders feature components | FE-M02 |
| Review Components | Security | Checks that the customer is signed in | CP-RATING-S01, S02, S04 |
| Auth Components | State Management | Saves the signed-in session | CP-LOGIN-S01, U01 |
| Profile Components | State Management | Updates and clears the session | CP-PROFILE-S01, CP-LOGIN-M03 |
| Review Components | Headless Components | Passes loaders, templates and options | FE-U01 |
| Headless Components | Review Components | Renders each item with the passed template | FE-U01 |
| Headless Components | Reusable | Uses atomic UI elements | FE-M01 |
| Components group | Reusable | Uses atomic UI elements | FE-M01 |
| Reusable | Assets | Loads images and icons | FE-M01 |
| Components group | HttpUtil | Sends REST requests | FE-L04, FE-S03 |
| Components group | URL Config | Reads backend URL | FE-S02, FE-L04 |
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
| Technologies on the boxes: React Router, Redux, Axios, the browser's WebSocket | Why these, plus the build tool (Vite) and the language (TypeScript) that the drawing does not show: [[design-rationales/frontend-design-rationales/03-frontend-stack\|F2, proposed]] |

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
| Notification-service note (T26, `sdd/12`) section 5 (notification paths) and T03, T10 (order and premium paths) | Used as proposed |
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

## 8. Requirement trace

Each requirement that the frontend serves, mapped to the boxes and arrows of this diagram (M1-P02, `c4-rules/02` U2). The last column says how a reader finds the evidence. **Drawing** means a box text or an arrow on the drawing shows it. **Inside** means the work happens inside the feature container, so the drawing shows only the container; its component diagram, wireframe or report section shows the rest. Section 3 already traces FE-U01 and FE-U02 in detail.

**Architecture and frontend rules (Common Requirements)**

| Requirement | Where on the diagram | Evidence |
|---|---|---|
| ARCH-D01: one frontend container diagram; directly used external systems | This diagram; PayPal, Provider Portal and Squad 10 Provider Portal outside `Frontend`; Backend as one box | Drawing |
| ARCH-D04: other subsystems and external systems drawn without internals | Backend, PayPal, Provider Portal and Squad 10 Provider Portal are single boxes; no feature container shows its inside | Drawing |
| ARCH-D05: responsibility, technology and channel (REST, Socket, Kafka) | Every box has a description and `[Container: <technology>]`; HttpUtil → Backend `[REST over HTTPS, JSON]`; Notification Components → Backend `[WebSocket, JSON]`; the frontend uses no Kafka | Drawing |
| ARCH-D06: consistent with the chosen frontend style | The Components group and Headless Components (headless style, D2); same names as T37, T38 and T27 (section 6) | Drawing |
| FE-L01: UI, hook and service layers, also inside packages | Each feature container is one package with the three layers; T37 shows them for Review Components | Inside |
| FE-L02, FE-L03: UI renders, hooks coordinate | Main → Page → Components group; no feature has an arrow to Backend except through its service layer (group → HttpUtil, and the WebSocket of Notification Components) | Drawing and inside |
| FE-L04: backend calls in the service layer | Group → HttpUtil "Sends REST requests", group → URL Config "Reads backend URL", HttpUtil → Backend "Make API Calls" | Drawing |
| FE-L05: global state in its own layer, reached through hooks | State Management is its own container; Auth Components save and Profile Components update the session; Security reads it, and Review Components ask Security instead of the store | Drawing |
| FE-S02: utilities and configuration kept apart | URL Config, HttpUtil and Assets are containers outside the Components group | Drawing |
| FE-S03: one REST helper for GET, POST, PUT, PATCH, DELETE with headers and bodies | HttpUtil `[Container: Axios]`, used by every feature through the group arrow | Drawing |
| FE-M01: configurable display elements in a separate folder | Reusable, used by the group and by Headless Components; Assets behind Reusable | Drawing |
| FE-M02, FE-M03: each component packaged with its UI, hook, service and styles | The seven feature containers of the Components group | Drawing |
| FE-U01, FE-U02: headless for two common UI elements and two business components | Section 3; Review Components ↔ Headless Components, Headless Components → Reusable | Drawing |

**Features (CP SRS v1.2; codes as named in A12 of the Decisions Log)**

| Requirement | What the frontend does | Where on the diagram | Evidence |
|---|---|---|---|
| CP-REG-S01, S04 | Registration form with country of residence as a selectable list | Auth Components | Inside (T49) |
| CP-REG-S03 | Activation page that the activation email links to | Auth Components ("activation") | Drawing |
| CP-REG-M01 to M04 | Password, email and phone checks in the form before the call, with clear errors; the backend checks again | Auth Components; HttpUtil turns a `400` into one error shape | Inside |
| CP-REG-U01, U02, CP-LOGIN-U01 | Google sign-in started as a page navigation; form for the missing registration fields | Auth Components → Backend "Starts Google sign-in `[HTTPS]`" | Drawing |
| CP-LOGIN-S01 | Sign-in with email or phone and password | Auth Components → State Management "Saves the signed-in session"; group → HttpUtil | Drawing |
| CP-LOGIN-M02, C1 | Message when the account is locked, with the password reset link | Auth Components ("password reset") | Drawing and inside |
| CP-LOGIN-M03 | Sign-out clears the session | Layout → Profile Components "Renders the account menu"; Profile Components → State Management "Updates and clears the session" | Drawing |
| CP-LOGIN-U02 | Session survives an expired access token and a reload | HttpUtil "refreshes an expired session once"; Main → Auth Components "Restores the session at start-up" | Drawing |
| CP-LOGIN-U06 | Tells "service temporarily unavailable" (gateway `503`) apart from wrong credentials (`401`) | HttpUtil "turns HTTP errors into one error shape"; Auth Components show the message | Drawing |
| CP-PROFILE-S01, M01 | Edit contact details, upload the avatar | Profile Components ("own profile, avatar") | Drawing |
| CP-SEARCH-S01 to S03 | City, room type, keyword and service filters; results; room details with images | Search Components; Search Components → Provider Portal and → Squad 10 Provider Portal "Loads room images `[HTTPS]`" | Drawing |
| CP-SEARCH-M01 (bonus) | Full-text query sent with `matchMode` (K14) | Search Components | Inside |
| CP-SEARCH-M02, M03 | Lazy loading of providers; responsive desktop and mobile layout | Search Components | Inside (T50) |
| CP-SUB-S01, S02 | Buy Premium through PayPal; show the membership status | Premium Components → PayPal "Redirects the browser to approve payments `[HTTPS]`" | Drawing |
| CP-EVENT-S01, C5 | Admin area for events, reachable only with role ADMIN; event content only for Premium customers | Admin → Main; Browser Router → Security "Checks page access"; Premium Components ("event management for admins") | Drawing |
| CP-EVENT-M01, M02 | Favorite an event | Premium Components ("events and favorites") | Drawing |
| CP-EVENT-M03, U02, U03 | Real-time notification with the event, two providers and a link to the city search | Layout → Notification Components "Renders the notification bell"; Notification Components → Backend "Opens the notification channel `[WebSocket, JSON]`" | Drawing |
| C6 | Notifications kept while offline appear on the next connection | Notification Components ("inbox"); the backend sends `PENDING` rows when the WebSocket opens (notification-service note, T26) | Drawing and inside |
| CP-RATING-S01 to S04, M01 to M03 | Write, edit, list and delete reviews; provider statistics | Review Components → Security; Review Components ↔ Headless Components; T37 | Drawing |
| CP-BOOK-S01, S02a | Rooms, adults and children, with rooms ≤ adults + children | Booking Components ("checkout") | Inside (T47) |
| CP-BOOK-S02b | Bookings in three groups; Not Reviewed opens the review form | Booking Components ("booking list"); Page renders Review Components | Drawing and inside |
| CP-MONEY-M01 | PayPal approval; the exact error cause when the payment fails | Booking Components → PayPal; HttpUtil error shape | Drawing |
| CP-MONEY-M02b, CP-MONEY-U02 | Real-time notice when PP cancels a booking; outcome shown for the order | Notification Components → Backend `[WebSocket, JSON]`; Booking Components ("booking list") | Drawing |
| CP-MONEY-M03, U03 | Customer cancellation; pending, cancelled and completed shown apart | Booking Components ("cancellation", "booking list") | Drawing and inside |

## 9. Critic checklist

The checklist of `c4-rules/02` section 5, run on the drawing as it is on main after #155 (28 arrows), plus the extra checks of `c4-rules/01` section 5 and `c4-rules/03` section 6.

| # | Check | Result |
|---|---|---|
| 1 | Diagram set | One frontend container diagram, file stem `02-container-frontend` as in `c4-rules/02` section 1 |
| 2 | Title | `Container Diagram: Frontend (Headless)` |
| 3 | Boundary | `Frontend [Software System]` and `Components [Container Group]`, each named with its type in its lower left corner; no parent boundary, as in template 2.3 and T37, T38 |
| 4 | All elements | Both roles (Customer, Admin); Backend and the three directly used external systems |
| 5 | Container | Every box inside the boundary is `[Container: <technology>]`: React, React Router, Redux, Axios, Static Files |
| 6 | Component | N/A (container diagram) |
| 7 | L1 | N/A: L1 is for backend component diagrams |
| 8 | L2 | N/A here: Service Discovery is on T27 |
| 9 | Module | No feature container shows its inside |
| 10 | Database | The frontend has no database; State Management says what it holds |
| 11 | Text | Every box has a real description; no "Description", "Text" or "[]" left |
| 12 | Arrows | All 28 arrows are labelled and bound at both ends; arrows to Backend, PayPal and the two Provider Portals name the protocol; in-process arrows have none, and the legend says so; labels match T37, T38 and T27 (section 6) |
| 13 | Legend | Element types, solid and dashed frames, the in-process rule, the Partner system sentence and the lecturer's two group sentences |
| 14 | Feature workflow | Section 4: book and pay, sign in, write a review |
| — | Connectivity (`c4-rules/01` section 5) | Every element has a relationship: Assets through Reusable, features through the group arrows; State Management has arrows from Security, Auth Components and Profile Components |
| — | Multi-instance (MI-1 to MI-10) | No container has more than one instance; the frontend runs in each browser |
| — | Kafka | Not used by the frontend; no broker box |
| — | Excalidraw file (`c4-rules/03` sections 1 and 6) | Uncompressed JSON, arrows bound, SVG exported next to the file, index row present |
| — | Layout | One right-angle crossing (section 5) |

## 🔗 Liên kết kiến thức
- [[technical-documents/c4/00-index|C4 Architecture]]
- [[technical-documents/c4/05-component-review-components|Review Components (T37)]]
- [[technical-documents/c4/06-component-headless-components|Headless Components (T38)]]
- [[technical-documents/c4/01-container-backend|Backend Container Diagram (T27)]]
- [[c4-rules/02-c4-level-rules|C4 Level Rules]]
- [[c4-rules/03-excalidraw-c4-drawing|Excalidraw C4 Drawing]]
- [[design-rationales/frontend-design-rationales/02-session-token-in-httponly-cookie|Session Token in an HttpOnly Cookie (F1)]]
- [[design-rationales/frontend-design-rationales/03-frontend-stack|Frontend Stack (F2, proposed)]]
- [[design-rationales/architecture-design-rationales/01-cp-architecture-levels-and-stack|CP Architecture Levels and Stack (D2 headless)]]
