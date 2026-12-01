---
tags: [wireframes, ux-ui, identity-service, milestone-1, pps]
aliases: [Identity Wireframes, T49]
status: in-review
---
# 🖼️ Registration, sign-in and profile — Wireframes (T49)

> [!abstract] Summary
> Low-fidelity wireframes of the identity features (CP SRS 2.1 to 2.3): sign-up and activation, sign-in with its messages, password reset after a lock, Google sign-up completion, and the profile. Black and white, primary buttons filled, as in the UI style rationale (Flat Design). Each screen has numbered callouts; the table under each image says which requirement each callout serves and which headless component of T38 it reuses. Endpoints and sign-in error codes are those of T16 section 5; the rate limit answer is from T26 section 2.4.

**Navigation:** ⬆ [[technical-documents/wireframes/00-index|Wireframes]] · Issue: cps-customer-portal-master#50 · Endpoints: [[technical-documents/sdd/18-identity-service-container|Identity container (T16)]] · Feature boxes: [[technical-documents/c4/02-container-frontend|Frontend container (T17)]] · Workflows: [[technical-documents/sdd/19-identity-service-report|Identity report section (T18)]]

## Contents
1. Sign up and activate
2. Sign in
3. Reset a password and finish a Google sign-up
4. My profile
5. Walk-through of the feature
6. Design choices
7. Open points

## 1. Sign up and activate

![Sign up and activate an account](images/T49-wireframe-1-sign-up.png)

Pages: sign-up page and activation page. Feature box: Auth Components.

| # | What it shows | Requirement | Reuses |
|---|---|---|---|
| 1 | Continue with Google | CP-REG-U01 | |
| 2 | The email error under the field; identity-service applies the same rule | CP-REG-M02, M04 | |
| 3 | Calling code and number, the same form as sign-in by phone | CP-REG-M03 | |
| 4 | Country of residence from a list, separate from the calling code; `GET /api/identity/countries` | CP-REG-S04, U03 | Status View (T38) while the list loads |
| 5 | The password rules, ticked while the customer types; only the permitted fields | CP-REG-M01, S01 | |
| 6 | A taken email or phone number | CP-REG-S02 | |
| 7 | Check your email, with a resend button | CP-REG-S03 | |
| 8 | The account is active | CP-REG-S03 | Status View (T38) while the token is checked |
| 9 | A used or expired activation link, with a new link | CP-REG-S03 | |

## 2. Sign in

![Sign in and the messages of the sign-in page](images/T49-wireframe-2-sign-in.png)

Page: sign-in page. Feature box: Auth Components. Admin accounts use the same page.

| # | What it shows | Requirement | Reuses |
|---|---|---|---|
| 1 | Email or phone with the password; `POST /api/identity/sessions` | CP-LOGIN-S01, U03, U04 | |
| 2 | Sign in with Google | CP-LOGIN-U01 | |
| 3 | `401 INVALID_CREDENTIALS`: one message for every wrong combination | CP-LOGIN-S01, U06 | |
| 4 | `403 ACCOUNT_NOT_ACTIVATED` with a resend button | CP-REG-S03 | |
| 5 | `423 ACCOUNT_LOCKED` with the time of `lockedUntil` | CP-LOGIN-M02 | |
| 6 | `429 RATE_LIMITED` with the wait of `Retry-After` | BE-U04 | |
| 7 | `503`: sign-in is unavailable, which differs from a wrong password | CP-LOGIN-U06, BE-U08 | |
| 8 | The session could not be renewed | CP-LOGIN-M03, U02 | |

## 3. Reset a password and finish a Google sign-up

![Reset a password and finish a Google sign-up](images/T49-wireframe-3-reset-and-google.png)

Pages: password reset page and Google sign-up page. Feature box: Auth Components.

| # | What it shows | Requirement | Reuses |
|---|---|---|---|
| 1 | The page of the link in the lock email; `POST /api/identity/password-resets` | CP-LOGIN-M02 (recovery), CP-REG-M01 | Status View (T38) while saving |
| 2 | What the reset does to the lock and to other devices | CP-LOGIN-M02, M03 | |
| 3 | Password saved, then sign in | CP-LOGIN-S01 | |
| 4 | A used or expired reset link | CP-LOGIN-M02 | |
| 5 | The missing fields after a first Google sign-in | CP-REG-U01, U02 | Status View (T38) while the country list loads |
| 6 | `POST /api/identity/sso/google/registrations`; no local password; the customer is then signed in | CP-REG-U02, U03, CP-LOGIN-U01 | |
| 7 | A taken email or phone number | CP-REG-S02 | |
| 8 | The Google data expired | CP-REG-U02 | |

## 4. My profile

![My profile](images/T49-wireframe-4-profile.png)

Page: profile page. Feature box: Profile Components; the account menu is on every signed-in page.

