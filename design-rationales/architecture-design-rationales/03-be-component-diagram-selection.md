---
tags: [design-rationale, architecture, c4, milestone-1, pps]
aliases: [BE Component Diagram Selection, Chọn service cho component diagram backend]
status: accepted
---
# 🧩 Chọn order-service và premium-service cho hai component diagram backend — Design Rationale

> [!abstract] Tóm tắt
> ARCH-D02 bắt nộp đúng hai component diagram backend, mỗi diagram cho một service vừa giao tiếp với PP vừa giao tiếp với một external system. Ngày 2026-11-22, lead kỹ thuật CP chọn order-service và premium-service, vì đây là cặp duy nhất trong cách chia A đúng với mọi cách đọc của ARCH-D02, nên không cần hỏi thầy. Quyết định còn hiệu lực khi cách chia service giữ R1-A và R2-A; cần team xác nhận cùng cách chia ở kickoff.

**Điều hướng:** [[design-rationales/00-index|Design Rationales]] · [[design-rationales/architecture-design-rationales/00-index|Architecture Rationale Index]] · [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|Đề xuất bounded context]]

## Mục lục
1. Requirement và các cách đọc
2. Quyết định và trạng thái
3. Bằng chứng cho từng service
4. Kiểm tra theo từng cách đọc
5. Các cặp khác đã cân nhắc
6. Điều kiện phải xem lại
7. Lợi ích, cái giá và cách giảm
8. Tác động

## 1. Requirement và các cách đọc

> **ARCH-D02** (Common trang 4): Submit exactly two backend component diagrams. Select two modules, microservices, or N-Tier layers whose internal components communicate with each other AND interact with the partner subsystem AND an external system. Show relevant paths and receiving elements.
>
> **ARCH-D04** (Common trang 4): Keep abstraction levels consistent. For component diagrams, detail internal structures of a selected component. Show other containers, the partner subsystem, and external systems as abstract containers with no internal architecture.

Câu ARCH-D02 có hai chỗ đọc được hai cách:

| Chỗ | Cách đọc chặt | Cách đọc lỏng |
|---|---|---|
| "interact with the partner subsystem AND an external system" | Từng service được chọn phải tự giao tiếp với cả PP lẫn một external system | Hai service cộng lại có PP và có external system là đủ |
| "whose internal components communicate with each other" | Hai service được chọn phải giao tiếp với nhau | Các component bên trong mỗi service gọi nhau |

Đây là điểm B1 trong [[sandbox/planning/plan-milestone-1/01-m1-requirements-review|note rà soát]]. External system của CP gồm payment gateway (PayPal, theo K15), email provider và SSO provider. PP là partner subsystem, không phải external system.

## 2. Quyết định và trạng thái

**Quyết định.** Hai component diagram backend của CP vẽ order-service và premium-service.

| Hạng mục | Nội dung |
|---|---|
| Người chốt | Lam Dao Duc (ddl0620), lead kỹ thuật CP |
| Ngày | 2026-11-22 |
| Trạng thái | Đã chốt, phụ thuộc cách chia service. Team xác nhận cùng R1 đến R7 ở kickoff |
| Có hỏi thầy không | Không, vì cặp này đúng với mọi cách đọc (K06 trong [[design-rationales/01-decisions-log\|Decisions Log]]) |

## 3. Bằng chứng cho từng service

Theo cách chia A ở mục 5 của [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|đề xuất bounded context]], với R1-A (Event nằm trong premium-service) và R2-A (thanh toán nằm trong service trả tiền).

**order-service**

| Giao tiếp với | Nội dung | Nguồn |
|---|---|---|
| PP | Xin quote (PP-API-06), tạo booking (PP-API-07), huỷ booking (PP-API-08), xem trạng thái (PP-API-09). Ở Ultimo chạy qua các topic `rs.booking.quote.*`, `rs.booking.create.*` và `rs.booking.cancel.*` | Contract 0.2.0, CP-MONEY-U01 đến U03 |
| PP | Nhận outcome của booking (CP-API-04, topic `rs.booking.outcome`) | Contract 0.2.0 |
| External system | PayPal: authorize và capture tiền booking vào tài khoản platform theo escrow (CP-MONEY-U04, bonus ở M1 và requirement gốc ở M2; ở Ultimo mọi booking có trả tiền dùng escrow), và refund khi PP từ chối booking | K15, K12, K29, K47 |
| Service khác của CP | Nhận `cp.membership.changed` từ premium-service, nhận `cp.review.created` và `cp.review.archived` từ review-service, phát `cp.order.confirmed` và `cp.order.cancelled` cho notification-service | Đề xuất bounded context mục 3 và mục 5; tên topic theo K52 |

**premium-service**

| Giao tiếp với | Nội dung | Nguồn |
|---|---|---|
| PP | Gửi favorite của event (PP-API-12, topic `rs.event.favorite` ở Ultimo) và nhận gợi ý (topic `rs.event.notification`) | CP-EVENT-U01, CP-EVENT-U02, contract 0.2.0 |
| PP | Kiểm tra `cityCode` của event bằng cache PP-API-01 | Đề xuất bounded context, dòng N8 |
| External system | PayPal: mua gói Premium | CP-SUB-S01, K15 |
| Service khác của CP | Phát `cp.membership.changed` cho order-service và `cp.notification.requested` cho notification-service | Đề xuất bounded context mục 3 và mục 5; tên topic theo K52 |

Phác thảo component bên trong, để cho thấy các component gọi nhau. Owner chốt khi vẽ, theo check L1 và template mục 2.2 của [[c4-rules/02-c4-level-rules|C4 Level Rules]]. Security Filter kiểm tra lại token (K32).

