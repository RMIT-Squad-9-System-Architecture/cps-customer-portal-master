---
tags: [sdd, container, identity-service, milestone-1, pps]
aliases: [Identity Service Container, T16]
status: in-review
---
# 📦 Identity Service — Container Description (T16)

> [!abstract] Summary
> Input for the backend container diagram (T27). identity-service owns customer and admin accounts (CP SRS 2.1 to 2.3): registration and activation, local and Google sign-in, the account lockout, JWE access tokens with refresh and revocation, and profiles with avatars. Accounts are sharded by country of residence (K66) across two PostgreSQL databases behind a global directory. It publishes two Kafka events for notification-service, consumes none, calls Google Identity, and has no connection to PP or the PMS. Two instances run, so the gateway's sign-in circuit breaker has another destination (BE-U08, K72). The target is Ultimo. Data model: [[technical-documents/sdd/14-identity-service-data-model|T15]].

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Issue: cps-customer-portal-master#17 · Diagram that uses this note: T27 (#28)

## Contents
1. Boxes on the backend container diagram
2. Responsibility
3. Technology and data stores
4. Instances
5. HTTP endpoints and token checks
6. Tokens and cookies
7. Kafka topics
8. Connections to PP and external systems
9. Relationships for the container diagram
10. Behaviour per level and when a dependency fails
11. Design decisions and trade-offs
12. Open points
13. Consistency check

## 1. Boxes on the backend container diagram

```text
Identity Service x 2
[Container: Spring Boot]

Registers customers, handles local and Google SSO login, issues and revokes JWE tokens, manages profiles and avatars. Runs 2 instances registered with Service Discovery.
```

| Store box | Text on T27 |
|---|---|
| `Identity Directory Database [Container: PostgreSQL Database]` | Every email and phone with its account shard; keeps emails unique. |
| `Account Shard 1 Database [Container: PostgreSQL Database]` | Accounts whose country of residence maps to shard 1. |
| `Account Shard 2 Database [Container: PostgreSQL Database]` | Accounts whose country of residence maps to shard 2. |
| `Identity Cache [Container: Redis]` | Email and phone to account shard; failed-login counters. |
| `Token Revocation Store [Container: Redis]` | Dedicated store of revoked tokens, checked on every signed-in request. |
| `Avatar Storage [Container: MinIO]` | Resized avatar images, stored by object key. |

All texts are the ones already drawn on T27. The two instances are two stacked boxes (K72). The Security Filter is drawn only on the component level, not as a container.

## 2. Responsibility

1. Register local customers with the permitted fields only, reject a duplicate email, send an activation link and permit password sign-in only after activation (CP-REG-S01 to S04), with the same validation as the frontend (CP-REG-M01 to M04).
2. Register and sign in with Google, ask for the missing fields, and create an account without a local password or email validation (CP-REG-U01, U02, CP-LOGIN-U01).
3. Sign in by email or phone, count failures per account, lock the account for 15 minutes after the fifth failure within 60 seconds, and unlock it early through an emailed reset link (CP-LOGIN-S01, M02, C1).
4. Issue the application JWE, rotate refresh tokens and revoke tokens on logout (CP-LOGIN-S02, M01, M03, M04, U02).
5. Place each account in its shard by country of residence and route email and phone sign-in to that shard without probing the others (CP-REG-U03, CP-LOGIN-U03, U04).
6. Let customers view and edit their profile, upload an avatar that is resized and compressed, and move the account when a new country changes its shard (CP-PROFILE-S01, M01, U01, U02).
7. Seed the admin accounts; there is no admin registration form (C5).

| Does not | Owner |
|---|---|
| Send emails | notification-service, from the two events of section 7 |
| Rate limit, check CSRF tokens or run the sign-in circuit breaker | API Gateway (T26) |
| Store the full name of a guest | order-service, typed in the booking form (N2) |
| Hold Premium membership or reviews | premium-service / review-service |
| Answer other services' lookups of a customer | Nobody calls it: services read the JWE claims (N1, N6) |
| Call PP or the PMS | order-service, search-service, premium-service, review-service |

## 3. Technology and data stores

