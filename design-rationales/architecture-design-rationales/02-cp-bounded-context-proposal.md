---
tags: [design-rationale, architecture, bounded-context, milestone-1, pps]
aliases: [CP Bounded Context Proposal, Ranh giới bounded context CP]
status: proposed
---
# 🧭 Ranh giới bounded context và cách chia microservice của CP — Đề xuất để thảo luận

> [!abstract] Tóm tắt
> Tài liệu gom mọi điểm cần quyết định khi chia backend CP (đã chốt là microservices) thành các service. Mỗi đường ranh có các phương án, bằng chứng từ requirement, ưu nhược và một đề xuất. Đề xuất tổng hợp là 6 service nghiệp vụ (identity, search, premium, review, order, notification) cùng API Gateway và Service Discovery. Trạng thái: **đề xuất**, chờ team CP thảo luận và chốt. Riêng chỗ kiểm tra token đã được lead chốt ngày 2026-11-22 (R6, K32).

**Điều hướng:** [[design-rationales/00-index|Design Rationales]] · [[design-rationales/architecture-design-rationales/00-index|Architecture Rationale Index]] · [[design-rationales/architecture-design-rationales/01-cp-architecture-levels-and-stack|Level kiến trúc và stack CP]]

## Mục lục
1. Tiêu chí đánh giá một cách chia
2. Các khối nghiệp vụ của CP
3. Ai cần dữ liệu của ai
4. Các đường ranh cần quyết định
5. Ba cách chia hoàn chỉnh
6. Bốn luồng chính theo cách chia đề xuất
7. Hệ quả cho các phần việc khác
8. Phụ thuộc vào PP và lecturer
9. Bảng chốt cho buổi họp

Mục 2 và mục 3 mô tả bài toán. Mục 4 có các đường ranh cần chốt, mỗi đường ranh có một phương án đề xuất nhưng team có thể chọn khác. Mục 9 gom các đường ranh thành bảng để dùng trong buổi họp.

## 1. Tiêu chí đánh giá một cách chia

| # | Tiêu chí | Căn cứ |
|---|---|---|
| T1 | Mỗi ràng buộc nghiệp vụ kiểm tra được bằng dữ liệu nằm trong một service, trong một transaction | BE-U01 (bounded context), BE-U03 (database riêng cho mỗi service) |
| T2 | Đường nóng (hot path) như search và checkout đi qua ít service nhất, và không phụ thuộc vào service không liên quan | BE-U02 yêu cầu các service giao tiếp với nhau qua Kafka (đề không nói rõ có cấm gọi REST trực tiếp giữa các service hay không), nên mỗi lần hỏi service khác là thêm độ trễ và thêm một chỗ có thể hỏng |
| T3 | Các yêu cầu vận hành đặc thù nằm gọn trong một service: instance dự phòng cho rating, circuit breaker cho login, shard cho account và review | CP SRS mục 3, BE-U08, CP-REG-U03, CP-RATING-U02 |
| T4 | Mỗi phần của API contract có đúng một service sở hữu | TW-S06, mục "Responsibility boundaries" của contract |
| T5 | Có hai service giao tiếp với cả PP lẫn một external system, để vẽ 2 component diagram BE | ARCH-D02 |
| T6 | Năm người, mỗi người sở hữu trọn một phần mà mình giải thích được khi interview | TW-S07, rubric Presentation |
| T7 | Khối lượng M2 vừa sức trong khoảng 5 tuần | Rubric M2 |

## 2. Các khối nghiệp vụ của CP

