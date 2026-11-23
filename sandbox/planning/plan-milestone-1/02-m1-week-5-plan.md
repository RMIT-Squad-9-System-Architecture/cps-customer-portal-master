---
tags: [planning, milestone-1, teamwork, pps]
aliases: [M1 Week 5 Plan, Kế hoạch tuần 23-27/11]
---
# 🗓️ Kế hoạch tuần 23–27/11 — Việc ngày mai, các điểm đã chốt và việc còn mở

> [!abstract] Tóm tắt
> Kết quả buổi rà các điểm chưa rõ của Milestone 1 với lead kỹ thuật CP ngày 2026-11-22. Note gồm việc của ngày 23/11, ba yêu cầu teamwork mà handoff trước chưa nhắc, cách xử lý từng điểm chưa rõ và Decisions Log (K01 đến K35, cập nhật tối 22/11 sau khi đối chiếu Canvas). Câu hỏi cho thầy tách thành hai note M1 và M2, mỗi note có bản nháp email. Các điểm cần chốt với lead PP nằm ở một note riêng.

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
| Progress Meeting với thầy | Thông báo ngày 19/11: diễn ra ở tuần 5, squad tự book một slot theo campus. Theo bài giảng 27/10, buổi này có phỏng vấn thử. Vault chưa ghi slot |
| Phản hồi của thầy | Slide giới thiệu môn ghi thầy trả lời email trong tối đa 48 giờ và họp online với từng team hai tuần một lần |
| API contract | Bản 0.2.0, commit `58d6f94`, không có commit mới từ 21/11. PR #1 và PR #2 đều được merge mà không có review |
| Vault CP trên GitHub | PR #1 đã merge ngày 22/11. C4 rules, note chia việc và bản cập nhật theo Canvas nằm ở PR từ branch `feature/lam-update-stale-m1-docs` |
| Email M1 cho thầy | Lead đã gửi ngày 22/11, sớm một ngày so với kế hoạch |
| Buổi gặp lead PP | Đã đặt lịch. Kickoff CP chưa hẹn và phải diễn ra trước buổi này |
| Biên bản họp, Project Charter | Chưa có |
| Project Board | Board `Customer-Portal-Board` (project số 4 của org) đủ 8 cột theo Common mục 4.1, có trường Deadline, Estimate (h), Peer reviewer, Sprint và 63 task (issue #2 đến #64 của repo vault CP) theo [[sandbox/planning/plan-milestone-1/05-m1-task-split\|note chia việc]] |

> [!info] Cập nhật tối 2026-11-23
> Thầy đã trả lời các câu về PMS, nơi để biên bản, ký hiệu data model và số máy trên Project Discussion. Board có thêm cột Retrospective Meeting, một Sprint 1 từ 23/11 đến 4/12 và task T64 đến T67 (67 item). PR #65 đã merge ngày 22/11. Kickoff hẹn thứ Tư 25/11 vì 24/11 là ngày nghỉ lễ. Các quyết định nằm ở K36 đến K43.

## 2. Việc ngày 23/11

| # | Việc | Người làm | Ghi chú |
|---|---|---|---|
| 1 | Push các note của vault CP lên GitHub trước buổi họp để team đọc trước | Lead | Xong ngày 22/11: PR #1 đã merge |
| 2 | Gửi email M1 cho thầy theo [[sandbox/planning/plan-milestone-1/03-lecturer-questions-m1\|note câu hỏi M1]] | Lead | Xong ngày 22/11. Phần lớn câu hỏi đã có đáp án (K24 đến K29). Phần PMS có trả lời ngày 23/11 trên Project Discussion (K36); chia sẻ với lead PP ở dòng 18 của agenda |
| 3 | Thêm vào board CP các trường deadline, cost/effort estimate (TW-S03) và reviewer (TW-M02), thêm task "API contract" vào cột Documentation, tạo sẵn task cho buổi kickoff | Lead | Xong ngày 22/11, chờ Quan review (T20). Task "API contract" là T53 |
| 4 | Book slot Progress Meeting (T54). Xem Canvas: bản requirement sửa đổi, lịch interview | Lead | Bản sửa đổi liên quan tới B18 và thông báo bonus |
| 5 | Họp kickoff team CP, tính là stand-up thứ nhất của tuần | Team CP, lead dẫn | Hẹn thứ Tư 25/11, vì 24/11 là ngày nghỉ lễ (K43). Phải diễn ra trước việc 7. Chương trình ở dưới |
| 6 | Thử PayPal sandbox: `payee`, email người trả tiền, authorize rồi capture vào tài khoản platform, Payouts và refund bằng app thứ hai trên cùng tài khoản | Lead | Làm trước việc 7, thay cho owner order-service (K23). Ghi kết quả vào [[design-rationales/integration-design-rationales/01-cp-pp-integration-and-payment-positions\|rationale tích hợp và thanh toán]] |
| 7 | Gặp lead PP theo [[sandbox/planning/plan-milestone-1/04-pp-alignment-agenda\|note các điểm chốt với PP]] | Lead CP và lead PP | Đã đặt lịch. Phải sau việc 5 và việc 6, vì R-10 cần shard key của review, PR 1.0.0 cần tên owner và gateway cần kết quả thử |
| 8 | Dán toàn văn biên bản kickoff và biên bản họp với PP vào issue trên board trong 24 giờ; không lưu bản trong vault | Thư ký buổi họp | TW-S04, K40 |

Chương trình kickoff:
1. Mỗi người nói việc đã làm (did), việc đang làm (do) và việc bị chặn (blocks).
2. Xác nhận D1 đến D3 trong [[design-rationales/architecture-design-rationales/01-cp-architecture-levels-and-stack|rationale level kiến trúc]].
3. Chốt R1 đến R7 và cách chia service theo mục 9 của [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|đề xuất bounded context]]. Riêng chỗ kiểm tra token trong R6 lead đã chốt: gateway và từng service đều kiểm tra (K32). Đề xuất là cách chia A. Nếu team chọn cách chia C, hoặc chọn R1-B hay R2-B, thì phải xem lại K06.
4. Giao mảng dọc theo K20. Mỗi người sở hữu trọn một service: entity của service trong data model, phần của service trong container diagram, component diagram nếu đó là order-service hoặc premium-service, các màn hình liên quan, đoạn report và code ở M2. Đề xuất người nhận từng mảng và danh sách task ở [[sandbox/planning/plan-milestone-1/05-m1-task-split|note chia việc]].
5. Chốt shard key: account (B8, đang đề xuất country of residence, cần bàn việc dữ liệu dễ lệch về một nước) và review (R-10, đề xuất `providerId`).
6. Mỗi owner xác nhận các điểm tự chốt trong [[sandbox/planning/plan-milestone-1/01-m1-requirements-review|note rà soát]] thuộc mảng của mình (K21).
7. Xác nhận Quan viết Project Charter của Team 18 (T14, hạn nội bộ 27/11, nộp cùng M1) và Contribution Declaration (T31).
8. Giao owner viết thay đổi contract cho phần mình sở hữu vào PR 1.0.0 (K18).
9. Báo các thay đổi tối 22/11 và 23/11: T05 thành data model gộp của squad (K24, K39), bộ [[c4-rules/00-index|C4 rules]] phải đọc trước khi vẽ, một sprint hai tuần (K42), CP nối PMS qua Search Service và Order Service với task mới T64 đến T67 (K36 đến K38), biên bản chỉ nằm trên board (K40), design pattern khi interview (K41).
10. Chia việc chuẩn bị Progress Meeting: bản nháp data model và BE container diagram, danh sách việc bị chặn, phỏng vấn thử (T54).

