---
tags: [sdd, report, identity-service, milestone-1, pps]
aliases: [Identity Service Report Section, T18]
status: in-review
source: "T18 (#19); M1-D01, M1-P02; K41"
---
# Identity Service: report section (T18)

> [!abstract] Scope
> The identity-service section of the Milestone 1 report. It gives the service's responsibility and main entities (M1-D01), then traces registration, sign-in and the session across the diagrams (M1-P02), followed by Google sign-in and profile changes. Each part names the patterns it applies (K41). Names come from the backend container diagram, the data model and the frontend container diagram (T17). Section 2 shows where each name appears.

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Issue: cps-customer-portal-master#19 · Sources: [[technical-documents/sdd/14-identity-service-data-model|T15]] · [[technical-documents/sdd/18-identity-service-container|T16]] · [[technical-documents/c4/01-container-backend|T27]] · [[technical-documents/c4/02-container-frontend|T17]] · [[technical-documents/sdd/13-backend-infrastructure-container|T26]] · Security: [[technical-documents/sdd/20-security|T19]]

## Contents
1. Report text (responsibility, entities, feature coverage, workflows)
2. Name check (DoD test)
3. Patterns and where they appear
4. Open points

## 1. Report text

### 1.1 Responsibility

Identity Service owns the customer and admin accounts of the Customer Portal (CP SRS 2.1 to 2.3). It registers customers with an activation email or with Google, signs them in with an email address or a phone number, issues and revokes their session tokens, locks an account after repeated failed sign-ins, and keeps profiles and avatars. It places every account in the shard of the customer's country of residence, and it is the only service that reads passwords and account tables. Other services do not call it for customer data: they read the account ID, role and display name from the token. It consumes no Kafka topic and has no connection to the Provider Portal or the PMS. Admin accounts are seeded, so there is no admin registration form. On the backend container diagram it is drawn as two stacked boxes, because it runs 2 instances registered with Service Discovery.

### 1.2 Main entities and relationships

The entities are drawn in the Identity Service data model ("[Data Model - Crow's Foot ERD] Customer Portal - Identity Service"). Accounts are sharded by `country_code`, the country of residence, across Account Shard 1 Database and Account Shard 2 Database. The Identity Directory Database, which is not sharded, holds the lookups that sit above the shards.

| Database | Entity | What it holds | Relationships |
|---|---|---|---|
| Identity Directory Database | `customer_directory` | The shard of each account, and whether a registration or a move is in progress | One row per account (`customer_id`), so an account lives in exactly one shard |
| | `login_identifier` | Every email address, phone number and Google identity | Several rows per account; the composite primary key makes each identifier unique across both shards |
| | `country_shard_map` | The shard of each country, also used as the country list of the forms | `customer_account.country_code` refers to it |
| | `shard_migration` | Each move of an account to the other shard | Many per account over time |
| Each Account Shard Database | `customer_account` | Email, phone, password hash, account type (local or SSO), role and status | The account that a `customer_directory` row points to |
| | `customer_profile` | Birthday, optional passport number, display name and avatar key | Exactly one per account |
| | `sso_identity` | The Google identity of an SSO account | At most one per account |
| | `email_link_token` | Hashes of activation and password reset links | Many per account |
| | `account_lock` | Each lockout: when it started, when it ends and how it ended | Many per account |
| | `refresh_token` | Hashes of refresh tokens, grouped by sign-in session | Many per account |
| | `outbox_message` | Account events waiting for Kafka | Written in the same transaction as the account change |

The Identity Cache (Redis) keeps the routes from an account ID, email address or phone number to its shard, the count of failed sign-ins, and Google sign-ups that still miss some fields. The Token Revocation Store, a dedicated Redis instance, keeps the IDs of revoked tokens. Avatar Storage (MinIO) keeps the resized avatar images.

### 1.3 Feature coverage

