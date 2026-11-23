---
tags: [planning, milestone-1, integration, pps]
aliases: [PP Alignment Agenda, Các điểm cần chốt với PP]
---
# 🤝 Các điểm cần chốt với lead PP — Lập trường của CP

> [!abstract] Tóm tắt
> Danh sách mang tới buổi gặp lead PP (Bach Luong Chi), lập ngày 2026-11-22. Mục 1 gồm 18 điểm (điểm 13 đến 18 thêm tối 22/11 sau khi đối chiếu Canvas), mỗi điểm có lập trường của CP và điều CP cần PP trả lời hoặc đồng ý. Mục 2 là câu trả lời của CP cho 12 mục review R-01 đến R-12 của PP. Chỉ gồm các điểm ảnh hưởng tới thiết kế hoặc bài nộp của CP. Lý do kỹ thuật nằm ở rationale tích hợp và thanh toán.

**Điều hướng:** ⬆ [[sandbox/planning/plan-milestone-1/00-index|Milestone 1 Planning]] · [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan|Kế hoạch tuần 23–27/11]]

## Mục lục
1. Các điểm cần chốt
2. Câu trả lời cho R-01 đến R-12
3. Sau buổi gặp

## 1. Các điểm cần chốt

Buổi gặp đã đặt lịch. Kickoff CP phải diễn ra trước, vì R-10 cần shard key của review và PR 1.0.0 cần biết owner của từng phần. Lead CP thử PayPal sandbox trước buổi gặp (K23) và mang kết quả tới điểm 1.