| Khối | Requirement | Dữ liệu sở hữu | Ràng buộc phải giữ | Giao tiếp với PP | Giao tiếp với hệ ngoài |
|---|---|---|---|---|---|
| Identity | 2.1 đến 2.3, BE-U08 | Account (có shard), mật khẩu, liên kết SSO, role, profile, avatar, refresh token | Email không trùng trong subsystem, kể cả khi hai account nằm ở hai shard khác nhau. Chỉ login được sau khi kích hoạt. Khoá sau 5 lần sai trong 60 giây. Sửa profile làm đổi shard thì phải migrate mà login vẫn chạy | Không có | Email (kích hoạt tài khoản), SSO provider |
| Search | 2.4 | Không có, chỉ có cache danh sách thành phố | Không có | PP-API-01 đến PP-API-05 | Không có |
| Premium | 2.5.1 | Gói Premium, kỳ hạn, giao dịch mua | Chỉ kích hoạt sau khi thanh toán thành công. Hết hạn sau một năm. Gửi email khi hết hạn (chỉ có trong phần Required evidence của CP-SUB-S02, không có trong requirement) | Không trực tiếp, vì Order mới là bên gửi hạng Premium sang PP | Payment gateway (CP chọn PayPal theo K15, chờ PP đồng ý), email |
| Event | 2.5.1 đến 2.5.3 | Event, favorite, các gợi ý nhận từ PP | Chỉ admin quản lý event. Chỉ khách Premium xem được event. Chỉ Premium còn hạn được favorite. Mỗi favorite chỉ có một thông báo (quy tắc của contract, SRS không nói). Thông báo chỉ hiện cho khách Premium còn hạn đã favorite event đó (CP-EVENT-U02); bỏ thông báo khi khách đã gỡ favorite là cách hiểu của contract | PP-API-12, topic `rs.event.favorite` và `rs.event.notification` (CP tạo cả hai) | Không có |
| Review | 2.6 | Review (có shard), bản archive, danh mục preset option | Chỉ tạo được khi PP xác nhận đủ điều kiện. Option phải khớp nhóm sao. Comment tối đa 1.000 từ. Xoá nghĩa là chuyển sang archive | Cung cấp CP-API-01 đến CP-API-03, gọi PP-API-10 | Không có |
| Order | 2.7 | Order, thanh toán booking, các outcome đã xử lý | Số phòng không vượt quá người lớn cộng trẻ em (CP-BOOK-S02). Trả tiền xong mới gửi booking (CP-MONEY-M01). Ba quy tắc sau đến từ contract, SRS không nói: số tiền phải bằng quote, mỗi outcome chỉ xử lý một lần, và PP từ chối thì CP tự hoàn tiền | Gọi PP-API-06 đến PP-API-09, nhận CP-API-04 | Payment gateway, email |
| Notification | Dùng chung | Lịch sử thông báo, hộp thư giữ thông báo cho khách đang offline | Không có ràng buộc nghiệp vụ riêng | Không có | Email provider, WebSocket tới trình duyệt |

Khối Order chính là phần "booking" phía CP. Tài liệu này đề xuất gọi nó là **order-service**, vì contract ghi CP sở hữu order và payment, còn PP sở hữu booking. Nếu cả hai subsystem cùng có một "booking-service" thì diagram và buổi interview rất dễ bị lẫn.

## 3. Ai cần dữ liệu của ai

| # | Service cần | Dữ liệu | Thuộc khối | Lúc nào cần | Đề xuất cách lấy |
|---|---|---|---|---|---|
| N1 | Mọi service và gateway | accountId, role | Identity | Mọi request | Claim trong JWE. Gateway kiểm tra token trước, rồi từng service kiểm tra lại và đọc claim |
| N2 | Order | Họ tên, email, phone, nước của khách (PP-API-07 bắt buộc có) | Identity | Lúc tạo booking | Frontend điền sẵn từ profile, khách xác nhận trong form đặt phòng, Order lưu snapshot vào order. Order không phải gọi Identity |
| N3 | Order | tier, validUntil | Premium | Lúc xin quote và tạo booking | Bản sao trong Order, cập nhật qua event `cp.membership.changed` |
| N4 | Order | Khách đã review provider này chưa | Review | Lúc hiển thị ba nhóm booking (ID CP-BOOK-S02 thứ hai) | Bản sao trong Order, cập nhật qua event `cp.review.created` và `cp.review.archived` |
| N5 | Event, nếu tách khỏi Premium | validUntil | Premium | Lúc xem event, favorite và hiển thị thông báo | Bản sao qua `cp.membership.changed`. Nếu gộp với Premium thì đọc trực tiếp trong database |
| N6 | Review | Tên hiển thị của khách, dùng cho trường `reviewerName` của CP-API-03 | Identity | Lúc tạo review | Tên hiển thị là một trường tùy chọn mới trong profile, được đưa vào claim của JWE (JWE đã mã hoá nên an toàn). Review lưu snapshot lúc tạo. Nếu khách chưa đặt tên thì hiện "Anonymous". Contract 0.2.0 đang mô tả `reviewerName` là "First name and the initial of the last name", nên nếu chốt cách này thì phải sửa mô tả trong `cp-provided/01-ratings-reviews.md` |
| N7 | Notification | Email người nhận và nội dung | Service phát sự kiện | Lúc gửi | Event mang sẵn email và nội dung, nên Notification không phải gọi ai |
| N8 | Event | Danh sách thành phố để admin chọn khi tạo event | PP, qua Search | Lúc tạo event | Frontend lấy từ Search. Premium kiểm tra lại `cityCode` bằng cache PP-API-01 của chính mình |

