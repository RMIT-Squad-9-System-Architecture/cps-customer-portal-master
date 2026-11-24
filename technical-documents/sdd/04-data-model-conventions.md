---
tags: [sdd, data-model, erd, conventions, pps]
aliases: [Data Model Conventions, ERD Conventions, Quy ước vẽ data model]
---
# 📐 Quy ước vẽ data model của Squad 9

> [!abstract] Tóm tắt
> Quy ước bắt buộc cho mọi data model của Customer Portal: data model của từng service (T02, T09, T15, T25, T34), data model chung của CP (T36) và data model của squad (T05). CP nhận toàn bộ bộ quy ước ERD HO-M1-03 mà team PP đề xuất ngày 2026-11-24 (K45), để hai team vẽ cùng một ký hiệu như thầy yêu cầu. Mỗi service vẽ một file Excalidraw, và data model của squad là một file Excalidraw gộp (K46). Mermaid chỉ dùng để nháp. Data model của review-service (T34) là bản đầu tiên vẽ theo quy ước này, nên dùng làm bản mẫu.

**Điều hướng:** ⬆ [[technical-documents/sdd/00-index|SDD]]

## Mục lục
1. Nguồn
2. Công cụ và file
3. Ký hiệu crow's foot và kiểu đường
4. Cột khoá
5. Kiểu dữ liệu
6. Đặt tên
7. Mẫu bảng bắt buộc
8. Stub cho bảng của service khác
9. Bố cục trên Excalidraw
10. Checklist trước khi mở PR

## 1. Nguồn

| Nguồn | Nội dung |
|---|---|
| Thầy trả lời team PP trên Project Discussion, 23/11 lúc 17:19 ([[assignment-requirements/lecturer-answers/02-data-model-answers\|trả lời về data model]]) | "you have to use them consistently across the Data Model. Note that two teams shall have the same data model, so the notation must be agreed on both teams." Về data model của squad: "I prefer a merged version." |
| Bộ quy ước HO-M1-03 của PP | Bản ngày 24/11 trong vault PP, nhánh `feature/bach/design-d04`, commit `ddfa7ac`. CP nhận toàn bộ (K45). Note này chép phần CP dùng, để team CP và board không phải dẫn tới bản nháp của PP. Khi PP đổi HO-M1-03, hai lead thống nhất trước rồi mới sửa note này |
| API contract | Tên enum lấy từ `01-shared-types.md`, tên field lấy từ các file trong `cp-provided/` và `pp-provided/` |

So với HO-M1-03, note này thêm hai câu làm rõ: nhiều dòng `UK` trong một bảng là một unique ghép (mục 4), và phạm vi của `processed_message` theo mục 8.3 của contract (mục 7). Lead báo hai điểm này cho lead PP.

## 2. Công cụ và file

| Hạng mục | Quy định |
|---|---|
| Công cụ | Obsidian Excalidraw plugin, file `.excalidraw.md`, cài đặt như mục 1 của [[c4-rules/03-excalidraw-c4-drawing\|quy tắc vẽ bằng Excalidraw]]: không nén JSON, tự xuất SVG, ảnh nền sáng |
| Mermaid | Chỉ để nháp. Bản mở PR và bản nộp vẽ bằng Excalidraw |
| File của một service | Một file cho mỗi service: `technical-documents/sdd/images/<service>-erd.excalidraw.md`, kèm ảnh `<service>-erd.excalidraw.svg` xuất từ file đó. Legend nằm trên cùng mỗi file |
| Note của một service | `technical-documents/sdd/NN-<service>-data-model.md` nhúng ảnh, rồi ghi shard key, dữ liệu nhận qua Kafka, key Redis, tên field so với contract và phần đi qua requirement, theo DoD loại DM trong [[group-contract/01-board-rules-and-definition-of-done\|quy tắc board]] |
| Data model chung của CP (T36) | Thêm một file legend và Common tables (`outbox_message`, `processed_message`), và một ảnh tổng đặt các service của CP cạnh nhau, không vẽ thêm gì |
| Data model của squad (T05) | Một file Excalidraw gộp CP và PP. Dat chép các file ERD của PP vào cùng file với các ERD của CP, rồi thay mỗi stub bằng bảng thật của team kia. Bach Luong Chi review trên PR, và task S2-04 của PP gắn vào cùng PR đó (K46) |

