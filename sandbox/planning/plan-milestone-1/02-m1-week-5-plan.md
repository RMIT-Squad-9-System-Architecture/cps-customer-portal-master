---
tags: [planning, milestone-1, teamwork, pps]
aliases: [M1 Week 5 Plan, Kế hoạch tuần 23-27/11]
---
# 🗓️ Kế hoạch tuần 23–27/11 — Việc ngày mai, các điểm đã chốt và việc còn mở

> [!abstract] Tóm tắt
> Kết quả buổi rà các điểm chưa rõ của Milestone 1 với lead kỹ thuật CP ngày 2026-11-22. Note gồm việc của ngày 23/11, ba yêu cầu teamwork mà handoff trước chưa nhắc, cách xử lý từng điểm chưa rõ và Decisions Log (K01 đến K23). Câu hỏi cho thầy tách thành hai note M1 và M2, mỗi note có bản nháp email. Các điểm cần chốt với lead PP nằm ở một note riêng.

**Điều hướng:** ⬆ [[sandbox/planning/plan-milestone-1/00-index|Milestone 1 Planning]] · [[sandbox/handoffs/handoffs-milestone-1/01-cp-architecture-levels-handoff|Handoff]]

## Mục lục
1. Bối cảnh
2. Việc ngày 23/11
3. Việc còn lại trong tuần
4. Ba yêu cầu teamwork cần làm ngay
5. Cách xử lý từng điểm chưa rõ
6. Decisions Log
7. Dependency Graph & Implementation Order

## 1. Bối cảnh

