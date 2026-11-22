---
tags: [design-rationale, architecture, milestone-1, pps]
aliases: [CP Architecture Levels and Stack, Level kiến trúc và stack CP]
status: accepted
---
# 🏗️ Level kiến trúc và stack của Customer Portal — Design Rationale

> [!abstract] Tóm tắt
> Ngày 2026-11-21, lead kỹ thuật team CP chốt ba lựa chọn: backend theo level Ultimo (microservices), frontend theo level Ultimo (headless components), và stack Spring Boot với PostgreSQL, Redis, Kafka. Cách chia microservice chưa chốt vì cần thảo luận kỹ ranh giới bounded context. Cả ba quyết định cần team CP xác nhận lại ở buổi kickoff.

**Điều hướng:** [[design-rationales/00-index|Design Rationales]] · [[design-rationales/architecture-design-rationales/00-index|Architecture Rationale Index]] · [[assignment-requirements/milestone-1/01-milestone-1-overview|Milestone 1 Rubric]]

## Mục lục
1. Bối cảnh
2. Trạng thái phê duyệt
3. D1: Backend Ultimo (microservices)
4. D2: Frontend Ultimo (headless components)
5. D3: Spring Boot, PostgreSQL, Redis, Kafka

## 1. Bối cảnh

Các lựa chọn được chốt trong buổi rà requirements sau khi squad nộp API contract cho Milestone 1.

| Hạng mục | Nội dung |
|---|---|
| Nguồn yêu cầu | Common Requirements v1.0 mục 5 (BE-*, FE-*), mục 6 (DEP-*) và mục 7 (INT-*); Customer Portal SRS v1.0; rubric Milestone 1 và Milestone 2 |
| Ràng buộc thời gian | M1 (18:00 ngày 2026-12-04) là thiết kế, chưa cần code; rubric M1 chấm diagram theo requirement, kiến trúc, teamwork và presentation. M2 (18:00 ngày 2027-01-13) build theo kiến trúc và data model đề xuất ở M1, và rubric M2 chấm diagram cuối cùng |
| Nhân lực | Team CP có 5 người |
| Rubric | Rubric M2 ghi rõ Architecture Design đạt Excellent khi backend theo Ultimo (microservices kết hợp messaging) và frontend theo Headless Component; mức Good ứng với modular monolith (Medium), tối đa 5.6/7. Rubric M1 chỉ ghi Excellent khi diagram đáp ứng "the architecture requirements of all levels", Good khi đáp ứng Simplex và Medium (tối đa 3.2/4), và không nói rõ có cần cả backend lẫn frontend ở Ultimo hay không |
| Contract | `squad-9-room-scanner-api-contract` bản 0.2.0 dùng REST ở Simplex và Medium (thêm một tin WebSocket ở Medium cho gợi ý event), và Kafka ở Ultimo cho mọi tương tác trừ PP-API-01 và PP-API-09, là hai API chỉ chạy REST |

## 2. Trạng thái phê duyệt

| # | Quyết định | Trạng thái | Người chốt | Ngày |
|---|---|---|---|---|
| D1 | Backend Ultimo (microservices) | Đã chốt, chờ team CP xác nhận ở kickoff | Lam Dao Duc (ddl0620), lead kỹ thuật CP | 2026-11-21 |
| D2 | Frontend Ultimo (headless components) | Đã chốt, chờ team CP xác nhận ở kickoff | Lam Dao Duc (ddl0620) | 2026-11-21 |
| D3 | Spring Boot, PostgreSQL, Redis, Kafka | Đã chốt, chờ team CP xác nhận ở kickoff | Lam Dao Duc (ddl0620) | 2026-11-21 |
| P1 | Cách chia microservice | Đang thảo luận, xem [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal\|đề xuất bounded context]]. Chia sai thì luồng booking và Premium phải gọi qua lại nhiều service, rất khó sửa về sau | | |

Level tích hợp (K17, chờ PP xác nhận) và hai service cho component diagram (K06) đã được chốt sau đó. Việc còn mở là cách chia service và shard key, được theo dõi trong [[sandbox/handoffs/handoffs-milestone-1/01-cp-architecture-levels-handoff|handoff]].