| # | Điểm | Lập trường của CP | Cần PP trả lời hoặc đồng ý | Liên quan |
|---|---|---|---|---|
| 1 | Payment gateway | PayPal sandbox. Lead CP thử `payee`, Payouts và refund trên sandbox trước buổi gặp (K23) | Đồng ý PayPal. Dùng chung một tài khoản sandbox của platform cho escrow, mỗi team một REST app riêng. Chốt ai tạo developer account chứa tài khoản platform: REST app chỉ gắn được với tài khoản sandbox trong developer account của người tạo app, nên người đó tạo app cho cả hai team và gửi key của team kia qua kênh riêng, không commit lên repo | R-03, K15, K23 |
| 2 | Tài khoản nhận tiền của provider (B15) | PP trả `payee` (email PayPal sandbox hoặc merchant ID của provider) trong Quote. CP đưa giá trị này vào giao dịch, nên tiền đi thẳng tới provider | Thêm trường `payee` vào PP-API-06. Mỗi provider trong seed data có một tài khoản sandbox business | PP-MONEY-M01, K16 |
| 3 | Escrow | CP thiết kế escrow ở M1. Ở M2 đây là requirement gốc (K29) | PP có thiết kế release và refund (PP-MONEY-U01) ở M1 không | A5, CP-MONEY-U04, K12, K29 |
| 4 | Thông báo theo mốc hai tháng | CP thiết kế ở M1. Ở M2 đây là requirement gốc (K29) | PP có thiết kế phần hẹn giờ gửi thông báo vào mốc 60 ngày (PP-EVENT-U02) ở M1 không | CP-EVENT-U03, K13, K29 |
| 5 | Full Text Search | CP thiết kế ở M1, gửi `matchMode` `ANY` và hiển thị theo `matchScore`. Ở M2 đây là requirement gốc (K29) | PP có thiết kế PP-SEARCH-M01 ở M1 không. Ghi rõ trong contract là khớp bất kỳ từ nào rồi xếp hạng, hay phải khớp đủ mọi từ như ví dụ trong CP SRS | CP-SEARCH-M01, K14 |
| 6 | Thông báo event qua Kafka (B18) | CP vẫn thiết kế CP-EVENT-U01 và U02 như bắt buộc | PP có thiết kế PP-EVENT-U01 ở M1 không. Phần này chỉ là bonus ở M1, sang M2 là requirement gốc. Nếu PP không làm thì Kafka consumer của CP không có tin nào để nhận khi demo | B18, K08 |
| 7 | Level tích hợp | Kafka cho mọi tương tác như contract 0.2.0, trừ PP-API-01 và PP-API-09 | Xác nhận PP làm được. Chỗ nào PP chỉ làm được REST thì ghi vào biên bản là PP chọn | INT-U01 đến INT-U03, K17 |
| 8 | Favorite và thống kê rating từ Simplex (B16) | CP cung cấp các API này ngay từ Simplex theo INT-S01, contract đã có | Chỉ cần xác nhận | B16 |
| 9 | R-01 đến R-12 | Chấp nhận cả 12 mục theo mục 2 | Ghi nhận câu trả lời | K18 |
| 10 | PR contract 1.0.0 | Owner của từng service bên CP viết phần mình. Bản 1.0.0 gồm 12 mục của mục 2, trường `payee`, ngưỡng rate limit phía CP và ví dụ email không có dấu chấm ở local-part (A2) | Cử một người PP review PR. PP sửa ví dụ email `linh.nguyen@...` trong `pp-provided/02-booking-payment.md`. Mỗi góp ý ghi cách xử lý (TW-M02) | TW-M02, A2 |
| 11 | Câu hỏi gửi thầy | CP đã gửi email M1 ngày 22/11, và phần lớn đã có đáp án trên Canvas hoặc trong đề | Không gửi lại các câu đó. Câu trả lời về PMS có ngày 23/11 (dòng 18, K36) | [[sandbox/planning/plan-milestone-1/03-lecturer-questions-m1\|Câu hỏi M1]], K31 |
| 12 | Tên team | Team 17 là Provider Portal, Team 18 là Customer Portal, như README của contract | Xác nhận | K22 |
| 13 | Progress Meeting | Squad book đúng một slot ở tuần 5 | Ai book và giờ nào. Việc hai team đang chờ nhau có trong biên bản của cả hai bên | T54, TW-S04 |
| 14 | Sprint hai tuần | Một sprint chung từ 23/11 đến 4/12; board CP đã gộp ngày 23/11 | Đồng ý đổi từ sprint một tuần | K34, K42 |
| 15 | Hai nước | Hai team cùng chọn, khác sub-region của squad đối tác PMS | Kết quả PP tìm nước, rồi cùng chốt `cityCode` | K27, R-04 |
| 16 | Mức 80% cho team 3 người | Việc bỏ phần nào là của PP | PP làm 100% Ultimo hay dùng mức 80%. Nếu bỏ thì gửi mã requirement trước khi merge contract ngày 27/11 | Thông báo 13/11, PP5 |
| 17 | Data model của squad | CP ghép một bản gộp đầy đủ cho cả hai folder, không vẽ C1 của squad. Ký hiệu chung: crow's foot, mỗi service một boundary, tham chiếu bằng ID vẽ nét đứt, vẽ bằng draw.io (thầy trả lời PP ngày 23/11, 17:19) | Đồng ý ký hiệu; gửi bản nháp data model của PP và cử người review T05, hạn 1/12 | K24, K39, T05 |
| 18 | PMS và PP-API-13 | Thầy trả lời ngày 23/11: mọi team đều nối PMS. CP nối qua Search Service và Order Service; PP đăng các phòng được chia sẻ lên PMS. Câu "CP never connects to the PMS" của PP-API-13 phải sửa | PP sửa PP-API-13 khi contract PMS được merge; cùng viết kế hoạch PMS với squad đối tác (T64) | K36, K28 cũ |
| 19 | PMS lưu gì | CP đề xuất PMS giữ bản sao các phòng được chia sẻ, kèm rating; booking được chuyển tới PP sở hữu phòng | PP cho ý kiến trước buổi họp với squad đối tác | K37 |

## 2. Câu trả lời cho R-01 đến R-12

