---
tags: [planning, milestone-1, integration, data-model, contract, pps]
aliases: [PP Design Alignment, Đối chiếu thiết kế CP và PP]
---
# 🔗 Đối chiếu thiết kế CP với walkthrough D01 đến D04 của PP

> [!abstract] Tóm tắt
> Ngày 2026-11-24, team CP đọc walkthrough thiết kế của PP (D01 đến D03 trên `main`, D04 trên nhánh `feature/bach/design-d04`) và đối chiếu với thiết kế của CP và contract 1.0.0. Note này viết để team PP đọc. Mục 2 là những chỗ đã khớp. Mục 3 là câu trả lời của CP cho các điểm PP đang chờ: task S1-14, quyết định D2 và D4 của D04, và phần "Gửi team CP" của HO-M1-03. Mục 4 là các điểm CP đề nghị PP sửa. Mục 5 là bản nháp các thay đổi contract để hai thiết kế khớp nhau, gồm cả phần PP gọi là draft 0.2.1. Thiết kế của hai team còn WIP, nên bản nháp nằm trong sandbox này, chưa đưa vào PR #3 của contract và chưa ghi vào Decisions Log. Note này cập nhật các điểm 2, 3, 10, 15, 17 và 18 của note các điểm cần chốt với PP. Tối 24/11, PP trả lời và nhận mọi điểm, nên phần lớn note này đã có bản chính thức: đầu các mục 3 đến 8 có một dòng ghi nội dung của mục đã chuyển đi đâu.

**Điều hướng:** ⬆ [[sandbox/planning/plan-milestone-1/00-index|Milestone 1 Planning]]

## Mục lục
1. Nguồn đã đối chiếu
2. Những chỗ đã khớp
3. Câu trả lời của CP cho các điểm PP đang chờ
4. CP đề nghị PP sửa
5. Bản nháp thay đổi contract
6. Việc phía CP
7. Điểm còn mở
8. Ghi chú nhỏ về vault PP

## 1. Nguồn đã đối chiếu

