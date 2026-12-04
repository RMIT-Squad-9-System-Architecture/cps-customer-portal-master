---
tags: [group-contract, teamwork, project-charter, milestone-1, pps]
aliases: [Project Charter Team 18, Project Charter M1]
status: signed
---
# 📜 Project Charter of Team 18 (Customer Portal) — Milestone 1 draft

> [!abstract] Summary
> Draft Project Charter of Team 18, following the Canvas template `ProjectCharterTemplate.docx` (T14, issue #15). The charter is submitted with Milestone 1, one per team in that team's folder (K26, Canvas 13/11). Sections 2 to 4 follow the template's section order so they can be pasted straight into the `.docx`. The minutes of stand-up 2 (28/11, #44) record no agreement and no signature, so both are planned for stand-up 1 of the week of 30/11 (T45, #46, due 1/12); until then the status stays `draft`. The copy to sign is `02-project-charter-milestone-1.docx` in this folder, filled into the Canvas template.

**Navigation:** ⬆ [[group-contract/00-index|Group Contract]] · ← [[group-contract/01-board-rules-and-definition-of-done|Board Rules and Definition of Done]]

## 1. How to use this draft

| Item | Detail |
|---|---|
| Template | `ProjectCharterTemplate.docx` / `.pdf` on Canvas (copy in the PP vault: `templates/03-team-charters/`) |
| Section order | General Project Information → Project Details (Vision, Success Metrics, Risks, Milestones, Team Rules) → Approval Signatures |
| Owner / reviewer | Quan Le Dam (`damquan1001`) / Lam Dao Duc (`ddl0620`) |
| Internal deadline | 01/12/2026 (K26 set 27/11; the lead's decision of 26/11 moved it to 29/11; revised on 29/11 so the team agrees and signs at stand-up 1 of the week of 30/11). All five members signed on 3/12 |
| Sources | [[design-rationales/01-decisions-log\|Decisions Log]], [[group-contract/01-board-rules-and-definition-of-done\|Board Rules and DoD]], [[assignment-requirements/milestone-1/01-milestone-1-overview\|M1 brief]], [[assignment-requirements/milestone-2/01-milestone-2-overview\|M2 brief]], [[assignment-requirements/announcements/00-index\|lecturer announcements]], [[design-rationales/architecture-design-rationales/01-cp-architecture-levels-and-stack\|architecture-level rationale]], [[design-rationales/integration-design-rationales/01-cp-pp-integration-and-payment-positions\|integration rationale]], task table on Customer-Portal-Board |

Notes:
- The template still says "Team Code (Job Applicant or Job Manager)" from an earlier semester; this draft fills in the RoomScanner team code and subsystem.
- Members are listed in the roster order the team uses for every official document, the same as the task table, the board and the Members table of the contract README, so the order needs no check against the Squad Formation page.

## 2. General Project Information

| Field | Value |
|---|---|
| Project name | RoomScanner — Customer Portal subsystem (travel accommodation booking platform) |
| Squad name | Squad 9 (GitHub organisation `RMIT-Squad-9-System-Architecture`) |
| Team code | Team 18 — Customer Portal (Team 17 builds the Provider Portal) |
| Project manager (team representative) | Lam Dao Duc (`ddl0620`), team lead |
| Expected start date | 23/11/2026 (start of Sprint 1, the week the final squad list was published) |
| Expected date of completion | 13/01/2027, 18:00 (Milestone 2 deadline) |
| Date of document | 29/11/2026 |

**Team members (roster order)**

| # | Name | GitHub | Role and ownership in Milestone 1 |
|---|---|---|---|
| 1 | Dat Tran Van | `trandat1305` | Owner of order-service (booking, payment, escrow); backend component diagram of order-service; Resilience; squad data model; booking part of the PMS contract |
| 2 | Bach Nguyen | `bnt-R` | Owner of premium-service (Premium membership and events); backend component diagram of premium-service; Extensibility and Maintainability; Premium and events part of the API contract; Premium and events wireframes |
| 3 | Quan Le Dam | `damquan1001` | Owner of identity-service (registration, login, profile); frontend container diagram; Security; Project Charter, Contribution Declaration, interview rehearsal |
| 4 | Lam Dao Duc | `ddl0620` | Team lead. Owner of search-service, notification-service, API Gateway, Service Discovery and Kafka; backend container diagram; Performance; board, report assembly, submission, PMS plan and the room-search part of the PMS contract |
| 5 | Ngoc Duong Bao | `ngocbduong` | Owner of review-service (ratings and reviews); two frontend component diagrams; Scalability; consolidated Customer Portal data model; review part of the API contract |

**Stakeholders**

| Stakeholder | Interest |
|---|---|
| Tri Minh Huynh, Course Coordinator (GitHub `TriHuynh00`) | No client or company is involved, so the lecturer is the stakeholder. Assesses the design, the board and the interviews |
| Team 17 — Provider Portal (Squad 9) | Partner subsystem; shares the API contract, the Kafka broker on machine 4 and the squad data model |
| Squad 10 (Team 19 and Team 20) | Partner squad for the shared Property Management System (PMS) |

## 3. Project Details

### 3.1 Vision

**Features and benefits for end users.** The Customer Portal lets travellers find, book and review accommodation across Vietnam and Thailand, and across the partner squad's rooms in Korea and Japan through the shared PMS. We will design, and in Milestone 2 build, the seven feature areas of the Customer Portal SRS: (2.1) customer registration, (2.2) login and session handling, (2.3) profile management, (2.4) room search and room details, (2.5) Premium membership and regional event benefits, (2.6) customer reviews and rating statistics, and (2.7) booking requests, payment and customer outcomes. The three Milestone 1 bonus groups — escrow payment, two-month event notifications and Full Text Search — are also designed in Milestone 1, because they are original requirements in Milestone 2.

**Target architecture.**
- Backend: Ultimo level — Spring Boot microservices, one bounded context per service (order, premium, identity, search, notification, review), each with its own PostgreSQL database, communicating through Kafka, behind an API Gateway with Service Discovery. Accounts and reviews are sharded; Redis is used for caching, shard routing and token revocation.
- Frontend: Ultimo level — React with UI, hook and service layers, reusable component packages, and headless components for shared UI elements and business components.
- Integration: Kafka for every interaction with the Provider Portal except PP-API-01 and PP-API-09 (REST). PayPal sandbox is the payment gateway.

**Deployment.** Docker Compose for development. For Milestone 2 the team plans the five-machine Ultimo deployment (DEP-U01); Kafka, the API Gateway and Service Discovery run on machine 4, shared with the Provider Portal, and the PMS runs on machine 5. The final number of machines is confirmed in Milestone 2.

**Desired properties.** Maintainable (small services with a clear owner, a shared library for the Kafka envelope and idempotency), scalable (extra instances for the busiest services such as search and review), extensible (new capabilities as new services or new payment clients), resilient (saga with idempotency and a transactional outbox, circuit breaker on login, a standby rating instance), secure (token checked at the gateway and again in each service, rate limiting at the gateway), and performant (Redis cache on hot paths).

### 3.2 Success Metrics

| # | Metric | Target |
|---|---|---|
| S1 | Requirement coverage | Every Customer Portal requirement code traces to a diagram or the data model, or is listed as an open point, at Simplex, Medium and Ultimo levels |
| S2 | Design consistency | Service, topic, entity and API names match across the report, the C4 diagrams, the data model and the API contract before submission |
| S3 | Quality attributes | Two advantages and two limitations for each of the six qualities (maintainability, extensibility, resilience, scalability, security, performance), each backed by evidence in the submitted design |
| S4 | Board hygiene | Every task from Sprint Backlog onwards has an assignee, deadline, estimate, peer reviewer and Definition of Done; fewer than 10% of tasks reaching Done are invalid (skipped a column or unticked DoD) |
| S5 | Review | Every pull request is reviewed by the peer reviewer, and the owner records how each comment was addressed |
| S6 | Stand-ups | At least two stand-ups per week, with minutes (did, do, blocks of each member) on the board within 24 hours |
| S7 | Individual contribution | Every member contributes to the data model, system architecture and technical report, and commits with their own GitHub account |
| S8 | Interview readiness | Every member can explain the architecture, the data model, the quality trade-offs, SOLID and the design patterns of their own part |
| S9 | Delivery | Milestone 1 package submitted to Canvas and a GitHub Release by 12:00 on 4/12/2026, six hours before the deadline |

### 3.3 Risks

| # | Risk | Mitigation |
|---|---|---|
| R1 | Dependency on the Provider Portal: escrow release and refund, the 60-day event timer and Full Text Search are implemented by PP | Design to CP's position, record waiting items in the stand-up "blocks" column, draw bonus flows separately and label them as Milestone 1 bonus |
| R2 | Pay-first booking (K67): a quote does not hold the room, so the last room can be taken while the customer pays. Order-service then refunds automatically, but the bank may return the money only hours or a day later, and the platform loses the PayPal capture fee (3.98 USD on a 100 USD booking) | Automatic refund with a fixed idempotency key per order, and a clear message telling the customer that the room was taken and when the money comes back |
| R3 | Cross-squad PMS with Squad 10: agreements only become final when Squad 10 confirms, and Squad 10 may be late | One PMS module per team; if Squad 10 is late, Squad 9 adds a minimal version of the missing module to its mock |
| R4 | A single Kafka broker on machine 4 is a single point of failure for the squad | Important messages are written to an outbox first and sent when the broker is back; the trade-off is stated in the Resilience section |
| R5 | Inconsistencies between diagrams, data model and contract lower the rubric grade | Staging cross-check on every task, report assembly check before submission, one owner per file |
| R6 | Late start and a compressed Milestone 1: a 12-day sprint with a public holiday on 24/11 | Vertical ownership so members work in parallel; a mid-sprint review moves remaining work; an internal submission time of 12:00 on 4/12 |
| R7 | Excalidraw files cannot be merged | Only one owner edits a shared diagram at a time: pull `main` just before editing and merge the same day |
| R8 | Microservices add operational effort (Kafka, gateway, discovery) and Milestone 2 is about five weeks including the year-end holidays | Build Simplex flows on the microservice skeleton first, then raise each feature to Medium and Ultimo; shared library for messaging and idempotency |
| R9 | A member who cannot answer the lecturer's technical questions loses individual marks | Interview rehearsal before each milestone; every member owns and documents their own vertical slice |
| R10 | Secrets exposed when the repositories become public | Repositories are not made public before 18:00 on 3/12; secret scan before publishing; no secret values in the vault |

### 3.4 Milestones

Sprints are two weeks long. Milestone 1 is due at 18:00 on 4/12/2026 and Milestone 2 at 18:00 on 13/01/2027.

**Sprint 1 (W5–W6, 23/11–4/12/2026) — Milestone 1 design**
- a) Set up the Customer-Portal-Board, the task split and the team kickoff (25/11); agree API contract 1.0.0 with the Provider Portal (before the Milestone 1 submission on 4/12) and the PMS plan with Squad 10.
- b) Complete the data model of every service (28/11), the consolidated Customer Portal data model (30/11) and the squad data model (1/12).
- c) Complete the container descriptions (28/11), the backend and frontend container diagrams (30/11), the two backend component diagrams (order-service, premium-service) and the two frontend component diagrams (by 1/12).
- d) Mid-sprint review and retrospective (around 29/11) and the Progress Meeting with the lecturer.
- e) Write the report sections and the six quality-attribute justifications (2/12); assemble and cross-check the report and rehearse the interview (3/12); complete the Contribution Declaration and this charter; submit by 12:00 on 4/12. End-of-sprint review and retrospective.

