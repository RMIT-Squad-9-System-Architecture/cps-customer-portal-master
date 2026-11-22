---
tags: [planning, milestone-2, lecturer-questions, pps]
aliases: [Lecturer Questions M2, Câu hỏi cho thầy về M2]
---
# ✉️ Câu hỏi cho thầy về Milestone 2 — Danh sách và bản nháp email

> [!abstract] Tóm tắt
> Ba câu hỏi về hạn contract M2 và cách deploy, được lead CP chọn ngày 2026-11-22. Không câu nào ảnh hưởng bài M1, nên email này gửi ngay sau khi nộp M1 (4/12), lúc M2 bắt đầu. Trong lúc chờ, hạn nội bộ của contract M2 là 18:00 ngày 31/12/2026.

**Điều hướng:** ⬆ [[sandbox/planning/plan-milestone-2/00-index|Milestone 2 Planning]] · [[sandbox/planning/plan-milestone-1/03-lecturer-questions-m1|Câu hỏi cho thầy về M1]]

## Mục lục
1. Danh sách câu hỏi
2. Bản nháp email
3. Trước khi gửi và sau khi thầy trả lời

## 1. Danh sách câu hỏi

| # | Điểm | Câu hỏi | Cách team đang định làm | Quyết định liên quan |
|---|---|---|---|---|
| 1 | B17 hạn contract M2 | Đếm tuần liên tục thì thứ Sáu của tuần N−2 là 1/1/2027, ngày lễ. Hạn thật là ngày nào? | Commit trước 18:00 ngày 31/12/2026 | K07 |
| 2 | A6 Kafka chung máy | Máy 4 chạy Kafka, API Gateway và Service Discovery như DEP-U04 thì có đạt mức Excellent không, hay Kafka phải nằm một mình một máy như rubric ghi? | Theo DEP-U04, dùng chung máy 4 với PP | K09 |
| 3 | B7 số máy | Backend microservices có bắt buộc deploy theo level Ultimo (ít nhất năm máy, DEP-U01) không, hay được deploy trên ít máy hơn và nhận điểm Deployment thấp hơn? | Deploy trên năm máy, nhưng cần biết có bắt buộc không trước khi chuẩn bị máy | K10 |

## 2. Bản nháp email

Điền mã số sinh viên và xem lại ngày tháng trước khi gửi.

```text
Subject: EEET2582/ISYS3461 Project Milestone 2: three clarification questions from Squad 9

Dear Mr. Tri Huynh,

My name is Lam Dao Duc (Student ID: [student ID]), the lead of Team 18, the Customer Portal team of Squad 9 (RoomScanner). As we start Milestone 2, we would like to clarify three points about the API contract deadline and the deployment. For each one we describe our current plan.

1. Milestone 2 API contract deadline
Common Requirements section 4 and TW-S06 set the contract deadline at 18:00 on Friday of week N-2. With Milestone 2 due on Wednesday 13 January 2027, counting calendar weeks gives Friday 1 January 2027, which is a public holiday.
What is the deadline for the Milestone 2 API contract?
Our current plan: commit the contract before 18:00 on 31 December 2026.

2. Machine for Kafka
DEP-U04 says "Use Machine 4 for Kafka, the API Gateway, and Service Discovery together", while the Excellent level of the Milestone 2 Deployment rubric says "Kafka is hosted in a separate physical or virtual machine".
Is it enough to run Kafka, the API Gateway and Service Discovery together on Machine 4, separate from the frontend and backend machines, or should Kafka run on a machine of its own?
Our current plan: follow DEP-U04 and share Machine 4 with the Provider Portal team.

3. Number of machines for a microservice backend
DEP-U01 says "Deploy each team's microservice system on at least five distinct machines", while the Sufficient level of the Deployment rubric accepts a subsystem hosted on one or two machines.
Since our backend uses microservices, must we deploy at the Ultimo level with at least five machines, or may we deploy on fewer machines and accept a lower Deployment score?
Our current plan: deploy on five machines, but we would like to confirm whether this is mandatory before we arrange them.

Thank you very much for your time.

Best regards,
Lam Dao Duc
Student ID: [student ID]
Team 18 (Customer Portal), Squad 9
```

## 3. Trước khi gửi và sau khi thầy trả lời

- [ ] Trước khi gửi: xem bản requirement sửa đổi và các thông báo trên Canvas đã trả lời câu nào chưa, bỏ câu đã có câu trả lời.
- [ ] Trước khi gửi: hỏi lead PP có muốn được CC không, vì A6 liên quan tới máy dùng chung.
- [ ] Ghi nguyên văn câu trả lời vào một mục mới của note này, kèm ngày nhận.
- [ ] Cập nhật K07, K09, K10 trong [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan|kế hoạch tuần]] và điểm A6, B7, B17 trong [[sandbox/planning/plan-milestone-1/01-m1-requirements-review|note rà soát]].
- [ ] Ghi biến và máy deploy vào `technical-documents/devops/` theo câu trả lời câu 2 và câu 3.

## 🔗 Liên kết kiến thức
- [[sandbox/planning/plan-milestone-1/03-lecturer-questions-m1|Câu hỏi cho thầy về M1]]
- [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan|Kế hoạch tuần 23–27/11]]
- [[assignment-requirements/milestone-2/01-milestone-2-overview|Milestone 2 Overview and Rubric]]
- [[technical-documents/devops/00-index|DevOps Documentation]]