Hai điểm đáng chú ý:
- N4 là phụ thuộc dễ bỏ sót nhất. Ba nhóm booking (Pending và Active, Not Reviewed, Past) cần biết khách đã review chưa, nên Order phụ thuộc vào Review dù hai khối nhìn qua không liên quan.
- N2 giải quyết luôn mâu thuẫn "form đăng ký không có họ tên" (CP-REG-S01 ghi "using only"). Họ tên được nhập ở form đặt phòng, giống như các trang đặt phòng thật vẫn hỏi tên người lưu trú.

## 4. Các đường ranh cần quyết định

### R1. Premium và Event: một service hay hai

Bằng chứng: SRS gộp hai phần này trong cùng mục 2.5 "Premium membership and regional event benefits". Mọi ràng buộc của Event đều cần trạng thái Premium (CP-EVENT-S01, CP-EVENT-M01, CP-EVENT-U02).

| Phương án | Ưu | Nhược |
|---|---|---|
| **R1-A. Một premium-service gồm cả Event** (đề xuất) | Mọi kiểm tra Premium đọc ngay trong database của service, cùng transaction với việc thêm favorite (T1). Service gọi cả PP (gợi ý event) lẫn payment gateway (mua Premium), nên thỏa ARCH-D02 theo cách đọc chặt (T5). Ít service hơn (T7) | Hai actor khác nhau (khách mua gói, admin quản lý event) nằm chung một service. Nếu service sập vì phần thanh toán thì phần event cũng dừng theo |
| R1-B. Hai service: membership-service và event-service | Tách theo actor, mỗi service nhỏ hơn. Lỗi thanh toán không chạm tới luồng thông báo | Event phải giữ bản sao validUntil (N5), nên khách vừa mua xong có thể phải đợi vài giây mới favorite được. Event chỉ gọi PP, còn Membership chỉ gọi payment gateway, nên không service nào trong hai thỏa ARCH-D02 theo cách đọc chặt |

### R2. Thanh toán: service riêng hay nằm trong service trả tiền

Bằng chứng: CP trả tiền ở hai chỗ, là mua Premium (CP-SUB-S01, có từ Simplex) và thanh toán booking (CP-MONEY-M01, cùng CP-MONEY-U04, là bonus ở M1 và là requirement gốc ở M2). Contract coi thanh toán là bước đầu của saga booking, và khi PP từ chối thì CP tự hoàn tiền. SRS không nói trường hợp đã thu tiền mà PP từ chối booking; quy tắc này là của contract.