## 3. Việc còn lại trong tuần

| Việc | Hạn | Ghi chú |
|---|---|---|
| Stand-up thứ hai của tuần | Khoảng thứ Năm 26/11 | Upload lên board trong 24 giờ |
| PR contract 1.0.0, một người PP review | Khoảng 25/11 | Mỗi góp ý của reviewer phải ghi cách xử lý (TW-M02) |
| Project Charter của Team 18 | 27/11 | Hạn nội bộ. Charter nộp cùng M1 (K26) |
| Progress Meeting với thầy | Theo slot squad book | T54. Mang bản nháp kế hoạch PMS (T64) để thầy góp ý |
| Kế hoạch PMS với squad đối tác | 26/11 | T64 |
| Contract PMS, phần tìm phòng và phần booking | 28/11 | T65, T66 |
| Đối chiếu bản requirement sửa đổi | Khi thầy đăng | Nhất là B18 và ba nhóm bonus |

## 4. Ba yêu cầu teamwork cần làm ngay

> [!info] Bản chính thức
> Từ ngày 2026-11-24, quy tắc stand-up dưới đây nằm ở mục 3 của [[group-contract/01-board-rules-and-definition-of-done|Quy tắc board và Definition of Done]].

**Stand-up (TW-S04).** Mỗi tuần ít nhất hai buổi. Biên bản ghi did, do, blocks của từng người và được upload lên Project Board trong 24 giờ sau buổi họp. Nếu squad gặp vấn đề tích hợp trong buổi retrospective với thầy, thầy sẽ đọc các biên bản ghi blocks, và team thiếu biên bản hoặc gây trễ bị trừ điểm teamwork. Vì vậy, việc nào CP đang chờ PP (gateway, review contract, các phần bonus) phải được ghi vào cột blocks.

