---
tags: [design-rationale, integration, payment, milestone-1, pps]
aliases: [CP Integration and Payment Positions, Lập trường tích hợp và thanh toán của CP]
status: proposed
---
# 💳 Lập trường của CP về tích hợp với PP và thanh toán — Design Rationale

> [!abstract] Tóm tắt
> Ngày 2026-11-22, lead kỹ thuật CP chốt lập trường của CP cho năm điểm cần thống nhất với PP: chọn PayPal sandbox, PP trả `payee` của provider trong Quote, escrow giữ tiền ở tài khoản platform dùng chung, Kafka cho mọi tương tác với PP, và thiết kế cả ba nhóm bonus ở M1. Trạng thái `proposed`: phía CP đã chốt, chờ PP đồng ý ở buổi gặp hai lead.

**Điều hướng:** [[design-rationales/00-index|Design Rationales]] · [[design-rationales/integration-design-rationales/00-index|Integration Rationale Index]] · [[sandbox/planning/plan-milestone-1/04-pp-alignment-agenda|Các điểm cần chốt với PP]]

## Mục lục
1. Bối cảnh
2. Trạng thái phê duyệt
3. I1: PayPal sandbox
4. I2: PP trả payee trong Quote
5. I3: Escrow giữ tiền ở tài khoản platform
6. I4: Kafka cho mọi tương tác với PP
7. I5: Thiết kế ba nhóm bonus ở M1
8. Tác động tới quality attributes

## 1. Bối cảnh

| Hạng mục | Nội dung |
|---|---|
| Nguồn yêu cầu | PP-MONEY-M01, PP-MONEY-M02, CP-MONEY-M01, CP-MONEY-U04, CP-SUB-S01, INT-U01 đến INT-U03, thông báo bonus của thầy |
| Contract | Bản 0.2.0, commit `58d6f94`. Mục R-01 đến R-03 trong `04-pp-review-of-cp-draft.md` |
| Điểm chưa rõ liên quan | A5, B15, B16, B18, B21 và B22 trong [[sandbox/planning/plan-milestone-1/01-m1-requirements-review\|note rà soát]] |
| Quyết định trong kế hoạch tuần | K12 đến K17 và K29 trong [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan\|kế hoạch tuần 23–27/11]] |

## 2. Trạng thái phê duyệt

| # | Lập trường | Phía CP | Phía PP |
|---|---|---|---|
| I1 | PayPal sandbox | Đã chốt; lead thử trên sandbox trước buổi gặp PP (K23) | Chờ buổi gặp |
| I2 | PP trả `payee` trong Quote | Đã chốt | Chờ buổi gặp |
| I3 | Escrow giữ tiền ở tài khoản platform dùng chung | Đề xuất, owner order-service chốt chi tiết | Chờ buổi gặp |
| I4 | Kafka cho mọi tương tác, trừ PP-API-01 và PP-API-09 | Đã chốt | PP đã đồng ý danh sách topic trong review; chờ xác nhận khối lượng |
| I5 | Thiết kế ba nhóm bonus ở M1 | Đã chốt. Ở M2 cả ba là requirement gốc (K29) | Chờ PP trả lời có thiết kế phần của PP ở M1 không |

## 3. I1: PayPal sandbox

**Lập trường.** Dùng PayPal sandbox cho mọi giao dịch: mua Premium, thanh toán booking, payout trả lại khi huỷ và escrow.

**Lý do.** Đề cần gateway làm được ba việc. PayPal có sẵn cả ba mà không phải tạo tài khoản kết nối cho từng người nhận tiền:

| Việc đề cần | Requirement | PayPal |
|---|---|---|
| Tiền đi thẳng từ khách tới provider | PP-MONEY-M01 | Trường `payee` chỉ định tài khoản nhận tiền cho từng giao dịch |
| Provider gửi cho khách một khoản payout riêng, không dùng refund API | PP-MONEY-M02 | Payouts gửi tiền tới một email PayPal bất kỳ |
| Authorize, capture, release và refund của escrow | CP-MONEY-U04 | Authorize rồi capture sau, Payouts cho bước release, refund cho bước refund |

