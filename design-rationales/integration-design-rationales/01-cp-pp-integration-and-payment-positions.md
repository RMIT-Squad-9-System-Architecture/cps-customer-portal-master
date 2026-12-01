---
tags: [design-rationale, integration, payment, milestone-1, pps]
aliases: [CP Integration and Payment Positions, Lập trường tích hợp và thanh toán của CP]
status: accepted
---
# 💳 Lập trường của CP về tích hợp với PP và thanh toán — Design Rationale

> [!abstract] Tóm tắt
> Ngày 2026-11-22, lead kỹ thuật CP chốt lập trường của CP cho năm điểm cần thống nhất với PP: chọn PayPal sandbox, PP trả `payee` của provider trong Quote, escrow giữ tiền ở tài khoản platform dùng chung, Kafka cho mọi tương tác với PP, và thiết kế cả ba nhóm bonus ở M1. Từ ngày 2026-11-24, note cũng giữ lập trường B16 (I6) và câu trả lời của CP cho 12 mục review R-01 đến R-12 của PP, chép từ note các điểm chốt với PP. Cũng ngày 24/11, K47 thay I2: Squad 9 chỉ dùng escrow ở Ultimo, nên không thêm `payee` vào Quote. Tối 24/11, PP nhận các đề xuất của CP trong bản đối chiếu thiết kế (K48 đến K52), nên trạng thái là `accepted`. Còn chờ hai việc ở mục 2: PP review PR #3 của contract, nơi đã viết R-01 đến R-12, và PP xác nhận I6. Ngày 25/11, lead thử trên PayPal sandbox (K23, T52) và cả năm điểm đều đạt (mục 3). Lần thử cho thấy thêm một việc cần chốt với PP: phí PayPal làm tài khoản platform mất khoảng 4 USD cho mỗi booking escrow (mục 5).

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
| I1 | PayPal sandbox | Đã chốt. Lead thử trên sandbox ngày 25/11, cả năm điểm đều đạt (K23, T52, mục 3) | Đã đồng ý: PP chốt PayPal từ trước (điểm C6 trong note trả lời của PP ngày 24/11) |
| I2 | PP trả `payee` trong Quote | Thay bằng K47 ngày 24/11: chỉ dùng escrow ở Ultimo. Không dùng lại: thầy trả lời thread 5 ngày 25/11 rằng ở M2 escrow thay luồng Medium, còn ở M1 escrow là bonus (SRS v1.2) | Không cần nữa; data model D04 của PP cũng chỉ có escrow |
| I3 | Escrow giữ tiền ở tài khoản platform dùng chung | Đã chốt; PP release vào ngày check-in (K48). Owner order-service chốt thời điểm capture | Đã đồng ý: tài khoản platform dùng chung là đề xuất R-03 của PP, và tối 24/11 PP nhận release vào ngày check-in (C4) |
| I4 | Kafka cho mọi tương tác, trừ PP-API-01 và PP-API-09 | Đã chốt | PP đã đồng ý danh sách topic trong review; chờ xác nhận khối lượng. Tối 24/11 PP nhận một broker trên máy 4 và tên topic theo team sở hữu (K51, K52) |
| I5 | Thiết kế ba nhóm bonus ở M1 | Đã chốt. Ở M2 cả ba là requirement gốc (K29) | Có trong data model D04 của PP: escrow (`escrow_transaction`), lịch thông báo mốc 60 ngày (`event_favorite_schedule`) và Full Text Search (`search_vector`) |
| I6 | CP cung cấp favorite và thống kê rating từ Simplex (B16) | Đã chốt | Chờ PP xác nhận |
| R-01 đến R-12 | Chấp nhận cả 12 mục review của PP (K18) | Đã chốt và đã viết vào PR #3 của contract (T01, T08, T23, T33); R-10 xác nhận ở kickoff | Đã đồng ý: Hải approve thay PP lúc 14:38 ngày 01/12 (reviewer phía PP đổi từ Bach Luong Chi sang Neko Tran ngày 30/11), và PR #3 merge vào `main` của contract thành d290c63 lúc 14:54 cùng ngày |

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

