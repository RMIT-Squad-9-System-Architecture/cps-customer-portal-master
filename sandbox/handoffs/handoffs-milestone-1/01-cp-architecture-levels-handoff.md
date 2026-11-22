---
tags: [handoff, milestone-1, architecture, pps]
aliases: [Handoff CP Architecture Levels, Handoff kiến trúc CP]
---
# 🤝 Handoff — Kiến trúc CP và việc tiếp theo của Milestone 1

> [!abstract] Tóm tắt
> Trạng thái cuối ngày 2026-11-22. Lead kỹ thuật CP đã chốt backend Ultimo, frontend Ultimo và stack Spring Boot với PostgreSQL, Redis, Kafka; cả ba chờ team CP xác nhận ở kickoff. Cách chia microservice đang ở dạng đề xuất. Lead đã rà xong 41 điểm chưa rõ: điểm nào tự quyết, điểm nào hỏi thầy (email M1 và M2), điểm nào chốt với PP, ghi ở Decisions Log K01 đến K35. API contract vẫn ở bản 0.2.0 (commit `58d6f94`). Chiều 22/11, lead đã gửi email M1, đặt lịch gặp lead PP, kiểm tra board CP và đưa các note lên GitHub bằng PR #1 (đã merge). Tối 22/11, lead đối chiếu lại Canvas, chốt C4 rules và chỉnh board thành 63 task. Danh sách việc chính thức là board. Bảng "Việc tiếp theo" dưới đây chỉ tóm tắt các mốc.

**Điều hướng:** ⬆ [[sandbox/handoffs/handoffs-milestone-1/00-index|Milestone 1 Handoffs]] · [[design-rationales/architecture-design-rationales/01-cp-architecture-levels-and-stack|Rationale]]

## Đã chốt

| # | Quyết định | Requirement chính |
|---|---|---|
| D1 | Backend Ultimo: microservices, Kafka giữa các service, mỗi service một database, API Gateway và Service Discovery | BE-U01 đến BE-U09 |
| D2 | Frontend Ultimo: giữ layer UI, hook, service và áp headless component cho 2 UI element và 2 business component | FE-L01 đến FE-L05, FE-U01, FE-U02 |
| D3 | Spring Boot, PostgreSQL (mỗi service một database, shard tự định tuyến), Redis, Kafka | Common mục 1, BE-U03, CP-LOGIN-M04 |

Lý do, lựa chọn thay thế và trade-offs nằm ở [[design-rationales/architecture-design-rationales/01-cp-architecture-levels-and-stack|rationale level kiến trúc và stack]]. Các quyết định ngày 2026-11-22 về điểm chưa rõ, bonus, thanh toán, tích hợp và teamwork nằm ở Decisions Log của [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan|kế hoạch tuần 23–27/11]].

## Tài liệu đang mở

| Tài liệu | Trạng thái |
|---|---|
| [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal\|Đề xuất bounded context CP]] | Đề xuất cách chia A gồm 6 service; chờ kickoff chốt R1 đến R7 |
| [[design-rationales/architecture-design-rationales/03-be-component-diagram-selection\|Chọn component diagram backend]] | Đã chốt order-service và premium-service; còn hiệu lực khi cách chia giữ R1-A và R2-A |
| [[design-rationales/integration-design-rationales/01-cp-pp-integration-and-payment-positions\|Lập trường tích hợp và thanh toán]] | Phía CP đã chốt; chờ PP đồng ý |
| [[sandbox/planning/plan-milestone-1/01-m1-requirements-review\|Rà soát requirements M1]] | 41 điểm; mục 2 của note gom các điểm theo bên xử lý |
| [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan\|Kế hoạch tuần 23–27/11]] | Việc ngày 23/11, chương trình kickoff, Decisions Log |
| [[sandbox/planning/plan-milestone-1/03-lecturer-questions-m1\|Câu hỏi cho thầy về M1]] | Đã gửi email ngày 22/11. Phần lớn đã có đáp án, còn chờ phần PMS |
| [[sandbox/planning/plan-milestone-2/01-lecturer-questions-m2\|Câu hỏi cho thầy về M2]] | Còn hai câu về deploy, gửi sau khi nộp M1 |
| [[sandbox/planning/plan-milestone-1/04-pp-alignment-agenda\|Các điểm cần chốt với lead PP]] | Đã đặt lịch gặp; kickoff CP và việc thử PayPal phải xong trước |
| [[sandbox/planning/plan-milestone-1/05-m1-task-split\|Chia việc M1]] | 63 task trên board. Việc M1 đã có owner, kickoff xác nhận hoặc đổi người |
| [[c4-rules/00-index\|C4 Rules]] | Bắt buộc đọc trước khi vẽ. Lead đã chốt O1 đến O4 |
| [[assignment-requirements/announcements/00-index\|Thông báo của lecturer]] | Chín thông báo liên quan project. Bản requirement PDF sửa đổi vẫn phải theo dõi trên Canvas |