**Project Charter (TW-E04, M1-D02).** Nộp cùng M1, trong folder của team. [[assignment-requirements/announcements/04-project-clarification|Thông báo ngày 13/11]] đã thay chữ "before Milestone 1" của đề (K26). Thiếu Charter thì bị trừ 2 điểm (P4).

**Đóng góp của từng người (TW-S07).** Mỗi người phải có sản phẩm nhận ra được, hoặc góp ý đáng kể, ở cả năm mảng: Data Model, System Architecture, UX/UI Design, Technical Report và code. Rubric M1 ghi ai không đóng góp vào Data Model thì 0 điểm phần đó. Contribution Declaration cần bằng chứng trên GitHub (TW-E01), nên mỗi người commit phần của mình bằng tài khoản của mình.

## 5. Cách xử lý từng điểm chưa rõ

| Điểm | Cách xử lý | Chi tiết |
|---|---|---|
| B12 cấu trúc bài nộp M1 | Đề M1 sửa 19/11: một zip hai folder, có data model của squad. Kiểm group nộp bài trên Canvas | K24, K25 |
| Project Charter nộp riêng hay trong zip (B19) | Đã trả lời 13/11: nộp cùng M1 | K26 |
| A9 sub-region của Squad 9 | Đã trả lời 19/11: squad tự chọn hai nước | K27 |
| B14 PMS | Đã trả lời 23/11: mọi team nối PMS; CP nối qua Search Service và Order Service | K36, K37 |
| Bonus có được tính khi chỉ thiết kế ở M1 (B20) | Không hỏi lại. Bonus chỉ áp dụng ở M1 | K29 |
| A8 nộp zip ở đâu | Tự quyết: nộp cả Canvas lẫn GitHub | K05 |
| B1 chọn service cho component diagram backend | Tự quyết: order-service và premium-service | K06 |
| B17 hạn contract M2 | Đã trả lời trong bài giảng 27/10. Hạn nội bộ 31/12/2026 | K30 |
| B18 event qua Kafka sau thông báo bonus | Tự quyết: vẫn thiết kế CP-EVENT-U01 và U02 | K08 |
| A6 Kafka chung máy hay máy riêng | Đã trả lời 23/11: chung một máy là đủ, cần đủ ổ cứng cho Kafka | K09, [[sandbox/planning/plan-milestone-2/01-lecturer-questions-m2\|câu hỏi M2]] |
| B7 số máy deploy | Đã trả lời 23/11: năm máy cho mức HD, hai máy được với điểm thấp hơn | K10, [[sandbox/planning/plan-milestone-2/01-lecturer-questions-m2\|câu hỏi M2]] |
| A5 và ba nhóm bonus | Thiết kế cả ba ở M1, hỏi PP phần của PP. Ở M2 là requirement gốc | K12, K13, K14, K29 |
| B15 tài khoản nhận tiền của provider | Chốt với PP: PP trả `payee` trong Quote | K16 |
| B16 level lệch giữa hai SRS | Chốt với PP: CP cung cấp từ Simplex | Note các điểm chốt với PP |
| B21 "OR semantics" của Full Text Search | PP định nghĩa trong contract | K14 |
| B22 phạm vi Kafka của INT-U01 | Kafka cho mọi tương tác, như contract 0.2.0 | K17 |
| R-01 đến R-12 | Chấp nhận, owner viết vào PR 1.0.0 | K18 |
| C7 board theo team hay theo squad | Đã trả lời 13/11: mỗi team một board | K19, K33 |
| 22 điểm tự chốt còn lại | Duyệt theo note rà soát; B8 bàn ở kickoff | K21 |

