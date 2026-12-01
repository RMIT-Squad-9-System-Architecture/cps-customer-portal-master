---
tags: [sdd, quality-attribute, security, identity-service, milestone-1, pps]
aliases: [Security, T19 Security]
status: in-review
source: "T19 (#20); M1-P03; five-part frame in c4-rules/04 section 1; K41"
---
# Security: two advantages and two limitations

> [!abstract] Scope
> The Security section of the Milestone 1 report (M1-P03). Each paragraph follows the five-part frame in `c4-rules/04` section 1: quality, claim, evidence, explanation, context, and names the pattern it applies inside its explanation (K41). Advantage paragraphs do not mention limitations; the trade-off is shown by the separate limitation paragraphs. Evidence comes from the backend container diagram (T27), the backend component diagrams (T04, T11), the identity-service data model (T15, copied into T36) and the SRS.

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Issue: cps-customer-portal-master#20 · Related: [[technical-documents/sdd/19-identity-service-report|Identity report section (T18)]] · [[technical-documents/sdd/14-identity-service-data-model|Identity-service data model]]

## 1. Report text

**Security, advantage 1.** A signed-out token is refused inside the services as well as at the entry point. CP-LOGIN-M03 and CP-LOGIN-M04 require revoked tokens to be rejected through a dedicated Redis, and the backend container diagram draws it as the Token Revocation Store: Identity Service writes revoked tokens to it, and both the API Gateway and the Microservices group check token revocation there. The component diagram of Order Service starts with the Order Security Filter, which checks every token itself. The design applies defence in depth with a token deny-list: when a customer signs out on a shared hotel computer, Identity Service writes the token's ID to the store, so a copy of the token taken from that browser is refused by the API Gateway, and a request that reaches Order Service from inside the network without passing the gateway still meets the Order Security Filter, which decrypts the token, checks its revocation and requires the customer role. One bypassed or wrongly configured layer therefore does not open bookings, payments or personal details to a dead session, which protects RoomScanner from fraudulent bookings and cancellations and keeps customers willing to pay on the platform.

**Security, advantage 2.** Password guessing is capped for each account, whichever identifier the attacker uses, and for each client address. CP-LOGIN-M02 requires failed attempts by email and by phone to count together. The identity-service data model keeps one counter per account, `identity:login:fail:{customerId}`, with a 60-second window, and records each lock in `account_lock` with its `locked_until` time; on the backend container diagram, Identity Service reads and writes failed-login counters in the Identity Cache, and the API Gateway reads and writes request counters in the Rate Limit Store. Account lockout and rate limiting at the gateway work on different keys: an attacker who tries passwords for one customer, alternating between the email address and the phone number, adds to the same counter, and the fifth failure within 60 seconds locks the account for 15 minutes and emails the owner a reset link, while an attacker who tries one common password on many accounts from one address stays under every account's counter but meets the gateway's limit of 20 sign-in requests a minute for that address. Taking over accounts, with the passport numbers and bookings inside them, becomes slow and noticeable, so RoomScanner spends less on recovering stolen accounts and refunding bookings made through them.

**Security, limitation 1.** The contents of every customer's token stay private only while every token checker keeps the same secret. CP-LOGIN-M01 requires the identity data to be encrypted in a JWE, and on the diagrams the checkers open it themselves: the API Gateway makes the first token check, the Order Security Filter decrypts the JWE and the Premium Security Filter checks it again. The design validates self-contained tokens locally with direct encryption, so the API Gateway and all six services hold one symmetric key. If that key leaks from any one of them, for example through a vulnerable library in Search Service, whoever holds it can read the account ID, role, email address and display name, and the Google identity of Google sign-ins, from every token they capture. They still cannot forge a token, because Identity Service signs each token with its own private key before encrypting it. Replacing the key means changing the gateway and all six services at the same moment, and every access token issued with the old key stops working at once. RoomScanner would have to tell customers that their identity data was exposed and run an emergency release of seven containers, which costs customer trust and the development time planned for features.

**Security, limitation 2.** Resetting a password does not immediately cut off someone who is already signed in. In the identity-service data model, `refresh_token` records each session with a `revoked_at` time, but no table records the access tokens that were issued, and the Token Revocation Store holds only the IDs that Identity Service writes to it, as `revoked:{jti}`. The design pairs short-lived access tokens and rotating refresh tokens with a deny-list, which can block an access token only when its ID is known at that moment. Suppose a stranger signs in with a customer's leaked password, the account is later locked after failed attempts, and the customer sets a new password from the emailed link: the reset revokes every refresh token, so the stranger cannot renew the session, but the API Gateway and each Security Filter still accept the stranger's access token until it expires, up to 15 minutes later. In that time the stranger can read the profile with its passport number, change the contact email address or ask to cancel a booking. A customer who believes the account is safe again can still lose a booking or have personal data copied, and RoomScanner carries the refunds and complaints.

