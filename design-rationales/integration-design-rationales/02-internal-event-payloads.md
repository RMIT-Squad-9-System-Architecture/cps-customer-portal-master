---
tags: [design-rationale, integration, kafka, premium-service, milestone-1, pps]
aliases: [Payload of cp.membership.changed, Internal Event Payloads]
status: accepted
---
# 📨 Payload của `cp.membership.changed` — Design Rationale

> [!abstract] Tóm tắt
> Ngày 2026-11-27, sau khi T02 (order-service data model, PR #100) merge, chốt payload của `cp.membership.changed`: thêm `reason` và `changedAt` vào ba trường `customerId`, `tier`, `validUntil` mà T09 đã cố định. `changedAt` là thời điểm commit của dòng `membership`, lấy từ đồng hồ database, để order-service bỏ event cũ khi ghi `membership_replica.source_changed_at`. Lead nêu điểm này ở review #100 (mục 6) và T02 đang mở open point 2 chờ owner của T09/T10. Note ghi lý do, bốn lựa chọn thay thế, cái giá và điều kiện xem lại.

**Điều hướng:** [[design-rationales/00-index|Design Rationales]] · [[design-rationales/integration-design-rationales/00-index|Integration Rationale Index]] · [[technical-documents/sdd/05-premium-service-data-model|T09 Premium Service Data Model]] · [[technical-documents/sdd/09-order-service-data-model|T02 Order Service Data Model]]

## Mục lục
1. Bối cảnh
2. Quyết định và trạng thái phê duyệt
3. Vì sao `changedAt` là thời điểm commit
4. Lựa chọn thay thế
5. Cái giá và cách giảm
6. Tác động và điều kiện xem lại

## 1. Bối cảnh

| Hạng mục | Nội dung |
|---|---|
| Nguồn yêu cầu | N3 trong [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal\|bounded-context proposal]]: order-service giữ bản sao `tier` và `validUntil` của Premium để tính giảm giá lúc xin quote. CP SRS 2.5 (Premium) và 2.7 (Booking) |
| Topic | `cp.membership.changed`, key `customerId` (K52) |
| Consumer | order-service, bảng `membership_replica` và cột `source_changed_at` (T02, mục 2.6) |
| Người nêu vấn đề | Lead (Lam) ở review #100 mục 6 ngày 2026-11-27: `cp.membership.changed` đã merge chỉ có `customerId`, `tier`, `validUntil`, nên cần thêm `changedAt` vào T10 |
| Tài liệu bị ảnh hưởng | [[technical-documents/sdd/05-premium-service-data-model\|T09]] mục 4 và [[technical-documents/sdd/06-premium-service-container\|T10]] mục 6, mục 10 |
| Quyết định liên quan | K51 (outbox), K52 (tên topic), K54 (consumer tạo topic, 3 partition), K45 và K46 (quy ước data model) |

T09 đã cố định ba trường của event. T02 cần thêm một mốc để biết một event có cũ hơn bản sao đang giữ hay không, vì bản sao này quyết định số tiền giảm giá của một quote: một dòng `PREMIUM` cũ làm quote tính giảm giá cho khách đã hết hạn, còn một dòng `STANDARD` cũ làm khách còn hạn bị tính giá đầy đủ.

## 2. Quyết định và trạng thái phê duyệt

**Quyết định.** Payload của `cp.membership.changed` gồm năm trường dưới đây. Key `customerId` vẫn là đề xuất của premium-service, vì contract 1.0.0 không cố định key của topic nội bộ.

| Trường | Ý nghĩa | Nguồn | Trạng thái |
|---|---|---|---|
| `customerId` | Khoá của event và của bản sao | `membership.customer_id` | Cố định ở T09 |
| `tier` | `STANDARD` hoặc `PREMIUM` | `membership.tier` | Cố định ở T09 |
| `validUntil` | Ngày cuối còn Premium; null khi Standard | `membership.valid_until` | Cố định ở T09 |
| `reason` | `PURCHASED` hoặc `EXPIRED` | Luồng mua Premium hoặc job hết hạn hằng ngày | Chốt trong note này |
| `changedAt` | Thời điểm commit của dòng `membership` | `membership.updated_at` | Chốt trong note này |