## 3. Ký hiệu crow's foot và kiểu đường

| Ký hiệu ở đầu đường | Tên | Nghĩa |
|---|---|---|
| `\|\|` hai vạch | exactly one | Đúng một dòng của bảng chạm ký hiệu ứng với một dòng ở đầu kia |
| `o\|` vòng tròn và một vạch | zero or one | Không hoặc một dòng |
| `\|<` một vạch và chân chim | one or many | Một dòng trở lên |
| `o<` vòng tròn và chân chim | zero or many | Không dòng nào hoặc nhiều dòng |

Ký hiệu nằm cạnh bảng nào thì nói số dòng của chính bảng đó ứng với một dòng ở đầu kia của đường.

| Kiểu đường | Khi nào dùng |
|---|---|
| Nét liền | Foreign key trong cùng một database, database kiểm tra được |
| Nét đứt | Tham chiếu bằng ID mà database không kiểm tra: sang service khác, sang database khác của cùng service (ví dụ từ database global sang các shard), hoặc sang object storage |

- Đường đi vuông góc, ra từ dòng PK của bảng cha và vào dòng FK hoặc RF của bảng con. Hai bảng xếp chồng thẳng hàng thì nối bằng một đường dọc.
- Nhiều bảng con ở cùng một phía của bảng cha dùng chung một trục rồi mới tách nhánh.
- Không đường nào cắt qua bảng.

## 4. Cột khoá

| Ký hiệu | Nghĩa | Đường đi kèm |
|---|---|---|
| `PK` | Primary key. Nhiều dòng `PK` là một khoá ghép | Không có |
| `FK` | Foreign key trong cùng database | Nét liền |
| `UK` | Unique. Nhiều dòng `UK` trong cùng một bảng là một unique ghép | Không có |
| `SK` | Shard key: cột quyết định dòng nằm ở shard nào | Không có |
| `RF` | Tham chiếu bằng ID sang nơi khác: service khác, database khác hoặc object storage | Đúng một nét đứt |
| Ghép | `PK,FK`, `FK,UK`, `PK,RF`, `RF,UK`, `SK,RF` | Theo từng phần |

Mỗi cột `RF` có đúng một nét đứt, và mỗi nét đứt kết thúc ở một cột `RF`. ID chỉ được chép lại để hiển thị thì để trong một cột `JSONB` snapshot, không đánh `RF`.

## 5. Kiểu dữ liệu

| Kiểu | Quy tắc | Ví dụ |
|---|---|---|
| Enum | Ghi `ENUM(V1, V2, ...)` với đủ mọi giá trị, chữ hoa `SNAKE_CASE`, đúng tên enum trong `01-shared-types.md`. Dài quá khoảng 38 ký tự thì xuống dòng sau dấu phẩy | `ENUM(SERVICE, FRIENDLINESS, ROOM)` |
| Mảng enum | `ENUM(...)[]` | Danh sách tiện ích |
| Nullable | Thêm hậu tố ` NULL`. Không ghi gì nghĩa là `NOT NULL` | `TIMESTAMPTZ NULL` |
| ID | `UUID`, khớp contract. Riêng bảng log tăng nhanh dùng `BIGINT` | `review_id` |
| Thời điểm | `TIMESTAMPTZ`, lưu UTC. Ngày lưu trú dùng `DATE` theo múi giờ của branch | `created_at` |
| Tiền | `NUMERIC(10,2)` cùng cột `currency CHAR(3)`; không dùng `FLOAT` | `total_amount` |
| Phần trăm, điểm trung bình | `NUMERIC(5,2)`, `NUMERIC(2,1)` | `percent_off` |
| Mã | `CHAR(2)` cho mã nước ISO, `VARCHAR(6)` cho `cityCode` như `VN-SGN` | |
| Snapshot | `JSONB` cho value object chép lại tại một thời điểm | Snapshot phòng trong order |
| Full-text | `TSVECTOR` | |

## 6. Đặt tên