**Sprint 2 (W7–W8, 7/12–20/12/2026) — Milestone 2 build**
- a) Split feature tasks (SRS 2.1–2.7) with assignee, deadline, estimate and reviewer before they enter the Sprint Backlog.
- b) Build the microservice skeleton (gateway, discovery, Kafka, shared messaging library) and the Simplex flows of every feature.

**Sprint 3 (W9–W10, 21/12/2026–3/1/2027)**
- a) Raise features to Medium and Ultimo, including the three former bonus groups.
- b) Finalise the Milestone 2 API contract by the internal deadline of 18:00 on 31/12 (official deadline 1/1/2027); connect to the PMS.

**Sprint 4 (W11–W12, 4/1–13/1/2027)**
- a) Deploy on the target machines, run integration tests with the Provider Portal and the PMS, and update the final diagrams.
- b) Rehearse the interview and submit Milestone 2 before 18:00 on 13/1.

### 3.5 Team Rules

**Communication.**
- At least two stand-ups of about 15 minutes per week. Minutes record what each member did, will do, and what blocks them, and are posted as an issue on the board within 24 hours. The note-taker rotates in roster order and the lead chairs.
- A review and retrospective in the middle and at the end of every sprint, recorded in the Retrospective Meeting column; one Progress Meeting with the lecturer per sprint.
- Daily progress is synchronised on the Team 18 Microsoft Teams group.
- Anything the team is waiting for from the Provider Portal, Squad 10 or the lecturer is written in the "blocks" column.

