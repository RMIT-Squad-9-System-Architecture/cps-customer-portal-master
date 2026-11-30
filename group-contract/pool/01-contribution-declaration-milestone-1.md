---
tags: [group-contract, teamwork, contribution, milestone-1, pps]
aliases: [Contribution Declaration M1, TeamworkContribution M1]
status: draft
---
# 📋 Contribution Declaration of Team 18 — Milestone 1 draft

> [!abstract] Summary
> Draft of the M1 Contribution Declaration (T31, issue #32, TW-S09), filled into the Canvas template `TeamworkContribution.xlsx`: [`01-contribution-declaration-milestone-1.xlsx`](01-contribution-declaration-milestone-1.xlsx). Data taken from the board and GitHub on 30/11/2026. The GitHub evidence (TW-E01) can only be captured after the repositories become public, no earlier than 18:00 on 3/12 (TW-E02), so the file is rebuilt then with [`build-contribution-declaration.js`](build-contribution-declaration.js) and the screenshots are added.

**Navigation:** ⬆ [[group-contract/pool/00-index|Pool]] · ↔ [[group-contract/02-project-charter-milestone-1|Project Charter of Team 18]]

## 1. What the file holds

| Sheet | Content |
|---|---|
| `Tasks` (template) | Template structure kept; only cells filled. D2 `SQUAD 9 - TEAM 18 (CUSTOMER PORTAL)`; row 3 the five members in roster order with their GitHub usernames; for each member the assigned board tasks and the formal PR reviews they gave, in the area of the reviewed task (ERD rows 6 to 8, Architecture 9 to 17, UX/UI 19 to 24, Reporting 39 to 42). Target Date is the deadline of the issue, Date Completed the date the issue was closed (Vietnam time), `open` while it is not closed. Front-end and Back-end Development stay empty in M1 |
| `GitHub evidence` | One row per member: full name next to the username (TW-E01), commits on `main` of the CP vault and the contract repo, issues assigned, PRs merged / open, formal reviews given, the `commits?author=` link, and a column for the Contributors screenshot |
| `PRs and issues` | One row per assigned issue, authored PR and review, with state, date and URL, so every line of `Tasks` can be traced (DoD test item) |

Choices made in the file:
- **Template banner.** The template puts the `MILESTONE 2` banner (row 18) above UX/UI, Front-end, Back-end and Reporting. Our M1 wireframes and report work go into those rows with an `M1:` prefix, so they are not read as M2 work.
- **API contract, PayPal sandbox and PMS tasks** are counted as Architecture (integration design); **teamwork and minutes** as Reporting.
- **Reviews** come from formal GitHub reviews only (Copilot and self-reviews left out). Reviews written only as issue or PR comments are not counted yet; add them by hand if a member wants them listed.
- **Contract PR #3** of `squad-9-room-scanner-api-contract` has no task code in its title, so it is mapped to T24.
- **M2 issues** (T57 to T63, label `enhancement`) are left out.

## 2. Summary on 30/11/2026

| Member | GitHub | ERD | Architecture | UX/UI | Reporting | PRs merged / open | Formal reviews given | Commits on CP `main` |
|---|---|---|---|---|---|---|---|---|
| Dat Tran Van | `trandat1305` | 3 | 6 | 1 | 5 | 3 / 6 | 6 | 7 |
| Bach Nguyen | `bnt-R` | 1 | 4 | 1 | 5 | 3 / 3 | 4 | 24 |
| Quan Le Dam | `damquan1001` | 2 | 7 | 2 | 9 | 7 / 3 | 12 | 27 |
| Lam Dao Duc | `ddl0620` | 5 | 12 | 1 | 18 | 49 / 3 | 14 | 181 |
| Ngoc Duong Bao | `ngocbduong` | 2 | 8 | 3 | 11 | 11 / 1 | 10 | 24 |

Counts are lines in `Tasks` (tasks plus reviews). Every member has at least one task of their own in ERD (T02 and T05, T09, T15, T25, T34 and T36), so nobody risks 0 points on Data Model under the M1 rubric note.

## 3. Open before the evidence is taken (3/12, before 18:00)

GitHub Insights only counts commits on the default branch, so these must be merged or closed first:

| Member | Open PRs on 30/11 |
|---|---|
| Dat Tran Van | #126 (T05), #142 (T04), #146 (T02), #147 (T07), #148 (T06), #149 (T47) |
| Bach Nguyen | #111 (T10), #115 (T11), #158 (T12) |
| Quan Le Dam | #155 (T17), #156 (T39 point 1), #162 (T16, T18, T19, T49 Staging) |
| Lam Dao Duc | #159 (K89, K90), #160 (T50); contract repo #3 (Contract 1.0.0: T01, T08, T23, T24, T33) |
| Ngoc Duong Bao | #152 (T37) |

Issues whose main PR is merged but which are still open, so `Date Completed` shows `open`: T10, T14 (waits for the signatures), T16, T17, T18, T19, T39, T40, T49, T50, T51, T65. Each owner closes the issue once its DoD is ticked; the rebuild on 3/12 then picks up the dates.

## 4. Steps to finish (DoD of #32)

| Step | When | Who | What |
|---|---|---|---|
| 1 | 3/12, before 18:00 | Everyone | Merge or close the PRs in section 3; close issues whose DoD is done |
| 2 | 3/12, after 18:00 | Lam (T32) | Scan for secrets, then make the repositories public (TW-E02) |
| 3 | 3/12 evening | Quan | Rebuild the file (command below), take the Insights → Contributors screenshot of each repository, paste it into `GitHub evidence` |
| 4 | 4/12 morning | Everyone | Check your own column and comment on #32: `I confirm my row in the M1 Contribution Declaration.` |
| 5 | 4/12, before 10:00 | Quan → Lam | Hand over the declaration with the signed Project Charter (`group-contract/02-project-charter-milestone-1.docx`) for the Team 18 folder of the zip (T32, TW-S09); Lam reviews and comments on #32 (TW-M02) |
| 6 | Within 24 hours after submission | Everyone | Check the submitted declaration and charter again and report any wrong information to the lecturer (TW-S09) |

Rebuild command (needs `gh` logged in and Node.js):

```bash
mkdir -p /tmp/xl && (cd /tmp/xl && npm i exceljs@4)
cd group-contract/pool
NODE_PATH=/tmp/xl/node_modules node build-contribution-declaration.js <path to TeamworkContribution.xlsx from Canvas> 01-contribution-declaration-milestone-1.xlsx
```

The script prints the per-member counts used in section 2.

## 5. Sources

- Canvas Milestone 1 page: submission list ("Contribution Declaration according to this template", "Project Charter according to this template") and the Teamwork rubric note "The proportion of individual contribution AFFECTS THEIR GRADEs of Data Model and Architecture Design sections".
- Common Requirements v1.1: TW-S09, TW-E01, TW-E02, TW-M02.
- Customer-Portal-Board issues and the pull requests of `cps-customer-portal-master` and `squad-9-room-scanner-api-contract`, read on 30/11/2026.