| Đối tượng | Quy tắc | Ví dụ |
|---|---|---|
| Bảng | `snake_case`, số ít, tiếng Anh | `review`, `preset_option` |
| PK | `<thực thể>_id`, giữ tên field trong contract | `booking_id` cho `bookingId` |
| FK và RF | Trùng tên cột PK được tham chiếu | `provider_id` |
| Thời điểm | Hậu tố `_at` | `archived_at` |
| Boolean | Một mệnh đề đúng hoặc sai | `succeeded` |
| Bản sao dữ liệu của service khác | Hậu tố `_replica` cho bản sao dùng khi xử lý, `_doc` cho read model của search | `room_replica` |
| Tag ở dòng thứ hai của header bảng | `shard: <tên các shard>`, `global (not sharded)`, `reference data, copied to every shard` hoặc `single database` | `shard: 1 \| 2 \| 3` |

## 7. Mẫu bảng bắt buộc

| Mẫu | Cột hoặc bảng | Dùng khi | Ví dụ |
|---|---|---|---|
| Soft delete | `deleted_at TIMESTAMPTZ NULL`; truy vấn dữ liệu đang dùng lọc `deleted_at IS NULL`, unique index có điều kiện `WHERE deleted_at IS NULL` | Xoá nhưng phải giữ tham chiếu và lịch sử | |
| Archive table | Bảng `archived_<tên>` giữ nguyên PK; dòng được chuyển sang trong một transaction | Requirement yêu cầu chuyển sang bảng riêng | `archived_review` (T34, CP-RATING-S04) |
| Object key | Cột `*_object_key VARCHAR(255)` đánh `RF`, nét đứt tới bucket; không lưu file hay URL trong database | Ảnh, file | Avatar của khách |
| Optimistic lock | `version INT`, tăng sau mỗi lần update | Bảng mà nhiều instance cùng sửa một dòng | |
| Audit | `created_at`, `updated_at` | Aggregate root | `review` |
| Transactional outbox | `outbox_message`, ghi cùng transaction với thay đổi nghiệp vụ rồi mới gửi lên Kafka | Mọi service publish lên Kafka | Mọi shard của review-service |
| Idempotent consumer | `processed_message (message_id, consumer_group)` | Mọi service nhận event qua Kafka | |
| Directory cho shard | Bảng global `<thực thể>_directory` ghi ID nằm ở shard nào, có bản cache trong Redis | Request chỉ mang ID mà cần biết shard | `provider_directory` (T34) |
| Bảng tham chiếu nhân bản | Chép vào mọi shard để foreign key vẫn là nét liền | Dữ liệu nhỏ, ít đổi | |
| Local replica | Bảng `_replica` nạp từ Kafka, có `source_version` để bỏ event cũ | Service cần dữ liệu của service khác khi xử lý | |
| State machine | Cột `status ENUM(...)` và bảng chuyển trạng thái trong note của service | Mọi vòng đời | |

Phạm vi của `processed_message` (điểm CP làm rõ). Mẫu này dành cho topic event, nơi xử lý lặp một message gây hậu quả hai lần. Với cặp topic request và response, mục 8.3 của contract dùng `correlationId`: bên gửi lại request dùng `messageId` mới, còn bên trả lời phải gửi lại đúng câu trả lời đã lưu. Bảng `processed_message` khoá theo `messageId` nên không làm được việc đó. Service chỉ nhận request và response thì ghi trong note của mình nơi lưu câu trả lời, như key Redis `review:answered:{correlationId}` của review-service.

Hai bảng chung có cùng cột ở mọi service, để bản gộp chỉ vẽ một lần:

| Bảng | Cột |
|---|---|
| `outbox_message` | `message_id UUID` (PK), `aggregate_type VARCHAR(40)`, `aggregate_id UUID`, `topic VARCHAR(120)`, `message_key VARCHAR(80)`, `payload JSONB`, `status ENUM(PENDING, PUBLISHED, FAILED)`, `attempt_count SMALLINT`, `created_at TIMESTAMPTZ`, `published_at TIMESTAMPTZ NULL` |
| `processed_message` | `message_id UUID` (PK), `consumer_group VARCHAR(80)` (PK), `topic VARCHAR(120)`, `processed_at TIMESTAMPTZ` |

## 8. Stub cho bảng của service khác