**Project management board.**
- Every task is an issue on Customer-Portal-Board with an assignee, deadline, estimate, peer reviewer, sprint and Definition of Done checklist before it leaves the Product Backlog.
- Tasks move through Sprint Backlog, In-Progress, Review, Staging and Done without skipping a column; status is updated as soon as a step starts or finishes.
- Each member commits with their own GitHub account. A pull request references its issue with "Refs #n", is reviewed by the peer reviewer, and the owner answers every comment before merge.
- Board content is written in English.

**Tolerable communication delay.** Members reply to the team's requests within 24 hours, except public holidays.

**Countermeasure for missed rules or deadlines.** A member who misses a deadline without a valid reason is given a small task to complete within two business days. If that task is also missed, the team informs the lecturer by email, as the course announcement requires.

## 4. Approval Signatures

By signing below, each member commits to the objectives, rules, and guidelines outlined in this Project Charter.

| Member 1 | Member 2 | Member 3 | Member 4 | Member 5 |
|---|---|---|---|---|
| Dat Tran Van | Bach Nguyen | Quan Le Dam | Lam Dao Duc | Ngoc Duong Bao |
| Signed | Signed | Signed | Signed | Signed |
| 3rd Dec, 2026 | 3rd Dec, 2026 | 3rd Dec, 2026 | 3rd Dec, 2026 | 3rd Dec, 2026 |