## 3. D1: Backend Ultimo (microservices)

**Quyết định.** Backend CP gồm nhiều microservice. Mỗi service có bounded context riêng (BE-U01), giao tiếp với service khác qua Kafka (BE-U02), sở hữu database riêng (BE-U03), và nhận request HTTP qua API Gateway (BE-U05) với Service Discovery (BE-U06).

**Lý do kỹ thuật**
- Nhiều requirement Ultimo của CP cần các đơn vị chạy độc lập. Rating phải có instance dự phòng để request của PP vẫn được trả lời khi instance chính chết (CP SRS mục 3). Login phải fail fast qua circuit breaker mà không kéo cả backend xuống theo (BE-U08, CP-LOGIN-U06). Microservices cho phép chạy instance dự phòng cho riêng rating và đặt circuit breaker trước riêng identity. Modular monolith cũng làm được dự phòng bằng cách chạy nhiều bản của cả backend, và CP-RATING-U01 ghi rõ tích hợp rating phải chạy được với cả hai kiểu, nên đây là lợi thế về mức độ chứ không phải điều kiện bắt buộc.
- Khi backend là microservices, Kafka vừa dùng cho giao tiếp giữa các service (BE-U02) vừa dùng cho tích hợp Ultimo với PP (INT-U01 đến INT-U03), nên chỉ cần một hạ tầng broker. Level tích hợp độc lập với level backend, nên điểm này không tự nó là lý do để chọn microservices.
- Giả định của team, vì SRS không cho số liệu tải (PP SRS mục 2.5.3 còn ghi không có yêu cầu benchmark cho search): search được gọi nhiều hơn hẳn quản trị event. Tách service cho phép thêm instance cho đúng phần đang chịu tải.
- Rubric M2 ghi rõ mức Excellent của Architecture Design ứng với microservices kết hợp messaging. Rubric M1 chỉ ghi "all levels", và team hiểu là gồm cả level Ultimo.

**Lựa chọn thay thế**

| Lựa chọn                                               | Vì sao không chọn                                                                                                                                                                |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Medium: modular monolith                               | M2 nhẹ hơn, nhưng Architecture Design của M2 tối đa ở mức Good, và M1 cũng tối đa Good nếu hiểu "all levels" là phải có Ultimo. Dự phòng cho rating vẫn làm được bằng cách chạy nhiều bản của cả backend |
| Thiết kế Ultimo ở M1, lùi về Medium ở M2 nếu không kịp | Thiết kế M1 và code M2 có thể lệch nhau, và lúc interview M2 phải giải thích lý do đổi                                                                                           |

**Trade-offs và cách giảm rủi ro**

| Cái giá phải trả | Cách giảm |
|---|---|
| Phải vận hành Kafka, API Gateway và Service Discovery (BE-U02, BE-U05, BE-U06). Số máy phụ thuộc level deploy: Ultimo cần ít nhất 5 máy cho mỗi team (DEP-U01), Medium chỉ cần nhiều máy nối mạng (DEP-M01). Đề không nói rõ backend microservices có bắt buộc deploy theo Ultimo hay không (điểm B7 trong note rà soát) | Dùng Docker Compose cho môi trường dev. Máy 4 (Kafka, Gateway, Discovery) được phép dùng chung với PP (DEP-U04) |
| Dữ liệu nằm rải trên nhiều service nên chỉ nhất quán sau một khoảng trễ, và luồng booking trở thành một saga | Idempotency theo `orderId`, `outcomeId` và `correlationId` như contract quy định. Thêm transactional outbox phía CP; đây là đề xuất của team, vì contract chỉ quy định outbox phía PP |
| Khối lượng M2 lớn cho 5 người trong khoảng 5 tuần có kỳ nghỉ lễ | Làm trọn các luồng Simplex trên khung microservices trước, rồi mới nâng từng tính năng lên Medium và Ultimo. Viết chung một thư viện cho Kafka envelope và idempotency |
| Một request đi qua nhiều service nên khó debug | Mọi service ghi log `X-Request-Id` và `correlationId`, như contract đã quy định |

