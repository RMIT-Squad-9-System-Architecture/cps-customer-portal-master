---
tags: [design-rationale, frontend, stack, milestone-1, pps]
aliases: [Frontend Stack, F2]
status: proposed
---
# 🧰 Frontend Stack — Design Rationale

> [!abstract] Summary
> Proposal F2: the Customer Portal frontend is built with Vite, written in TypeScript with React, and uses React Router for `Browser Router`, Redux Toolkit for `State Management`, Axios for `HttpUtil` and the browser's own WebSocket API for the notification channel. These are the technologies already named on the frontend container diagram (T17); this note records why they were chosen and adds the two the diagram does not show (Vite, TypeScript). The stack is the same as the Provider Portal's. Status: **proposed, pending team review**, proposed by Quân (T17) on 02/12/2026; no K code yet.

**Navigation:** [[design-rationales/00-index|Design Rationales]] · [[design-rationales/frontend-design-rationales/00-index|Frontend Rationale Index]] · Used by: [[technical-documents/c4/02-container-frontend|T17 Frontend Container]]

## Contents
1. Context
2. Approval status
3. Proposal
4. Alternatives
5. Trade-offs and mitigation
6. Impact on quality attributes
7. Affected tasks

## 1. Context

| Item | Content |
|---|---|
| Already decided | React is the frontend library (D2, headless components). F1 (K68) keeps the tokens in `HttpOnly` cookies and lets the frontend hold only the non-secret session. The notification-service note (T26) section 5 fixes the notification channel as a plain WebSocket at `/api/notification/ws` with one JSON message per notification. The backend infrastructure note (T26) section 2.3 has HttpUtil send the CSRF header, fetch the CSRF cookie at start-up and refresh an expired session once |
| On the drawing | T17 labels `Browser Router [Container: React Router]`, `State Management [Container: Redux]` and `HttpUtil [Container: Axios]`, as do T37 and T38. No note says why, and no note names the build tool or the language |
| Why record it now | The M1 presentation is scored on justifying design choices, so "why Redux?" or "why Axios?" needs a written answer. At M2 the person who creates the frontend repository has to pick a build tool and a language, and the team should not discover that two members picked differently |
| Course material | The lecturer's frontend container template uses React Router, Redux and Axios (W3, `c4-rules/02` section 2.3). The week 4 tutorial covers Redux. The W3 VietRice tutorial lists "JavaScript, TypeScript, React Router, Redux" as a stack |
| Squad | The Provider Portal chose Vite, React, TypeScript, React Router, Redux Toolkit and Axios (F3 in its frontend architecture rationale) |

## 2. Approval status

| # | Decision | Status | Proposed by | Date |
|---|---|---|---|---|
| F2 | Vite, TypeScript, React, React Router, Redux Toolkit, Axios, browser WebSocket API | Proposed, pending team review | Quan Le Dam (damquan1001) | 2026-12-02 |

When the team agrees, add a K row to the Decisions Log, set `status: accepted` here and update this table.

## 3. Proposal

| Concern | Choice | Where it shows on T17 |
|---|---|---|
| Build tool | Vite: development server, production build to static files | Not drawn; static files are served by the deployment at M2 |
| Language | TypeScript, with types written from the API contract's DTOs | Not drawn |
| UI library | React (D2) | Every `[Container: React]` |
| Routing and page guards | React Router (data router): routes for customer pages and the admin area; a guard route asks `Security` before rendering | `Browser Router [Container: React Router]`, arrow "Checks page access" |
| Global state | Redux Toolkit: one session slice (customer ID, role, display name). The drawing label stays `Redux`, as on T37 | `State Management [Container: Redux]` |
| REST client | Axios, wrapped once in HttpUtil: `withCredentials`, CSRF header, one refresh on `401`, one error shape (backend infrastructure note section 2.3, K68) | `HttpUtil [Container: Axios]` |
| Notification channel | The browser's `WebSocket` API, used by the service layer of Notification Components, as the notification-service note (T26) section 5 already fixes (plain WebSocket, JSON) | "Opens the notification channel `[WebSocket, JSON]`" |
| Headless components | Written by the team as hooks and templates, no headless UI library | `Headless Components [Container: React]` |

