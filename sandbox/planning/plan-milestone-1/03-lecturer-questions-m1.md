---
tags: [planning, milestone-1, lecturer-questions, pps]
aliases: [Lecturer Questions M1, Câu hỏi cho thầy về M1]
---
# ✉️ Câu hỏi cho thầy về Milestone 1 — Danh sách và bản nháp email

> [!abstract] Tóm tắt
> Năm câu hỏi cần thầy trả lời trước khi chốt thiết kế M1, được lead CP chọn ngày 2026-11-22: Project Charter, cấu trúc bài nộp, sub-region, PMS và bonus. Mỗi câu kèm cách team đang định làm để thầy chỉ cần xác nhận hoặc sửa. Lead đã gửi email ngày 22/11, sớm một ngày so với kế hoạch; slide giới thiệu môn ghi thầy trả lời trong tối đa 48 giờ. Các câu về M2 nằm ở note riêng và gửi sau khi nộp M1.

**Điều hướng:** ⬆ [[sandbox/planning/plan-milestone-1/00-index|Milestone 1 Planning]] · [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan|Kế hoạch tuần 23–27/11]]

## Mục lục
1. Danh sách câu hỏi
2. Bản nháp email
3. Sau khi thầy trả lời

## 1. Danh sách câu hỏi

Thứ tự trong email đi theo mức ảnh hưởng: câu có phạt điểm và có hạn sớm đứng trước.

| # | Điểm | Câu hỏi | Cách team đang định làm | Quyết định liên quan |
|---|---|---|---|---|
| 1 | B19 Project Charter | Charter là bài nộp riêng phải xong trước 4/12, hay chỉ cần nằm trong zip M1? Mỗi team một bản hay cả squad một bản? | Mỗi team viết Charter của mình trước 27/11 và đặt trong folder của team | K02 |
| 2 | B12 cấu trúc bài nộp | Một đại diện nộp một lần cho cả squad, hay mỗi team nộp? "Squad's System Design and Data Model" gồm những gì? | Một zip có hai folder. Folder nào cũng có C1 của cả squad và sơ đồ dữ liệu dùng chung giữa CP và PP. Nếu mỗi team có ô nộp riêng thì cả hai team nộp cùng một zip | K01 |
| 3 | A9 sub-region | Squad 9 được giao sub-region nào? | Chọn đúng hai nước trong vùng được giao | K03 |
| 4 | B14 PMS | PMS là bắt buộc hay nâng cao? Squad nào xây và host? Squad 9 đã có squad đối tác chưa? BE-U09 có áp cho backend CP không? | Thiết kế M1 của CP không nối thẳng với PMS, BE-U09 ghi là điểm mở | K04 |
| 5 | B20 bonus | Bonus có được tính khi tính năng chỉ được thiết kế ở M1, hay chỉ khi được code ở M2? | Thiết kế cả ba nhóm bonus ở M1 thành luồng tùy chọn, quyết định code ở M2 | K12, K13, K14 |

Các câu A9, B12 và B14 ảnh hưởng cả squad, nên CP chia sẻ câu trả lời của thầy với lead PP (điểm 11 trong [[sandbox/planning/plan-milestone-1/04-pp-alignment-agenda|note các điểm chốt với PP]]).

## 2. Bản nháp email

Lead đã gửi email ngày 22/11. Bản dưới đây là bản nháp, chỗ mã số sinh viên để trống.

