---
tags: [group-contract, teamwork, contribution, milestone-1, pps]
aliases: [Contribution Declaration M1, TeamworkContribution M1]
status: draft
---
# 📋 Contribution Declaration of Team 18 — Milestone 1 draft

> [!abstract] Summary
> Draft of the M1 Contribution Declaration (T31, issue #32, TW-S09), filled into the Canvas template `TeamworkContribution.xlsx`: [`01-contribution-declaration-milestone-1.xlsx`](01-contribution-declaration-milestone-1.xlsx). Rebuilt with [`build-contribution-declaration.js`](build-contribution-declaration.js) from the board and GitHub on 3/12/2026 at 22:10, after the four repositories became public (TW-E02).

**Navigation:** ⬆ [[group-contract/pool/00-index|Pool]] · ↔ [[group-contract/02-project-charter-milestone-1|Project Charter of Team 18]]

## 1. What the file holds

| Sheet | Content |
|---|---|
| `Tasks` (template) | Template title, banners, areas, column widths and the list in column A kept. D2 `SQUAD 9 - TEAM 18 (CUSTOMER PORTAL)`; row 3 the five members in roster order with their GitHub usernames; for each member the assigned board tasks and the reviews they gave, in the area of the reviewed task. **One item per row**: where a member has more items than the template gives, rows are inserted inside the area (cell A2: "You should add more based on your group's work"), so each Target Date and Date Completed sits on the line of its own task. A **Teamwork** area is added below Reporting. Target Date is the deadline of the issue, Date Completed the date the issue was closed (Vietnam time), `open` while it is not closed. Front-end and Back-end Development stay empty in M1 |
| `GitHub evidence` | One row per member: full name next to the username (TW-E01), commits on `main` of the CP vault, the contract repo and `pms-master`, issues assigned, PRs merged / open in the three repos, formal reviews given, review lines in `Tasks`, the `commits?author=` link of each repo, and where the Contributors screenshots are |
| `Contributors screenshots` | Insights → Contributors of the three repositories, taken on 3/12 at 22:01 after they became public; the same images are in [`evidence/`](evidence/) |
| `PRs and issues` | One row per assigned issue, authored PR, formal review and comment review, with repo, state, date and URL, so every line of `Tasks` can be traced (DoD test item) |

Rows of each area on 3/12: ERD 6 to 11, Architecture 12 to 25, `MILESTONE 2` banner 26, UX/UI 27 to 32, Front-end 33 to 39, Back-end 40 to 46, Reporting 47 to 53, Teamwork 54 to 72.

Choices made in the file:
- **Template banner.** The template puts the `MILESTONE 2` banner above UX/UI, Front-end, Back-end and Reporting. Our M1 wireframes, report and teamwork lines go below it with an `M1:` prefix, so they are not read as M2 work.
- **Areas by label.** `data-model` → ERD; `architecture` and `api-contract` (API contract, PayPal sandbox, PMS tasks) → Architecture; `ux-ui` → UX/UI; `report` → Reporting, the Technical Report only (fourth area of TW-S07); `teamwork` and `minutes` (board, charter, minutes, meetings, the zip) → Teamwork.
- **Reviews.** A line `Review of <task>` is added for a member when either (a) they left a formal GitHub review on a PR of the task, or (b) they are the task's board `Peer reviewer` and left a comment on a PR of the task or on its issue (TW-M02 and `group-contract/01-board-rules-and-definition-of-done.md`: review evidence "in the PR or in an issue comment"). The date is the first of these. Copilot, self-reviews and reviewers outside Team 18 are left out. Reading the `Peer reviewer` field needs read access to the org project.
- **Three repositories.** `cps-customer-portal-master`, `squad-9-room-scanner-api-contract` and `pms-master` (T64 to T66). PR titles carry the task codes; PRs without one are mapped by hand: contract #3 → T24, pms #1, #2 and #4 (PMS repo set-up: lecturer's answers, partner squad, requirement PDFs) → T64.
- **Wording asked by an owner.** `TASK_NOTES` in the script adds text an owner asked for to their own row: T33 (Ngoc) ends with "review part of the API contract".
- **M2 issues** (T57 to T63, label `enhancement`) are left out.

## 2. Summary on 3/12/2026

| Member | GitHub | ERD | Architecture | UX/UI | Reporting | Teamwork | PRs merged / open | Formal reviews given | Review lines | Commits on `main` (CP / contract / PMS) |
|---|---|---|---|---|---|---|---|---|---|---|
| Dat Tran Van | `trandat1305` | 3 | 8 | 3 | 4 | 3 | 19 / 0 | 35 | 10 | 57 / 0 / 22 |
| Bach Nguyen | `bnt-R` | 2 | 5 | 2 | 5 | 3 | 10 / 0 | 13 | 8 | 61 / 4 / 0 |
| Quan Le Dam | `damquan1001` | 2 | 8 | 2 | 6 | 11 | 13 / 1 | 18 | 18 | 39 / 0 / 0 |
| Lam Dao Duc | `ddl0620` | 6 | 14 | 3 | 7 | 19 | 75 / 0 | 33 | 22 | 273 / 28 / 43 |
| Ngoc Duong Bao | `ngocbduong` | 3 | 8 | 3 | 6 | 7 | 14 / 0 | 17 | 14 | 27 / 4 / 0 |

Area counts are lines in `Tasks` (tasks plus reviews). Every member has at least one task of their own in ERD (T02 and T05, T09, T15, T25, T34 and T36), so nobody risks 0 points on Data Model under the M1 rubric note, and every member has report sections of their own (T06 and T07, T12 and T13, T18 and T19, T28 to T30, T39 and T40). The only open PR is #196 (this rebuild).

Commit counts differ between the two sources: the `GitHub evidence` sheet uses GitHub's contributors API (all commits on `main`), while the Insights screenshots exclude merge commits, show the last 3 months up to GitHub's last weekly refresh, and list commits co-authored with Claude Code under a separate `claude` contributor.

## 3. Still open on 3/12

M1 issues still open at the rebuild, so `Date Completed` shows `open`: T05, T08, T14, T30 to T32, T42 to T46, T53, T55, T56, T67, T68, T70, T72, T74. An owner who closes one of them before submission asks Quan to rerun the script so the date is filled.

## 4. Steps to finish (DoD of #32)

| Step | When | Who | What |
|---|---|---|---|
| 1 | 3/12, before 18:00 | Everyone | Merge or close the PRs in section 3; close issues whose DoD is done |
| 2 | 3/12, after 18:00 | Lam (T32) | Scan for secrets, then make the repositories public (TW-E02). Done: the four repositories are public on 3/12 |
| 3 | 3/12 evening | Quan | Rebuild the file (command below), take the Insights → Contributors screenshot of each of the three repositories into `evidence/contributors-<repo>.png` (the script puts them in the sheet `Contributors screenshots`); move T31 to Review. Done on 3/12 at 22:10 except the board move |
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
- Customer-Portal-Board issues and their `Peer reviewer` field, and the pull requests of `cps-customer-portal-master`, `squad-9-room-scanner-api-contract` and `pms-master`, read on 3/12/2026.