| Item | Choice |
|---|---|
| Runtime | Spring Boot 3, Java 21, Spring Web, Spring Security, Spring Data JPA, Spring Data Redis, Spring Kafka, Flyway, Eureka client |
| Sign-in libraries | Spring Security OAuth2 client for Google (OpenID Connect); Nimbus JOSE + JWT for signing and encrypting tokens; passwords hashed with bcrypt or Argon2id (T15) |
| Shard routing | One connection pool per database; the shard is chosen per request from the route (section 3 of T15) |
| Avatars | MinIO Java SDK; an image library that resizes to 256 × 256 and writes WebP (size is a T15 proposal) |
| Databases | `identity_directory` (global) and `account_shard_1`, `account_shard_2`, each with its own connection string used only by identity-service (BE-U03). Tables: T15 section 1 |
| Cache | `Identity Cache [Container: Redis]`: shard routes, failed-login counters and pending Google registrations (T15 section 6) |
| Revocation | `Token Revocation Store [Container: Redis]`, dedicated instance (CP-LOGIN-M04). identity-service is the only writer; the gateway and every service read it (K59) |
| Object storage | `Avatar Storage [Container: MinIO]`, bucket `cp-avatars` |
| Discovery | `Service Discovery [Container: Eureka]`, app name `cp-identity-service`, authenticated registration, heartbeat every 5 seconds (BE-U06, T26 section 3) |

## 4. Instances

Two instances (`Identity Service x 2`). The gateway balances between them and skips an instance whose sign-in breaker is open (BE-U07, BE-U08, T26 section 2.5). An instance keeps no HTTP session: accounts and tokens are in the databases, counters and routes in Redis, and the Google sign-in state in a cookie, so either instance can serve the next request. Both instances run the background jobs (outbox relay, clean-up of unfinished registrations, resuming shard moves); a job locks the rows it takes, so one row is handled by one instance at a time.

## 5. HTTP endpoints and token checks

Gateway route: `/api/identity/**` (K58). The paths below are proposed for the frontend and gateway owners; on 29/11 the gateway owner accepted to open exactly the paths marked "Public" (open point 1). "Public" means the gateway lets the request through without a session (T26 section 2.2); the limit column names the rule of T26 section 2.4.

| Method | Path | Access | Purpose | Limit |
|---|---|---|---|---|
| GET | `/api/identity/countries` | Public | Country list of the registration and profile forms (CP-REG-S04) | RL-4 |
| POST | `/api/identity/registrations` | Public | Local registration (CP-REG-S01, S02) | RL-2 |
| POST | `/api/identity/activations` | Public | Activate with `customerId` and the token of the email link (CP-REG-S03) | RL-2 |
| POST | `/api/identity/activations/resends` | Public | Send a new activation link. Same answer whether or not the email has a pending account | RL-2 |
| POST | `/api/identity/sessions` | Public, circuit breaker | Sign in with email or phone and password (CP-LOGIN-S01) | RL-1 |
| GET | `/api/identity/sso/google` | Public | Start Google sign-in: redirect to Google | RL-1 |
| GET | `/api/identity/sso/google/callback` | Public | Google returns here; sign in, or ask for the missing fields | RL-1 |
| POST | `/api/identity/sso/google/registrations` | Public, needs the `cp_sso` cookie | Complete the missing fields, create the SSO account and sign the customer in (CP-REG-U02, CP-LOGIN-U01) | RL-2 |
| POST | `/api/identity/sessions/refresh` | Public, needs the refresh cookie | Rotate the refresh token and issue a new access token (CP-LOGIN-U02) | RL-3 |
| POST | `/api/identity/password-resets` | Public | Set a new password with the token of the lock email; unlocks the account (C1) | RL-2 |
| DELETE | `/api/identity/sessions/current` | Session | Logout (CP-LOGIN-M03) | RL-5 |
| GET | `/api/identity/me` | Session | Own account and profile (CP-PROFILE-S01) | RL-5 |
| PUT | `/api/identity/me` | Session | Edit own profile, country included; may move the account (CP-PROFILE-U01, U02). Sets a new `cp_access` with the saved name and email (section 6) | RL-5 |
| PUT | `/api/identity/me/avatar` | Session | Upload an avatar (CP-PROFILE-M01) | RL-5 |
| GET | `/api/identity/me/avatar` | Session | Return the resized avatar; MinIO is not reachable from the browser | RL-5 |