## 4. Alternatives

| Alternative | Why not chosen |
|---|---|
| Create React App | No longer maintained, and slower than Vite to build and to restart |
| Next.js | Adds server-side rendering and a Node server, i.e. one more container to deploy and justify. CP has no SEO or server-rendering requirement, and every page reads data the customer is signed in for |
| JavaScript instead of TypeScript | Fewer files, but DTO mismatches with the API contract show up only at run time. Both teams of the squad read the same contract |
| Context API instead of Redux | Re-renders every consumer on each change and has no separate state layer, which FE-L05 describes. T37 and T17 already draw `[Container: Redux]` |
| Zustand or another small store | Lighter, but outside the course material, and the drawing label would change on T17, T37 and T38 |
| TanStack Query for server data | Adds a cache layer the team would have to explain. T17 keeps feature data in each feature's hooks, and only the session is global |
| `fetch` instead of Axios | Interceptors for the CSRF header, the single refresh and the error shape would have to be written by hand. Axios is the lecturer's example for HttpUtil |
| STOMP or Socket.IO for notifications | The notification-service note (T26) already chose a plain WebSocket. STOMP adds a sub-protocol and Socket.IO needs its own server, and neither is needed for one server-to-customer stream |
| A headless UI library (Radix, Headless UI) | Would work, but would not show that the team separated behaviour from rendering itself, which is the point of FE-U01 and FE-U02 |

## 5. Trade-offs and mitigation

| Cost | Mitigation |
|---|---|
| TypeScript adds a type-checking step and some learning for members new to it | Types only for DTOs and component props; strict mode can come later |
| Redux Toolkit is more setup than a context for one session slice | The store holds one slice and only Auth Components and Profile Components write it (T17 section 5); Redux DevTools help debugging |
| The same stack as PP couples the two teams' choices | The coupling is intended: shared review, shared examples. Each team still owns its own repository and can diverge at M2 if a reason appears |

## 6. Impact on quality attributes

| Attribute | Impact |
|---|---|
| Maintainability | Types catch DTO and prop mismatches at build time; one HTTP wrapper and one store slice give each concern one place to change |
| Extensibility | A new feature is a new folder with its routes; Vite splits code per route, so a new page does not grow the first download |
| Security | The stack holds no token: Axios sends cookies with `withCredentials`, the store holds only the non-secret session (K68) |
| Performance | Vite produces small static bundles split per route; the admin area is not downloaded by customers |
| Resilience | The single refresh and the single error shape in HttpUtil let pages show "temporarily unavailable" instead of breaking when the login circuit is open (CP-LOGIN-U06) |

## 7. Affected tasks

| Task | Owner | Change when F2 is accepted |
|---|---|---|
| T17 frontend container diagram | Quân | None on the drawing; T17 section 5 links here |
| T37, T38 | Ngọc | None; the labels already match |
| M2 frontend repository | Frontend owners | Create the project with Vite and TypeScript |

## 🔗 Liên kết kiến thức
- [[technical-documents/c4/02-container-frontend|T17 Frontend Container]]
- [[technical-documents/c4/05-component-review-components|T37 Review Components]]
- [[technical-documents/sdd/12-notification-service-container|Notification Service Container (T26)]]
- [[technical-documents/sdd/13-backend-infrastructure-container|Backend Infrastructure Container (T26)]]
- [[design-rationales/frontend-design-rationales/02-session-token-in-httponly-cookie|Session Token in an HttpOnly Cookie (F1)]]
- [[design-rationales/architecture-design-rationales/01-cp-architecture-levels-and-stack|CP Architecture Levels and Stack (D2)]]
- [[design-rationales/frontend-design-rationales/00-index|Frontend Rationale Index]]