| Phương án | Ưu | Nhược |
|---|---|---|
| **R2-A. Thanh toán nằm trong service trả tiền** (đề xuất). Order tự thanh toán booking, Premium tự thanh toán gói. Hai service dùng chung một thư viện client cho payment gateway (thư viện là code, không phải service) | Order và payment của nó được ghi trong cùng một transaction, nên saga chỉ đi ra ngoài khi gọi PP (T1, T2). Cả Order và Premium đều gọi payment gateway và PP, nên có sẵn hai service thỏa ARCH-D02 theo cách đọc chặt (T5) | Hai service cùng giữ credential của payment gateway. Phần xử lý capture và refund nằm ở hai nơi, dù đã dùng chung thư viện |
| R2-B. Một payment-service riêng | Chỉ một chỗ giữ credential và log giao dịch. Dễ đổi gateway. Phần nhạy cảm về bảo mật được tách riêng | Checkout thành saga ba bên: Payment báo `cp.payment.captured`, Order gửi booking sang PP, PP từ chối thì Order báo lại để Payment hoàn tiền. Khách sẽ thấy thêm nhiều trạng thái trung gian. Order và Premium không còn gọi external system nào, nên khó chọn component diagram theo ARCH-D02 |

### R3. Search: service riêng hay nằm trong Order

Bằng chứng: Search không có dữ liệu riêng. Nó chỉ chuyển điều kiện tìm kiếm sang PP rồi trả kết quả (CP-SEARCH-S01 đến S03). Frontend không nên gọi thẳng PP: INT-M03 chỉ cho subsystem partner tin cậy gọi API partner, và contract giữ API key ở phía server. Ở Ultimo, mọi tương tác với PP chạy qua Kafka, trừ PP-API-01 và PP-API-09 là hai API chỉ chạy REST.

| Phương án | Ưu | Nhược |
|---|---|---|
| **R3-A. search-service riêng** (đề xuất) | Search chỉ đọc dữ liệu và, theo giả định của team, được gọi nhiều nhất, nên scale riêng được mà không kéo theo saga thanh toán (T2). Order có sự cố thì khách vẫn tìm phòng được. Đây là chỗ duy nhất dịch mô hình catalogue của PP sang dạng frontend CP cần | Thêm một service phải deploy, dù service này rất mỏng |
| R3-B. Search nằm trong Order | Ít service hơn, và chỉ một chỗ nói chuyện với PP | Order thành service lớn nhất (search, quote, thanh toán, saga, outcome, danh sách booking). Muốn scale search thì phải scale cả Order |

Quote (PP-API-06) đề xuất đặt ở Order, vì quote là giá ràng buộc để thanh toán và hết hạn sau 15 phút. Search chỉ hiển thị giá tham khảo.

### R4. Notification: service riêng hay mỗi service tự gửi

Bằng chứng: có email kích hoạt (CP-REG-S03), email xác nhận booking (CP-MONEY-S01) và email hết hạn Premium (evidence của CP-SUB-S02). Có thông báo real-time khi booking bị huỷ (CP-MONEY-M02 trong mục Medium) và khi có gợi ý event (CP-EVENT-M03, CP-EVENT-U02).

| Phương án | Ưu | Nhược |
|---|---|---|
| **R4-A. notification-service riêng** (đề xuất) | Frontend chỉ mở một kết nối WebSocket. Credential của email provider nằm một chỗ. Các service khác chỉ phát event mà không cần biết cách gửi, nên coupling thấp. Có chỗ giữ thông báo cho khách đang offline | Quy tắc "chỉ hiện khi Premium còn hạn" (CP-EVENT-U02) phải được giữ đúng. Premium tự lọc trước khi phát `cp.notification.requested`, và message mang theo validUntil để Notification bỏ thông báo nếu tới lúc hiển thị mà Premium đã hết hạn |
| R4-B. Mỗi service tự gửi email và tự đẩy WebSocket | Ít service hơn, và service sở hữu quy tắc tự áp dụng quy tắc của mình | Frontend phải mở nhiều WebSocket, hoặc gateway phải gom lại. Credential email bị lặp ở nhiều service |

### R5. Cách các service lấy dữ liệu của nhau

Bằng chứng: BE-U02 yêu cầu các service giao tiếp với nhau qua Kafka. Có ba cách, và mục 3 đã đề xuất cách cụ thể cho từng loại dữ liệu.