## 2. Five-part breakdown

| Paragraph | Quality | Claim | Evidence | Explanation | Context |
|---|---|---|---|---|---|
| Advantage 1 | Security, advantage | A signed-out token is refused inside the services too | CP-LOGIN-M03, M04; Token Revocation Store with "Writes revoked tokens" and two "Checks token revocation" arrows (T27); Order Security Filter (T04) | Defence in depth with a token deny-list: a copied token is refused at the gateway, and a request that skips the gateway meets the filter | No fraudulent bookings from dead sessions; customers keep paying on the platform |
| Advantage 2 | Security, advantage | Guessing is capped per account and per address | CP-LOGIN-M02; `identity:login:fail:{customerId}`, `account_lock.locked_until` (T15); Identity Cache and Rate Limit Store arrows (T27) | Account lockout and gateway rate limiting work on different keys: email and phone share one counter; spraying meets the per-address limit | Less cost for stolen accounts and refunds |
| Limitation 1 | Security, limitation | Token contents depend on every checker keeping one secret | CP-LOGIN-M01; first token check at the API Gateway (T27); Order and Premium Security Filters (T04, T11) | Local validation of self-contained tokens with direct encryption: one leaked key exposes every captured token but cannot forge one, since tokens are signed before encryption; replacing it touches seven containers | Disclosure to customers, emergency release, lost trust |
| Limitation 2 | Security, limitation | A password reset does not end open sessions at once | `refresh_token.revoked_at`, no table of access tokens, `revoked:{jti}` (T15); "Writes revoked tokens" (T27) | Short-lived access tokens with a deny-list: an unknown ID cannot be blocked for up to 15 minutes | A recovered customer can still lose a booking or data; refunds and complaints |

## 3. Evidence check

Every piece of evidence must be visible in a submitted diagram, the data model, the contract or the SRS (DoD item 3).

| ID | Evidence | Where it must appear | Status on 01/12 |
|---|---|---|---|
| EV-01 | Token Revocation Store; "Writes revoked tokens"; "Checks token revocation" from the API Gateway and from the Microservices group | T27 backend container diagram | On `main` |
| EV-02 | Order Security Filter, "Checks every token itself: decrypts the JWE, checks revocation, requires the CUSTOMER role" | T04 component diagram | On `main` (#142 merged): the same text is in the Order Security Filter box of `03-component-order-service` |
| EV-03 | Premium Security Filter, "Re-checks the JWE and token revocation" | T11 component diagram | On `main` (#115 merged): the Premium Security Filter box of `04-component-premium-service` says "Re-checks the JWE and token revocation; reads the account ID and role and enforces CUSTOMER or ADMIN access", so the quoted part matches |
| EV-04 | `identity:login:fail:{customerId}`, `account_lock.locked_until`, `refresh_token.revoked_at`, `revoked:{jti}` | T15 ERD and note, T36 | On `main` |
| EV-05 | "Reads/Writes shard routing and failed-login counters"; "Reads/Writes request counters"; "first token check" on the API Gateway | T27 | On `main` |
| EV-06 | CP-LOGIN-M01 to M04 | CP SRS v1.2, section 2.2 | Present |
| EV-07 | 20 sign-in requests a minute per address (RL-1), 15-minute access token, token signed with the identity-service private key before encryption | Explanation only, not evidence; from T26 section 2.4 and T16 section 6 | On `main`: RL-1 in note 13 section 2.4, and T16 section 6 (#140) |

## 4. Open points

| # | Point | Owner | Action |
|---|---|---|---|
| 1 | EV-02 and EV-03 quote the T04 and T11 component diagrams | Quan | Closed on 01/12: #142 and #115 are merged and both box texts on `main` match the quotes (section 3) |
| 2 | Resilience (T07) also looks at single points in the design | Dat, Quan | Closed on 30/11: T07 (#147, `21-resilience.md`) covers the outbox, the booking saga, the single Kafka broker and paid orders left pending. None of them is a point of this note, and this note names no single point of failure |

## 🔗 Related notes
- [[technical-documents/sdd/19-identity-service-report|Identity report section (T18)]]
- [[technical-documents/sdd/14-identity-service-data-model|Identity service data model (T15)]]
- [[technical-documents/sdd/18-identity-service-container|Identity service container (T16)]]
- [[c4-rules/04-c4-review-and-discussion|Design discussion frame (c4-rules/04)]]
- [[design-rationales/01-decisions-log|Decisions Log (K32, K41, K68)]]