**Cái giá.** Mỗi provider trong seed data cần một tài khoản sandbox business, và khách cần một tài khoản sandbox personal để demo. Trên live, Payouts phải xin PayPal kích hoạt; [trang hướng dẫn Payouts](https://developer.paypal.com/payouts/use-payouts/set-up) không nêu bước này cho sandbox. Lần thử ngày 25/11 xác nhận điều này: Payout trên sandbox chạy được mà không cần bước kích hoạt nào.

**Ràng buộc từ tài liệu PayPal.** `payee` chỉ dùng được với intent `CAPTURE` ([Multiseller payments](https://developer.paypal.com/docs/multiparty/checkout/multiseller-payments/)). Vì vậy luồng tiền đi thẳng tới provider phải capture ngay khi khách duyệt, khớp với R-02. Authorize rồi capture sau chỉ dùng được cho escrow, vì ở đó tài khoản nhận tiền là tài khoản platform, cũng là tài khoản gọi API.

**Kết quả thử trên sandbox ngày 25/11 (K23, T52).** Lead dựng đúng cách squad sẽ dùng: một tài khoản business làm tài khoản platform, gắn hai REST app `cp-order-service` (vai CP) và `pp-escrow` (vai PP); một tài khoản business làm provider; một tài khoản personal làm khách. Cả ba tài khoản đặt ở United States. Mỗi giao dịch là 100 USD, và khách duyệt thanh toán trên trang của PayPal. Điểm 1 đến 4 là bốn điểm của K23, cần hai lần duyệt. Điểm 5 thêm cho bước bù trừ của saga và cho K63, chạy riêng với một lần duyệt.

| Điểm | Thử gì | Kết quả | Ý nghĩa cho thiết kế |
|---|---|---|---|
| 1 | Đơn `CAPTURE` có `payee` là provider | Đạt. 100 USD vào thẳng tài khoản provider | `payee` chạy được trên sandbox, nhưng Squad 9 không dùng: thầy trả lời thread 5 rằng ở M2 escrow thay luồng Medium (K47) |
| 2 | Email PayPal của khách có trong kết quả capture | Đạt. Email trả về khớp tài khoản khách | R-01 lấy được `payoutReceiver` từ PayPal, khách không phải tự nhập |
| 3 | Escrow: authorize, capture vào tài khoản platform, Payout tới provider, refund cho khách | Đạt. Khoản authorize hết hạn sau 29 ngày; capture, Payout và refund đều thành công | Luồng escrow của K47 và K48 chạy được |
| 4 | App `pp-escrow` gửi Payout và refund khoản do `cp-order-service` capture | Đạt. Hai app cùng một tài khoản platform | R-03 đúng: PP release và refund được tiền CP đã thu, không cần key của CP |
| 5 | App `cp-order-service` tự refund khoản do chính nó capture, rồi gửi lại đúng request đó với cùng `PayPal-Request-Id` | Đạt. Refund thành công; lần gửi lại, PayPal trả về refund cũ và không hoàn lần hai | order-service tự hoàn được khi PP từ chối booking (`NOT_ENOUGH_ROOMS`, `QUOTE_EXPIRED`) và khi squad đối tác từ chối booking qua PMS (K63), và retry bước này an toàn |

![Hoạt động của tài khoản provider sau lần thử ngày 25/11](images/t52-paypal-provider-activity.png)

*Tài khoản provider nhận hai khoản. Khoản lúc 8:30 đến từ khách (John Doe, tên mặc định của tài khoản personal sandbox): đây là điểm 1, nên provider tự chịu phí 3.98 USD. Khoản lúc 8:31 là Payout release từ tài khoản platform ở điểm 3 (Test Store, tên mặc định của mọi tài khoản business sandbox): provider nhận đủ 100 USD, vì phí Payout do tài khoản platform trả. Giờ hiển thị theo múi giờ của PayPal, không phải giờ Việt Nam.*

Lần thử còn cho thấy bốn điều:

- PP refund theo capture ID. Mã này khác order ID của cùng giao dịch (lần thử có order `86D25795LE223212G` và capture `53U05201SR972293L`). Vì vậy `payment.reference` mà CP gửi trong PP-API-07 phải là capture ID, như `cp-expected/02-booking-payment.md` của contract đã ghi.
- Khoản authorize chỉ giữ được 29 ngày. Đây là bằng chứng cho lý do capture ngay vào tài khoản platform ở mục 5.
- Phí PayPal ở luồng escrow do tài khoản platform chịu, xem mục 5.
- Gửi lại một request refund với cùng `PayPal-Request-Id` thì PayPal trả về refund cũ (điểm 5). Vì vậy, nếu order-service dùng một khoá cố định cho mỗi lần bù trừ, ví dụ suy ra từ `orderId`, thì retry sau timeout không hoàn tiền hai lần. PP dùng cùng cách này cho release và refund.

## 4. I2: PP trả payee trong Quote

> [!note] Thay bằng K47 ngày 2026-11-24
> Squad 9 chỉ dùng escrow cho booking có trả tiền ở Ultimo. Tiền đi từ khách vào tài khoản platform, rồi PP chuyển cho provider bằng Payouts, nên CP không cần `payee` của provider. Thầy đã trả lời thread 5 của Project Discussion ngày 25/11 (21:57): "Escrow payment indeed replaces the Medium payment in Milestone 2. For Milestone 1, escrow remains an optional payment scheme." Vì vậy I2 không dùng lại; mục này chỉ giữ để thấy lập trường trước K47.

**Lập trường.** PP-API-06 trả thêm `payee`, là email PayPal sandbox hoặc merchant ID của provider. order-service đưa giá trị này vào giao dịch PayPal.

**Lý do.** Đề không nói CP lấy tài khoản nhận tiền của provider từ đâu (B15). Theo phần "Responsibility boundaries" của contract, PP giữ dữ liệu của provider, nên PP là bên cung cấp `payee`. Bước release của escrow dùng lại được cùng giá trị này.

**Lựa chọn thay thế.** Một tài khoản sandbox chung cho mọi provider đơn giản hơn, nhưng khi interview khó nói đó là thanh toán thẳng tới từng provider.

**Thay đổi contract.** Thêm trường `payee` vào response của PP-API-06 trong PR 1.0.0. `payment.payoutReceiver` (R-01) vẫn giữ, vì đó là chiều ngược lại: nơi PP gửi khoản payout trả cho khách khi huỷ.

## 5. I3: Escrow giữ tiền ở tài khoản platform

**Lập trường.** Theo đề xuất R-03 của PP, escrow dùng chung một tài khoản sandbox của platform, mỗi team một REST app riêng. Luồng dự kiến: order-service authorize khi khách duyệt thanh toán, rồi capture vào tài khoản platform trước khi gửi BookingRequest. Lễ tân duyệt thì tiền vẫn giữ. Vào ngày check-in theo múi giờ của branch, PP release bằng một Payout từ tài khoản platform tới tài khoản nhận tiền của provider mà PP giữ (K48). Khi booking bị huỷ trước đó, PP refund khoản đã capture.

**Lý do.** Một booking có thể đặt trước nhiều tháng, nên không thể chỉ giữ tiền bằng authorize: khi thử ngày 25/11, khoản authorize hết hạn sau 29 ngày. Tiền đã capture vào tài khoản platform thì nằm ở bên thứ ba cho tới khi đủ điều kiện, đúng định nghĩa escrow của CP-MONEY-U04.

**Còn mở.** Bước payout ra tài khoản ngân hàng (bước 4 của CP-MONEY-U04) chỉ giả lập được trên sandbox. Thời điểm capture do owner order-service chốt cùng PP. Điều kiện release đã chốt ngày 24/11 (K48): PP release vào ngày check-in, không phải lúc lễ tân duyệt.

**Còn mở: ai chịu phí PayPal.** Lần thử ngày 25/11 (mục 3) cho thấy tài khoản platform chịu phí ở cả ba bước của escrow:

| Bước | Tài khoản platform nhận hoặc trả, với booking 100 USD | Bằng chứng: trường PayPal trả về |
|---|---|---|
| Capture tiền khách trả | Nhận 96.02 USD, vì PayPal thu phí 3.98 USD | `seller_receivable_breakdown` của capture `53U05201SR972293L`: `gross_amount` 100.00, `paypal_fee` 3.98, `net_amount` 96.02 |
| Release bằng Payout tới provider | Trả 100.25 USD: 100 USD cho provider và 0.25 USD phí Payout | Payout batch `LUN5S4H8655V2`: `amount` 100.00, `fees` 0.25, `payout_item_fee` 0.25 |
| Refund khi booking bị huỷ | Trả 100 USD cho khách. PayPal không hoàn lại phí 3.98 USD | `seller_payable_breakdown` của refund `521333538A7758039`: `gross_amount` 100.00, `paypal_fee` 0.00, `net_amount` 100.00 |

Cột bằng chứng là của tài khoản platform, khác ảnh chụp ở mục 3 (tài khoản provider). Lead đọc lại ba giao dịch của lần thử ngày 25/11 bằng lệnh GET của PayPal API ngày 27/11, không tạo giao dịch mới. `paypal_fee` 0.00 trên refund nghĩa là PayPal không trả lại phí của capture.

Nếu PP release hoặc refund đủ số tiền khách đã trả, tài khoản platform mất khoảng 4.23 USD cho mỗi booking được release và 3.98 USD cho mỗi booking bị huỷ. CP và PP cần chốt hai điều: PP release số tiền gộp hay số tiền đã trừ phí, và bên nào chịu phí (platform, provider hay khách). Số tiền release là `funds.amount` trong `FUNDS_UPDATED` mà order-service nhận, nên câu trả lời ảnh hưởng tới data model Order (T02). Trên sandbox không mất tiền thật, nhưng thiết kế phải trả lời được khi interview.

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
| R-01 | CP gửi `payment.payoutReceiver` trong PP-API-07 để PP biết gửi khoản payout trả lại vào đâu khi huỷ | Chấp nhận, kiểu `PAYPAL_EMAIL`. CP lấy email PayPal của khách từ thông tin người trả tiền mà PayPal trả về sau khi khách duyệt thanh toán; lần thử ngày 25/11 xác nhận email này có trong kết quả capture. Từ ngày 24/11 (K47), trường này chỉ dùng cho Medium: contract giữ trường và thêm một câu ghi Squad 9 không dùng nó ở Ultimo |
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
