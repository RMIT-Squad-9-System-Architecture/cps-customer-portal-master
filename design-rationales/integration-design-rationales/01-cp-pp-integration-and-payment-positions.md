---
tags: [design-rationale, integration, payment, milestone-1, pps]
aliases: [CP Integration and Payment Positions, Lập trường tích hợp và thanh toán của CP]
status: accepted
---
# 💳 Lập trường của CP về tích hợp với PP và thanh toán — Design Rationale

> [!abstract] Tóm tắt
> Ngày 2026-11-22, lead kỹ thuật CP chốt lập trường của CP cho năm điểm cần thống nhất với PP: chọn PayPal sandbox, PP trả `payee` của provider trong Quote, escrow giữ tiền ở tài khoản platform dùng chung, Kafka cho mọi tương tác với PP, và thiết kế cả ba nhóm bonus ở M1. Từ ngày 2026-11-24, note cũng giữ lập trường B16 (I6) và câu trả lời của CP cho 12 mục review R-01 đến R-12 của PP, chép từ note các điểm chốt với PP. Cũng ngày 24/11, K47 thay I2: Squad 9 chỉ dùng escrow ở Ultimo, nên không thêm `payee` vào Quote. Tối 24/11, PP nhận các đề xuất của CP trong bản đối chiếu thiết kế (K48 đến K52), nên trạng thái là `accepted`. Còn chờ hai việc ở mục 2: PP review PR #3 của contract, nơi đã viết R-01 đến R-12, và PP xác nhận I6.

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
9. I6: CP cung cấp favorite và thống kê rating từ Simplex
10. Câu trả lời cho R-01 đến R-12

## 1. Bối cảnh

| Hạng mục | Nội dung |
|---|---|
| Nguồn yêu cầu | PP-MONEY-M01, PP-MONEY-M02, CP-MONEY-M01, CP-MONEY-U04, CP-SUB-S01, INT-U01 đến INT-U03, thông báo bonus của thầy |
| Contract | Bản 0.2.0, commit `58d6f94`. Mục R-01 đến R-12 trong `04-pp-review-of-cp-draft.md` |
| Điểm chưa rõ liên quan | A5, B15, B16, B18, B21 và B22 trong [[sandbox/planning/plan-milestone-1/01-m1-requirements-review\|note rà soát]] |
| Quyết định liên quan | K12 đến K15, K17, K18, K29 và K47 đến K52 trong [[design-rationales/01-decisions-log\|Decisions Log]]. K16 (`payee` trong Quote) đã bị K47 thay |

## 2. Trạng thái phê duyệt

| # | Lập trường | Phía CP | Phía PP |
|---|---|---|---|
| I1 | PayPal sandbox | Đã chốt; lead thử trên sandbox (K23, T52) | Đã đồng ý: PP chốt PayPal từ trước (điểm C6 trong note trả lời của PP ngày 24/11) |
| I2 | PP trả `payee` trong Quote | Thay bằng K47 ngày 24/11: chỉ dùng escrow ở Ultimo. Dùng lại I2 nếu thầy yêu cầu cả luồng Medium (thread 5) | Không cần nữa; data model D04 của PP cũng chỉ có escrow |
| I3 | Escrow giữ tiền ở tài khoản platform dùng chung | Đã chốt; PP release vào ngày check-in (K48). Owner order-service chốt thời điểm capture | Đã đồng ý: tài khoản platform dùng chung là đề xuất R-03 của PP, và tối 24/11 PP nhận release vào ngày check-in (C4) |
| I4 | Kafka cho mọi tương tác, trừ PP-API-01 và PP-API-09 | Đã chốt | PP đã đồng ý danh sách topic trong review; chờ xác nhận khối lượng. Tối 24/11 PP nhận một broker trên máy 4 và tên topic theo team sở hữu (K51, K52) |
| I5 | Thiết kế ba nhóm bonus ở M1 | Đã chốt. Ở M2 cả ba là requirement gốc (K29) | Có trong data model D04 của PP: escrow (`escrow_transaction`), lịch thông báo mốc 60 ngày (`event_favorite_schedule`) và Full Text Search (`search_vector`) |
| I6 | CP cung cấp favorite và thống kê rating từ Simplex (B16) | Đã chốt | Chờ PP xác nhận |
| R-01 đến R-12 | Chấp nhận cả 12 mục review của PP (K18) | Đã chốt và đã viết vào PR #3 của contract (T01, T08, T23, T33); R-10 xác nhận ở kickoff | Chờ PP review PR #3 (Bach Luong Chi) |

## 3. I1: PayPal sandbox

**Lập trường.** Dùng PayPal sandbox cho mọi giao dịch: mua Premium và thanh toán booking. Ở Ultimo, mọi booking có trả tiền đi qua escrow (K47); payout trả lại khi huỷ chỉ thuộc luồng Medium mà contract giữ lại.