| Phía | Nguồn | Phiên bản |
|---|---|---|
| PP | Walkthrough D01 đến D03, rationale D02 và D03, geography rationale | `main` sau PR #73 (03:56 ngày 24/11) |
| PP | D04 data model, HO-M1-03 (quy ước ERD và state machine SM-01 đến SM-18), rationale data model | Nhánh `feature/bach/design-d04`, commit `ddfa7ac` (10:26 ngày 24/11), lúc đối chiếu chưa có PR. PP merge vào `main` lúc 22:17 cùng ngày (PR #74 của PP) |
| CP | Decisions Log K05 đến K44, đề xuất bounded context, rationale tích hợp và thanh toán, bản nháp data model của review-service (T34) | `main` của CP vault và nhánh `feature/ngoc-t34-review-data-model` |
| Contract | Toàn bộ repo `squad-9-room-scanner-api-contract` | Nhánh `feature/contract-1.0.0` (PR #3), commit `bf2dc0e` |
| Canvas | Announcements và Project Discussion | Đồng bộ ngày 24/11. Thread 5 của PP chưa có thầy trả lời |

## 2. Những chỗ đã khớp

| Chủ đề | Phía CP | Phía PP |
|---|---|---|
| Kênh tích hợp | Kafka cho mọi tương tác, trừ PP-API-01 và PP-API-09 (K17) | D02 C6 vẽ đúng hai quan hệ Kafka và REST này |
| Thanh toán | PayPal sandbox, một tài khoản platform cho escrow, mỗi team một REST app (K15, R-03) | D02 C4 chọn giống |
| PMS | CP nối PMS qua search-service và order-service. PMS giữ bản sao các phòng được chia sẻ và chuyển booking về PP sở hữu phòng (K36, K37) | D02 C7, C8 và D03 R8 giống |
| Cách chia service | Thanh toán nằm trong service trả tiền. Một identity-service, account shard theo nước cư trú. Gateway và từng service đều kiểm tra token, revocation nằm trong một Redis riêng (K32) | D03 R3-B, R1-A và R7 cùng hướng |
| Kafka theo contract | Envelope, bên tạo topic, gửi lại sau 10 giây rồi 2, 4 và 8 giây | Bảng topic ở mục 6 của D03, SM-12 và SM-13 khớp contract. Topic `rs.event.favorite.dlt` (R-09) đã có trên nhánh 1.0.0 |
| Enum booking và tiền | `BookingStatus`, `PaymentStatus`, `FundsMovement` và `FundsStatus` trong `01-shared-types.md` | SM-08 đến SM-11 dùng đúng các giá trị này |
| Tiện ích và phân loại | 7 giá trị `Amenity`, cùng `ProviderCategory` và `RoomType`, đã có trong contract 0.2.0. CP nhận ở điểm A10 | A05 và A06 của D01 dùng đúng. PP có thể đổi trạng thái "chờ CP đồng ý" thành đã chốt |
| Khoá tài khoản | Khoá 15 phút, mở sớm bằng link đặt lại mật khẩu (C1 của CP) | D04 đề xuất giống hệt (D1, Q-D04-2) |
| Hai nước | Việt Nam và Thái Lan (K44) | Geography rationale G1 đến G8 |

## 3. Câu trả lời của CP cho các điểm PP đang chờ

> Ngày 24/11, C1, C3 và C9 đã thành quyết định chính thức: K45, K46 và K47 trong [[design-rationales/01-decisions-log|Decisions Log]], với phần quy ước ở [[technical-documents/sdd/04-data-model-conventions|quy ước data model]] trên `main` (PR #79). Data model review-service (T34) đã vẽ lại theo quy ước và merge (PR #74).
>
> Tối 24/11, PP trả lời note này và nhận mọi điểm trong đó. C4, P1, C5, C7 và luật tên topic ở X11 thành K48 đến K52 (PR #81). Các thay đổi contract X1 đến X11 đưa vào PR #3 của contract.

| # | Điểm PP đang chờ | Nguồn bên PP | Câu trả lời của CP |
|---|---|---|---|
| C1 | Ký hiệu ERD chung | S1-14 (issue #18 của PP), mục 1 đến 3 của "Gửi team CP" trong HO-M1-03 | CP nhận toàn bộ HO-M1-03: crow's foot, cột khoá PK, FK, UK, SK và RF, enum ghi `ENUM(...)` đủ giá trị và đúng tên trong `01-shared-types.md`, tên bảng snake_case số ít, bảng archive tên `archived_<tên>`, `outbox_message` và `processed_message`, stub xám nằm ngoài boundary. Các bản nháp data model của CP sẽ đổi cho khớp |
| C2 | Tên bảng trong stub | Mục 2 của quy ước: stub mang tên bảng gốc của team sở hữu | Stub của CP dùng tên bảng thật của PP: `provider_account`, `reservation`, `room_listing`. CP gửi tên bảng thật của mình khi các data model của CP xong, để PP đổi các stub `customer`, `order`, `review` và `event_favorite`. Bản nháp review-service đã dùng `review`, khớp stub của PP |
| C3 | Công cụ vẽ (D4) | Quyết định D4 của D04, mục 4 của "Gửi team CP" | Cả squad dùng Excalidraw. Data model của squad là một file gộp: Dat (task T05 của CP) ghép bằng cách chép các file ERD của PP rồi thay stub bằng bảng thật, Bach review trên PR, và task S2-04 của PP gắn vào cùng PR đó để hai team không làm trùng |
| C4 | Khách huỷ sau khi escrow đã release (D2, Q-D04-3) | Quyết định D2 của D04, SM-09 | CP chọn phương án A của PP: escrow release vào ngày check-in. Lễ tân duyệt thì tiền vẫn `HELD`. Một job của PP release vào đầu ngày check-in theo múi giờ của branch, hoặc release ngay nếu lễ tân duyệt vào hoặc sau ngày đó. Khách huỷ trước check-in luôn được refund, đúng luật huỷ hiện có của contract. CP chọn ngày check-in thay vì check-out vì từ ngày check-in khách không huỷ được nữa (`CHECK_IN_REACHED`), và demo được ngay trong ngày bằng một booking check-in hôm nay |
| C5 | Danh sách `cityCode` | S1-14, mục 3 của geography model | CP duyệt đủ 12 mã cấp tỉnh: `VN-HAN`, `VN-SGN`, `VN-DAD`, `VN-HUI`, `VN-DLI`, `VN-PTO`, `TH-BKK`, `TH-CNX`, `TH-HKT`, `TH-KBV`, `TH-URT` và `TH-CBI` |
| C6 | Payment gateway | S1-14, D02 C4 | PayPal sandbox, như mục 2 |
| C7 | Một Kafka broker dùng chung | D03 R13 | CP đồng ý một broker trên Máy 4. Phần resilience trong report của CP ghi cùng trade-off này, và CP cũng ghi message quan trọng vào outbox trước khi publish |
| C8 | Bảng gom nước vào shard cho tài khoản | Mục 5 của geography model | Hai portal không cần dùng chung một bảng, vì mỗi portal shard tài khoản của riêng mình. Owner identity-service của CP chốt ở kickoff (điểm B8 của CP) và có thể dùng lại bảng của PP |
| C9 | Chỉ làm escrow, bỏ return payout | Ghi chú cấp độ ở mục 6 của D04 walkthrough, câu Q-03 trong D01 | CP cũng chỉ dùng escrow cho booking có trả tiền ở Ultimo, cho tới khi thầy trả lời thread 5. Nếu thầy nói phải có cả luồng Medium thì hai team cùng thêm lại |
| C10 | SSO provider | D02 C3 | Owner identity-service của CP chọn ở kickoff, và CP nghiêng về Google như PP |

## 4. CP đề nghị PP sửa

> Tối 24/11, PP nhận cả bốn đề nghị (mục 3 của [note trả lời của PP](https://github.com/8Knights-Squad-System-Architecture/pps-provider-portal-master/blob/main/sandbox/planning/plan-milestone-1/plan-m1-02-system-design-walkthrough/03-pending-questions/06-cp-alignment-2026-11-24.md)). P1 thành K49 của CP. Với P2, PP sửa SM-08 T2, SM-09 T2 và luồng đặt phòng ở D03. Với P3, PP chốt ở PQ-37: escrow còn `HELD` hoặc `FAILED` thì lễ tân huỷ được và khách được refund, còn khi đã `RELEASE_PENDING` hoặc `RELEASED` thì frontend của PP khoá nút huỷ. Với P4, PP ghi sẽ giữ draft 0.2.1 trong working tree, nhưng lúc 22:00 cùng ngày lead PP push 0.2.1 thẳng lên `main` của contract (commit `bd70298`). CP nhận lần này và đề nghị từ nay mọi thay đổi contract đi qua PR #3 (comment trên PR #3).

| # | Đề nghị | Chỗ sửa bên PP | Lý do |
|---|---|---|---|
| P1 | Trả URL công khai, không hết hạn cho ảnh phòng và logo, thay cho URL có chữ ký hết hạn sau 1 giờ. PP vẫn chỉ lưu object key như D04, nhưng URL gửi cho CP lấy từ một domain công khai của bucket | D03 R9 và dòng `object_storage` ở mục 3 của D03, dòng "Chỉ lưu object key" ở mục 5 của D04 | CP cache trang kết quả search trong Redis, giữ gợi ý event (có `logoUrl`) trong hộp thư cho khách đang offline, và giữ snapshot phòng trong order. URL hết hạn sau 1 giờ sẽ thành ảnh hỏng ở cả ba chỗ. Ảnh phòng và logo là nội dung công khai, nên ký URL không bảo vệ thêm được gì |
| P2 | Đổi thời điểm release theo C4 | SM-09 của D04 (bước T2 do job ngày check-in kích hoạt, không do SM-08 T2), và luồng đặt phòng ở mục 7 của D03 | Đóng D2 |
| P3 | Thêm luật cho trường hợp lễ tân huỷ booking sau khi tiền đã release | SM-08 và SM-09 | Contract cho lễ tân huỷ booking `CONFIRMED` mà không giới hạn thời gian. Từ ngày check-in, tiền đã sang tài khoản provider nên không còn escrow để refund. PP chốt luật này, CP chỉ cần biết để hiển thị cho khách |
| P4 | Chưa commit draft 0.2.1 vào contract | Working tree repo contract của PP | PR #3 (1.0.0) của CP cũng sửa `README.md` và `01-shared-types.md`, nên hai bản tách rời sẽ xung đột. Mục 5 đã gồm phần 0.2.1 theo cách CP hiểu; PP đối chiếu với working tree của mình và báo chỗ khác. Khi thiết kế hai bên ổn định, mọi thay đổi ở mục 5 vào cùng PR #3, theo K18 |

## 5. Bản nháp thay đổi contract

> Tối 24/11, PP nhận X1 đến X11 (mục 4 của note trả lời của PP), và mọi thay đổi đã nằm trong PR #3 của contract. Draft 0.2.1 của PP được merge vào nhánh `feature/contract-1.0.0` ở commit `eb02e6d`. X1 đến X4 ở commit `4aac0f8`, X6 ở `af591e9`, X7 và X8 ở `cea6d31`, X9 ở `bc73e84`, X11 ở `538583a`, X5 ở `b605e3b`. X10 đã có sẵn trong 0.2.1. Ở X9, PP chỉ ra rằng 0.2.1 đã bỏ `origin` và `includePartnerPlatforms`, chỉ còn kiểu `Origin`, nên CP chuyển kiểu này sang PMS contract theo đề nghị của PP. Bảng dưới đây giữ nguyên bản nháp CP đã gửi PP.

Đây là bản nháp, chưa sửa file nào trong repo contract. Dòng nào ghi "PP 0.2.1" là phần CP hiểu từ rationale API contract của PP (D12, D13), vì bản 0.2.1 của PP chưa commit. Chữ đề xuất viết bằng tiếng Anh như contract.

| # | File và chỗ sửa | Hiện tại | Đề xuất | Nguồn |
|---|---|---|---|---|
| X1 | `pp-provided/02-booking-payment.md`, dòng Approve trong bảng chuyển trạng thái | "Ultimo: escrow **release** to the provider (PP-MONEY-U01)" | "Ultimo: the escrow stays held. PP releases it to the provider on the check-in day in the branch time zone, or at once when the approval comes on or after that day (PP-MONEY-U01)." | C4 |
| X2 | Cùng file, bước 3 của bảng "Escrow operations at Ultimo" | "Receptionist approves; funds move to the provider's sandbox account" | "On the check-in day of an approved booking; funds move to the provider's sandbox account" | C4 |
| X3 | Cùng file, ví dụ ở PP-API-11 | Ví dụ "escrow released after approval": `BOOKING_CONFIRMED` với `funds.movement` `ESCROW_RELEASE` và `funds.status` `PENDING` | Ví dụ `BOOKING_CONFIRMED` với `funds.movement` `NONE` và `funds.status` `NOT_APPLICABLE`, thêm một ví dụ `FUNDS_UPDATED` vào ngày check-in với `ESCROW_RELEASE` và `SUCCEEDED` | C4 |
| X4 | `cp-provided/02-booking-outcomes.md`, bảng các loại outcome (file của CP) | `BOOKING_CONFIRMED`: "`NONE` at Simplex and Medium; `ESCROW_RELEASE` at Ultimo". `FUNDS_UPDATED`: "Same as the outcome that started the movement" | `BOOKING_CONFIRMED`: "`NONE` at every level; at Ultimo the escrow stays held until the check-in day". `FUNDS_UPDATED`: "`ESCROW_RELEASE` when PP releases the escrow on the check-in day; otherwise the movement started by the cancellation" | C4 |
| X5 | `01-shared-types.md` (`PaymentMode`, `FundsMovement`, `PayoutReceiver`) và `pp-provided/02-booking-payment.md` (`payment.payoutReceiver`) | Có đủ `DIRECT`, `RETURN_PAYOUT` và `payoutReceiver` | Giữ nguyên các trường và thêm câu: "Squad 9 sends `ESCROW` for every paid booking at Ultimo, because escrow replaces the Medium direct payment and return payout (PP-MONEY-U01). `DIRECT`, `RETURN_PAYOUT` and `payoutReceiver` are kept for Medium and are not used by Squad 9." Không thêm trường `payee` vào PP-API-06 như K16 định, vì ở escrow CP không trả tiền thẳng cho provider | C9 |
| X6 | `logoUrl` và `imageUrls` trong `pp-provided/01-search-catalogue.md`, `pp-provided/03-event-suggestions.md` và `cp-expected/01-search-catalogue.md` | URL thường, không nói thời hạn | Thêm vào cột Rule: "Public URL in PP's object storage. It does not expire, so CP may cache it and keep it in stored orders and event suggestions." | P1 |
| X7 | PP-API-01 trong `pp-provided/01-search-catalogue.md`, mục Open items của `README.md` | Câu "The final list depends on the squad's assigned sub-region and second country", và README còn mục "The list of cities" | Ghi đủ 12 thành phố của C5 trong PP-API-01, bỏ mục mở trong README | C5 |
| X8 | Mọi ví dụ dùng `VN-VTR`: `pp-provided/01-search-catalogue.md`, `pp-provided/03-event-suggestions.md`, `cp-expected/01-search-catalogue.md` (gồm test TC-06), `cp-expected/03-event-suggestions.md`, `cp-provided/03-regional-event-topics.md` | `VN-VTR`, "Viet Tri" | `VN-PTO`, "Phu Tho", vì city là đơn vị cấp tỉnh. Tên branch trong các ví dụ giữ nguyên | C5 |
| X9 | `pp-provided/04-cross-ecosystem-pms.md` và kiểu `Origin` trong `01-shared-types.md` (PP 0.2.1, D12) | "CP never connects to the PMS", và PP thêm `origin` cùng `includePartnerPlatforms` vào response | CP nối PMS trực tiếp để đọc và đặt phòng của squad đối tác. PP đăng phòng lên PMS và nhận booking PMS chuyển về. Bỏ `origin`, `includePartnerPlatforms` và kiểu `Origin` | K36, K37, câu trả lời của thầy ngày 23/11 |
| X10 | `pp-provided/01-search-catalogue.md` và `03-quality-attributes.md` (PP 0.2.1, D13) | "PP caches city lists for 24 hours and search pages for 60 seconds in Redis" | "PP keeps the city list in memory for 24 hours and caches search pages in Redis for 60 seconds." CP không bị ảnh hưởng | D13 của PP |
| X11 | Mục 8.1 và 8.4 của `00-conventions.md` | Mới quy định tên các topic `rs.*` | Thêm: "Topics shared by the two teams start with `rs.`. Each team's internal topics start with `cp.` or `pp.`, and the other team's SASL user has no access to them. Both teams use one Kafka broker on Machine 4 (DEP-U04)." | C7 |

## 6. Việc phía CP

> Cả bốn việc đã xong ngày 24/11. Việc 1: K45 và K46 thay K39 (PR #79), và Definition of Done của T05, T36 đã đổi. Việc 2: data model của review-service vẽ lại theo quy ước và đã merge (PR #74). Việc 3: các topic nội bộ trong đề xuất bounded context đổi sang dạng `cp.<domain>.<event>` (PR #81). Việc 4: các lựa chọn của note này thành K45 đến K52 (PR #79 và PR #81), K47 thay K16, và A4 trong Decisions Log cùng R-01 trong rationale tích hợp đã được ghi chú lại.

1. Sửa K39 và Definition of Done của T05, T36 theo C1 và C3: vẽ bằng Excalidraw theo quy ước HO-M1-03, Mermaid chỉ dùng để nháp.
2. Đổi bản nháp data model của review-service (T34) theo HO-M1-03: `outbox_message` và `processed_message`, `archived_review`, cột khoá, `ENUM(...)` và tên stub của PP.
3. Đổi các topic nội bộ trong đề xuất bounded context sang dạng `cp.<domain>.<event>`.
4. Khi thiết kế hai bên ổn định, ghi các lựa chọn của note này vào Decisions Log. Theo C9, K16, R-01 và A4 không còn dùng ở Ultimo.

## 7. Điểm còn mở

> Tình trạng lúc 23:21 ngày 24/11, khi đồng bộ Canvas. O1 và O2 vẫn mở: thread 5 chưa có thầy trả lời. Với O3, PP đã chốt chiều của mình ở PQ-13: khi khách của squad đối tác đặt phòng của PP, squad đối tác tự thu tiền và booking mang `payment_mode` là `PARTNER_COLLECTED`. Giá trị này chưa có trong `PaymentMode` của contract, và CP đề nghị đưa nó vào PMS contract. Chiều ngược lại, khách CP đặt phòng của Squad 10, là PQ-41 bên PP và thuộc T64 của CP (hạn 26/11). O4 đã đóng bằng PQ-37 của PP, xem mục 4.

| # | Điểm | Ai chốt | Ghi chú |
|---|---|---|---|
| O1 | Escrow có thay hẳn luồng Medium không | Thầy, trong thread 5 của Project Discussion (PP hỏi lúc 01:13 ngày 24/11) | C9 và X5 dựa trên giả định là có. Nếu thầy trả lời khác, hai team thêm lại luồng `DIRECT` |
| O2 | "premium membership" trong PP-PMS-S02 là gói PMS của provider hay Premium của khách | Thầy, cùng thread 5 | Nếu là Premium của khách thì luồng PMS cần dữ liệu membership từ CP (D01 của PP đã ghi), và CP phải xem lại phần PMS |
| O3 | Booking đi qua PMS được thanh toán ở đâu (D3 của PP, Q-D04-4) | Hai squad, trong kế hoạch PMS với Squad 10 | Điểm này mở ở cả hai team: khách của squad đối tác đặt phòng của PP, và khách của CP đặt phòng của Squad 10. Đưa vào kế hoạch PMS (T64 của CP, hạn 26/11) và contract PMS (S1-16 của PP, T66 của CP) |
| O4 | Lễ tân huỷ sau khi tiền đã release | PP | Xem P3 |

## 8. Ghi chú nhỏ về vault PP

> PP đã xử lý cả bốn ghi chú (mục 6 của note trả lời của PP). D04 được merge vào `main` của PP lúc 22:17 ngày 24/11 (PR #74 của PP). D16 đổi thành "Squad Data Model". D03 và ma trận D01 đổi sang `providerCategory`. Với tên repo contract, PP giữ tên cũ trong các note cũ cho tới khi đổi đồng loạt.

- D04 vẫn nằm trên nhánh `feature/bach/design-d04`, chưa có PR, nên chưa có trên `main`.
- D16 của PP còn ghi "squad system design". Trang M1 sửa ngày 19/11 chỉ yêu cầu "the Squad's Data Model", và CP đã bỏ C1 của squad (K32), nên CP không làm squad system design chung.
- D03 viết `providerType`, còn D04 và contract viết `provider_category` và `ProviderCategory`.
- Các note của PP gọi repo contract là `8knights-squad-room-scanner-api-contract`, còn tên trên GitHub hiện là `squad-9-room-scanner-api-contract`.

## 🔗 Liên kết kiến thức
- [[sandbox/planning/plan-milestone-1/04-pp-alignment-agenda|Các điểm cần chốt với lead PP]]
- [[design-rationales/01-decisions-log|Decisions Log]]
- [[design-rationales/integration-design-rationales/01-cp-pp-integration-and-payment-positions|Rationale tích hợp và thanh toán]]
- [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|Đề xuất bounded context CP]]
- [[assignment-requirements/lecturer-answers/02-data-model-answers|Trả lời của thầy về data model]]
- [Walkthrough thiết kế của PP trên main](https://github.com/8Knights-Squad-System-Architecture/pps-provider-portal-master/tree/main/sandbox/planning/plan-milestone-1/plan-m1-02-system-design-walkthrough)
- [HO-M1-03 trên main của PP](https://github.com/8Knights-Squad-System-Architecture/pps-provider-portal-master/tree/main/sandbox/handoffs/handoffs-milestone-1/ho-m1-03-d04-data-model-erd-conventions)
- [Note trả lời của PP ngày 24/11](https://github.com/8Knights-Squad-System-Architecture/pps-provider-portal-master/blob/main/sandbox/planning/plan-milestone-1/plan-m1-02-system-design-walkthrough/03-pending-questions/06-cp-alignment-2026-11-24.md)
- [Contract trên nhánh feature/contract-1.0.0](https://github.com/8Knights-Squad-System-Architecture/squad-9-room-scanner-api-contract/tree/feature/contract-1.0.0)
- [Project Discussion trên Canvas](https://rmit.instructure.com/courses/181252/discussion_topics/3258114)
