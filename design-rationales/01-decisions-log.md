---
tags: [design-rationales, decisions-log, pps]
aliases: [Decisions Log, CP Decisions Log, Nhật ký quyết định CP]
---
# 📒 Decisions Log — Các quyết định đang có hiệu lực của Customer Portal

> [!abstract] Tóm tắt
> Bản chính thức của Decisions Log từ ngày 2026-11-24, cho cả team CP và team PP. Bảng chỉ giữ các quyết định đang có hiệu lực theo thông tin mới nhất tới tối 2026-11-23, kể cả câu trả lời của thầy trên Project Discussion. Các dòng đã bị thay không được chép sang; bản đầy đủ để lưu vết vẫn nằm trong kế hoạch tuần 23–27/11. Mục 3 giữ cách xử lý đã duyệt của 22 điểm CP tự chốt (K21).

**Điều hướng:** ⬆ [[design-rationales/00-index|Design Rationales]]

## 1. Cách đọc

- Mã K giữ nguyên số của bản gốc, nên các note và issue đang ghi "K36" vẫn chỉ đúng quyết định.
- Chín dòng đã bị dòng sau thay hẳn không được chép sang: K01 đến K04, K07, K11, K19, K28 và K34. Chúng vẫn nằm trong [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan|kế hoạch tuần 23–27/11]].
- Bốn dòng được cập nhật khi chép sang, có ghi ở cột Topic: K09 và K10 theo câu trả lời của thầy ngày 23/11, K12 bỏ ý hỏi thầy theo K29, và K33 theo số task và cột mới của board ngày 23/11. K18 và K21 chỉ đổi chỗ trỏ từ note trong sandbox sang bản chính thức: bảng R-01 đến R-12 ở mục 10 của rationale tích hợp, và 22 điểm tự chốt ở mục 3 của note này. Các dòng còn lại giữ nguyên chữ của bản gốc.
- Cột Source ghi Interview khi lead chốt qua phỏng vấn, và Drift Accepted khi team chấp nhận thay đổi theo đề hoặc câu trả lời của thầy.
- Quyết định mới ghi tiếp vào bảng này từ K44. Nếu quyết định mới thay một dòng thì bỏ dòng cũ và ghi mã dòng bị thay ở cột Topic, để bảng chỉ còn quyết định đang có hiệu lực.
- Ngày 24/11, sau khi đối chiếu walkthrough thiết kế của PP, K45 và K46 thay K39, và K47 thay K16. Hai dòng cũ đã bỏ khỏi bảng.

Các note được nhắc trong bảng: [[sandbox/planning/plan-milestone-1/05-m1-task-split|note chia việc]] (K35) và [[c4-rules/01-c4-modeling-rules|note 01 của c4-rules]] (K32). Nguyên văn các câu trả lời của thầy nằm ở [[assignment-requirements/lecturer-answers/00-index|Lecturer Answers]].

## 2. Các quyết định