**Lựa chọn thay thế**

| Lựa chọn | Vì sao không chọn |
|---|---|
| Stripe test mode | Muốn tiền đi thẳng tới provider và gửi payout cho khách thì phải dùng Stripe Connect: mỗi provider và mỗi khách nhận tiền là một connected account. Seed data và demo phức tạp hơn |
| Để PP chọn | Gateway ảnh hưởng tới cả hai service trả tiền của CP (order-service, premium-service), nên CP cần có lập trường riêng |

**Cái giá.** Mỗi provider trong seed data cần một tài khoản sandbox business, và khách cần một tài khoản sandbox personal để demo. Trên live, Payouts phải xin PayPal kích hoạt; [trang hướng dẫn Payouts](https://developer.paypal.com/payouts/use-payouts/set-up) không nêu bước này cho sandbox. Lead thử `payee`, Payouts và refund trên sandbox trước buổi gặp PP (K23).

**Ràng buộc từ tài liệu PayPal.** `payee` chỉ dùng được với intent `CAPTURE` ([Multiseller payments](https://developer.paypal.com/docs/multiparty/checkout/multiseller-payments/)). Vì vậy luồng tiền đi thẳng tới provider phải capture ngay khi khách duyệt, khớp với R-02. Authorize rồi capture sau chỉ dùng được cho escrow, vì ở đó tài khoản nhận tiền là tài khoản platform, cũng là tài khoản gọi API.

## 4. I2: PP trả payee trong Quote

**Lập trường.** PP-API-06 trả thêm `payee`, là email PayPal sandbox hoặc merchant ID của provider. order-service đưa giá trị này vào giao dịch PayPal.

**Lý do.** Đề không nói CP lấy tài khoản nhận tiền của provider từ đâu (B15). Theo phần "Responsibility boundaries" của contract, PP giữ dữ liệu của provider, nên PP là bên cung cấp `payee`. Bước release của escrow dùng lại được cùng giá trị này.

**Lựa chọn thay thế.** Một tài khoản sandbox chung cho mọi provider đơn giản hơn, nhưng khi interview khó nói đó là thanh toán thẳng tới từng provider.

**Thay đổi contract.** Thêm trường `payee` vào response của PP-API-06 trong PR 1.0.0. `payment.payoutReceiver` (R-01) vẫn giữ, vì đó là chiều ngược lại: nơi PP gửi khoản payout trả cho khách khi huỷ.

## 5. I3: Escrow giữ tiền ở tài khoản platform

**Lập trường.** Theo đề xuất R-03 của PP, escrow dùng chung một tài khoản sandbox của platform, mỗi team một REST app riêng. Luồng dự kiến: order-service authorize khi khách duyệt thanh toán, rồi capture vào tài khoản platform trước khi gửi BookingRequest. Khi đủ điều kiện, PP release bằng một Payout từ tài khoản platform tới `payee` của provider. Khi huỷ, PP refund khoản đã capture.

**Lý do.** Một booking có thể đặt trước nhiều tháng, nên không thể chỉ giữ tiền bằng authorize (authorize có thời hạn). Tiền đã capture vào tài khoản platform thì nằm ở bên thứ ba cho tới khi đủ điều kiện, đúng định nghĩa escrow của CP-MONEY-U04.

**Còn mở.** Bước payout ra tài khoản ngân hàng (bước 4 của CP-MONEY-U04) chỉ giả lập được trên sandbox. Thời điểm capture và điều kiện release do owner order-service chốt cùng PP.

## 6. I4: Kafka cho mọi tương tác với PP

**Lập trường.** Giữ như contract 0.2.0: ở Ultimo, mọi tương tác với PP chạy Kafka request/response, trừ PP-API-01 (danh sách thành phố) và PP-API-09 (trạng thái booking).

**Lý do.** INT-U01 ghi "through Kafka, according to the functional requirements". CP SRS chỉ nhắc Kafka ở booking, event và thống kê rating (B22). Làm Kafka cho mọi tương tác đúng với cả hai cách đọc, và PP đã đồng ý danh sách topic trong review của mình.

**Lựa chọn thay thế.** Chỉ dùng Kafka ở chỗ FR có ghi Kafka thì nhẹ hơn cho cả hai team, nhưng thiếu INT-U01 nếu thầy đọc là mọi tương tác.

**Cái giá và cách giảm.** Search là đường người dùng chờ trực tiếp, nên thêm một vòng Kafka làm tăng độ trễ. Giảm bằng Redis cache kết quả search và lazy loading (CP-SEARCH-M02). Nếu PP chỉ làm được REST ở tương tác nào thì ghi vào biên bản là PP chọn, để có bằng chứng khi thầy xem blockers (TW-S04).

## 7. I5: Thiết kế ba nhóm bonus ở M1

**Lập trường.** Thiết kế cả escrow, thông báo theo mốc hai tháng và Full Text Search ở M1, và code cả ba ở M2. Theo [[assignment-requirements/announcements/04-project-clarification|thông báo ngày 13/11]], bonus chỉ áp dụng ở M1, sang M2 đây là requirement gốc (K29). Escrow được thiết kế ở M1 dù PP có làm PP-MONEY-U01 ở M1 hay không.

| Nhóm | Phía CP | Cần PP |
|---|---|---|
| Escrow (CP-MONEY-U04) | Nặng nhất: chuỗi trạng thái thanh toán và xử lý kết quả release, refund trong order-service | Release và refund (PP-MONEY-U01) |
| Mốc hai tháng (CP-EVENT-U03) | Gần như không thêm việc ngoài CP-EVENT-U02 | Phần hẹn giờ 60 ngày (PP-EVENT-U02) |
| Full Text Search (CP-SEARCH-M01) | Gửi `matchMode` `ANY`, hiển thị theo `matchScore` | Phần tìm kiếm (PP-SEARCH-M01) và định nghĩa OR hay AND trong contract (B21) |

**Rủi ro đã nêu khi lead chốt.** Nếu PP không làm release và refund thì CP không demo được escrow. Thêm luồng không bắt buộc ở M1 làm tăng chỗ lệch giữa diagram, data model và contract; mức Good của rubric M1 được mô tả là "several inconsistencies or flaws". Cách giảm: vẽ các luồng bonus tách riêng và ghi rõ là bonus của M1.

## 8. Tác động tới quality attributes

| Thuộc tính | Tác động |
|---|---|
| Maintainability | Một transport cho mọi tương tác với PP, nên chỉ cần một thư viện cho Kafka envelope, correlation và retry |
| Performance | Search qua Kafka chậm hơn REST; Redis cache bù lại một phần |
| Resilience | Request Kafka nằm lại trong topic khi PP tạm ngừng. Saga booking có idempotency theo `orderId` như contract quy định |
| Security | Mỗi team một REST app trên tài khoản platform, nên lộ key của một team không cho phép làm thay team kia. `payee` do PP cung cấp nên CP phải tin dữ liệu của PP |
| Scalability | Không đổi so với thiết kế hiện tại |
| Extensibility | Thêm phương thức thanh toán khác nghĩa là thêm một client trong thư viện thanh toán dùng chung của order-service và premium-service |

## 🔗 Liên kết kiến thức
- [[sandbox/planning/plan-milestone-1/04-pp-alignment-agenda|Các điểm cần chốt với lead PP]]
- [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan|Kế hoạch tuần 23–27/11]]
- [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|Đề xuất bounded context CP]]
- [[design-rationales/architecture-design-rationales/03-be-component-diagram-selection|Rationale chọn component diagram backend]]
- [[assignment-requirements/announcements/01-bonus-features-announcement|Thông báo chuyển ba nhóm requirement thành bonus]]