| Step | Who | Check |
|---|---|---|
| 1 | API Gateway | With an access cookie: decrypts the JWE, verifies the signature, checks expiry and revocation in `Token Revocation Store`; checks the CSRF token on `POST`, `PUT`, `PATCH` and `DELETE`; applies the rate limit; then routes (T26 section 2.3) |
| 2 | Identity Security Filter inside identity-service | Decrypts the JWE again, verifies the signature, expiry and revocation, and reads `accountId` and `role` (O2, K32) |
| 3 | Identity logic | The `/me` paths act only on the `accountId` of the token; no path takes another account's ID from a signed-in browser |

**Paths that ignore `cp_access`.** On `POST /api/identity/sessions`, the three `/api/identity/sso/google` paths and `POST /api/identity/sessions/refresh`, steps 1 and 2 do not read the access cookie, so an old cookie that no longer decrypts cannot block the request that replaces it. The Security Filter must skip it too, because the gateway forwards the cookie to the service (T26 section 2.3, step 6). The CSRF check and the rate limits still apply.

**Sign-in answers (CP-LOGIN-U06).** Errors use the contract's error object. Invalid credentials and unavailability stay distinct: the gateway's breaker never counts a `4xx` answer as a failure, and counts a `5xx` answer of the service (T26 section 2.5).

| Case | Answer |
|---|---|
| Unknown identifier, wrong password, or password sign-in on an SSO account | `401 INVALID_CREDENTIALS` |
| Account not yet activated | `403 ACCOUNT_NOT_ACTIVATED` |
| Account locked | `423 ACCOUNT_LOCKED` with `lockedUntil` |
| Failed-login counter or the account's database not reachable | `503 SERVICE_UNAVAILABLE`, `retryable` true; no access is granted |
| No healthy instance, or both breakers open (from the gateway) | `503 LOGIN_UNAVAILABLE`, `retryable` true |

The breaker covers only `POST /api/identity/sessions`. The Google paths keep their rate limits and the rule for an instance that is down (BE-U07), so a slow answer from Google cannot close password sign-in on a healthy instance.

## 6. Tokens and cookies

The token format, claim names, cookie names and lifetimes are proposals of this note; the cookie transport itself is decided (K68).

**Access token.** A JWT signed with identity-service's private key (RS256), then encrypted as a JWE (`dir`, A256GCM) with a key shared by the API Gateway and the services. The gateway and the services also hold the public key. Only identity-service holds the private key, so a service that can read a token cannot create one. Keys are deployment variables, never stored in the vault. From Simplex to Medium the signed token (JWS) is replaced by this JWE (CP-LOGIN-M01).

| Claim | Value | Read by |
|---|---|---|
| `jti` | Token ID, the key of a revocation | Gateway and every Security Filter |
| `accountId` | `customer_account.customer_id`, sent onward as `customerId` | Gateway (rate limit RL-5) and every service (N1) |
| `role` | `CUSTOMER` or `ADMIN` | Services (CP-LOGIN-S02, C5) |
| `displayName` | Optional; absent when the customer chose none | review-service (N6) |
| `email` | `customer_account.email` | premium-service, for `membership.contact_email` (open point 2) |
| `idp` | SSO sessions only: `provider`, and Google's `sub` and `email`, read from `sso_identity` (`subject`, `linked_email`), so a refresh can issue them again. Google's `name` is not kept | Evidence of CP-LOGIN-U01 |
| `sid` | `refresh_token.family_id` of the session | identity-service, on logout |
| `iat`, `exp` | Issue and expiry time | Gateway and every Security Filter |