| Service | Component dự kiến |
|---|---|
| order-service | Security Filter và Dispatcher, API cho checkout và danh sách booking, service xử lý quote và order, PayPal client, bộ điều phối saga booking, outbox relay, Kafka requester gửi request sang PP, listener nhận outcome, listener cập nhật bản sao membership và review, repository |
| premium-service | Security Filter và Dispatcher, API mua gói, API quản lý event cho admin, service xử lý gói, service xử lý favorite, PayPal client, Kafka producer gửi favorite, listener nhận gợi ý từ PP, job kết thúc gói hết hạn, repository |

## 4. Kiểm tra theo từng cách đọc

| Cách đọc | order-service | premium-service | Kết quả |
|---|---|---|---|
| Từng service giao tiếp với PP và một external system | Có PP và PayPal | Có PP và PayPal | Đạt |
| Hai service cộng lại có PP và external system | Có | Có | Đạt |
| Hai service được chọn giao tiếp với nhau | premium-service phát `cp.membership.changed`, order-service nhận | | Đạt |
| Các component bên trong mỗi service gọi nhau | Có nhiều component gọi nhau, ví dụ service gọi PayPal client rồi gọi Kafka requester | Có, ví dụ service xử lý favorite gọi Kafka producer | Đạt |

## 5. Các cặp khác đã cân nhắc

Trong cách chia A, chỉ order-service và premium-service tự giao tiếp được với cả PP lẫn một external system:

| Service | Giao tiếp với PP | Giao tiếp với external system | Dùng được theo cách đọc chặt |
|---|---|---|---|
| identity-service | Không | SSO provider | Không |
| search-service | PP-API-01 đến PP-API-05 | Không | Không |
| review-service | CP-API-01 đến CP-API-03, PP-API-10 | Không | Không |
| notification-service | Không | Email provider | Không |
| order-service | Có | PayPal | Có |
| premium-service | Có | PayPal | Có |

Theo cách đọc lỏng còn nhiều cặp khác dùng được, ví dụ review-service cùng identity-service. Nhưng các cặp đó sẽ mất điểm nếu thầy đọc chặt, nên không chọn.

## 6. Điều kiện phải xem lại

| Thay đổi ở kickoff | Hệ quả | Việc phải làm |
|---|---|---|
| Chọn R1-B (tách membership-service và event-service) | membership-service chỉ có PayPal, event-service chỉ có PP. Phía Premium không còn service nào đạt cách đọc chặt | Hỏi thầy cách đọc ARCH-D02 |
| Chọn R2-B (payment-service riêng) | order-service và premium-service mất PayPal. payment-service có PayPal nhưng không có PP | Hỏi thầy cách đọc ARCH-D02 |
| Chọn cách chia C (cả R1-B lẫn R2-B) | Không còn cặp nào đạt cách đọc chặt | Hỏi thầy cách đọc ARCH-D02 |
| Chọn cách chia B (gộp search vào order, bỏ notification-service) | Cả hai service vẫn đạt | Không cần làm gì |
| Thầy trả lời thread 5 của Project Discussion rằng phải làm cả luồng Medium (K47) | order-service gọi PayPal ở cả luồng escrow lẫn luồng capture thẳng cho provider | Không cần đổi cặp diagram |

## 7. Lợi ích, cái giá và cách giảm

**Lợi ích**
- Hai diagram nằm đúng trên hai luồng phức tạp nhất của CP: checkout với saga booking qua PP và PayPal, và Premium với thông báo event. Mỗi diagram vì thế cho thấy nhiều requirement nhất, giúp phần Feature Support Explanation khi interview.
- Phần bonus đã chốt thiết kế (escrow ở order-service, mốc thông báo hai tháng ở premium-service) nằm sẵn trong hai diagram này.

**Cái giá và cách giảm**

| Cái giá | Cách giảm |
|---|---|
| Hai diagram có nhiều component, dễ rối | Hàng xóm là hộp trừu tượng, không có bên trong (ARCH-D04), và chỉ vẽ hàng xóm nối trực tiếp với service trên T27, không vẽ Service Discovery. Từ ngày 01/12, K92 thay cách giảm cũ là chỉ vẽ đường tới PP, PayPal và event giữa hai service, vì ARCH-D02 bắt vẽ cả "receiving elements". Kafka theo quy ước của thầy: không vẽ hộp broker, mũi tên ghi tên topic |
| Owner của order-service và premium-service gánh thêm việc vẽ diagram | Các owner khác nhận hai component diagram frontend (ARCH-D03) hoặc container diagram |

## 8. Tác động

Quyết định này không đổi thiết kế hệ thống, chỉ chọn phần nào được vẽ chi tiết ở mức component. Ảnh hưởng tới tài liệu:

| Tài liệu | Ảnh hưởng |
|---|---|
| `technical-documents/c4/` | Hai component diagram backend là order-service và premium-service |
| Report M1 | Mục giải thích lựa chọn diagram trích bảng ở mục 4 và mục 5 |
| Đề xuất bounded context mục 7 | Đã ghi "Component diagram BE: order-service và premium-service"; rationale này là lý do chi tiết |

## 🔗 Liên kết kiến thức
- [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|Đề xuất bounded context CP]]
- [[design-rationales/01-decisions-log|Decisions Log]]
- [[sandbox/planning/plan-milestone-1/01-m1-requirements-review|Rà soát requirements M1]]
- [[design-rationales/integration-design-rationales/01-cp-pp-integration-and-payment-positions|Rationale: lập trường tích hợp và thanh toán của CP]]