| Bên | Trạng thái ngày 2026-11-27 |
|---|---|
| Owner T09 và T10 (Bach) | Đã chốt; T09 mục 4 và T10 mục 6 ghi đúng payload này |
| Owner T02 (Dat) | Cần đóng open point 2 của T02 và ghi kết quả vào phần cross-check ở Staging (DoD 9 của #3) |
| Lead (Lam) | Là người yêu cầu ở review #100 mục 6 |
| notification-service (T25) | Không bị ảnh hưởng: `cp.notification.requested` vẫn là proposal riêng ở T10 mục 10 |

## 3. Vì sao `changedAt` là thời điểm commit

Kafka chỉ đảm bảo thứ tự trong một partition. Vì key là `customerId`, mọi event của một khách đi vào cùng một partition, nên thứ tự bình thường đã đúng. Ba tình huống vẫn phá được thứ tự đó:

- consumer reset offset và đọc lại một record cũ;
- outbox gửi lại một message đã ghi trước đó (K51), hoặc producer retry sau timeout;
- một consumer group mới xử lý lại toàn bộ topic.

Trong cả ba, consumer không có gì để so sánh và sẽ ghi đè bản sao bằng dữ liệu cũ. `changedAt` cho nó một mốc: nếu `changedAt` của event nhỏ hơn hoặc bằng `source_changed_at` đang giữ thì bỏ event.

Mốc này phải lấy từ đồng hồ database tại thời điểm commit, không lấy `Instant.now()` ở tầng ứng dụng: hai instance premium-service có thể lệch giờ, còn `updated_at` do một nguồn thời gian duy nhất sinh ra. Event được ghi vào `outbox_message` trong cùng transaction với dòng `membership` (K51), nên `changedAt` luôn khớp đúng dòng đã ghi.

## 4. Lựa chọn thay thế

| Lựa chọn | Vì sao không chọn |
|---|---|
| Chỉ dựa vào thứ tự Kafka, không thêm trường | Đơn giản nhất và đúng trong luồng bình thường, nhưng không phát hiện được replay hay retry. T02 đã viết `source_changed_at`, nên bỏ trường này phải sửa cả bảng bên kia và mất khả năng kiểm chứng |
| Số version tăng dần, đúng tên `source_version` của quy ước (mục 7 của [[technical-documents/sdd/04-data-model-conventions\|04-data-model-conventions]]) | Chính xác hơn khi hai lần ghi trùng một microsecond, nhưng `membership` không có cột version; phải thêm cột và tăng nó trong mọi câu update, kể cả job hết hạn. Đổi lại chỉ để xử lý một trường hợp gần như không xảy ra (mục 5) |
| Không giữ bản sao, gọi đồng bộ premium-service lúc xin quote | Thêm một phụ thuộc runtime vào đường quote: premium-service chậm hoặc chết thì không xin được quote. Mất luôn snapshot `membership_tier` và `membership_valid_until` mà `quote_snapshot` đang lưu để giải trình giá |
| Bỏ event theo tuổi, ví dụ cũ hơn 60 giây | Con số đoán, không đúng bản chất: một event cũ vẫn có thể đến sau một event mới trong vài giây, và một event đến muộn 10 phút vẫn có thể là bản mới nhất |

Chọn thêm `changedAt` trên nền thứ tự Kafka: rẻ, không thêm phụ thuộc, và giữ được quy tắc "lần ghi mới nhất theo thời gian của nguồn thắng".

## 5. Cái giá và cách giảm

- **Một trường thêm vào payload nội bộ.** Contract 1.0.0 không cố định payload của topic nội bộ, nên không phải sửa contract; consumer cũ bỏ qua trường lạ.
- **Trùng mốc thời gian.** Vì so sánh dùng `<=`, hai lần ghi cùng một mốc thì lần sau bị bỏ. `membership` có một dòng cho mỗi khách và mỗi transaction chỉ ghi dòng đó một lần, nên trùng mốc gần như không xảy ra. Nếu sau này có nhiều writer cho cùng một khách, chuyển sang số version (mục 6).
- **Lệch tên cột với quy ước.** Quy ước đặt `source_version` cho bảng `_replica`; T02 đặt `source_changed_at` vì nguồn không có số version. Note này không đổi tên cột của T02. Nếu squad muốn theo đúng tên quy ước thì đổi cột thành `source_version` kiểu `TIMESTAMPTZ`, việc đó thuộc T02.

## 6. Tác động và điều kiện xem lại

| Quality attribute | Tác động |
|---|---|
| Consistency | Bản sao hội tụ về đúng lần ghi mới nhất của nguồn, kể cả khi event đến sai thứ tự hoặc bị gửi lại |
| Availability | Không thêm lời gọi đồng bộ vào đường quote; premium-service chết vẫn xin được quote bằng bản sao đang có |
| Modifiability | Thêm trường vào một topic nội bộ, không ảnh hưởng topic dùng chung với PP |

**Cách kiểm chứng.** Gửi ba event cho cùng một khách: `PURCHASED` ở `t1`, `EXPIRED` ở `t2` với `t2 > t1`, rồi gửi lại `PURCHASED` ở `t1`. Bản sao phải giữ `EXPIRED`, và `source_changed_at` phải bằng `t2`.

**Xem lại khi:**
- premium-service có nhiều writer cho cùng một khách trong một transaction, hoặc ghi nhiều dòng membership cho một khách;
- bản sao không còn chỉ phản ánh bảng `membership`, ví dụ thêm dữ liệu khác của Premium;
- squad chốt đổi tên cột bản sao thành `source_version` theo quy ước.

## 🔗 Liên kết kiến thức
- [[technical-documents/sdd/05-premium-service-data-model|T09 Premium Service Data Model]]
- [[technical-documents/sdd/06-premium-service-container|T10 Premium Service Container]]
- [[technical-documents/sdd/09-order-service-data-model|T02 Order Service Data Model]]
- [[technical-documents/sdd/04-data-model-conventions|Data Model Conventions]]
- [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|Bounded-context proposal]]
- [[design-rationales/01-decisions-log|Decisions Log]]