| Cookie | Holds | Attributes | Lifetime |
|---|---|---|---|
| `cp_access` | The access JWE | `HttpOnly`, `Secure`, `SameSite=Strict`, `Path=/`, host `api-cp` only | `Max-Age` 30 seconds shorter than the token, so the browser stops sending it before it expires |
| `cp_refresh` | Random refresh token and `customerId`; only the hash is stored | `HttpOnly`, `Secure`, `SameSite=Strict`, `Path=/api/identity/sessions/refresh` | 7 days |
| `cp_sso` | Encrypted `state`, `nonce` and PKCE verifier of a Google sign-in | `HttpOnly`, `Secure`, `SameSite=Lax`, `Path=/api/identity/sso`. `Lax`, because the browser comes back from Google in a cross-site navigation | 15 minutes. When the callback asks for the missing fields, it sets the cookie again for 15 minutes, so the form and `identity:sso:pending:{state}` expire together |

| Value | Lifetime |
|---|---|
| Access token | 15 minutes |
| Refresh token | 7 days, rotated at each use; reuse of a rotated token revokes the family (T15 section 4.3) |
| Activation link | 24 hours |
| Password reset link | 1 hour |

- After a sign-in or refresh, the response body carries only the account ID, role and display name (K68). After the Google callback the browser is redirected to the frontend, which reads the same three values from `GET /api/identity/me`.
- A completed Google sign-up signs the customer in at once. After it creates the account, `POST /api/identity/sso/google/registrations` sets `cp_access` and `cp_refresh` (`session_type` `SSO`), clears `cp_sso` and returns the same three values. The `idp` claim comes from the `sso_identity` row just written, and the pending Google data is deleted (T15 section 6). A rejected or unfinished sign-up sets no session cookie; if the account was still created, for example by the clean-up job, the customer signs in with Google.
- A profile edit issues the access token again. When `PUT /api/identity/me` saves a change, the response sets a new `cp_access` built from the saved row: the new `displayName` and `email`, the same `accountId`, `role`, `sid` and `idp`, a new `jti`, and the `exp` of the token it replaces, so an edit does not lengthen the session. `cp_refresh` is not touched. A review written right after the edit therefore carries the new name (N6, T34), and premium-service reads the new email. The replaced token is not revoked: it belongs to the same session and differs only in these two claims, and revoking it would make a request already in flight from another tab answer `401`. A failed or rejected edit sets no cookie. Other sessions of the account keep the old claims until their next refresh (section 11).
- Logout writes `revoked:{jti}` with the token's remaining lifetime, revokes every refresh token of the family `sid` and clears both session cookies. It therefore does not need the refresh cookie, which the browser sends only to the refresh path.
- A refresh refused with `401` also clears `cp_access` and `cp_refresh` (`Max-Age=0`, each with its own `Path`), because a page script cannot delete an `HttpOnly` cookie. The browser then goes on as a guest on public routes, instead of getting `401` there until the old access cookie expires. A `403`, `429` or `503` answer clears nothing, because it does not say that the session has ended.
- The activation and reset links open a frontend page that sends `customerId` and the token with a `POST`, so a mail scanner that follows the link does not use up the token.

## 7. Kafka topics

| Direction | Topic | Key | Payload | Created by | Purpose |
|---|---|---|---|---|---|
| Publishes via outbox | `cp.account.registered` | `customerId` | `customerId`, `email`, `activationUrl`, `expiresAt` | notification-service | Activation email (CP-REG-S03); also on a resend |
| Publishes via outbox | `cp.account.locked` | `customerId` | `customerId`, `email`, `lockedUntil`, `resetUrl` | notification-service | Lock notice with the reset link (CP-LOGIN-M02, C1) |
| Consumes | none | | | | |

**Event names.** Each topic carries one event and is named after it (O3, K52): account registered, account locked. An SSO registration publishes nothing, because the account is active at once.

```json
{
  "customerId": "a8f3c1d7-6e2b-4a9c-b4e1-7d5f2c8a3b62",
  "email": "guest@example.com",
  "activationUrl": "https://app-cp.example/activate?customerId=a8f3c1d7-6e2b-4a9c-b4e1-7d5f2c8a3b62&token=<one-time-token>",
  "expiresAt": "2026-11-30T09:00:00Z"
}
```

```json
{
  "customerId": "a8f3c1d7-6e2b-4a9c-b4e1-7d5f2c8a3b62",
  "email": "guest@example.com",
  "lockedUntil": "2026-11-29T09:15:00Z",
  "resetUrl": "https://app-cp.example/reset-password?customerId=a8f3c1d7-6e2b-4a9c-b4e1-7d5f2c8a3b62&token=<one-time-token>"
}
```