| Cách | Dùng khi | Ưu | Nhược |
|---|---|---|---|
| Claim trong JWE | Dữ liệu nhỏ, cần ở mọi request và ít thay đổi (accountId, role, tên hiển thị) | Không thêm bước nào | Chỉ cập nhật khi token được cấp lại, nên access token phải ngắn hạn (CP-LOGIN-U02) |
| Bản sao cập nhật qua event Kafka | Dữ liệu cần trên đường nóng, hoặc khi đọc danh sách (validUntil, đã review chưa) | Không phụ thuộc vào việc service nguồn đang chạy, không thêm độ trễ | Trễ vài giây. Phải viết code đồng bộ và nạp dữ liệu ban đầu. Dữ liệu cá nhân bị chép sang nơi khác thì phải ghi vào mục data minimisation |
| Kafka request/reply lúc cần | Dữ liệu phải mới tuyệt đối và ít khi cần | Luôn đúng, không phải chép dữ liệu | Thêm một vòng Kafka (contract đặt timeout 10 giây; INT-U03 bắt gửi lại khi lỗi). Service gọi sẽ hỏng khi service nguồn hỏng |

Đề xuất: không dùng request/reply giữa các service của CP. Request/reply chỉ dùng cho tương tác với PP, như contract đã định.

### R6. Phạm vi của Identity

Đề xuất giữ đăng ký, login, token, profile, avatar và tài khoản admin trong **một** identity-service. Lý do là login và profile dùng chung aggregate Account đã được shard. Khi sửa profile làm account đổi shard (CP-PROFILE-U02), bảng định tuyến từ email và phone sang shard phải được cập nhật cùng lúc, nếu không login sẽ hỏng. Nếu tách thành hai service thì ràng buộc này bị chia ra hai nơi.

Hai điểm đi kèm, trong đó điểm đầu đã chốt:
- **Nơi kiểm tra token, lead chốt ngày 2026-11-22 (O2 của [[c4-rules/01-c4-modeling-rules|C4 Modeling Rules]], K32):** gateway kiểm tra trước, rồi Security Filter của từng service kiểm tra lại JWE và revocation trong Redis riêng (CP-LOGIN-M04), theo convention của thầy. Phương án không chọn là chỉ kiểm tra ở gateway: chỉ một chỗ giữ khoá giải mã, nhưng service sẽ tin mọi request tới được nó. Cái giá của phương án đã chốt là nhiều service cùng phải giải mã được token và mỗi request thêm một lần kiểm tra. Revocation áp cho mọi account, theo điểm A3 trong [[sandbox/planning/plan-milestone-1/01-m1-requirements-review|note rà soát]].
- Tài khoản admin được seed sẵn với role ADMIN, không có form đăng ký admin.

### R7. Ai sở hữu phần giao tiếp với PP

| Phương án | Ưu | Nhược |
|---|---|---|
| **R7-A. Service sở hữu dữ liệu tự nói chuyện với PP** (đề xuất). Review trả lời CP-API-01 đến CP-API-03, Order nhận CP-API-04 và gọi PP về booking, Premium gửi favorite và nhận gợi ý, Search gọi các API catalogue | Không có bước trung gian. Mỗi phần contract có đúng một chủ (T4). Yêu cầu instance dự phòng cho rating chỉ cần áp cho review-service | Cấu hình Kafka cho partner (user SASL, ACL) nằm rải ở nhiều service |
| R7-B. Một partner-adapter-service lo mọi giao tiếp với PP | Một chỗ duy nhất lo xác thực, retry và version của contract | Thêm một bước, và adapter thành điểm hỏng chung cho mọi luồng với PP. Yêu cầu instance dự phòng cho rating khi đó phải áp lên adapter |

Với REST ở Simplex và Medium, gateway nhận request của PP tại `{CP_GATEWAY_URL}/api/v1/partner` rồi chuyển tới service sở hữu; từ Medium, gateway kiểm tra API key (INT-M03). Ở Ultimo, request Kafka của PP đi thẳng vào topic của service sở hữu, không qua gateway.

## 5. Ba cách chia hoàn chỉnh