## 6. Decisions Log

> [!info] Bản chính thức
> Từ ngày 2026-11-24, bản chính thức nằm ở [[design-rationales/01-decisions-log|Decisions Log]] và chỉ giữ các quyết định đang có hiệu lực. Bảng dưới đây giữ để lưu vết; quyết định mới ghi vào bản chính thức.

Các dòng cũ được giữ nguyên để lưu vết. Dòng K24 trở đi thay hoặc cập nhật dòng cũ được nêu ở cột Topic, và khi hai dòng khác nhau thì dòng mới thắng.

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
| K24 | Data model của squad (thay K01) | T36 giữ data model của CP. T05 đổi từ C1 thành data model của squad, ghép model CP và PP, hai folder dùng chung một bản | Đề M1 sửa 19/11: "Each Team submits the Squad's Data Model in the team's submission on Canvas" | Interview | 2026-11-22 |
| K25 | Cách nộp M1 (thay K01) | Một đại diện squad nộp một zip có hai folder. Kiểm group nộp bài trên Canvas, nếu theo team thì hai team nộp cùng một zip. Người đại diện chốt sau | Đề M1: "One representative of the Squad submits a zip file containing two folders." | Drift Accepted | 2026-11-22 |
| K26 | Project Charter (thay K02) | Mỗi team một bản trong folder của mình, nộp cùng M1. Giữ hạn nội bộ 27/11 | Canvas 13/11: "The Project Charter is submitted on Milestone 1, NOT before Milestone 1, as we started the project late." | Drift Accepted | 2026-11-22 |
| K27 | Hai nước (thay K03) | CP và PP cùng chọn hai nước, rồi chốt `cityCode`. So với sub-region của squad đối tác PMS trước khi chốt | Canvas 19/11: "Furthermore, since the squad number is set, I will not appoint a country to your squad to avoid further confusion." Hai SRS mục 1 ghi squad đối tác ở sub-region khác | Drift Accepted | 2026-11-22 |
| K28 | PMS (cập nhật K04) | Ai xây và host do hai squad thoả thuận. CP vẫn ghi BE-U09 là điểm mở tới khi thầy trả lời. PP-API-13 mới là đề xuất, chưa chốt | Canvas 26/10 gọi PMS là "Ultra HD". PP SRS mục 3: "implementation ownership agreed by the two integrating squads." | Drift Accepted | 2026-11-22 |
| K29 | Bonus (cập nhật K12, K13, K14) | Vẫn thiết kế cả ba nhóm ở M1. Bỏ ý "quyết định code ở M2": ở M2 cả ba là requirement gốc. Không hỏi lại B20 | Canvas 13/11: "Note that the bonus features applied only to Milestone 1, Milestone 2 still have the original requirements." Việc bonus M1 tính trên thiết kế là suy luận của team | Drift Accepted | 2026-11-22 |
| K30 | Hạn contract M2 (thay K07) | Không hỏi lại. Hạn là thứ Sáu tuần 10, tức 1/1/2027, giữ hạn nội bộ 18:00 ngày 31/12/2026 | Bài giảng 27/10, phút 14, phụ đề tự động: "And this is on Friday of week 4 and Friday of week 10." | Drift Accepted | 2026-11-22 |
| K31 | Kênh hỏi thầy (cập nhật K11) | Email M1 đã gửi 22/11. Trước mỗi câu hỏi mới phải đối chiếu Canvas, câu chung của đề đưa lên Project Discussion | Canvas 26/10 mời đặt câu hỏi ở Project Discussion | Drift Accepted | 2026-11-22 |
| K32 | C4 rules và token | O1 đến O4: bỏ C1 của squad, gateway và từng service đều kiểm tra token, topic nội bộ mang tên event, mỗi shard một hình trụ | Convention của thầy và đề M1 hiện tại, ghi ở mục 7 của note 01 trong c4-rules | Interview | 2026-11-22 |
| K33 | Project Board (cập nhật K19) | Board riêng cho CP, đã đủ cột và trường, có 63 task | Canvas 13/11: "every team has their own GitHub Project." | Drift Accepted | 2026-11-22 |
| K34 | Độ dài sprint | Sprint hai tuần. Đề xuất với PP một sprint chung từ 23/11 đến 4/12. Board đổi sau khi lead báo nhóm chung | Thông báo Welcome: "Our Sprint duration is two weeks." | Drift Accepted | 2026-11-22 |
| K35 | Chỉnh chia việc (cập nhật K20) | T31 chuyển sang Quan. Thêm T54 đến T63. Biên bản có reviewer. Chi tiết ở mục 9 của note chia việc | TW-U01, Common mục 4.1 và cân giờ cho lead | Interview | 2026-11-22 |
| K36 | PMS (thay K28 và K04) | CP nối PMS qua Kafka bằng Search Service (tìm phòng của squad đối tác) và Order Service (hỏi giá, đặt, huỷ phòng của squad đối tác). Review Service chỉ nối nếu contract PMS chia sẻ review | Thầy trả lời trên Project Discussion ngày 23/11 (16:51): "The PMS would require every team in the participating Squads to contribute and connect to this PMS. For example, the Customer Portal needs to get the rooms provided by the other Squad from your PMS" | Interview | 2026-11-23 |
| K37 | Dữ liệu của PMS | Lập trường của CP trong kế hoạch PMS: PMS giữ bản sao các phòng được chia sẻ, kèm rating, và tự trả lời tìm kiếm; booking được PMS chuyển tới Provider Portal sở hữu phòng để xác nhận | Common mục 1: "a shared Property Management System (PMS) to store accommodations"; DEP-U05 có "its supporting database". Thầy không trả lời câu này và yêu cầu squad tự viết kế hoạch (23/11, 16:51) | Interview | 2026-11-23 |
| K38 | Người làm việc PMS | Theo owner service như K18: Lam viết kế hoạch PMS với squad đối tác và PP (T64) và phần tìm phòng của contract PMS (T65); Dat viết phần booking (T66) | Mỗi người giải thích được API của mình khi interview; thầy: "The team that develops the feature will earn the grade" | Interview | 2026-11-23 |
| K39 | Ký hiệu data model | Crow's foot, thống nhất với PP. Data model của từng service giữ Mermaid, tham chiếu sang service khác vẽ nét đứt. T36 và T05 vẽ bằng draw.io (`.drawio.svg`), mỗi service một boundary; T05 là bản gộp đầy đủ CP và PP | Thầy trả lời PP ngày 23/11 (17:19): "you have to use them consistently across the Data Model. Note that two teams shall have the same data model, so the notation must be agreed on both teams" và "I prefer a merged version" | Interview | 2026-11-23 |
| K40 | Nơi để biên bản | Toàn văn biên bản chỉ nằm trong issue trên board: stand-up ở cột Documentation, review và retrospective ở cột Retrospective Meeting. Không lưu bản trong `meeting-minutes/` | Thầy (23/11, 16:51): "the meeting minutes and retrospective meetings must be included in the corresponding column of your GitHub Project, NOT inside your GitHub repository (the code base) or any other platform" | Interview | 2026-11-23 |
| K41 | Design pattern | T55 có câu pattern cho từng người; mỗi diagram có một câu hỏi interview về pattern; mỗi đoạn report kết thúc bằng một câu nêu pattern đã áp dụng | Thông báo 23/11 (15:24): "some of the design patterns you applied in the project will be surely questioned"; learning outcome 1 của đề M1 | Interview | 2026-11-23 |
| K42 | Độ dài sprint (thay K34) | Một sprint hai tuần từ 23/11 đến 4/12. Board đã gộp ngày 23/11; T44 thành review giữa sprint, review cuối sprint là T67 | Thông báo Welcome: "Our Sprint duration is two weeks." | Interview | 2026-11-23 |
| K43 | Ngày kickoff | Kickoff thứ Tư 25/11 vì 24/11 là ngày nghỉ lễ. Các hạn 24/11 (T21, T22, T52, T54) thành 25/11; biên bản kickoff (T41) hạn 26/11 | Thông báo 23/11 (15:24): "tomorrow 24 Nov is a holiday (the Vietnamese Culture Day)" | Interview | 2026-11-23 |