**Lý do.** Đề cần gateway làm được ba việc. PayPal có sẵn cả ba mà không phải tạo tài khoản kết nối cho từng người nhận tiền:

| Việc đề cần | Requirement | PayPal |
|---|---|---|
| Tiền đi thẳng từ khách tới provider (Medium; Squad 9 không dùng ở Ultimo, K47) | PP-MONEY-M01 | Trường `payee` chỉ định tài khoản nhận tiền cho từng giao dịch |
| Provider gửi cho khách một khoản payout riêng, không dùng refund API (Medium) | PP-MONEY-M02 | Payouts gửi tiền tới một email PayPal bất kỳ |
| Authorize, capture, release và refund của escrow | CP-MONEY-U04 | Authorize rồi capture sau, Payouts cho bước release, refund cho bước refund |

**Lựa chọn thay thế**

| Lựa chọn | Vì sao không chọn |
|---|---|
| Stripe test mode | Muốn tiền đi thẳng tới provider và gửi payout cho khách thì phải dùng Stripe Connect: mỗi provider và mỗi khách nhận tiền là một connected account. Seed data và demo phức tạp hơn |
| Để PP chọn | Gateway ảnh hưởng tới cả hai service trả tiền của CP (order-service, premium-service), nên CP cần có lập trường riêng |