| Requirement | Where it is covered |
|---|---|
| CP-REG-S01 local registration with the permitted fields only | Workflow 1.4, steps 1, 3 and 4; `customer_account`, `customer_profile` |
| CP-REG-S02 reject a duplicate email | Workflow 1.4, step 3; primary key of `login_identifier` |
| CP-REG-S03 activation email, password sign-in only after activation | Workflow 1.4, steps 4 and 5; `email_link_token` |
| CP-REG-S04 country of residence from a list | Workflow 1.4, steps 1 and 3; `country_shard_map` |
| CP-REG-M01 to M04 validation in frontend and backend | Workflow 1.4, steps 1 and 3 |
| CP-REG-U01, U02 Google sign-up | Section 1.6; `sso_identity`, `identity:sso:pending:{state}` |
| CP-REG-U03 shard key and placement | Workflow 1.4, steps 3 and 4; `customer_directory`, `country_shard_map` |
| CP-LOGIN-S01 sign in by email or phone | Workflow 1.5, steps 1 to 3 |
| CP-LOGIN-S02, M01 signed, then encrypted token with user ID and role | Workflow 1.5, step 5 |
| CP-LOGIN-M02 lock after 5 failures in 60 seconds | Workflow 1.5, step 4; `identity:login:fail:{customerId}`, `account_lock` |
| CP-LOGIN-M03, M04 revocation in a dedicated Redis | Workflow 1.5, steps 6 and 7; Token Revocation Store |
| CP-LOGIN-U01 application JWE after Google sign-in | Section 1.6 |
| CP-LOGIN-U02 short access token, longer refresh token | Workflow 1.5, steps 5 and 6; `refresh_token` |
| CP-LOGIN-U03, U04 route to the right shard through Redis | Workflow 1.5, step 3 |
| CP-LOGIN-U06 circuit breaker, unavailability apart from wrong credentials | Section 1.5, last paragraph |
| CP-PROFILE-S01, U01 view, edit and persist the profile | Section 1.7 |
| CP-PROFILE-M01 avatar resized and compressed | Section 1.7; Avatar Storage |
| CP-PROFILE-U02 move the account when the shard key changes | Section 1.7; `shard_migration` |

### 1.4 Workflow: a customer registers and activates the account

The steps follow "Container Diagram: Backend (Microservices)", the Identity Service data model and the frontend container diagram.

1. On the registration page, Page renders Auth Components. The form loads the country list, which comes from `country_shard_map`, and checks the email address, phone number and password before it sends anything (CP-REG-S04, M01 to M04). HttpUtil sends the registration to the API Gateway (Make API Calls, REST over HTTPS) with the CSRF token header.
2. The API Gateway checks the CSRF token and counts the request in the Rate Limit Store against the limit for sign-up from one IP address, 5 requests in 60 seconds. It looks up a healthy Identity Service instance in Service Discovery and routes `/api/identity/**` to it. No session is needed for this request.
3. Identity Service validates every field again, so a request that skips the frontend gets the same errors (CP-REG-M04). In one transaction on the Identity Directory Database it reserves the account: a `customer_directory` row with status `PENDING`, whose shard comes from `country_shard_map`, and one `login_identifier` row each for the email address and the phone number. A taken email address or phone number breaks the primary key, and the registration is rejected (CP-REG-S02, U03).
4. In one transaction on the chosen Account Shard Database it writes `customer_account` with status `PENDING_ACTIVATION`, `customer_profile`, an activation `email_link_token` and an `outbox_message` for `cp.account.registered`. It then marks the directory row `ACTIVE`. If the instance stops between these steps, a clean-up job completes or removes the reservation.
5. The outbox relay publishes `cp.account.registered` to Notification Service, which sends the activation email through the Email Provider. When the customer opens the link, the frontend sends the token back, and Identity Service marks it used and sets the account `ACTIVE`. Until then a password sign-in is refused (CP-REG-S03).

Patterns. The API Gateway pattern and the Service Discovery pattern give one entry point and a healthy instance. Directory-based sharding chooses the shard from the country of residence and keeps identifiers unique across shards. The Transactional Outbox pattern commits the account and its event together, so the activation request is not lost when Kafka is down.

### 1.5 Workflow: sign in with a phone number, use the session, sign out