| Hạng mục | Trạng thái ngày 2026-11-22 |
|---|---|
| Hạn M1 | 18:00 thứ Sáu 4/12/2026. Tuần 23–27/11 là tuần ngay trước hạn nộp |
| Buổi retrospective với thầy | Theo TW-S05, thầy sắp một buổi với cả squad trong tuần trước hạn nộp, tức tuần này. Vault chưa ghi lịch |
| Phản hồi của thầy | Slide giới thiệu môn ghi thầy trả lời email trong tối đa 48 giờ và họp online với từng team hai tuần một lần |
| API contract | Bản 0.2.0, commit `58d6f94`, không có commit mới từ 21/11. PR #1 và PR #2 đều được merge mà không có review |
| Vault CP trên GitHub | Các note viết từ 17/11 (rationale, đề xuất bounded context, note rà soát, handoff, thông báo bonus, note này) nằm trong PR từ branch `feature/lam-add-m1-planning-notes`, mở ngày 22/11 |
| Email M1 cho thầy | Lead đã gửi ngày 22/11, sớm một ngày so với kế hoạch |
| Buổi gặp lead PP | Đã đặt lịch. Kickoff CP chưa hẹn và phải diễn ra trước buổi này |
| Biên bản họp, Project Charter | Chưa có |
| Project Board | Board `Customer-Portal-Board` (project số 4 của org) đủ 8 cột theo Common mục 4.1. Ngày 22/11 đã thêm trường Deadline, Estimate (h), Peer reviewer và Sprint, và tạo 53 task (issue #2 đến #54 của repo vault CP) theo [[sandbox/planning/plan-milestone-1/05-m1-task-split\|note chia việc]] |

## 2. Việc ngày 23/11

| # | Việc | Người làm | Ghi chú |
|---|---|---|---|
| 1 | Push các note của vault CP lên GitHub trước buổi họp để team đọc trước | Lead | Xong ngày 22/11: PR từ branch `feature/lam-add-m1-planning-notes`, commit dưới tên ddl0620 |
| 2 | Gửi email M1 cho thầy theo [[sandbox/planning/plan-milestone-1/03-lecturer-questions-m1\|note câu hỏi M1]] | Lead | Xong ngày 22/11. A9, B12 và B14 ảnh hưởng cả squad, nên chia sẻ câu trả lời của thầy với lead PP |
| 3 | Thêm vào board CP các trường deadline, cost/effort estimate (TW-S03) và reviewer (TW-M02), thêm task "API contract" vào cột Documentation, tạo sẵn task cho buổi kickoff | Lead | Xong ngày 22/11, chờ Quan review (T20). Task "API contract" là T53 |
| 4 | Xem Canvas: bản requirement sửa đổi, lịch buổi retrospective, lịch interview | Lead | Bản sửa đổi liên quan tới B18 và thông báo bonus |
| 5 | Họp kickoff team CP, tính là stand-up thứ nhất của tuần | Team CP, lead dẫn | Chưa hẹn. Phải diễn ra trước việc 7. Chương trình ở dưới |
| 6 | Thử PayPal sandbox: `payee`, email người trả tiền, authorize rồi capture vào tài khoản platform, Payouts và refund bằng app thứ hai trên cùng tài khoản | Lead | Làm trước việc 7, thay cho owner order-service (K23). Ghi kết quả vào [[design-rationales/integration-design-rationales/01-cp-pp-integration-and-payment-positions\|rationale tích hợp và thanh toán]] |
| 7 | Gặp lead PP theo [[sandbox/planning/plan-milestone-1/04-pp-alignment-agenda\|note các điểm chốt với PP]] | Lead CP và lead PP | Đã đặt lịch. Phải sau việc 5 và việc 6, vì R-10 cần shard key của review, PR 1.0.0 cần tên owner và gateway cần kết quả thử |
| 8 | Upload biên bản kickoff và biên bản họp với PP lên board trong 24 giờ, lưu bản Markdown vào `meeting-minutes/` | Thư ký buổi họp | TW-S04 |

Chương trình kickoff:
1. Mỗi người nói việc đã làm (did), việc đang làm (do) và việc bị chặn (blocks).
2. Xác nhận D1 đến D3 trong [[design-rationales/architecture-design-rationales/01-cp-architecture-levels-and-stack|rationale level kiến trúc]].
3. Chốt R1 đến R7 và cách chia service theo mục 9 của [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|đề xuất bounded context]]. Đề xuất là cách chia A. Nếu team chọn cách chia C, hoặc chọn R1-B hay R2-B, thì phải xem lại K06.
4. Giao mảng dọc theo K20. Mỗi người sở hữu trọn một service: entity của service trong data model, phần của service trong container diagram, component diagram nếu đó là order-service hoặc premium-service, các màn hình liên quan, đoạn report và code ở M2. Đề xuất người nhận từng mảng và danh sách task ở [[sandbox/planning/plan-milestone-1/05-m1-task-split|note chia việc]].
5. Chốt shard key: account (B8, đang đề xuất country of residence, cần bàn việc dữ liệu dễ lệch về một nước) và review (R-10, đề xuất `providerId`).
6. Mỗi owner xác nhận các điểm tự chốt trong [[sandbox/planning/plan-milestone-1/01-m1-requirements-review|note rà soát]] thuộc mảng của mình (K21).
7. Giao người viết Project Charter của Team 18, hạn 27/11 (K02).
8. Giao owner viết thay đổi contract cho phần mình sở hữu vào PR 1.0.0 (K18).

## 3. Việc còn lại trong tuần

| Việc | Hạn | Ghi chú |
|---|---|---|
| Stand-up thứ hai của tuần | Khoảng thứ Năm 26/11 | Upload lên board trong 24 giờ |
| PR contract 1.0.0, một người PP review | Khoảng 25/11 | Mỗi góp ý của reviewer phải ghi cách xử lý (TW-M02) |
| Project Charter của Team 18 | 27/11 | Viết xong dù thầy trả lời thế nào (K02) |
| Buổi retrospective với thầy | Theo lịch thầy sắp | Mang theo câu nào trong email M1 chưa được trả lời |
| Đối chiếu bản requirement sửa đổi | Khi thầy đăng | Nhất là B18 và ba nhóm bonus |

## 4. Ba yêu cầu teamwork cần làm ngay

**Stand-up (TW-S04).** Mỗi tuần ít nhất hai buổi. Biên bản ghi did, do, blocks của từng người và được upload lên Project Board trong 24 giờ sau buổi họp. Nếu squad gặp vấn đề tích hợp trong buổi retrospective với thầy, thầy sẽ đọc các biên bản ghi blocks, và team thiếu biên bản hoặc gây trễ bị trừ điểm teamwork. Vì vậy, việc nào CP đang chờ PP (gateway, review contract, các phần bonus) phải được ghi vào cột blocks.

