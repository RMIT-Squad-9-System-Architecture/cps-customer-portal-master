---
tags: [planning, milestone-2, lecturer-questions, pps]
aliases: [Lecturer Questions M2, Câu hỏi cho thầy về M2]
---
# ✉️ Câu hỏi cho thầy về Milestone 2 — Danh sách và bản nháp email

> [!abstract] Tóm tắt
> Hai câu hỏi về cách deploy ở M2, còn lại từ ba câu lead CP chọn ngày 2026-11-22. Câu hạn contract (B17) đã bỏ, vì bài giảng 27/10 ở phút 14 đã trả lời: "And this is on Friday of week 4 and Friday of week 10." Thứ Sáu tuần 10 là 1/1/2027, và CP giữ hạn nội bộ 18:00 ngày 31/12/2026 (K30). Hai câu còn lại không ảnh hưởng bài M1, nên email gửi ngay sau khi nộp M1 và sau khi đối chiếu lại Canvas. Ngày 2026-11-23 thầy đã trả lời cả hai trên Project Discussion (mục 4), nên không cần gửi email.

**Điều hướng:** ⬆ [[sandbox/planning/plan-milestone-2/00-index|Milestone 2 Planning]] · [[sandbox/planning/plan-milestone-1/03-lecturer-questions-m1|Câu hỏi cho thầy về M1]]

## Mục lục
1. Danh sách câu hỏi
2. Bản nháp email
3. Trước khi gửi và sau khi thầy trả lời
4. Đáp án đã có

## 1. Danh sách câu hỏi

| # | Điểm | Câu hỏi | Cách team đang định làm | Quyết định liên quan |
|---|---|---|---|---|
| 1 | A6 Kafka chung máy | Máy 4 chạy Kafka, API Gateway và Service Discovery như DEP-U04 thì có đạt mức Excellent không, hay Kafka phải nằm một mình một máy như rubric ghi? | Theo DEP-U04, dùng chung máy 4 với PP | K09 |
| 2 | B7 số máy | Backend microservices có bắt buộc deploy theo level Ultimo (ít nhất năm máy, DEP-U01) không, hay được deploy trên ít máy hơn và nhận điểm Deployment thấp hơn? | Deploy trên năm máy, nhưng cần biết có bắt buộc không trước khi chuẩn bị máy | K10 |

## 2. Bản nháp email

Điền mã số sinh viên và xem lại ngày tháng trước khi gửi.

```text
Subject: EEET2582/ISYS3461 Project Milestone 2: two clarification questions from Squad 9

Dear Mr. Tri Huynh,

My name is Lam Dao Duc (Student ID: [student ID]), the lead of Team 18, the Customer Portal team of Squad 9 (RoomScanner). As we start Milestone 2, we would like to clarify two points about the deployment. For each one we describe our current plan.

1. Machine for Kafka
DEP-U04 says "Use Machine 4 for Kafka, the API Gateway, and Service Discovery together", while the Excellent level of the Milestone 2 Deployment rubric says "Kafka is hosted in a separate physical or virtual machine".
Is it enough to run Kafka, the API Gateway and Service Discovery together on Machine 4, separate from the frontend and backend machines, or should Kafka run on a machine of its own?
Our current plan: follow DEP-U04 and share Machine 4 with the Provider Portal team.

2. Number of machines for a microservice backend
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
- [x] Ghi nguyên văn câu trả lời vào một mục mới của note này, kèm ngày nhận (mục 4).
- [ ] Cập nhật K09, K10 trong [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan|kế hoạch tuần]] và điểm A6, B7 trong [[sandbox/planning/plan-milestone-1/01-m1-requirements-review|note rà soát]].
- [ ] Ghi biến và máy deploy vào `technical-documents/devops/` theo câu trả lời câu 1 và câu 2.

## 4. Đáp án đã có

> [!info] Nguyên văn
> Nguyên văn câu trả lời của thầy trên Project Discussion ngày 23/11 nằm ở [[assignment-requirements/lecturer-answers/01-squad-9-clarification-answers|Lecturer Answers]].

Hai câu được đăng trên Project Discussion ngày 2026-11-23 (thread 3, cùng bài với câu hỏi của team PP) và thầy trả lời lúc 16:51. Không gửi email cho hai câu này.

| # | Kết luận | Nguồn | Quyết định |
|---|---|---|---|
| 1 | Đã trả lời: Kafka, API Gateway và Service Discovery chung một máy là đủ; cần cho Kafka đủ ổ cứng | "If you host on a PC, that is surely enough. The Kafka, API Gateway and Service Discovery have very low computing operations, but you may need to give decent storage space for Kafka." | K09 |
| 2 | Đã trả lời: năm máy là yêu cầu của mức HD; hai máy vẫn được, điểm Deployment thấp hơn | "You can deploy in two machines and accept and lower Deployment mark. The 5 machines setting is for HD Deployment requirements." | K10 |

Cùng câu trả lời, thầy cho biết năm nay chưa có tiền thuê máy: có thể chạy trên laptop với ngrok (có thể không chạy trong mạng RMIT), build Docker image để thành viên khác pull về chạy, hoặc dùng tài khoản free tier của cloud.

## 🔗 Liên kết kiến thức
- [[sandbox/planning/plan-milestone-1/03-lecturer-questions-m1|Câu hỏi cho thầy về M1]]
- [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan|Kế hoạch tuần 23–27/11]]
- [[assignment-requirements/milestone-2/01-milestone-2-overview|Milestone 2 Overview and Rubric]]
- [[technical-documents/devops/00-index|DevOps Documentation]]