**Tác động tới quality attributes**

| Thuộc tính | Tác động |
|---|---|
| Maintainability | Mỗi service nhỏ và có người sở hữu rõ ràng. Đổi lại, số repo, cấu hình và pipeline tăng lên |
| Scalability | Có thể thêm instance cho riêng từng service, ví dụ search hoặc review |
| Performance | Mỗi request đi thêm một bước qua gateway, và Kafka thêm độ trễ. Redis cache bù lại một phần |
| Security | Token được kiểm tra ở gateway rồi kiểm tra lại ở từng service (K32). Gateway là cửa vào của mọi request HTTP, từ frontend và từ PP khi tích hợp bằng REST, và áp rate limit tại đó (BE-U04). Request Kafka của PP ở Ultimo đi thẳng vào topic, không qua gateway. Service muốn đăng ký vào discovery phải có credentials (BE-U06) |
| Resilience | Lỗi bị giới hạn trong một service. Có instance dự phòng và circuit breaker |
| Extensibility | Năng lực mới được thêm bằng service mới mà không phải sửa service cũ |

## 4. D2: Frontend Ultimo (headless components)

**Quyết định.** Frontend React của CP giữ ba layer UI, hook và service ở mọi nơi (FE-L01 đến FE-L05), đóng gói từng component dùng lại thành package riêng (FE-M01 đến FE-M03), và tách phần logic dùng lại thành headless component cho ít nhất 2 UI element dùng chung và 2 business component (FE-U01, FE-U02).

**Lý do kỹ thuật**
- Nhiều hành vi của khách hàng xuất hiện ở nhiều màn hình với giao diện khác nhau. Ví dụ: form chấm sao kèm preset option dùng cho cả tạo và sửa review; kiểm tra số phòng không vượt quá số người lớn cộng trẻ em dùng ở trang phòng và trang checkout; bộ lọc search dùng ở trang chủ và trang kết quả; nút favorite event dùng ở danh sách và trang chi tiết. Headless component giữ state, validation và action ở một chỗ, còn mỗi trang tự quyết định cách hiển thị.
- CP-SEARCH-M03 yêu cầu giao diện search responsive cho desktop và mobile. Phần lớn việc này làm bằng CSS; headless chỉ giúp khi hai layout khác nhau về cấu trúc, ví dụ bộ lọc nằm ở sidebar trên desktop và trong một bảng trượt trên mobile.
- Mức Excellent của Architecture Design trong rubric M2 mô tả frontend theo Headless Component, còn mức Good mô tả "componentized UI".

**Lựa chọn thay thế**

| Lựa chọn | Vì sao không chọn |
|---|---|
| Medium: modularized components | Làm đơn giản hơn. Tiêu chí Architecture Design của M2 chấm chung backend và frontend, nên đề không nói rõ backend Ultimo đi với frontend Medium được xếp mức nào; chọn headless thì tránh được điểm mơ hồ này |

**Trade-offs và cách giảm rủi ro**

| Cái giá phải trả | Cách giảm |
|---|---|
| Thêm một lớp gián tiếp vì logic và phần hiển thị nằm ở hai nơi, số file tăng | Chỉ áp headless cho những chỗ thật sự dùng lại; các component khác giữ dạng modularized |
| Thành viên cần thời gian làm quen với pattern | Làm trước một headless component mẫu để cả team theo |

**Tác động tới quality attributes**

| Thuộc tính | Tác động |
|---|---|
| Maintainability | Sửa logic ở một chỗ thì mọi màn hình dùng nó đều được cập nhật |
| Extensibility | Thêm giao diện mới, ví dụ bản mobile, mà không phải đổi logic |
| Performance | Gần như không đổi: số component tăng nhưng không phát sinh thêm request |

Việc chọn business component nào để vẽ 2 component diagram FE (ARCH-D03) sẽ làm sau khi chốt cách chia service.

## 5. D3: Spring Boot, PostgreSQL, Redis, Kafka