```text
Subject: EEET2582/ISYS3461 Project Milestone 1: five clarification questions from Squad 9

Dear Mr. Tri Huynh,

My name is Lam Dao Duc (Student ID: [student ID]). I lead Team 18, the Customer Portal team of Squad 9 (RoomScanner). While planning Milestone 1, our squad found five points in the requirements that we cannot settle by ourselves. For each one we describe what we currently plan to do, so a short confirmation or correction would be enough.

1. Project Charter submission
Common Requirements TW-E04 and M1-P04 say "Submit the Project Charter before Milestone 1", and P4 applies a 2-point penalty if it is missing. The Milestone 1 page lists the Project Charter inside the Milestone 1 zip, and TW-S09 refers to "the team's Project Charter".
Is the Project Charter a separate submission that must be made before 4 December, or is it enough to include it in the Milestone 1 zip? Should each team submit its own charter, or one charter per squad?
Our current plan: each team writes its own charter by 27 November and includes it in its folder of the zip.

2. Structure of the Milestone 1 submission
The Milestone 1 page says "One representative of the Squad submits a zip file containing two folders", and also "Each Team submits the Squad's System Design and Data Model in the team's submission on Canvas".
Does one representative submit once for the whole squad, or does each team submit separately? What should the "Squad's System Design and Data Model" contain?
Our current plan: one zip with two team folders. Each folder also contains the squad-level system context diagram and a diagram of the data shared between the Customer Portal and the Provider Portal. If each team has its own submission on Canvas, both teams submit the same zip.

3. Assigned sub-region
Common Requirements section 1 says each squad is assigned a sub-region, for example South East Asia or West Europe. We could not find which sub-region Squad 9 was assigned. Could you let us know?
Our current plan: we will select exactly two countries in the assigned sub-region, which satisfies both "two" (Customer Portal SRS section 1) and "at least two" (Common Requirements section 1).

4. Property Management System (PMS)
Common Requirements section 1 describes the cross-ecosystem PMS as "one advanced requirement", while the Milestone 2 page says "Collaboration between Squads are required to develop a Property Management System". BE-U09 requires communication with other ecosystems through the PMS using Kafka, and Customer Portal SRS section 3 lists a PMS exchange for the Customer Portal.
Is the PMS required, or is it an optional advanced requirement? Which squad builds and hosts it, and has a partner squad been assigned to Squad 9? Does BE-U09 apply to the Customer Portal backend?
Our current plan: the Customer Portal does not connect to the PMS directly in the Milestone 1 design, and we record BE-U09 as an open point.

5. Bonus features in Milestone 1
Your announcement converted Escrow Payment, the two-month notification of favorited events and Full Text Search into bonus features that earn a bonus "if you implement them".
Does the bonus apply when a feature is designed in Milestone 1, or only when it is implemented in Milestone 2?
Our current plan: include all three in the Milestone 1 design as optional flows, and decide on the implementation in Milestone 2.

Thank you very much for your time.

Best regards,
Lam Dao Duc
Student ID: [student ID]
Team 18 (Customer Portal), Squad 9
```

## 3. Sau khi thầy trả lời

- [ ] Ghi nguyên văn câu trả lời vào một mục mới của note này, kèm ngày nhận.
- [ ] Câu 1: cập nhật K02 và việc viết Charter trong [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan|kế hoạch tuần]].
- [ ] Câu 2: cập nhật K01 và cấu trúc zip.
- [ ] Câu 3: cập nhật K03, gửi danh sách thành phố cho PP để chốt giá trị `cityCode` (R-04).
- [ ] Câu 4: cập nhật K04 và container diagram backend nếu PMS phải có mặt.
- [ ] Câu 5: cập nhật K12 đến K14. Nếu bonus chỉ tính khi code, xem lại có giữ escrow trong thiết kế M1 không.
- [ ] Cập nhật điểm tương ứng trong [[sandbox/planning/plan-milestone-1/01-m1-requirements-review|note rà soát]] và báo PP những câu ảnh hưởng cả squad.
- [ ] Câu nào chưa được trả lời thì mang tới buổi retrospective với thầy.

## 🔗 Liên kết kiến thức
- [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan|Kế hoạch tuần 23–27/11]]
- [[sandbox/planning/plan-milestone-2/01-lecturer-questions-m2|Câu hỏi cho thầy về M2]]
- [[sandbox/planning/plan-milestone-1/01-m1-requirements-review|Rà soát requirements M1]]
- [[assignment-requirements/announcements/01-bonus-features-announcement|Thông báo chuyển ba nhóm requirement thành bonus]]
