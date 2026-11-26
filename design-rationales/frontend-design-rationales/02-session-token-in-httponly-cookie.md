---
tags: [design-rationale, frontend, security, session, milestone-1, pps]
aliases: [Session Token in HttpOnly Cookie, F1]
status: accepted
---
# 🔐 Session Token in an HttpOnly Cookie — Design Rationale

> [!abstract] Summary
> Proposal F1: identity-service returns the JWE access token and the refresh token to the browser as `HttpOnly`, `Secure`, `SameSite=Strict` cookies, so no frontend script can read them, and the API Gateway reads the access token from the cookie and checks a CSRF token on state-changing calls. The frontend keeps only the non-secret signed-in customer (id, role, display name) in State Management. Status: **accepted** by the lead on 26/11 (K68 in the Decisions Log); the owners of identity-service (T16), the gateway (T26) and the frontend container diagram (T17) apply it.

**Navigation:** [[design-rationales/00-index|Design Rationales]] · [[design-rationales/frontend-design-rationales/00-index|Frontend Rationale Index]] · Used by: [[technical-documents/c4/05-component-review-components|T37 Review Components]]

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
| Requirements | CP-LOGIN-M01: a JWE replaces the JWS after local login. CP-LOGIN-M03: revoke the JWE on logout or expiry. CP-LOGIN-U02: short-lived access tokens and longer-lived refresh tokens; access tokens carrying identity use JWE. None of them says where the browser keeps the tokens; this proposal fills that gap |
| Backend checks | The API Gateway checks the JWE and its revocation first, and the Security Filter of each service checks it again (O2, K32; T35 section 6) |
| Course material | The W3 VietRice tutorial checklist asks for the token "in an HttpOnly cookie or a safe store"; the W3 C4 lab signs in with a backend session cookie that the browser sends with `GET /api/accounts/me` |
| Trigger | T37 needs to show how a review call proves who the customer is. Quân's review of PR #92 asked for this rationale before the diagram relies on it |

## 2. Approval status

| # | Decision | Status | Proposed by | Date |
|---|---|---|---|---|
| F1 | Tokens in `HttpOnly`, `Secure`, `SameSite=Strict` cookies; CSRF token on `POST`, `PUT`, `DELETE`; frontend keeps only the non-secret session | Accepted on 26/11 (K68); T16 (Quân), T26 (Lam) and T17 (Quân) apply it | Ngoc Duong Bao (ngocbduong) | 2026-11-26 |

Since K68 accepted F1, HttpUtil's description in T37 says that it sends requests with credentials so the browser adds the HttpOnly session cookie, and open point 4 of T37 is closed.

## 3. Proposal

1. After a successful login or refresh, identity-service sets two cookies: the JWE access token and the refresh token, both `HttpOnly`, `Secure`, `SameSite=Strict`, the refresh token scoped to the refresh path. The response body carries only the customer's id, role and display name.
2. The browser sends the cookies with every call to the backend. HttpUtil sends requests with credentials and never reads or writes a token.
3. The API Gateway reads the JWE from the cookie instead of an `Authorization` header, checks it and its revocation as today, and checks a CSRF token header on `POST`, `PUT` and `DELETE`.
4. The frontend keeps the non-secret session (id, role, display name) in State Management for the pages to show the name and the right buttons. Security reads it for page guards and for the hooks that need a signed-in customer.
5. On logout, identity-service revokes the token in Redis (CP-LOGIN-M03) and clears the cookies.

## 4. Alternatives

| Alternative | Why not chosen |
|---|---|
| Access token in Session Storage or Local Storage, sent in an `Authorization` header | Any script on the page can read Web Storage, so one XSS flaw, for example in a third-party package, leaks the token until it expires |
| Access token in memory only, refresh token in an HttpOnly cookie | Safe against XSS theft too, but a reload loses the access token and needs a refresh call on every page load; more moving parts for the same protection |
| Backend-for-frontend that keeps the tokens on the server | Strongest isolation, but adds a new server-side container to CP for M2; not justified by the requirements |

## 5. Trade-offs and mitigation

| Cost | Mitigation |
|---|---|
| Cookies are sent automatically, which opens CSRF | `SameSite=Strict` keeps them off requests started by other sites, and the gateway checks a CSRF token on state-changing calls |
| The gateway changes where it reads the token | One filter change in T26; the Security Filter of each service is unchanged because the gateway forwards the same JWE |
| The frontend and the backend must share a site for `SameSite=Strict` | Both are served under the CP domain behind the gateway; local development uses the same host with different ports. K68 makes this a condition for M2, for example a reverse proxy on Machine 4 |

## 6. Impact on quality attributes

| Attribute | Impact |
|---|---|
| Security | Page scripts cannot read the token, so XSS cannot steal it; CSRF is closed in the gateway |
| Maintainability | No frontend code handles tokens; only HttpUtil's request option and the gateway filter know about the cookie |
| Performance | No change: the cookie replaces the header on the same requests |

## 7. Affected tasks

| Task | Owner | Change now that F1 is accepted (K68) |
|---|---|---|
| T16 identity-service container | Quân | Set and clear the cookies; body without tokens |
| T17 frontend container diagram | Quân | Security and State Management hold the non-secret session; no token store |
| T26 gateway and infrastructure | Lam | Read the JWE from the cookie; check the CSRF token |
| T37 Review Components | Ngoc | Done in PR #92: HttpUtil's description names the session cookie, and open point 4 is closed |

## 🔗 Liên kết kiến thức
- [[technical-documents/c4/05-component-review-components|T37 Review Components]]
- [[technical-documents/sdd/02-review-service-container|Review Service Container (T35)]]
- [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|CP bounded-context proposal]]
- [[design-rationales/frontend-design-rationales/00-index|Frontend Rationale Index]]