Each message uses the contract envelope (conventions 8.2). The business change and the `outbox_message` row are committed in one transaction in the account's shard, so a stopped broker delays an email and loses none (K51). notification-service creates both topics with three partitions, 24-hour retention and 1-hour segments, so a message is deleted about 25 hours after it is written (T26 notification note section 6), and reads them in the group `cp-notification` (K54, T25 section 4, open point 5); it drops a redelivered `messageId` through `processed_message`. identity-service connects with its own SASL/SCRAM user over TLS, whose ACLs let it write these two topics and read none (K75, K78). It has no `processed_message`, because it consumes nothing.

## 8. Connections to PP and external systems

| With | Purpose | Protocol at Ultimo | Earlier levels |
|---|---|---|---|
| Google Identity | Registration and sign-in with the one selected provider (CP-REG-U01, CP-LOGIN-U01) | OpenID Connect over HTTPS: authorization code flow with PKCE. The browser is redirected to Google; identity-service exchanges the code and verifies the ID token | Not used at Simplex and Medium |
| Email provider | None. notification-service sends the activation and lock emails over SMTP | | |
| Notification Service (internal) | Request those two emails | Kafka over SASL, `cp.account.registered`, `cp.account.locked` | Same events in the chosen microservice design |
| Provider Portal | None. Contract 1.0.0 has no identity API or topic. Customer fields reach PP only inside order-service's booking request (N2, PP-API-07), and passwords, passports and birthdays never cross the boundary | | |
| PMS | None (BE-U09 is served by search-service, order-service and review-service, K57) | | |

## 9. Relationships for the container diagram

| From | To | Label |
|---|---|---|
| API Gateway | Identity Service | Routes `/api/identity/**` `[REST, JSON]` |
| Microservices group | Service Discovery | Registers on start-up and sends heartbeats `[REST, JSON]` |
| Microservices group | Token Revocation Store | Checks token revocation |
| Identity Service | Token Revocation Store | Writes revoked tokens |
| Identity Service | Identity Cache | Reads/Writes shard routing and failed-login counters |
| Identity Service | Identity Directory Database | Reads/Writes the email and phone directory |
| Identity Service | Account Shard 1 Database | Reads/Writes accounts of shard 1 |
| Identity Service | Account Shard 2 Database | Reads/Writes accounts of shard 2 |
| Identity Service | Avatar Storage | Reads/Writes avatar images |
| Identity Service | Notification Service | Requests activation and unlock emails `[Kafka over SASL, cp.account.registered, cp.account.locked]` |
| Identity Service | Google Identity | Authenticates SSO users `[OpenID Connect over HTTPS]` |

These are the identity rows already on T27, unchanged. No Kafka broker box, and no arrow to PP, the PMS, PayPal or the email provider.

## 10. Behaviour per level and when a dependency fails

| Level | Registration | Sign-in and session | Data |
|---|---|---|---|
| Simplex | Local form, duplicate email rejected, activation email | Email or phone with password; signed token (JWS) | Account and profile |
| Medium | Password, email and phone rules in frontend and backend | JWE replaces JWS; lock after 5 failures in 60 seconds; logout and expiry checked in the dedicated Redis | Avatar resized and compressed |
| Ultimo (designed) | Google SSO with the missing fields; sharded placement | Short access and longer refresh tokens; routing through Redis; gateway circuit breaker | Two account shards; shard move on a change of country |

| Unavailable | Effect |
|---|---|
| One identity instance | The gateway uses the other one (T26 section 2.5) |
| Identity Cache | Sign-in answers `503`, because the failed-login counter cannot be checked; other routing reads the directory (T15 section 4.2) |
| Identity Directory Database | Registration, Google sign-in and routing on a cache miss answer `503`; password sign-in works for accounts whose route is cached |
| One account shard | Its accounts cannot sign in or edit; the other shard works |
| Token Revocation Store | The gateway answers `503 AUTH_STATE_UNAVAILABLE` to signed-in requests, logout included (T26 section 2.3) |
| Kafka | Registration and lockout still commit; the events wait in `outbox_message` and the emails arrive later |
| Notification Service for more than 24 hours | Activation and lock emails can leave their topics before they are sent. The customer asks for a new activation link (`POST /api/identity/activations/resends`); a lock ends after 15 minutes anyway |
| Avatar Storage | Avatar upload and display fail; everything else works |
| Google Identity | Google sign-in is unavailable; local accounts are not affected |