**Quyết định.** Mọi microservice viết bằng Spring Boot (Java). Mỗi service có database PostgreSQL riêng. Service nào cần shard thì có các database shard riêng và tự định tuyến trong code. Redis dùng cho revocation token (một instance riêng theo CP-LOGIN-M04), bảng định tuyến shard và cache. Kafka dùng giữa các service và giữa CP với PP.

**Lý do kỹ thuật**
- Spring Boot: rubric M2 chấm theo "Java program" và lấy Spring Boot làm ví dụ. Hệ sinh thái Spring Cloud có sẵn những phần mà Ultimo cần: Spring Cloud Gateway có bộ lọc rate limit dùng Redis (BE-U04, BE-U05), Eureka bật được xác thực (BE-U06), Resilience4j cho circuit breaker (BE-U08, đã có trong tutorial tuần 8), và Spring Kafka có `ReplyingKafkaTemplate` cho request/response theo correlation ID (INT-U02).
- PostgreSQL: order, payment và bảng ghi các outcome đã xử lý cần transaction và ràng buộc unique để giữ idempotency theo `orderId` và `outcomeId`, và để ghi outbox trong cùng transaction với thay đổi nghiệp vụ. M1-D01 ghi "Data-model completeness is assessed", và schema quan hệ cho ra ER diagram có khóa và quan hệ rõ ràng. Shard bằng các database riêng và tự định tuyến trong code giúp demo đúng điều SRS muốn thấy: tìm shard trước rồi mới query, không quét mọi shard (CP-LOGIN-U03, CP-LOGIN-U04, CP-RATING-U02). Cột JSONB dùng được cho điểm subcategory và các option đã chọn của review nếu cần.
- Redis và Kafka: Common mục 1 liệt kê hai công nghệ này cho caching và message broker. Với lựa chọn của CP, Kafka bắt buộc theo BE-U02, còn Redis bắt buộc theo CP-LOGIN-M04 và CP-LOGIN-U04.

**Lựa chọn thay thế**

| Lựa chọn | Vì sao không chọn |
|---|---|
| Nest.js, hoặc Node.js với Express | Đề cho phép, nhưng rubric M2 viết theo "Java program" |
| MongoDB | Giống ví dụ VietRice và lab tuần 7, và review dạng document rất tự nhiên. MongoDB có transaction nhiều document nhưng phải chạy replica set. Sharding có sẵn của Mongo không thay được bảng định tuyến trong Redis mà CP-LOGIN-U04 yêu cầu |
| MySQL | Thiết kế tương đương PostgreSQL, và MySQL cũng có kiểu JSON. Hai lựa chọn gần như ngang nhau; PostgreSQL là lựa chọn của lead kỹ thuật |

**Trade-offs và cách giảm rủi ro**

| Cái giá phải trả | Cách giảm |
|---|---|
| Service Spring Boot tốn RAM và khởi động chậm hơn service Node | Giới hạn heap cho từng container. Trên mỗi máy chỉ chạy một PostgreSQL server, mỗi service một database và một connection string riêng. BE-U03 không nói rõ có được dùng chung server hay không (điểm B5); diagram vẫn vẽ mỗi service một database |
| Team phải tự viết logic định tuyến shard, và truy vấn cắt ngang nhiều shard cần thêm index | Bảng định tuyến đặt trong Redis, kèm một bảng directory làm nguồn dự phòng khi cache miss |
| Mỗi service phải tự quản lý migration schema | Dùng Flyway trong từng service |

## 🔗 Liên kết kiến thức
- [[assignment-requirements/milestone-1/01-milestone-1-overview|Milestone 1 Overview and Rubric]]
- [[assignment-requirements/milestone-2/01-milestone-2-overview|Milestone 2 Overview and Rubric]]
- [[sandbox/handoffs/handoffs-milestone-1/01-cp-architecture-levels-handoff|Handoff: kiến trúc CP và việc tiếp theo]]
- [[sandbox/planning/plan-milestone-1/01-m1-requirements-review|Rà soát requirements M1]]
- [[knowledge/w8/04-circuit-breaker/04-tutorial-resilience4j|Tutorial Resilience4j]]
- [[knowledge/w7/07-kafka/05-pub-sub-with-kafka|Pub/sub với Kafka]]