**Cái giá.** Mỗi provider trong seed data cần một tài khoản sandbox business, và khách cần một tài khoản sandbox personal để demo. Trên live, Payouts phải xin PayPal kích hoạt; [trang hướng dẫn Payouts](https://developer.paypal.com/payouts/use-payouts/set-up) không nêu bước này cho sandbox. Lead thử `payee`, Payouts và refund trên sandbox trước buổi gặp PP (K23).

**Ràng buộc từ tài liệu PayPal.** `payee` chỉ dùng được với intent `CAPTURE` ([Multiseller payments](https://developer.paypal.com/docs/multiparty/checkout/multiseller-payments/)). Vì vậy luồng tiền đi thẳng tới provider phải capture ngay khi khách duyệt, khớp với R-02. Authorize rồi capture sau chỉ dùng được cho escrow, vì ở đó tài khoản nhận tiền là tài khoản platform, cũng là tài khoản gọi API.

## 4. I2: PP trả payee trong Quote

> [!note] Thay bằng K47 ngày 2026-11-24
> Squad 9 chỉ dùng escrow cho booking có trả tiền ở Ultimo. Tiền đi từ khách vào tài khoản platform, rồi PP chuyển cho provider bằng Payouts, nên CP không cần `payee` của provider. Mục này giữ lại để dùng nếu thầy trả lời thread 5 của Project Discussion rằng phải làm cả luồng Medium.

**Lập trường.** PP-API-06 trả thêm `payee`, là email PayPal sandbox hoặc merchant ID của provider. order-service đưa giá trị này vào giao dịch PayPal.

**Lý do.** Đề không nói CP lấy tài khoản nhận tiền của provider từ đâu (B15). Theo phần "Responsibility boundaries" của contract, PP giữ dữ liệu của provider, nên PP là bên cung cấp `payee`. Bước release của escrow dùng lại được cùng giá trị này.

**Lựa chọn thay thế.** Một tài khoản sandbox chung cho mọi provider đơn giản hơn, nhưng khi interview khó nói đó là thanh toán thẳng tới từng provider.

**Thay đổi contract.** Thêm trường `payee` vào response của PP-API-06 trong PR 1.0.0. `payment.payoutReceiver` (R-01) vẫn giữ, vì đó là chiều ngược lại: nơi PP gửi khoản payout trả cho khách khi huỷ.

## 5. I3: Escrow giữ tiền ở tài khoản platform

**Lập trường.** Theo đề xuất R-03 của PP, escrow dùng chung một tài khoản sandbox của platform, mỗi team một REST app riêng. Luồng dự kiến: order-service authorize khi khách duyệt thanh toán, rồi capture vào tài khoản platform trước khi gửi BookingRequest. Lễ tân duyệt thì tiền vẫn giữ. Vào ngày check-in theo múi giờ của branch, PP release bằng một Payout từ tài khoản platform tới tài khoản nhận tiền của provider mà PP giữ (K48). Khi booking bị huỷ trước đó, PP refund khoản đã capture.

**Lý do.** Một booking có thể đặt trước nhiều tháng, nên không thể chỉ giữ tiền bằng authorize (authorize có thời hạn). Tiền đã capture vào tài khoản platform thì nằm ở bên thứ ba cho tới khi đủ điều kiện, đúng định nghĩa escrow của CP-MONEY-U04.

**Còn mở.** Bước payout ra tài khoản ngân hàng (bước 4 của CP-MONEY-U04) chỉ giả lập được trên sandbox. Thời điểm capture do owner order-service chốt cùng PP. Điều kiện release đã chốt ngày 24/11 (K48): PP release vào ngày check-in, không phải lúc lễ tân duyệt.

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
| Security | Mỗi team một REST app trên tài khoản platform, nên lộ key của một team không cho phép làm thay team kia. CP không nhận và không lưu tài khoản nhận tiền của provider: PP giữ dữ liệu đó và tự release escrow (K47) |
| Scalability | Không đổi so với thiết kế hiện tại |
| Extensibility | Thêm phương thức thanh toán khác nghĩa là thêm một client trong thư viện thanh toán dùng chung của order-service và premium-service |

## 9. I6: CP cung cấp favorite và thống kê rating từ Simplex

**Lập trường.** Theo INT-S01, CP cung cấp các API favorite và thống kê rating ngay từ mức Simplex. Contract đã có các API này, nên PP chỉ cần xác nhận.

**Lý do.** PP cần favorite và thống kê rating từ Simplex (PP-EVENT-S02, PP-RATING-S01), nhưng trong CP SRS hai phần này nằm ở Medium (CP-EVENT-M01, CP-RATING-M03). INT-S01 yêu cầu cung cấp API backend mà team kia cần. CP nhắm tới Ultimo nên đã bao gồm hai phần này (B16 trong [[sandbox/planning/plan-milestone-1/01-m1-requirements-review|note rà soát]]).

## 10. Câu trả lời cho R-01 đến R-12

Câu trả lời của CP cho 12 mục review của PP, chép từ mục 2 của [[sandbox/planning/plan-milestone-1/04-pp-alignment-agenda|note các điểm chốt với PP]]. CP chấp nhận cả 12 mục (K18), và owner của từng service viết thay đổi vào PR 1.0.0.

Nguồn: `04-pp-review-of-cp-draft.md` trong repo contract, bản 0.2.0.

| Mục | PP đề nghị | Câu trả lời của CP |
|---|---|---|
| R-01 | CP gửi `payment.payoutReceiver` trong PP-API-07 để PP biết gửi khoản payout trả lại vào đâu khi huỷ | Chấp nhận, kiểu `PAYPAL_EMAIL`. CP lấy email PayPal của khách từ thông tin người trả tiền mà PayPal trả về sau khi khách duyệt thanh toán. Từ ngày 24/11 (K47), trường này chỉ dùng cho Medium: contract giữ trường và thêm một câu ghi Squad 9 không dùng nó ở Ultimo |
| R-02 | CP gửi `payment.capturedAt`. PP nhận booking nếu tiền được capture trước `expiresAt` của quote | Chấp nhận |
| R-03 | Chốt gateway trong tuần, dùng chung một tài khoản sandbox của platform cho escrow | Chấp nhận, chọn PayPal, mỗi team một REST app |
| R-04 | `cityCode` theo mẫu `^[A-Z]{2}-[A-Z]{3}$` | Chấp nhận mẫu. Hai nước là Việt Nam và Thái Lan (K44); 12 giá trị chốt ngày 24/11 (K50) |
| R-05 | Trang provider dùng PP-API-03 `GET /providers/{providerId}` | Chấp nhận |
| R-06 | Gửi lại yêu cầu huỷ thì trả lại Booking đã lưu (200) thay vì lỗi 409 `ALREADY_CANCELLED` | Chấp nhận |
| R-07 | Thêm trường tùy chọn `inventory.releasedQuantity` vào CP-API-04 | Chấp nhận |
| R-08 | Thêm `event.summary` và `reviewCount` vào `EventSuggestion`, thêm `GET /event-suggestions/{favoriteId}` để lấy lại tin bị lỡ | Chấp nhận |
| R-09 | Topic dead-letter `rs.event.favorite.dlt`, do PP tạo và đọc | Chấp nhận |
| R-10 | CP ghi rõ shard key của rating trong `cp-provided/01-ratings-reviews.md` | `providerId`, xác nhận ở kickoff |
| R-11 | Thêm 10 mã lỗi mới | Chấp nhận |
| R-12 | Ngưỡng rate limit PP áp cho CP: search 50 request mỗi giây, booking 10, gợi ý event 5, cửa sổ trượt 1 giây | Chấp nhận. CP thêm ngưỡng của mình cho request PP gọi vào CP trong cùng PR (B6) |

## 🔗 Liên kết kiến thức
- [[sandbox/planning/plan-milestone-1/04-pp-alignment-agenda|Các điểm cần chốt với lead PP]]
- [[design-rationales/01-decisions-log|Decisions Log]]
- [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|Đề xuất bounded context CP]]
- [[design-rationales/architecture-design-rationales/03-be-component-diagram-selection|Rationale chọn component diagram backend]]
- [[assignment-requirements/announcements/01-bonus-features-announcement|Thông báo chuyển ba nhóm requirement thành bonus]]