- Stub là một bảng viền đứt, nền xám. Header ghi tên bảng thật của service sở hữu, dòng thứ hai ghi `ref only - <service sở hữu>`, và thân chỉ có dòng khoá.
- Stub nằm ngoài boundary của service đang vẽ. Mỗi service được tham chiếu có đúng một khung viền đứt mang tên service đó, chứa mọi stub của nó. Provider Portal là hệ ngoài của CP, nên khung có màu xám và stub ghi `ref only - Provider Portal`.
- Đặt stub gần bảng con nhất, và căn dòng khoá của stub thẳng hàng với cột `RF` khi được.
- Tên bảng thật của PP trong bản D04 ngày 24/11: `provider_account` (PK `provider_id`), `reservation` (PK `booking_id`) và `room_listing` (PK `room_id`). Khi PP đổi tên, stub của CP đổi theo.
- Bảng của CP chưa có tên thật thì tạm dùng tên PP đang đặt cho stub của CP, ví dụ `customer` (PK `customer_id`) cho tài khoản khách của identity-service. Owner identity-service (T15) đặt tên thật. Khi các data model của CP xong, lead gửi PP tên thật của các bảng CP để PP đổi stub.

## 9. Bố cục trên Excalidraw

| # | Quy tắc |
|---|---|
| B1 | Mỗi service một boundary chữ nhật viền đứt. Tiêu đề là tên service; dòng phụ ghi database engine, cách shard và vai trò |
| B2 | Bảng gồm header mang màu của service (tên bảng và tag ở dòng thứ hai) và thân ba cột key, name, type. Chữ dùng font monospace Cascadia để các cột thẳng hàng, dòng xen kẽ nền xám nhạt |
| B3 | Redis và object storage vẽ thành hộp bo góc, không vẽ thành bảng ERD, và ghi key pattern, giá trị và thời hạn |
| B4 | Bảng cha ở bên trái hoặc phía trên, bảng con ở bên phải hoặc phía dưới |
| B5 | Mỗi file có legend ở trên cùng. Common tables vẽ một lần trong file legend của T36 |
| B6 | Không emoji hay icon. Nếu sinh file bằng script thì id của mỗi text dài đúng 8 ký tự |
| B7 | Mỗi service một màu cho viền boundary và header bảng, giữ nguyên ở mọi file và khác màu các service của PP, để bản gộp nhìn là biết bảng thuộc service nào. Stub luôn nền xám. T34 dùng màu nâu cho review-service và màu chàm cho khung identity-service; owner của service khác chọn màu riêng khi vẽ file đầu tiên |
| B8 | Mỗi service một file. Ảnh tổng của T36 chỉ đặt các service cạnh nhau |
| B9 | Khung chứa stub cách boundary đủ rộng và các khung không chạm nhau |

## 10. Checklist trước khi mở PR

- [ ] Vẽ bằng Excalidraw, một file cho service, có legend ở trên cùng và có ảnh SVG xuất kèm
- [ ] Mỗi service một boundary, đúng database per service (BE-U03)
- [ ] Mọi cột enum ghi `ENUM(...)` đủ giá trị, khớp `01-shared-types.md`
- [ ] Mỗi cột `RF` có đúng một nét đứt tới stub, bảng global hoặc store
- [ ] Stub nằm ngoài boundary; mỗi service được tham chiếu có đúng một khung chứa mọi stub của nó
- [ ] Không có foreign key nét liền nào vượt boundary
- [ ] Bảng trong shard có tag `shard: ...`; bảng chứa shard key đánh cột đó là `SK`
- [ ] Không đường nào cắt qua bảng, không emoji
- [ ] Mỗi cột `status` có state machine trong note của service

## 🔗 Liên kết kiến thức
- [[design-rationales/01-decisions-log|Decisions Log (K45, K46)]]
- [[assignment-requirements/lecturer-answers/02-data-model-answers|Trả lời của thầy về data model]]
- [[c4-rules/03-excalidraw-c4-drawing|Quy tắc vẽ bằng Excalidraw]]
- [[technical-documents/sdd/01-review-service-data-model|Data model của review-service (T34), bản mẫu]]
- [[group-contract/01-board-rules-and-definition-of-done|Quy tắc board và Definition of Done]]