| # | What it shows | Requirement | Reuses |
|---|---|---|---|
| 1 | Sign out; `DELETE /api/identity/sessions/current` | CP-LOGIN-M03 | |
| 2 | Avatar upload and display; `PUT` and `GET /api/identity/me/avatar` | CP-PROFILE-M01 | |
| 3 | Optional display name used on reviews | CP-PROFILE-S01 | |
| 4 | Country of residence; a change can move the account to the other shard | CP-PROFILE-S01, U02, CP-REG-S04 | |
| 5 | `PUT /api/identity/me` returns the saved account | CP-PROFILE-S01, U01 | |
| 6 | A taken email or phone number | CP-PROFILE-S01 | |
| 7 | `409` while the account moves | CP-PROFILE-U02 | |
| 8 | Upload failed, the old photo stays | CP-PROFILE-M01 | |
| 9 | Loading and error of `GET /api/identity/me` | CP-PROFILE-S01 | Status View (T38) |

## 5. Walk-through of the feature

Linh lives in Vietnam. Minh uses Google.

1. Linh types an email with a dot before the @ and sees the error (section 1, callout 2), corrects it, meets every password rule (callout 5) and creates the account. The page asks Linh to check the email (callout 7). CP-REG-S01, M01, M02.
2. A password sign-in before activation shows the activation message (section 2, callout 4). Linh opens the link and the account is active (section 1, callout 8). CP-REG-S03.
3. Linh signs in with the phone number (section 2, callout 1). CP-LOGIN-S01.
4. On another evening Linh types a wrong password five times within 60 seconds: first the wrong-details message (callout 3), then the lock with its end time (callout 5). CP-LOGIN-M02.
5. Linh opens the link in the lock email, sets a new password (section 3, callouts 1 to 3) and signs in again.
6. On the profile Linh sets a display name and a photo (section 4, callouts 2 and 3), then changes the country to Thailand, which maps to the other shard, and saves (callouts 4 and 5). A second save during the move asks Linh to wait (callout 7). CP-PROFILE-S01, M01, U01, U02.
7. Linh signs out from the account menu (callout 1). CP-LOGIN-M03.
8. Minh chooses Continue with Google, fills the missing fields (section 3, callouts 5 and 6), is signed in at once and later signs in with Google again (section 2, callout 2). CP-REG-U01, U02, CP-LOGIN-U01.
9. While identity-service is unavailable, a password sign-in by Linh shows the unavailable message and Linh is not signed in (section 2, callout 7). CP-LOGIN-U06.

## 6. Design choices

| Choice | Reason |
|---|---|
| The sign-in page does not show how many attempts are left | The threshold of 5 failures in 60 seconds helps an attacker to pace guesses; a real customer sees when the lock ends |
| One message for an unknown identifier, a wrong password and a Google account | T16 returns the same code for all three, so the page cannot tell them apart |
| No forgot-password link | The design has no such endpoint: a reset link comes only with the lock email (decision C1), and the SRS asks for no separate recovery page |
| Sign-in unavailable is a separate message with a dashed frame | CP-LOGIN-U06 keeps invalid credentials apart from unavailability |

## 7. Open points

| # | Point | Owner |
|---|---|---|
| 1 | Closed on 30/11: finishing a Google sign-up signs the customer in at once (T16 sections 5 and 6) | Quan (T16) |
| 2 | The frontend container diagram (T17, #145) draws Auth Components and Profile Components with the names used here, and its open point 2 records that these screens reuse Status View. Closed on 30/11: #145 is merged with these names (`02-container-frontend.md` section 1) | Quan (T17) |
| 3 | Endpoints, error codes, link lifetimes and the avatar size come from T16 and T15. Closed on 30/11: #140 is merged after Ngoc's review accepted them, and the gateway note took the public paths and `429 RATE_LIMITED` (#157, note 13 sections 2.2 and 2.4). Every callout path is in T16 section 5 (T16 CC-10) | Quan |
| 4 | The account menu and the top bar are shared with T47, T48, T50 and T51 | Owners of the wireframes |
| 5 | Mobile layouts are not drawn. M1 does not ask for wireframes; the M2 UX/UI rubric asks for responsive design on mobile and desktop at Good and Excellent | Quan, M2 |

## 🔗 Liên kết kiến thức
- [[design-rationales/frontend-design-rationales/01-ui-styles-rationale|UI style rationale]]
- [[technical-documents/c4/06-component-headless-components|Headless Components (T38)]]
- [[technical-documents/sdd/18-identity-service-container|Identity service container (T16), endpoints]]
- [[technical-documents/sdd/14-identity-service-data-model|Identity service data model (T15)]]
- [[technical-documents/sdd/19-identity-service-report|Identity report section (T18)]]
- [[technical-documents/c4/02-container-frontend|Frontend container diagram (T17), feature boxes]]