| | A. 6 service (đề xuất) | B. 4 service | C. 8 service |
|---|---|---|---|
| Lựa chọn ở các đường ranh | R1-A, R2-A, R3-A, R4-A | R1-A, R2-A, R3-B, R4-B | R1-B, R2-B, R3-A, R4-A |
| Service nghiệp vụ | identity, search, premium, review, order, notification | identity, order (gồm cả search), premium, review | identity, search, membership, event, review, order, payment, notification |
| Service giao tiếp với cả PP lẫn hệ ngoài (ARCH-D02) | order, premium | order, premium | Không có, nếu đọc ARCH-D02 theo nghĩa chặt |
| Các service mà checkout đi qua | search, order, notification | order | search, order, payment, notification |
| Chia cho 5 người | Mỗi người một service, riêng search và notification giao chung cho một người | Bốn service cho năm người, khó chia đều | Có người phải ôm hai service |
| Khối lượng M2 | Vừa | Nhẹ nhất | Nặng nhất |

Cả ba cách đều có thêm API Gateway (Spring Cloud Gateway lo định tuyến, rate limit theo BE-U04 và circuit breaker cho login theo BE-U08) và Service Discovery (Eureka có credentials theo BE-U06). Review chạy ít nhất 2 instance. Identity cũng nên chạy 2 instance, để circuit breaker có chỗ chuyển request sang khi một instance hỏng.

```mermaid
flowchart LR
  subgraph CP["CP backend, cách chia A"]
    ID["identity-service"]
    SE["search-service"]
    PR["premium-service"]
    RV["review-service x2"]
    OR["order-service"]
    NT["notification-service"]
  end
  PP["Provider Portal"]
  PAY["Payment gateway sandbox"]
  MAIL["Email provider"]
  SSO["SSO provider"]
  SE -- "tìm provider và phòng" --> PP
  OR -- "quote, tạo và huỷ booking" --> PP
  PP -- "outcome của booking" --> OR
  PR -- "favorite event" --> PP
  PP -- "gợi ý event" --> PR
  PP -- "hỏi thống kê rating" --> RV
  RV -- "hỏi điều kiện review" --> PP
  OR -- "thanh toán booking" --> PAY
  PR -- "mua Premium" --> PAY
  ID -- "login SSO" --> SSO
  NT -- "gửi email" --> MAIL
  PR -- "cp.membership.changed" --> OR
  RV -- "cp.review.created, cp.review.archived" --> OR
  OR -- "cp.order.confirmed, cp.order.cancelled" --> NT
  PR -- "cp.notification.requested" --> NT
  ID -- "yêu cầu gửi email kích hoạt" --> NT
```

Mọi mũi tên giữa các service của CP là event đi qua Kafka. Mũi tên với PP là REST ở Simplex và Medium, và là Kafka ở Ultimo. Frontend gọi mọi service qua API Gateway; sơ đồ bỏ gateway đi cho đỡ rối.

## 6. Bốn luồng chính theo cách chia A

**Checkout và booking**
1. Frontend lấy chi tiết phòng từ search-service, và search-service hỏi PP.
2. Frontend xin quote từ order-service. Order đọc validUntil của khách trong bản sao của mình, rồi gửi QuoteRequest sang PP.
3. Khách nhập thông tin người ở (đã được điền sẵn từ profile) và thanh toán. Ở Ultimo mọi booking có trả tiền dùng escrow (CP-MONEY-U04, K47): Order tạo giao dịch trên payment gateway, khách duyệt, rồi Order authorize và capture vào tài khoản platform giữ tiền. Lễ tân duyệt thì tiền vẫn giữ; PP release vào ngày check-in (K48). Luồng capture thẳng cho provider ở Medium vẫn nằm trong contract, nhưng Squad 9 không dùng.
4. Order ghi order, payment và message outbox trong một transaction, rồi gửi BookingRequest sang PP với idempotency key là `orderId`. Theo contract, request mang thêm `payment.capturedAt` (R-02), nên Order lưu thời điểm capture cùng payment. `payment.payoutReceiver` (R-01) chỉ dùng ở Medium, nên Squad 9 không gửi.
5. Nếu PP từ chối (`NOT_ENOUGH_ROOMS`, hoặc `QUOTE_EXPIRED` khi tiền được capture sau `expiresAt`), Order tự hoàn khoản tiền vừa thu và đánh dấu order thất bại.
6. Khi outcome của PP tới, Order cập nhật order rồi phát `cp.order.confirmed` hoặc `cp.order.cancelled`. Notification gửi email xác nhận, hoặc đẩy thông báo huỷ real-time.