1. Auth Components send the phone number, with its international calling code, and the password through HttpUtil.
2. The API Gateway checks the CSRF token, applies the sign-in limit for one IP address, 20 requests in 60 seconds, and routes the request to an Identity Service instance whose sign-in circuit is not open.
3. Identity Service reads `identity:route:phone:{phone}` from the Identity Cache to get the shard and the customer ID. On a miss it reads `login_identifier` with `customer_directory` and fills the key again. It then reads `customer_account` in that shard only, without probing the other shard (CP-LOGIN-U03, U04). Email sign-in works in the same way with `identity:route:email:{email}`. An account that is not yet activated, or that was created with Google, cannot sign in with a password.
4. If the password is wrong, Identity Service adds the failure to `identity:login:fail:{customerId}`, which counts email and phone attempts together. The fifth failure within 60 seconds sets the account `LOCKED` and writes an `account_lock` of 15 minutes, a password reset `email_link_token` and an `outbox_message` for `cp.account.locked`. Notification Service emails the reset link. A customer who uses the link sets a new password, ends the lock early and revokes the account's refresh tokens (CP-LOGIN-M02).
5. If the password is right, Identity Service clears the counter, stores a `refresh_token` and issues two tokens: an access token that lasts 15 minutes, signed by Identity Service and then encrypted as a JWE that carries `accountId`, the role and the display name, and a refresh token that lasts 7 days. Both reach the browser as HttpOnly cookies. The response body holds only the account ID, role and display name, which Auth Components put in State Management and Security reads to guard pages (CP-LOGIN-S02, M01, U02).
6. The browser adds the access token to every later request. The API Gateway decrypts it, verifies the signature and the expiry, and looks its ID up in the Token Revocation Store; the Security Filter of the receiving service checks the token again. When the access token has expired, HttpUtil asks Identity Service once for a new one with the refresh token. Each refresh token works once, and using an old one again ends the whole session (CP-LOGIN-U02).
7. On sign-out, Identity Service writes `revoked:{jti}` to the Token Revocation Store for the rest of the token's lifetime, revokes the refresh tokens of the session and clears the cookies, so a copy of the token is refused everywhere (CP-LOGIN-M03, M04).

When sign-in is unavailable. The API Gateway keeps one circuit breaker for each Identity Service instance. It skips an instance whose circuit is open and sends trial requests to it after 10 seconds. When no instance can take the request, the gateway answers 503 and the page says that sign-in is unavailable for the moment, which differs from the message for a wrong password. If the Identity Cache is down, Identity Service also answers 503, because it cannot check the count of failed sign-ins. Nobody is signed in without a password check or Google's confirmation (CP-LOGIN-U06).

Patterns. The Identity Cache is filled by cache-aside. The account lock and the gateway's rate limit slow down password guessing. The Token Revocation Store is a token deny-list, and checking it at the gateway and again in each service is defence in depth. The Circuit Breaker pattern fails fast on a broken instance and lets it come back. In the frontend, Security is a Facade over the signed-in session.

### 1.6 Sign up and sign in with Google

Auth Components send the browser to Identity Service, which redirects it to Google Identity (OpenID Connect over HTTPS). When the customer returns, Identity Service verifies Google's answer and looks the Google identity up in `login_identifier`. For a known identity, it reads the account in its shard and issues the same two cookies; the access token also carries Google's identity data in the `idp` claim, together with `accountId` and the role (CP-LOGIN-U01, U02). For a new identity, the Google data waits in `identity:sso:pending:{state}` while the frontend asks for the phone number, country of residence, birthday and optional passport number. Identity Service then creates the account as in section 1.4, with account type SSO, no password, no activation email and an `sso_identity` row (CP-REG-U01, U02), and signs the customer in at once with the same two cookies, so the customer does not go back to Google. If the Google email address or the phone number already belongs to an account, the sign-up is rejected and no session is created.

Patterns. One `login_identifier` table lets the same directory-based sharding route Google, email and phone sign-ins.

### 1.7 Profile, avatar and moving an account

Profile Components read and save the customer's own account through the API Gateway; Identity Service acts only on the `accountId` in the token. An edit that keeps the shard updates `customer_account` and `customer_profile` in place, with a version check, and returns the saved account with a new access cookie that carries the saved display name, so a review written next shows that name (CP-PROFILE-S01, U01). A new email address or phone number first replaces its `login_identifier` row, so a duplicate is rejected before anything else changes. An uploaded avatar is resized and compressed, stored in Avatar Storage and referenced by `customer_profile.avatar_object_key` (CP-PROFILE-M01). A new country of residence that maps to the other shard moves the account. Identity Service marks the `customer_directory` row `MIGRATING`, copies the account's rows to the target shard, points the directory at it and deletes the routing keys, then removes the old rows, recording each step in `shard_migration`. Profile reads and sign-in keep using the old shard until the switch, and edits are refused during the few seconds of the move (CP-PROFILE-U02).

Patterns. Because directory-based sharding keeps the location of an account in one directory row, moving the account changes that row and not the way other services identify the customer. Database per Service keeps all of these tables private to Identity Service.

## 2. Name check (DoD test)