**Project Charter (TW-E04, M1-D02).** Phải nộp trước M1, thiếu thì bị trừ 2 điểm (P4). Câu hỏi nộp riêng hay nằm trong zip đã đưa vào email M1.

**Đóng góp của từng người (TW-S07).** Mỗi người phải có sản phẩm nhận ra được, hoặc góp ý đáng kể, ở cả năm mảng: Data Model, System Architecture, UX/UI Design, Technical Report và code. Rubric M1 ghi ai không đóng góp vào Data Model thì 0 điểm phần đó. Contribution Declaration cần bằng chứng trên GitHub (TW-E01), nên mỗi người commit phần của mình bằng tài khoản của mình.

## 5. Cách xử lý từng điểm chưa rõ

| Điểm | Cách xử lý | Chi tiết |
|---|---|---|
| B12 cấu trúc bài nộp M1 | Hỏi thầy, email M1 | K01 |
| Project Charter nộp riêng hay trong zip (B19) | Hỏi thầy, email M1; vẫn viết xong trong tuần | K02 |
| A9 sub-region của Squad 9 | Hỏi thầy, email M1 | K03 |
| B14 PMS | Hỏi thầy, email M1 | K04 |
| Bonus có được tính khi chỉ thiết kế ở M1 (B20) | Hỏi thầy, email M1 | K12 |
| A8 nộp zip ở đâu | Tự quyết: nộp cả Canvas lẫn GitHub | K05 |
| B1 chọn service cho component diagram backend | Tự quyết: order-service và premium-service | K06 |
| B17 hạn contract M2 | Hỏi thầy, email M2; hạn nội bộ 31/12/2026 | K07 |
| B18 event qua Kafka sau thông báo bonus | Tự quyết: vẫn thiết kế CP-EVENT-U01 và U02 | K08 |
| A6 Kafka chung máy hay máy riêng | Hỏi thầy, email M2 | K09 |
| B7 số máy deploy | Hỏi thầy, email M2 | K10 |
| A5 và ba nhóm bonus | Thiết kế cả ba ở M1; hỏi PP phần của PP | K12, K13, K14 |
| B15 tài khoản nhận tiền của provider | Chốt với PP: PP trả `payee` trong Quote | K16 |
| B16 level lệch giữa hai SRS | Chốt với PP: CP cung cấp từ Simplex | Note các điểm chốt với PP |
| B21 "OR semantics" của Full Text Search | PP định nghĩa trong contract | K14 |
| B22 phạm vi Kafka của INT-U01 | Kafka cho mọi tương tác, như contract 0.2.0 | K17 |
| R-01 đến R-12 | Chấp nhận, owner viết vào PR 1.0.0 | K18 |
| C7 board theo team hay theo squad | Board riêng cho CP | K19 |
| 22 điểm tự chốt còn lại | Duyệt theo note rà soát; B8 bàn ở kickoff | K21 |

## 6. Decisions Log