Identity không nằm trên đường này. Khách được xác thực bằng token, còn thông tin liên lạc đi theo form đặt phòng.

**Favorite event và thông báo**
1. Khách Premium favorite một event. premium-service kiểm tra validUntil ngay trong database của mình.
2. Premium gửi EventFavorite sang PP (REST ở Medium, Kafka ở Ultimo).
3. PP trả EventSuggestion, hoặc ngay lập tức, hoặc vào mốc 60 ngày trước event (WebSocket ở Medium, Kafka ở Ultimo). Mốc 60 ngày là CP-EVENT-U03, bonus ở M1 và requirement gốc ở M2; cách tính 60 ngày nằm ở điểm B10 trong note rà soát.
4. Premium kiểm tra favorite vẫn còn và Premium vẫn còn hạn, lưu gợi ý, rồi phát `cp.notification.requested`.
5. Notification đẩy thông báo qua WebSocket. Nếu khách đang offline, thông báo nằm trong hộp thư cho tới khi khách kết nối lại, và bị bỏ đi nếu lúc đó Premium đã hết hạn.

**Review và thống kê**
1. Khách gửi review. review-service hỏi PP xem khách có đủ điều kiện không (PP-API-10).
2. Review lưu vào shard của provider đó (nếu chốt shard key là `providerId`), rồi phát `cp.review.created` để Order biết booking nào đã được review.
3. Khi PP hỏi thống kê qua Kafka, một trong ít nhất hai instance của Review trả lời, và chỉ đọc shard của provider được hỏi.

**Mua Premium**
1. premium-service tạo giao dịch trên payment gateway. Khách duyệt, rồi Premium capture tiền và kích hoạt gói trong cùng một transaction, sau đó phát `cp.membership.changed`.
2. Một job chạy hằng ngày kết thúc các gói đã hết hạn, phát `cp.membership.changed` cho Order và `cp.notification.requested` để Notification gửi email.

## 7. Hệ quả cho các phần việc khác

| Phần việc | Theo cách chia A |
|---|---|
| Data model | Mỗi service một schema PostgreSQL. Identity và Review có shard. Order giữ snapshot thông tin khách, provider và phòng tại lúc đặt, cùng hai bản sao: validUntil và danh sách provider khách đã review |
| Container diagram BE | 6 service, API Gateway, Service Discovery, Redis (có một instance riêng cho revocation), Kafka thể hiện bằng topic trên mũi tên chứ không thành hộp, database của từng service và các shard. Ngoài boundary là PP, payment gateway, email provider và SSO provider |
| Component diagram BE | order-service và premium-service |
| API contract | Ghi rõ service nào của CP sở hữu từng API: CP-API-01 đến CP-API-03 thuộc review-service, CP-API-04 thuộc order-service, CP-API-05 thuộc premium-service |
| Chia việc | Năm người sở hữu identity, premium, review, order, và cặp search với notification. Gateway, Discovery và Kafka cần một người phụ trách hạ tầng, có thể là lead |
| Quyết định tiếp theo | Shard key của account (đề xuất country of residence, lý do ở điểm B8 trong note rà soát) và của review (đề xuất `providerId`, vì CP-RATING-U02 và mục R-10 trong review của PP) |

## 8. Phụ thuộc vào PP và lecturer

Mô tả đầy đủ của từng điểm nằm ở [[sandbox/planning/plan-milestone-1/01-m1-requirements-review|note rà soát]] và [[sandbox/handoffs/handoffs-milestone-1/01-cp-architecture-levels-handoff|handoff]]. Bảng dưới đây chỉ ghi phần ảnh hưởng tới ranh giới service.