All five members signed the `.docx` on 3/12; Bach, Quan, Lam and Ngoc also wrote their agreement on #15. Bach's row 2 addition, asked on #15 on 4/12, was put into the signed copy before the submission. The signed copy is `02-project-charter-milestone-1.docx` in this folder, the same file as in the M1 submission zip.

## 5. Evidence for each section

| Section | Evidence in the vault |
|---|---|
| Members, roles | Task table on the board; K20, K35, K38 |
| Stakeholders | [[assignment-requirements/announcements/09-coordinator-github-username\|Announcement of 20/11]]; staff name "Tri Minh Huynh" on the Canvas Project Discussion board; K22, K44, K61 |
| Start and completion dates | [[assignment-requirements/announcements/10-final-squad-formation\|Announcement of 23/11]]; K42; [[assignment-requirements/milestone-2/01-milestone-2-overview\|M2 brief]] |
| Vision | CP SRS v1.2 section 2; D1 to D3 of the [[design-rationales/architecture-design-rationales/01-cp-architecture-levels-and-stack\|architecture-level rationale]]; K06, K09, K10, K15, K17, K29, K32, K44 |
| Success Metrics | [[assignment-requirements/milestone-1/01-milestone-1-overview\|M1 rubric]]; TW-S04, TW-S07, TW-U01 to TW-U03, TW-M02; K41 |
| Risks | I3 (PayPal fees in the sandbox spike) and I5 of the [[design-rationales/integration-design-rationales/01-cp-pp-integration-and-payment-positions\|integration rationale]]; K12, K43, K47, K51, K55, K61, K67; D1 trade-offs; Presentation rubric |
| Milestones | K42, K43, K30; task deadlines on the board; [[assignment-requirements/announcements/02-welcome-project-process\|Welcome announcement]] (two-week sprints); Sprints 2 to 4 accepted by the lead on 26/11 (review of PR #96) |
| Team Rules | [[group-contract/01-board-rules-and-definition-of-done\|Board Rules and DoD]]; K40; [[assignment-requirements/announcements/02-welcome-project-process\|Welcome announcement]] (small task within two business days, then email the lecturer); team channel and the 24-hour reply rule agreed by the lead on 26/11 (review of PR #96) |

## 🔗 Related notes
- [[group-contract/01-board-rules-and-definition-of-done|Board Rules and Definition of Done]]
- [[design-rationales/01-decisions-log|Decisions Log]]
- [[assignment-requirements/announcements/04-project-clarification|Announcement of 13/11: Charter submitted with M1]]
- [[assignment-requirements/milestone-1/01-milestone-1-overview|Milestone 1 Overview and Rubric]]
- [[assignment-requirements/milestone-2/01-milestone-2-overview|Milestone 2 Overview]]