> [!info] Bản chính thức
> Từ ngày 2026-11-24, bảng dưới đây và lập trường B16 (điểm 8 ở mục 1) nằm ở [[design-rationales/integration-design-rationales/01-cp-pp-integration-and-payment-positions|rationale tích hợp và thanh toán]].

Nguồn: `04-pp-review-of-cp-draft.md` trong repo contract, bản 0.2.0.

| Mục | PP đề nghị | Câu trả lời của CP |
|---|---|---|
| R-01 | CP gửi `payment.payoutReceiver` trong PP-API-07 để PP biết gửi khoản payout trả lại vào đâu khi huỷ | Chấp nhận, kiểu `PAYPAL_EMAIL`. CP lấy email PayPal của khách từ thông tin người trả tiền mà PayPal trả về sau khi khách duyệt thanh toán |
| R-02 | CP gửi `payment.capturedAt`. PP nhận booking nếu tiền được capture trước `expiresAt` của quote | Chấp nhận |
| R-03 | Chốt gateway trong tuần, dùng chung một tài khoản sandbox của platform cho escrow | Chấp nhận, chọn PayPal, mỗi team một REST app |
| R-04 | `cityCode` theo mẫu `^[A-Z]{2}-[A-Z]{3}$` | Chấp nhận mẫu. Danh sách giá trị chờ hai team chọn hai nước (K27) |
| R-05 | Trang provider dùng PP-API-03 `GET /providers/{providerId}` | Chấp nhận |
| R-06 | Gửi lại yêu cầu huỷ thì trả lại Booking đã lưu (200) thay vì lỗi 409 `ALREADY_CANCELLED` | Chấp nhận |
| R-07 | Thêm trường tùy chọn `inventory.releasedQuantity` vào CP-API-04 | Chấp nhận |
| R-08 | Thêm `event.summary` và `reviewCount` vào `EventSuggestion`, thêm `GET /event-suggestions/{favoriteId}` để lấy lại tin bị lỡ | Chấp nhận |
| R-09 | Topic dead-letter `rs.event.favorite.dlt`, do PP tạo và đọc | Chấp nhận |
| R-10 | CP ghi rõ shard key của rating trong `cp-provided/01-ratings-reviews.md` | `providerId`, xác nhận ở kickoff |
| R-11 | Thêm 10 mã lỗi mới | Chấp nhận |
| R-12 | Ngưỡng rate limit PP áp cho CP: search 50 request mỗi giây, booking 10, gợi ý event 5, cửa sổ trượt 1 giây | Chấp nhận. CP thêm ngưỡng của mình cho request PP gọi vào CP trong cùng PR (B6) |

## 3. Sau buổi gặp

- [ ] Dán toàn văn biên bản vào issue #43 trên board trong 24 giờ; không lưu bản trong vault (TW-S04, K40).
- [ ] Ghi vào cột blocks của stand-up những việc CP đang chờ PP.
- [ ] Cập nhật K12 đến K18, K27 và K36 đến K42 trong [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan|kế hoạch tuần]] nếu PP trả lời khác lập trường của CP.
- [ ] Đổi trạng thái của [[design-rationales/integration-design-rationales/01-cp-pp-integration-and-payment-positions|rationale tích hợp và thanh toán]] từ `proposed` sang `accepted` với những điểm đã chốt.
- [ ] Mở PR 1.0.0 theo K18.

## 🔗 Liên kết kiến thức
- [[design-rationales/integration-design-rationales/01-cp-pp-integration-and-payment-positions|Rationale: lập trường tích hợp và thanh toán của CP]]
- [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan|Kế hoạch tuần 23–27/11]]
- [[sandbox/planning/plan-milestone-1/01-m1-requirements-review|Rà soát requirements M1]]
- [[assignment-requirements/announcements/01-bonus-features-announcement|Thông báo chuyển ba nhóm requirement thành bonus]]