## 7. Dependency Graph & Implementation Order

| # | Việc | Cần xong trước | Hạn dự kiến |
|---|---|---|---|
| 1 | Push các note của vault CP | Không | Xong 22/11 (PR #1 đã merge) |
| 2 | Gửi email M1 | Không | Xong 22/11 |
| 3 | Kickoff team CP | Việc 1, để team đọc được đề xuất | Thứ Tư 25/11 (K43); trước việc 4 |
| 4 | Gặp lead PP | Việc 3, để có owner và shard key của review; việc 5, để có kết quả thử gateway | Đã đặt lịch |
| 5 | Thử PayPal sandbox (lead, K23) | Không | Trước việc 4 |
| 6 | PR contract 1.0.0 | Việc 3, việc 4 và việc 5 | Khoảng 25/11 |
| 7 | Project Charter Team 18 | Việc 3, để có người viết | 27/11 |
| 8 | Data model và diagram | Việc 3 và việc 6, để diagram khớp contract. Model của PP cho T05. Contract PMS (T65, T66) cho tên topic `pms.*` | Khoảng 30/11, riêng T05 ngày 1/12 |
| 9 | Report, luồng tính năng (M1-P02) và justification sáu thuộc tính chất lượng (M1-P03) | Việc 8 | Khoảng 2/12 |
| 10 | Đóng gói zip, nộp Canvas và GitHub | Việc 7, việc 9, và kiểm group nộp bài (K25) | 4/12 trước 12:00 (T32) |
| 11 | Email M2 | Không cần: hai câu đã có trả lời ngày 23/11 | Xong |
| 12 | Kế hoạch PMS (T64) và contract PMS (T65, T66) | Việc 3 và buổi họp với squad đối tác | 26/11 và 28/11 |

## 🔗 Liên kết kiến thức
- [[sandbox/planning/plan-milestone-1/03-lecturer-questions-m1|Câu hỏi cho thầy về M1]]
- [[sandbox/planning/plan-milestone-2/01-lecturer-questions-m2|Câu hỏi cho thầy về M2]]
- [[sandbox/planning/plan-milestone-1/04-pp-alignment-agenda|Các điểm cần chốt với lead PP]]
- [[sandbox/planning/plan-milestone-1/05-m1-task-split|Chia việc M1]]
- [[sandbox/planning/plan-milestone-1/01-m1-requirements-review|Rà soát requirements M1]]
- [[sandbox/handoffs/handoffs-milestone-1/01-cp-architecture-levels-handoff|Handoff: kiến trúc CP và việc tiếp theo]]
- [[assignment-requirements/milestone-1/01-milestone-1-overview|Milestone 1 Overview and Rubric]]