| Name | Where it appears |
|---|---|
| Identity Service, API Gateway, Service Discovery, Rate Limit Store, Token Revocation Store, Identity Cache, Notification Service, Email Provider, Google Identity | T27 boxes |
| Identity Directory Database, Account Shard 1 Database, Account Shard 2 Database, Avatar Storage | T27 databases and store |
| "Runs 2 instances registered with Service Discovery" | T27, Identity Service box |
| Make API Calls (REST over HTTPS, JSON); Looks up healthy instances; Routes `/api/identity/**` | T27 arrows |
| `cp.account.registered`, `cp.account.locked`; OpenID Connect over HTTPS | T27 arrows from Identity Service |
| `customer_directory`, `login_identifier`, `country_shard_map`, `shard_migration`, `customer_account`, `customer_profile`, `sso_identity`, `email_link_token`, `account_lock`, `refresh_token`, `outbox_message`, `country_code`, `avatar_object_key` | T15 ERD (T36 copies it) |
| `identity:route:email:{email}`, `identity:route:phone:{phone}`, `identity:login:fail:{customerId}`, `identity:sso:pending:{state}`, `revoked:{jti}` | T15 ERD, Redis boxes; T15 section 6 |
| `accountId`, `idp`; clean-up job; outbox relay | T15 sections 2.5, 4.1, 4.4 and 10 |
| Security Filter | Backend component diagrams: Order Security Filter (T04) and Premium Security Filter (T11), both [Component: Spring Security] |
| Page, Security, State Management, HttpUtil | Frontend container diagram (T17) and T37 frontend component diagram |
| Auth Components, Profile Components | Frontend container diagram (T17), Components group |

## 3. Patterns and where they appear

| Pattern | Part | Diagram or model |
|---|---|---|
| API Gateway, Service Discovery | 1.4, step 2 | T27 |
| Directory-based sharding | 1.4, step 3; 1.6; 1.7 | T15 (`customer_directory`, `login_identifier`, `country_shard_map`), T27 account shards |
| Transactional Outbox | 1.4, steps 4 and 5 | T15 (`outbox_message`) |
| Cache-aside | 1.5, step 3 | T15 (`identity:route:*`), T27 Identity Cache |
| Rate limiting, account lockout | 1.5, steps 2 and 4 | T27 Rate Limit Store; T15 (`identity:login:fail`, `account_lock`) |
| Token deny-list, defence in depth | 1.5, steps 6 and 7 | T27 Token Revocation Store and its arrows; T04 and T11 Security Filter |
| Circuit Breaker | 1.5, last paragraph | T27 API Gateway ("circuit breaker for login") |
| Facade | 1.5, step 5 | T37 (Security) |
| Database per Service | 1.7 | T27 arrows to the identity databases |

## 4. Open points

| # | Point | Owner | Action |
|---|---|---|---|
| 1 | The frontend container diagram (T17, #145) draws Auth Components and Profile Components with the names used here, and its Page, Security, State Management and HttpUtil match section 1 | Quan (T17) | Closed on 30/11: #145 is merged, and section 2 matches `02-container-frontend.md` section 1 |
| 2 | Token lifetimes, the signature check at the gateway and the endpoints come from T16 (#140). The signature check was accepted by the lead on #140 and had to reach T26 | Quan (T16), Lam (T26) | Closed on 30/11: #140 and #157 are merged. Section 1.5 matches T16 sections 5 and 6 and note 13 sections 2.3 to 2.5 (signature check, breaker probe after 10 seconds). Section 1.7 now names the new access cookie of a profile edit (T16 section 6) |
| 3 | The two rate limits are RL-1 and RL-2 of T26 section 2.4 | Lam (T28) | Closed on 30/11: T28 (#153, `23-search-notification-gateway-report.md` section 1) gives 20 sign-in requests a minute and 5 for sign-up, activation and password reset |
| 4 | Security Filter texts come from T04 (#142) and T11 (#115) | Quan | Closed on 01/12: #142 and #115 are merged. `03-component-order-service` draws Order Security Filter and `04-component-premium-service` draws Premium Security Filter, so the name check of section 2 is met for every name |

## 🔗 Related notes
- [[technical-documents/sdd/14-identity-service-data-model|Identity service data model (T15)]]
- [[technical-documents/sdd/18-identity-service-container|Identity service container (T16)]]
- [[technical-documents/sdd/20-security|Security (T19)]]
- [[technical-documents/c4/01-container-backend|Backend container diagram (T27)]]
- [[technical-documents/c4/02-container-frontend|Frontend container diagram (T17)]]
- [[technical-documents/c4/05-component-review-components|Review Components (T37)]]
- [[design-rationales/01-decisions-log|Decisions Log (K41, K66, K68)]]