| ID | Topic | Decision | Rationale | Source | Date |
|---|---|---|---|---|---|
| K01 | B12 cấu trúc bài nộp M1 | Hỏi thầy trong email M1. Trong lúc chờ, folder của mỗi team có thêm C1 của cả squad và sơ đồ quan hệ dữ liệu giữa CP và PP | Nộp sai cách có thể làm một team bị chấm thiếu, và không có cách nộp nào chắc chắn đúng với cả hai câu của trang Milestone 1 | Interview | 2026-11-22 |
| K02 | Project Charter | Hỏi thầy trong email M1. CP viết xong Charter của Team 18 trước 27/11 | Thiếu Charter bị trừ 2 điểm (P4), và "before Milestone 1" có thể là một bài nộp riêng sớm hơn 4/12 | Interview | 2026-11-22 |
| K03 | A9 sub-region | Hỏi thầy trong email M1. Thiết kế cho hai nước bất kỳ; danh sách `cityCode` chờ câu trả lời | Vùng được giao là thông tin chỉ thầy nắm. Chọn đúng hai nước là đúng với cả "two" lẫn "at least two" | Interview | 2026-11-22 |
| K04 | B14 PMS | Hỏi thầy trong email M1. Trong lúc chờ, CP không nối thẳng với PMS và ghi BE-U09 là điểm mở | Bắt buộc hay nâng cao, ai xây, ai host và squad đối tác đều do thầy quyết | Interview | 2026-11-22 |
| K05 | A8 nơi nộp zip | Nộp cả Canvas lẫn GitHub (file zip đặt trong một Release của repo squad) | Không tốn thêm công và tránh được P3 dù thầy hiểu theo cách nào | Interview | 2026-11-22 |
| K06 | B1 component diagram backend | order-service và premium-service | Cặp này đúng với mọi cách đọc ARCH-D02. Lý do và điều kiện phải xem lại ở [[design-rationales/architecture-design-rationales/03-be-component-diagram-selection\|rationale chọn component diagram]] | Interview | 2026-11-22 |
| K07 | B17 hạn contract M2 | Hỏi thầy trong email M2. Hạn nội bộ 18:00 ngày 31/12/2026 | Đếm tuần liên tục thì hạn là 1/1/2027, ngày lễ. Nếu thầy bỏ tuần nghỉ khi đếm thì hạn có thể sớm hơn | Interview | 2026-11-22 |
| K08 | B18 event qua Kafka | Vẫn thiết kế CP-EVENT-U01 và U02 như bắt buộc. Hỏi PP có làm PP-EVENT-U01 không. Đối chiếu khi bản sửa đổi được đăng | M1 là thiết kế nên vẽ thêm đường Kafka tốn ít công, và theo chữ thì U01, U02 của CP vẫn bắt buộc | Interview | 2026-11-22 |
| K09 | A6 Kafka chung máy | Hỏi thầy trong email M2 | DEP-U04 và rubric Deployment M2 có thể nói ngược nhau; không ảnh hưởng M1 | Interview | 2026-11-22 |
| K10 | B7 số máy deploy | Hỏi thầy trong email M2 | Câu trả lời quyết định team phải lo năm máy hay một, hai máy | Interview | 2026-11-22 |
| K11 | Kênh hỏi thầy | Hai email riêng. Email M1 gửi ngày 23/11. Email M2 gửi ngay khi M1 xong và M2 bắt đầu | Các câu M1 cần câu trả lời trước khi chốt diagram; các câu M2 không gấp | Interview | 2026-11-22 |
| K12 | Bonus escrow | Thiết kế escrow ở M1 dù PP có làm PP-MONEY-U01 hay không. Hỏi thầy bonus có được tính khi chỉ thiết kế không | Lựa chọn của lead. Rủi ro đã nêu khi phỏng vấn: nếu PP không làm release và refund thì CP không demo được escrow, và thêm luồng không bắt buộc làm tăng chỗ lệch giữa diagram, data model và contract | Interview | 2026-11-22 |
| K13 | Bonus thông báo mốc hai tháng | Thiết kế ở M1. Phần hẹn giờ 60 ngày thuộc PP | Phía CP gần như không thêm việc ngoài CP-EVENT-U02 | Interview | 2026-11-22 |
| K14 | Bonus Full Text Search | Thiết kế ở M1. PP ghi rõ trong contract là khớp kiểu OR hay AND | Phía CP chỉ gửi `matchMode` `ANY` và hiển thị theo `matchScore`; phần tìm kiếm thật thuộc PP | Interview | 2026-11-22 |
| K15 | Payment gateway | PayPal sandbox | Có sẵn `payee`, Payouts và authorize rồi capture sau. Stripe cần Connect cho mọi provider và mọi khách nhận tiền. Xem [[design-rationales/integration-design-rationales/01-cp-pp-integration-and-payment-positions\|rationale tích hợp và thanh toán]] | Interview | 2026-11-22 |
| K16 | B15 tài khoản nhận tiền | PP trả `payee` của provider trong Quote (PP-API-06) | Đúng ranh giới contract (PP giữ dữ liệu provider), và escrow release dùng lại được giá trị này | Interview | 2026-11-22 |
| K17 | Level tích hợp | Kafka cho mọi tương tác như contract 0.2.0, trừ PP-API-01 và PP-API-09. Chỗ nào PP chỉ làm REST thì ghi vào biên bản là PP chọn | Đúng với cả hai cách đọc INT-U01, và PP đã đồng ý danh sách topic | Interview | 2026-11-22 |
| K18 | R-01 đến R-12 | Chấp nhận cả 12 mục theo bảng trong note các điểm chốt với PP. R-10 là `providerId`, xác nhận ở kickoff. Owner của từng service viết thay đổi vào PR 1.0.0 | Các mục đều chỉ thêm, không phá phần CP đang dùng. Mỗi người có commit trong contract và hiểu API của mình khi interview | Interview | 2026-11-22 |
| K19 | Project Board | Board riêng cho CP. Lead cho biết đã có; chờ kiểm tra cột và trường của task | Tỉ lệ task không hợp lệ (TW-U02) của CP chỉ tính trên task của CP | Interview | 2026-11-22 |
| K20 | Chia việc | Mỗi người một mảng dọc, commit bằng tài khoản của mình. Lead review và giữ phần chung (gateway, discovery, Kafka) | TW-S07 và câu "0 point for the Data Model section" trong rubric M1 | Interview | 2026-11-22 |
| K21 | 22 điểm tự chốt | Duyệt theo đề xuất trong note rà soát. B8 bàn ở kickoff | Common mục 1 để team tự quyết rồi ghi vào thiết kế. B8 dễ làm dữ liệu lệch về một shard | Interview | 2026-11-22 |
| K22 | Tên team | Team 17 là Provider Portal, Team 18 là Customer Portal | Khớp với README của contract sau PR #2 | Interview | 2026-11-22 |
| K23 | Thử PayPal sandbox | Lead tự thử trước buổi gặp PP, thay cho owner order-service. Bốn điểm cần thử: `payee` đưa tiền thẳng tới provider, email PayPal của khách có trong kết quả capture (R-01), authorize rồi capture vào tài khoản platform, và app thứ hai trên cùng tài khoản platform gửi được Payout và refund được (R-03) | Gateway ảnh hưởng cả squad và cần chốt ở buổi gặp, trong khi owner order-service chỉ có sau kickoff | Interview | 2026-11-22 |