## 11. Design decisions and trade-offs

| Decision | Advantage | Limitation |
|---|---|---|
| One identity-service for registration, sign-in, tokens and profiles (R6) | A profile edit that moves the account updates the login routes in one service | Sign-in and profile traffic scale together |
| Signed, then encrypted token | Services verify a token without calling identity-service and cannot forge one; claims are unreadable in the browser | Every service holds the decryption key, and changing a key touches all of them |
| Tokens in `HttpOnly` cookies (K68) | Page scripts cannot steal a token | Needs the CSRF check at the gateway; frontend code never holds the JWE, so the evidence of CP-LOGIN-U01 is the `Set-Cookie` header and the decrypted payload |
| 15-minute access token, revocation by `jti` | A logged-out token is rejected at once, and a stolen one is short-lived | A password reset revokes the refresh tokens, but access tokens issued before it stay valid for up to 15 minutes, because their `jti` is not stored |
| Logout finds the session by the `sid` claim | The refresh cookie goes only to the refresh path | A logout with an expired access token needs one refresh first |
| A refresh refused with `401` clears both session cookies | A dead session cannot keep public routes, activation or password reset answering `401` | When two tabs send the same refresh token at once, the second is treated as reuse and revokes the family (T15 section 4.3). Its `401` also removes the cookies the first one received, so the customer is signed out at once, not when that access token expires |
| Google sign-in state in an encrypted cookie | No server session; either instance finishes the sign-in | One more cookie, with `SameSite=Lax` |
| A completed Google sign-up signs the customer in at once | No second trip to Google, and the first JWE with a user ID is issued as soon as that ID exists (CP-LOGIN-U01) | The session rests on a Google check made before the form was filled in, up to 15 minutes earlier; whoever holds that browser in between can finish the sign-up |
| A profile edit issues `cp_access` again in its own response | The browser that made the edit sends the new name and email at once, with no extra call and no change to the services that read the claims | Other signed-in sessions of the same account, for example on another device, keep the old `displayName` and `email` until their next refresh, at most 15 minutes; a review written there in that time is saved with the old name. Accepted: review-service copies the name when the review is created anyway, so earlier reviews keep the old name too (N6), and reaching every session would need a lookup per request or revoking all of the account's tokens |
| Avatar served through identity-service | MinIO stays private and the gateway remains the only entry | Each avatar read costs a service request |
| Emails requested as events | Registration does not wait for, or fail with, the email provider | The link with its one-time token stays in the Kafka topic until the 24-hour retention removes it (about 25 hours, with 1-hour segments), and an email not sent in that time can be lost (open point 5) |

## 12. Open points