| # | Điểm | Ảnh hưởng tới ranh giới |
|---|---|---|
| E1 | Level tích hợp: CP đã chốt Kafka cho mọi tương tác, trừ hai API chỉ chạy REST (K17), chờ PP xác nhận | Quyết định service nào chạy Kafka consumer cho partner |
| E2 | Escrow là bonus ở M1 và requirement gốc ở M2 (A5, K29) | order-service thiết kế escrow ở M1 (K12), và ở Ultimo mọi booking có trả tiền dùng escrow (K47). Release vào ngày check-in và refund khi huỷ thuộc PP, đã có trong data model D04 của PP; PP nhận thời điểm release ngày 24/11 (K48) |
| E3 | PMS và BE-U09 (B14) | Đã trả lời ngày 23/11: CP phải nối PMS. Không thêm service mới: search-service gửi yêu cầu tìm phòng của squad đối tác tới PMS, order-service đặt phòng qua PMS bằng cùng saga và các component `partner/` (K36). Từ 25/11, review-service cũng trả lời PMS về rating summary và review, cùng cách nó trả lời PP (K57) |
| E4 | Tài khoản nhận tiền của provider (B15) | Không còn ảnh hưởng: ở Ultimo tiền vào tài khoản platform, PP giữ tài khoản nhận tiền của provider và tự release (K47), nên thư viện client của payment gateway mà Order và Premium dùng chung không cần dữ liệu này |

## 9. Bảng chốt cho buổi họp

Bàn theo thứ tự từ trên xuống. Sau buổi họp, ghi kết quả vào biên bản họp và cột Kết quả, đổi `status` của note này sang `accepted`, rồi cập nhật dòng P1 trong [[design-rationales/architecture-design-rationales/01-cp-architecture-levels-and-stack|rationale level kiến trúc]].

| # | Điểm cần chốt | Đề xuất | Kết quả |
|---|---|---|---|
| R1 | Premium và Event gộp hay tách | Gộp thành premium-service (R1-A) | Chờ họp |
| R2 | Thanh toán tách riêng hay nằm trong service trả tiền | Nằm trong service trả tiền (R2-A) | Chờ họp |
| R3 | Search riêng hay gộp vào Order | search-service riêng (R3-A) | Chờ họp |
| R4 | Có notification-service riêng không | Có (R4-A) | Chờ họp |
| R5 | Cách lấy dữ liệu cho N1 đến N8 | Theo cột "Đề xuất cách lấy" ở mục 3; không dùng request/reply giữa các service của CP | Chờ họp |
| R6 | Phạm vi của Identity và chỗ kiểm tra token | Một identity-service; gateway và từng service đều kiểm tra token | Token đã chốt 22/11 (K32). Phạm vi Identity chờ họp |
| R7 | Ai sở hữu phần giao tiếp với PP | Service sở hữu dữ liệu tự nói chuyện với PP (R7-A) | Chờ họp |
| | Cách chia cuối cùng và người sở hữu từng service | Cách chia A ở mục 5 | Chờ họp |

## 🔗 Liên kết kiến thức
- [[design-rationales/architecture-design-rationales/01-cp-architecture-levels-and-stack|Level kiến trúc và stack CP]]
- [[assignment-requirements/milestone-1/01-milestone-1-overview|Milestone 1 Overview and Rubric]]
- [[knowledge/w8/02-data-management/02-database-per-service|Database per service]]
- [[knowledge/w8/03-saga/01-saga-overview|Saga]]
- [[knowledge/w7/04-message-oriented-communication/02-message-brokers-and-pub-sub|Message broker và pub/sub]]
- [[sandbox/planning/plan-milestone-1/01-m1-requirements-review|Rà soát requirements M1]]
- [[sandbox/handoffs/handoffs-milestone-1/01-cp-architecture-levels-handoff|Handoff: kiến trúc CP và việc tiếp theo]]
