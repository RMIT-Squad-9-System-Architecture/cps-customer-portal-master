---
tags: [group-contract, teamwork, contribution, milestone-1, pps]
aliases: [Contribution Declaration M1, TeamworkContribution M1]
status: draft
---
# 📋 Contribution Declaration of Team 18 — Milestone 1 draft

> [!abstract] Summary
> Draft of the M1 Contribution Declaration (T31, issue #32, TW-S09), filled into the Canvas template `TeamworkContribution.xlsx`: [`01-contribution-declaration-milestone-1.xlsx`](01-contribution-declaration-milestone-1.xlsx). Data taken from the board and GitHub on 1/12/2026. The GitHub evidence (TW-E01) can only be captured after the repositories become public, no earlier than 18:00 on 3/12 (TW-E02), so the file is rebuilt then with [`build-contribution-declaration.js`](build-contribution-declaration.js) and the screenshots are added.

**Navigation:** ⬆ [[group-contract/pool/00-index|Pool]] · ↔ [[group-contract/02-project-charter-milestone-1|Project Charter of Team 18]]

## 1. What the file holds

| Sheet | Content |
|---|---|
| `Tasks` (template) | Template title, banners, areas, column widths and the list in column A kept. D2 `SQUAD 9 - TEAM 18 (CUSTOMER PORTAL)`; row 3 the five members in roster order with their GitHub usernames; for each member the assigned board tasks and the reviews they gave, in the area of the reviewed task. **One item per row**: where a member has more items than the template gives, rows are inserted inside the area (cell A2: "You should add more based on your group's work"), so each Target Date and Date Completed sits on the line of its own task. A **Teamwork** area is added below Reporting. Target Date is the deadline of the issue, Date Completed the date the issue was closed (Vietnam time), `open` while it is not closed. Front-end and Back-end Development stay empty in M1 |
| `GitHub evidence` | One row per member: full name next to the username (TW-E01), commits on `main` of the CP vault, the contract repo and `pms-master`, issues assigned, PRs merged / open in the three repos, formal reviews given, review lines in `Tasks`, the `commits?author=` link of each repo, and a column for the Contributors screenshot |
| `PRs and issues` | One row per assigned issue, authored PR, formal review and comment review, with repo, state, date and URL, so every line of `Tasks` can be traced (DoD test item) |

Rows of each area on 1/12 (they change with the data at the rebuild): ERD 6 to 10, Architecture 11 to 24, `MILESTONE 2` banner 25, UX/UI 26 to 31, Front-end 32 to 38, Back-end 39 to 45, Reporting 46 to 51, Teamwork 52 to 68.

Choices made in the file:
- **Template banner.** The template puts the `MILESTONE 2` banner above UX/UI, Front-end, Back-end and Reporting. Our M1 wireframes, report and teamwork lines go below it with an `M1:` prefix, so they are not read as M2 work.
- **Areas by label.** `data-model` → ERD; `architecture` and `api-contract` (API contract, PayPal sandbox, PMS tasks) → Architecture; `ux-ui` → UX/UI; `report` → Reporting, the Technical Report only (fourth area of TW-S07); `teamwork` and `minutes` (board, charter, minutes, meetings, the zip) → Teamwork.
- **Reviews.** A line `Review of <task>` is added for a member when either (a) they left a formal GitHub review on a PR of the task, or (b) they are the task's board `Peer reviewer` and left a comment on a PR of the task or on its issue (TW-M02 and `group-contract/01-board-rules-and-definition-of-done.md`: review evidence "in the PR or in an issue comment"). The date is the first of these. Copilot, self-reviews and reviewers outside Team 18 are left out. Reading the `Peer reviewer` field needs read access to the org project.
- **Three repositories.** `cps-customer-portal-master`, `squad-9-room-scanner-api-contract` and `pms-master` (T64 to T66). PR titles carry the task codes; PRs without one are mapped by hand: contract #3 → T24, pms #1, #2 and #4 (PMS repo set-up: lecturer's answers, partner squad, requirement PDFs) → T64.
- **M2 issues** (T57 to T63, label `enhancement`) are left out.

## 2. Summary on 1/12/2026

| Member | GitHub | ERD | Architecture | UX/UI | Reporting | Teamwork | PRs merged / open | Formal reviews given | Review lines | Commits on `main` (CP / contract / PMS) |
|---|---|---|---|---|---|---|---|---|---|---|
| Dat Tran Van | `trandat1305` | 3 | 8 | 1 | 3 | 3 | 6 / 5 | 21 | 7 | 17 / 0 / 0 |
| Bach Nguyen | `bnt-R` | 2 | 5 | 2 | 4 | 3 | 6 / 0 | 8 | 7 | 50 / 0 / 0 |
| Quan Le Dam | `damquan1001` | 2 | 8 | 2 | 4 | 9 | 7 / 4 | 16 | 14 | 27 / 0 / 0 |
| Lam Dao Duc | `ddl0620` | 5 | 14 | 1 | 5 | 17 | 62 / 5 | 20 | 16 | 210 / 5 / 31 |
| Ngoc Duong Bao | `ngocbduong` | 3 | 8 | 3 | 6 | 7 | 11 / 1 | 10 | 14 | 24 / 0 / 0 |

Area counts are lines in `Tasks` (tasks plus reviews). Every member has at least one task of their own in ERD (T02 and T05, T09, T15, T25, T34 and T36), so nobody risks 0 points on Data Model under the M1 rubric note, and every member has report sections of their own (T06 and T07, T12 and T13, T18 and T19, T28 to T30, T39 and T40).

## 3. Open before the evidence is taken (3/12, before 18:00)

GitHub Insights only counts commits on the default branch, so these must be merged or closed first:

| Member | Open PRs on 1/12 |
|---|---|
| Dat Tran Van | #126 (T05), #147 (T07), #148 (T06), #149 (T47); pms #6 (T66) |
| Bach Nguyen | none |
| Quan Le Dam | #155 (T17), #156 (T39 point 1), #162 (T16, T18, T19, T49 Staging), #163 (T31, this draft) |
| Lam Dao Duc | #160 (T50, T51), #170 (T30); contract #3 (Contract 1.0.0: T01, T08, T23, T24, T33); pms #2 (T64), pms #10 (T64) |
| Ngoc Duong Bao | #152 (T37) |

M1 issues still open on 1/12, so `Date Completed` shows `open`: T01, T02, T04 to T08, T10 to T14, T16 to T19, T23, T24, T30 to T33, T39, T40, T42 to T51, T53, T55, T56, T64 to T72. Each owner closes the issue once its DoD is ticked; the rebuild on 3/12 then picks up the dates.

## 4. Steps to finish (DoD of #32)

| Step | When | Who | What |
|---|---|---|---|
| 1 | 3/12, before 18:00 | Everyone | Merge or close the PRs in section 3; close issues whose DoD is done |
| 2 | 3/12, after 18:00 | Lam (T32) | Scan for secrets, then make the repositories public (TW-E02) |
| 3 | 3/12 evening | Quan | Rebuild the file (command below), take the Insights → Contributors screenshot of each of the three repositories, paste them into `GitHub evidence`; move T31 to Review |
| 4 | 4/12 morning | Everyone | Check your own column and comment on #32: `I confirm my row in the M1 Contribution Declaration.` |
| 5 | 4/12, before 10:00 | Quan → Lam | Hand over the declaration with the signed Project Charter (`group-contract/02-project-charter-milestone-1.docx`) for the Team 18 folder of the zip (T32, TW-S09); Lam reviews and comments on #32 (TW-M02) |
| 6 | Within 24 hours after submission | Everyone | Check the submitted declaration and charter again and report any wrong information to the lecturer (TW-S09) |

Rebuild command (needs `gh` logged in with read access to the org project, and Node.js):

```bash
mkdir -p /tmp/xl && (cd /tmp/xl && npm i exceljs@4)
cd group-contract/pool
NODE_PATH=/tmp/xl/node_modules node build-contribution-declaration.js <path to TeamworkContribution.xlsx from Canvas> 01-contribution-declaration-milestone-1.xlsx
```

The script prints the rows of each area, the per-member counts used in section 2 and the open PRs used in section 3.

## 5. Sources

- Canvas Milestone 1 page: submission list ("Contribution Declaration according to this template", "Project Charter according to this template") and the Teamwork rubric note "The proportion of individual contribution AFFECTS THEIR GRADEs of Data Model and Architecture Design sections".
- Common Requirements v1.1: TW-S07, TW-S09, TW-E01, TW-E02, TW-M02.
- Customer-Portal-Board issues and their `Peer reviewer` field, and the pull requests of `cps-customer-portal-master`, `squad-9-room-scanner-api-contract` and `pms-master`, read on 1/12/2026.