| ID | Topic | Decision | Rationale | Source | Date |
|---|---|---|---|---|---|
| K05 | A8 nơi nộp zip | Nộp cả Canvas lẫn GitHub (file zip đặt trong một Release của repo squad) | Không tốn thêm công và tránh được P3 dù thầy hiểu theo cách nào | Interview | 2026-11-22 |
| K06 | B1 component diagram backend | order-service và premium-service | Cặp này đúng với mọi cách đọc ARCH-D02. Lý do và điều kiện phải xem lại ở [[design-rationales/architecture-design-rationales/03-be-component-diagram-selection\|rationale chọn component diagram]] | Interview | 2026-11-22 |
| K08 | B18 event qua Kafka | Vẫn thiết kế CP-EVENT-U01 và U02 như bắt buộc. Hỏi PP có làm PP-EVENT-U01 không. Đối chiếu khi bản sửa đổi được đăng | M1 là thiết kế nên vẽ thêm đường Kafka tốn ít công, và theo chữ thì U01, U02 của CP vẫn bắt buộc | Interview | 2026-11-22 |
| K09 | A6 Kafka chung máy (cập nhật 23/11) | Không cần email M2. Theo DEP-U04, Kafka, API Gateway và Service Discovery chạy chung máy 4, dùng chung với PP, và dành đủ ổ cứng cho Kafka | Thầy trả lời trên Project Discussion ngày 23/11 (16:51): "If you host on a PC, that is surely enough. The Kafka, API Gateway and Service Discovery have very low computing operations, but you may need to give decent storage space for Kafka." | Drift Accepted | 2026-11-23 |
| K10 | B7 số máy deploy (cập nhật 23/11) | Không cần email M2. Năm máy theo DEP-U01 là yêu cầu của mức HD; deploy trên hai máy vẫn được nhưng điểm Deployment thấp hơn. Team vẫn định deploy trên năm máy và chốt số máy ở M2 | Thầy trả lời trên Project Discussion ngày 23/11 (16:51): "You can deploy in two machines and accept and lower Deployment mark. The 5 machines setting is for HD Deployment requirements." | Drift Accepted | 2026-11-23 |
| K12 | Bonus escrow (cập nhật theo K29) | Thiết kế escrow ở M1 dù PP có làm PP-MONEY-U01 hay không. Không hỏi lại thầy B20 (K29) | Lựa chọn của lead. Rủi ro đã nêu khi phỏng vấn: nếu PP không làm release và refund thì CP không demo được escrow, và thêm luồng không bắt buộc làm tăng chỗ lệch giữa diagram, data model và contract | Interview | 2026-11-22 |
| K13 | Bonus thông báo mốc hai tháng | Thiết kế ở M1. Phần hẹn giờ 60 ngày thuộc PP | Phía CP gần như không thêm việc ngoài CP-EVENT-U02 | Interview | 2026-11-22 |
| K14 | Bonus Full Text Search | Thiết kế ở M1. PP ghi rõ trong contract là khớp kiểu OR hay AND | Phía CP chỉ gửi `matchMode` `ANY` và hiển thị theo `matchScore`; phần tìm kiếm thật thuộc PP | Interview | 2026-11-22 |
| K15 | Payment gateway | PayPal sandbox | Có sẵn `payee`, Payouts và authorize rồi capture sau. Stripe cần Connect cho mọi provider và mọi khách nhận tiền. Xem [[design-rationales/integration-design-rationales/01-cp-pp-integration-and-payment-positions\|rationale tích hợp và thanh toán]] | Interview | 2026-11-22 |
| K17 | Level tích hợp | Kafka cho mọi tương tác như contract 0.2.0, trừ PP-API-01 và PP-API-09. Chỗ nào PP chỉ làm REST thì ghi vào biên bản là PP chọn | Đúng với cả hai cách đọc INT-U01, và PP đã đồng ý danh sách topic | Interview | 2026-11-22 |
| K18 | R-01 đến R-12 | Chấp nhận cả 12 mục theo bảng ở mục 10 của [[design-rationales/integration-design-rationales/01-cp-pp-integration-and-payment-positions\|rationale tích hợp]]. R-10 là `providerId`, xác nhận ở kickoff. Owner của từng service viết thay đổi vào PR 1.0.0 | Các mục đều chỉ thêm, không phá phần CP đang dùng. Mỗi người có commit trong contract và hiểu API của mình khi interview | Interview | 2026-11-22 |
| K20 | Chia việc | Mỗi người một mảng dọc, commit bằng tài khoản của mình. Lead review và giữ phần chung (gateway, discovery, Kafka) | TW-S07 và câu "0 point for the Data Model section" trong rubric M1 | Interview | 2026-11-22 |
| K21 | 22 điểm tự chốt | Duyệt theo đề xuất trong note rà soát; cách xử lý đã duyệt nằm ở mục 3 của note này. B8 bàn ở kickoff | Common mục 1 để team tự quyết rồi ghi vào thiết kế. B8 dễ làm dữ liệu lệch về một shard | Interview | 2026-11-22 |
| K22 | Tên team | Team 17 là Provider Portal, Team 18 là Customer Portal | Khớp với README của contract sau PR #2 | Interview | 2026-11-22 |
| K23 | Thử PayPal sandbox | Lead tự thử trước buổi gặp PP, thay cho owner order-service. Bốn điểm cần thử: `payee` đưa tiền thẳng tới provider, email PayPal của khách có trong kết quả capture (R-01), authorize rồi capture vào tài khoản platform, và app thứ hai trên cùng tài khoản platform gửi được Payout và refund được (R-03) | Gateway ảnh hưởng cả squad và cần chốt ở buổi gặp, trong khi owner order-service chỉ có sau kickoff | Interview | 2026-11-22 |
| K24 | Data model của squad (thay K01) | T36 giữ data model của CP. T05 đổi từ C1 thành data model của squad, ghép model CP và PP, hai folder dùng chung một bản | Đề M1 sửa 19/11: "Each Team submits the Squad's Data Model in the team's submission on Canvas" | Interview | 2026-11-22 |
| K25 | Cách nộp M1 (thay K01) | Một đại diện squad nộp một zip có hai folder. Kiểm group nộp bài trên Canvas, nếu theo team thì hai team nộp cùng một zip. Người đại diện chốt sau | Đề M1: "One representative of the Squad submits a zip file containing two folders." | Drift Accepted | 2026-11-22 |
| K26 | Project Charter (thay K02) | Mỗi team một bản trong folder của mình, nộp cùng M1. Giữ hạn nội bộ 27/11 | Canvas 13/11: "The Project Charter is submitted on Milestone 1, NOT before Milestone 1, as we started the project late." | Drift Accepted | 2026-11-22 |
| K29 | Bonus (cập nhật K12, K13, K14) | Vẫn thiết kế cả ba nhóm ở M1. Bỏ ý "quyết định code ở M2": ở M2 cả ba là requirement gốc. Không hỏi lại B20 | Canvas 13/11: "Note that the bonus features applied only to Milestone 1, Milestone 2 still have the original requirements." Việc bonus M1 tính trên thiết kế là suy luận của team | Drift Accepted | 2026-11-22 |
| K30 | Hạn contract M2 (thay K07) | Không hỏi lại. Hạn là thứ Sáu tuần 10, tức 1/1/2027, giữ hạn nội bộ 18:00 ngày 31/12/2026 | Bài giảng 27/10, phút 14, phụ đề tự động: "And this is on Friday of week 4 and Friday of week 10." | Drift Accepted | 2026-11-22 |
| K31 | Kênh hỏi thầy (cập nhật K11) | Email M1 đã gửi 22/11. Trước mỗi câu hỏi mới phải đối chiếu Canvas, câu chung của đề đưa lên Project Discussion | Canvas 26/10 mời đặt câu hỏi ở Project Discussion | Drift Accepted | 2026-11-22 |
| K32 | C4 rules và token | O1 đến O4: bỏ C1 của squad, gateway và từng service đều kiểm tra token, topic nội bộ mang tên event, mỗi shard một hình trụ | Convention của thầy và đề M1 hiện tại, ghi ở mục 7 của note 01 trong c4-rules | Interview | 2026-11-22 |
| K33 | Project Board (cập nhật K19; cập nhật 23/11) | Board riêng cho CP, đã đủ cột và trường, thêm cột Retrospective Meeting (K40), có 67 task từ T01 đến T67 | Canvas 13/11: "every team has their own GitHub Project." | Drift Accepted | 2026-11-23 |
| K35 | Chỉnh chia việc (cập nhật K20) | T31 chuyển sang Quan. Thêm T54 đến T63. Biên bản có reviewer. Chi tiết ở mục 9 của note chia việc | TW-U01, Common mục 4.1 và cân giờ cho lead | Interview | 2026-11-22 |
| K36 | PMS (thay K28 và K04) | CP nối PMS qua Kafka bằng Search Service (tìm phòng của squad đối tác) và Order Service (hỏi giá, đặt, huỷ phòng của squad đối tác). Review Service chỉ nối nếu contract PMS chia sẻ review | Thầy trả lời trên Project Discussion ngày 23/11 (16:51): "The PMS would require every team in the participating Squads to contribute and connect to this PMS. For example, the Customer Portal needs to get the rooms provided by the other Squad from your PMS" | Interview | 2026-11-23 |
| K37 | Dữ liệu của PMS | Lập trường của CP trong kế hoạch PMS: PMS giữ bản sao các phòng được chia sẻ, kèm rating, và tự trả lời tìm kiếm; booking được PMS chuyển tới Provider Portal sở hữu phòng để xác nhận | Common mục 1: "a shared Property Management System (PMS) to store accommodations"; DEP-U05 có "its supporting database". Thầy không trả lời câu này và yêu cầu squad tự viết kế hoạch (23/11, 16:51) | Interview | 2026-11-23 |
| K38 | Người làm việc PMS | Theo owner service như K18: Lam viết kế hoạch PMS với squad đối tác và PP (T64) và phần tìm phòng của contract PMS (T65); Dat viết phần booking (T66) | Mỗi người giải thích được API của mình khi interview; thầy: "The team that develops the feature will earn the grade" | Interview | 2026-11-23 |
| K40 | Nơi để biên bản | Toàn văn biên bản chỉ nằm trong issue trên board: stand-up ở cột Documentation, review và retrospective ở cột Retrospective Meeting. Không lưu bản trong `meeting-minutes/` | Thầy (23/11, 16:51): "the meeting minutes and retrospective meetings must be included in the corresponding column of your GitHub Project, NOT inside your GitHub repository (the code base) or any other platform" | Interview | 2026-11-23 |
| K41 | Design pattern | T55 có câu pattern cho từng người; mỗi diagram có một câu hỏi interview về pattern; mỗi đoạn report kết thúc bằng một câu nêu pattern đã áp dụng | Thông báo 23/11 (15:24): "some of the design patterns you applied in the project will be surely questioned"; learning outcome 1 của đề M1 | Interview | 2026-11-23 |
| K42 | Độ dài sprint (thay K34) | Một sprint hai tuần từ 23/11 đến 4/12. Board đã gộp ngày 23/11; T44 thành review giữa sprint, review cuối sprint là T67 | Thông báo Welcome: "Our Sprint duration is two weeks." | Interview | 2026-11-23 |
| K43 | Ngày kickoff | Kickoff thứ Tư 25/11 vì 24/11 là ngày nghỉ lễ. Các hạn 24/11 (T21, T22, T52, T54) thành 25/11; biên bản kickoff (T41) hạn 26/11 | Thông báo 23/11 (15:24): "tomorrow 24 Nov is a holiday (the Vietnamese Culture Day)" | Interview | 2026-11-23 |
| K44 | Hai nước và sub-region (thay K27) | Squad 9 và squad đối tác PMS cùng chọn region APAC. Squad 9 ở sub-region Đông Nam Á, với hai nước Việt Nam và Thái Lan. Squad đối tác là Squad 10 (Team 19 và Team 20), ở sub-region Đông Á, với Hàn Quốc và Nhật Bản. Danh sách `cityCode` của Việt Nam và Thái Lan còn chờ CP và PP chốt (R-04) | Hai SRS mục 1: "the RoomScanner squad collaborates with another squad serving a different subregion", nên hai squad phải khác sub-region. Thầy không giao nước (Canvas 19/11), và hai nước là nơi có phòng (23/11, 16:51). Lý do chọn Việt Nam và Thái Lan nằm ở [rationale chọn nước của PP](https://github.com/8Knights-Squad-System-Architecture/pps-provider-portal-master/blob/main/design-rationales/geography-design-rationales/01-country-selection-rationale.md) | Interview | 2026-11-24 |
| K45 | Quy ước data model (thay K39) | CP nhận toàn bộ bộ quy ước ERD HO-M1-03 của PP: crow's foot; nét liền cho foreign key trong cùng database và nét đứt cho tham chiếu bằng ID; cột khoá `PK`, `FK`, `UK`, `SK`, `RF`; enum ghi `ENUM(...)` đủ giá trị và đúng tên trong `01-shared-types.md`; tên bảng `snake_case` số ít; bảng archive tên `archived_<tên>`; `outbox_message` và `processed_message`; bảng của service khác vẽ thành stub xám ngoài boundary, mang tên bảng thật của team sở hữu. Mọi data model của CP (T02, T09, T15, T25, T34, T36, T05) theo [[technical-documents/sdd/04-data-model-conventions\|quy ước data model]] | Thầy trả lời PP ngày 23/11 (17:19): "you have to use them consistently across the Data Model. Note that two teams shall have the same data model, so the notation must be agreed on both teams". Bộ quy ước của PP chi tiết hơn K39, và PP đã vẽ ERD của cả bảy service theo bộ này | Interview | 2026-11-24 |
| K46 | Công cụ vẽ và data model của squad (thay K39) | Mọi data model vẽ bằng Excalidraw, mỗi service một file trong `technical-documents/sdd/`; Mermaid chỉ dùng để nháp. T36 thêm file legend, Common tables và ảnh tổng của CP. Data model của squad (T05) là một file Excalidraw: Dat ghép bằng cách chép các file ERD của PP rồi thay stub bằng bảng thật, Bach Luong Chi review trên PR, và task S2-04 của PP gắn vào cùng PR đó | Thầy: "I prefer a merged version". PP vẽ gần 50 bảng bằng Excalidraw, và CP vốn vẽ C4 bằng Excalidraw. Chép file của PP rẻ hơn vẽ lại bằng draw.io mỗi lần PP sửa model | Interview | 2026-11-24 |
| K47 | Chỉ dùng escrow ở Ultimo (thay K16) | Mọi booking có trả tiền ở Ultimo dùng `ESCROW`, giống data model D04 của PP. Không thêm `payee` vào Quote. `DIRECT`, `RETURN_PAYOUT` và `payment.payoutReceiver` vẫn giữ trong contract cho Medium, kèm một câu ghi Squad 9 không dùng ở Ultimo. Nếu thầy trả lời thread 5 của Project Discussion rằng phải làm cả luồng Medium thì hai team thêm lại | PP-MONEY-U01: escrow "replaces Medium direct payments and separate return payouts for bookings using escrow". Common Requirements: "Where a higher tier replaces an implementation, demonstrate the replacement rather than both versions." PP đã hỏi thầy đúng điểm này ở thread 5 (24/11, 01:13), chưa có trả lời | Interview | 2026-11-24 |

## 3. Các điểm CP tự chốt (K21)

Cách xử lý mà lead duyệt ngày 2026-11-22 cho 22 điểm đề để CP tự quyết, chép từ [[sandbox/planning/plan-milestone-1/01-m1-requirements-review|note rà soát]]; phần trích đề và chỗ chưa rõ của từng điểm vẫn ở note đó. Owner của từng service xác nhận các điểm thuộc mảng của mình ở kickoff ngày 25/11. Shard key của account (B8) và hai business component theo B11 còn chờ team CP chốt từ buổi kickoff. Các điểm A1, A2, A4, A10, B6, B10 và C3 chạm tới contract hoặc phía PP.

| Điểm | Chủ đề | Cách xử lý đã duyệt |
|---|---|---|
| A1 | Review cho phòng hay cho provider | Review cho provider, theo mục 2.6, PP SRS và contract. |
| A2 | Quy tắc email | Theo cách viết của PP-REG-M02. Local-part vẫn không được có dấu chấm, nên cần sửa ví dụ `customer.email` (`linh.nguyen@mail.example`) trong contract. Ví dụ này nằm ở `cp-expected/02-booking-payment.md` (CP tự sửa) và `pp-provided/02-booking-payment.md` (nhờ PP sửa). |
| A3 | Revocation token | Áp revocation cho mọi account. |
| A4 | Refund hay payout khi huỷ booking | Theo PP-MONEY-M02 và contract (`RETURN_PAYOUT`); giao diện CP gọi là "return payout". Từ ngày 24/11, cách này chỉ còn cho Medium: ở Ultimo, booking có trả tiền dùng escrow (K47), nên khi huỷ thì PP refund escrow và giao diện CP gọi là "refund". |
| A7 | Hạn báo sai contribution declaration | Theo mốc chặt hơn là 12 giờ. |
| A10 | Danh sách tiện ích | Contract đã gộp thành 7 giá trị `Amenity`; bộ lọc của CP hiển thị đủ 7 giá trị. |
| A12 | Lỗi đánh số trong CP SRS | Trong bảng trace gọi là CP-BOOK-S02a, CP-BOOK-S02b, CP-MONEY-M02a và CP-MONEY-M02b; hiểu "CP-SEARCH-01" là CP-SEARCH-S01. |
| B3 | BE-M07 và BE-M08 khi backend là Ultimo | Vẫn shard review (theo CP-RATING-U02) và account (theo CP-REG-U03), và vẫn dùng Redis cache, vì rubric Deployment M2 có nhắc "redis cache". |
| B4 | BE-U02 | Mọi giao tiếp giữa các service của CP đi qua Kafka. |
| B5 | BE-U03 | Mỗi service một database riêng, có thể nằm chung một PostgreSQL server; diagram vẽ mỗi service một database. |
| B6 | BE-U04 | Rate limit ở gateway cho request HTTP. Với request Kafka của PP, dùng quota của Kafka theo user SASL của PP. Ghi rõ cách hiểu này trong report. |
| B8 | Shard key của account | Shard theo country of residence để demo được việc chuyển shard. Khách có thể sống ở bất kỳ nước nào (CP-REG-S04), nên cần một bảng gom các nước vào số shard cố định. |
| B9 | Ba nhóm booking | Final booking date là ngày check-out. Nhóm 1 gồm booking chưa qua ngày check-out. Nhóm 2 gồm booking đã qua check-out mà chưa review. Nhóm 3 gồm booking đã qua check-out và đã review. Booking đã huỷ nằm ở một tab riêng. |
| B10 | Thông báo event | Bỏ thông báo nếu khách đã gỡ favorite, và tính 60 ngày. Contract đã ghi cả hai điểm này. Sau thông báo bonus: CP-EVENT-U03 là bonus ở M1 theo [[assignment-requirements/announcements/01-bonus-features-announcement\|thông báo của lecturer]], và là requirement gốc ở M2 (K29). Cách tính 60 ngày vì vậy vẫn cần, và cách xử lý favorite đã gỡ áp cho cả CP-EVENT-U02. |
| B11 | Business component trong FE-U01 | Chọn hai component nghiệp vụ dùng lại ở nhiều trang, ví dụ form review và form đặt phòng. |
| B13 | Data model được chấm ở đâu | Vẫn làm data model đầy đủ. Tiêu chí Presentation có mục "Data Model Justification". |
| C1 | Khoá tài khoản | Khoá 15 phút; khách có thể mở sớm bằng link đặt lại mật khẩu gửi qua email. |
| C2 | Login bằng phone ở Ultimo | Thêm một bảng định tuyến từ phone sang shard trong Redis, giống như với email. |
| C3 | Mẫu số của phần trăm preset option | Đã chốt trong contract (CP-API-01). Mẫu số là số review có điểm của subcategory đó rơi vào nhóm sao của option. |
| C4 | Premium | Không cho mua lại khi gói còn hạn; gửi email vào ngày hết hạn. |
| C5 | Tài khoản admin | Seed sẵn tài khoản có role ADMIN. Trang admin là một khu vực trong frontend CP mà chỉ role ADMIN vào được. |
| C6 | Thông báo khi khách đang offline | Giữ thông báo trong hộp thư và hiện khi khách vào lại, nếu lúc đó Premium vẫn còn hạn. |

## 🔗 Liên kết kiến thức
- [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan|Kế hoạch tuần 23–27/11, bản lưu vết của Decisions Log]]
- [[assignment-requirements/lecturer-answers/00-index|Lecturer Answers]]
- [[group-contract/01-board-rules-and-definition-of-done|Quy tắc board và Definition of Done]]
- [[design-rationales/integration-design-rationales/01-cp-pp-integration-and-payment-positions|Rationale tích hợp và thanh toán]]
- [[sandbox/handoffs/handoffs-milestone-1/01-cp-architecture-levels-handoff|Handoff: kiến trúc CP và việc tiếp theo]]