## 7. Dependency Graph & Implementation Order

| # | Việc | Cần xong trước | Hạn dự kiến |
|---|---|---|---|
| 1 | Push các note của vault CP | Không | Xong 22/11 (PR) |
| 2 | Gửi email M1 | Không | Xong 22/11 |
| 3 | Kickoff team CP | Việc 1, để team đọc được đề xuất | Chưa hẹn; trước việc 4 |
| 4 | Gặp lead PP | Việc 3, để có owner và shard key của review; việc 5, để có kết quả thử gateway | Đã đặt lịch |
| 5 | Thử PayPal sandbox (lead, K23) | Không | Trước việc 4 |
| 6 | PR contract 1.0.0 | Việc 3, việc 4 và việc 5 | Khoảng 25/11 |
| 7 | Project Charter Team 18 | Việc 3, để có người viết | 27/11 |
| 8 | Data model và diagram | Việc 3 và việc 6, để diagram khớp contract; câu trả lời A9, B12, B14 nếu đã có | Khoảng 30/11 |
| 9 | Report, luồng tính năng (M1-P02) và justification sáu thuộc tính chất lượng (M1-P03) | Việc 8 | Khoảng 2/12 |
| 10 | Đóng gói zip, nộp Canvas và GitHub | Việc 7, việc 9 và câu trả lời B12 | 4/12 trước 18:00 |
| 11 | Gửi email M2 | Việc 10 | Ngay sau 4/12 |

## 🔗 Liên kết kiến thức
- [[sandbox/planning/plan-milestone-1/03-lecturer-questions-m1|Câu hỏi cho thầy về M1]]
- [[sandbox/planning/plan-milestone-2/01-lecturer-questions-m2|Câu hỏi cho thầy về M2]]
- [[sandbox/planning/plan-milestone-1/04-pp-alignment-agenda|Các điểm cần chốt với lead PP]]
- [[sandbox/planning/plan-milestone-1/05-m1-task-split|Chia việc M1]]
- [[sandbox/planning/plan-milestone-1/01-m1-requirements-review|Rà soát requirements M1]]
- [[sandbox/handoffs/handoffs-milestone-1/01-cp-architecture-levels-handoff|Handoff: kiến trúc CP và việc tiếp theo]]
- [[assignment-requirements/milestone-1/01-milestone-1-overview|Milestone 1 Overview and Rubric]]