## Việc tiếp theo

| # | Việc | Người làm | Hạn |
|---|---|---|---|
| 1 | Push các note của vault CP lên GitHub để team đọc trước kickoff | Lead | Xong 22/11: PR #1 đã merge |
| 2 | Gửi email M1 (Project Charter, B12, A9, B14, bonus ở M1) theo [[sandbox/planning/plan-milestone-1/03-lecturer-questions-m1\|note câu hỏi M1]], báo lead PP | Lead | Xong 22/11 |
| 3 | Thêm vào board CP các trường deadline, cost/effort estimate (TW-S03) và reviewer (TW-M02), rồi thêm task "API contract" vào cột Documentation. Kiểm tra ngày 22/11: board đã đủ 8 cột theo Common mục 4.1 | Lead | Xong 22/11: thêm bốn trường và 63 task (issue #2 đến #64), chờ Quan review (T20) |
| 4 | Họp kickoff, tính là stand-up thứ nhất của tuần: xác nhận D1 đến D3, chốt R1 đến R7, giao mảng dọc, chốt shard key của account (B8) và review (R-10), xác nhận Quan viết Project Charter. Chương trình ở mục 2 của [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan\|kế hoạch tuần]] | Team CP, lead dẫn | Chưa hẹn; phải trước việc 5 |
| 5 | Gặp lead PP theo [[sandbox/planning/plan-milestone-1/04-pp-alignment-agenda\|các điểm cần chốt với PP]] | Lead CP và lead PP | Đã đặt lịch; sau việc 4 và việc 7 |
| 6 | Upload biên bản kickoff và biên bản họp với PP lên board trong 24 giờ, lưu bản Markdown vào `meeting-minutes/` (TW-S04) | Thư ký buổi họp | 24 giờ sau mỗi buổi |
| 7 | Thử PayPal sandbox: `payee`, email người trả tiền, authorize rồi capture vào tài khoản platform, Payouts và refund bằng app thứ hai trên cùng tài khoản | Lead (K23) | Trước việc 5 |
| 8 | PR contract 1.0.0: owner của từng service viết phần mình (R-01 đến R-12, `payee`, ngưỡng rate limit phía CP, ví dụ email A2, mô tả `reviewerName` nếu chốt N6); một người PP review; ghi cách xử lý từng góp ý (TW-M02) | Owner các service | Khoảng 25/11 |
| 9 | Stand-up thứ hai của tuần | Team CP | Khoảng 26/11 |
| 10 | Project Charter của Team 18, nộp cùng M1 (K26) | Quan (T14) | Hạn nội bộ 27/11 |
| 11 | Chọn 2 component cho component diagram frontend (ARCH-D03) | Team CP | Sau việc 4 |
| 12 | Khi bản requirement sửa đổi được đăng, đối chiếu lại thông báo bonus và note rà soát, nhất là B18 | Lead | Khi có bản sửa đổi |
| 13 | Gửi email M2 gồm hai câu về deploy theo [[sandbox/planning/plan-milestone-2/01-lecturer-questions-m2\|note câu hỏi M2]] | Lead | Ngay sau 4/12 |
| 14 | Chuẩn bị và dự Progress Meeting (T54) | Lead và cả squad | Theo slot squad book |
| 15 | Đổi board sang một sprint hai tuần (K34) | Lead | Sau khi báo nhóm chung |

## 🔗 Liên kết kiến thức
- [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan|Kế hoạch tuần 23–27/11]]
- [[design-rationales/architecture-design-rationales/01-cp-architecture-levels-and-stack|Rationale: level kiến trúc và stack CP]]
- [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|Đề xuất bounded context CP]]
- [[design-rationales/architecture-design-rationales/03-be-component-diagram-selection|Rationale chọn component diagram backend]]
- [[design-rationales/integration-design-rationales/01-cp-pp-integration-and-payment-positions|Rationale: lập trường tích hợp và thanh toán của CP]]
- [[sandbox/planning/plan-milestone-1/01-m1-requirements-review|Rà soát requirements M1]]
- [[assignment-requirements/announcements/01-bonus-features-announcement|Thông báo chuyển ba nhóm requirement thành bonus]]
- [[assignment-requirements/milestone-1/01-milestone-1-overview|Milestone 1 Overview and Rubric]]