| # | Point | Proposed handling / owner |
|---|---|---|
| 1 | Public paths at the gateway (T26 open point 3) and three changes to its checks | Closed on 29/11: Lam (T26) accepted all on #140. The gateway opens exactly the paths section 5 marks "Public", `GET /api/identity/countries` included (RL-4); it verifies the token's signature, ignores `cp_access` on sign-in and refresh, and keeps the Google paths outside the password sign-in breaker (section 5). The T26 gateway note took these words in #157 (note 13 sections 2.2 to 2.5, CC-12) |
| 2 | `email` claim for `membership.contact_email` (T09, T15 open point 5) | Closed on 30/11: Bach (T09, T10) accepted on #140. premium-service copies the claim into `membership.contact_email` on each authenticated call, and the reissue after `PUT /api/identity/me` (section 6) keeps it current. T09 and T10 record it in their own follow-up |
| 3 | Lifetimes (T15 open point 3), token algorithms, claim and cookie names | Closed on 30/11: Ngoc accepted the lifetimes and names of section 6 at the review of #140 |
| 4 | Endpoint paths | Closed on 30/11: the paths of T17 (#145, workflows of its section 4), the wireframes T49 (#144) and the gateway route of T26 (#157) are those of section 5 |
| 5 | Retention of `cp.account.registered` and `cp.account.locked` | Closed on 29/11: Lam (T25, T26) accepted 24 hours, the longest link lifetime, on #140. notification-service sets it when it creates the two topics (section 7). The T26 notification note took it in #157, with `segment.ms` of 1 hour so that Kafka does not keep a link for the 7-day default segment |

## 13. Consistency check

Desktop document-level check on 29/11/2026 against `main` at f37c491 and contract 1.0.0 at 7fe521c (contract PR #3, not yet merged); no implementation or runtime tests are claimed.

Staging re-check on 30/11/2026 against `main` at 72a993c, after #140, #145 and #157 were merged: CC-01 to CC-08 hold, CC-05 to CC-07 are updated below, and CC-09 and CC-10 are new. Documents only.

| ID | Check | Source | Result |
|---|---|---|---|
| CC-01 | Box texts and the eleven relationships | T27 diagram `01-container-backend.excalidraw.md` | Same text |
| CC-02 | Responsibility of the service and the email and SSO dependencies | Bounded-context proposal, Identity row and R6 | Matches; the email goes through notification-service, as on T27 |
| CC-03 | No synchronous call between CP services for customer data | N1, N2, N6 | Matches: claims and the booking form |
| CC-04 | Databases, Redis keys, bucket, shard key | T15 sections 1, 3 and 6, K66 | Matches |
| CC-05 | Topics, keys, payload fields, creator and group | T15 section 5, T25 section 4, T26 notification note section 6, K52, K54 | Matches. Note 12 section 6 has the 24-hour retention, with `segment.ms` of 1 hour (#157) |
| CC-06 | Route, public paths, cookies, CSRF, rate limits, circuit breaker | T26 sections 2.2 to 2.5, K58, K68 | Matches. Note 13 has the ten public paths, the signature check, the five paths that ignore `cp_access` and the breaker on password sign-in only (#157, CC-12 of note 13) |
| CC-07 | Claims `accountId`, `role`, `displayName`, `email` | T03, T10 and T35 token checks, T26 rule RL-5, N1; `email` for premium-service (open point 2) | Matches. T15 called the claim `customerId`; it is changed in the same pull request. The claims are issued again after a profile edit (section 6) |
| CC-08 | No identity API or topic with PP; customer fields of a booking | Contract `02-kafka-topics.md`, PP-API-07 `customer.*`, conventions section 9 | Matches: UUID `customerId`, E.164 phone, ISO country code; an SSO email may contain a dot (EXP-PP-06) |
| CC-09 | Paths the frontend calls, session kept in `HttpOnly` cookies, session restored with `GET /api/identity/me` | T17 frontend container diagram (`02-container-frontend.md` sections 1, 4 and 5, #145) | Matches: `POST /api/identity/sessions`, `GET /api/identity/sso/google`, `GET /api/identity/me`, `DELETE /api/identity/sessions/current`; HttpUtil refreshes once, as section 6 expects |
| CC-10 | Every endpoint and sign-in error code shown on the screens | T49 wireframes (`wireframes/03-identity-wireframes.md`, #144) | Matches section 5; the rate limit answer `429 RATE_LIMITED` is T26's |

## 🔗 Liên kết kiến thức
- [[technical-documents/sdd/14-identity-service-data-model|Identity Service Data Model (T15)]]
- [[technical-documents/sdd/13-backend-infrastructure-container|Backend Infrastructure Container (T26)]]
- [[technical-documents/sdd/12-notification-service-container|Notification Service Container (T26)]]
- [[technical-documents/c4/01-container-backend|Backend Container Diagram (T27)]]
- [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|Bounded-context proposal (N1, N2, N6, R6)]]
- [[design-rationales/frontend-design-rationales/02-session-token-in-httponly-cookie|Session Token in an HttpOnly Cookie (K68)]]
- [[design-rationales/01-decisions-log|Decisions Log (B8, C1, C5, K58, K59, K66, K68, K72)]]
