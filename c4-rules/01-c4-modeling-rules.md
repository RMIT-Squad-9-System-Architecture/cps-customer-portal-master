---
tags: [c4-rules, c4, system-architecture, pps]
aliases: [C4 Modeling Rules, System Architecture C4 Rules]
source: "Convention C4 của thầy, bản chốt 2026-11-17"
---
# 🏛️ C4 Modeling Rules (nguồn bắt buộc)

> [!abstract] TL;DR
> Đây là bộ rule có độ ưu tiên **cao nhất** sau đề bài cho mọi sơ đồ và phân tích kiến trúc C4 của CP. Convention của thầy đẩy C4 lên một level để thấy được bên trong module mà không phải vẽ level 4. Trước khi hoàn thành bất kỳ thiết kế nào phải chạy hai mandatory checks **L1 (đủ layer)** và **L2 (Service Discovery)**.

**Điều hướng:** [[c4-rules/00-index|🏠 C4 Rules]] · Next: [[c4-rules/02-c4-level-rules|C4 Level Rules]]

## Mục lục
1. Độ ưu tiên
2. Định nghĩa và rule mô hình hóa
3. Mandatory checks
4. Design discussion (6 thuộc tính)
5. Connectivity
6. Multi-tenancy
7. Xử lý xung đột và thông tin thiếu

---

## 1. Độ ưu tiên

Convention này thay cho C4 chuẩn (c4model.com, Simon Brown) ở mọi chỗ hai bên khác nhau.

| Nguồn | Vai trò |
|---|---|
| `assignment-requirements/` và câu trả lời của thầy | Đề bài, rubric và facts của bài toán. Thắng mọi nguồn khác |
| Note này | Convention của thầy và các điều chỉnh của CP ở mục 7. Thắng note 02 đến 04 và mọi note khác trong vault |
| `knowledge/` | Ví dụ và kiến thức khóa học, chỉ dùng khi không xung đột với note này |
| C4 chuẩn | Chỉ dùng cho chỗ `c4-rules/` không nói tới |

## 2. Định nghĩa và rule mô hình hóa

| Chủ đề | Rule |
|---|---|
| Level | **Đẩy C4 lên một level, không vẽ level 4 (Code).** C1 là hệ thống và các khối lớn. C2 là bên trong một khối. C3 là bên trong một layer hoặc một module. |
| System Context | **C1 PHẢI cho thấy các khối lớn bên trong hệ thống:** Frontend và Backend (monolith), hoặc **mọi microservice** (microservices). |
| Software System | Cả hệ thống của nhóm, và các "subsystem" lớn ở C1 (Frontend, Backend). Hệ thống bên thứ ba cũng là Software System. |
| Container | Một "application", tức là nhận input, xử lý, trả output. **Không cần deploy độc lập.** Layer (Controller, Service…), Java module (Order, Payment…), filter, module trong một microservice, thư viện được import đều có thể là container. |
| Container diagram | Đúng một backend container diagram và một frontend container diagram (ARCH-D01). Không gộp hai diagram này làm một. |
| Component | Một nhóm chức năng liên quan nằm sau một interface rõ ràng. Controller, service, repository, model, DTO, interface, React component, hook đều là component. |
| Bên trong component diagram | **C3 PHẢI cho thấy cấu trúc bên trong** layer hoặc module: controller, service, repository, model, và interface, DTO nếu thiết kế có. |
| Zoom | **Mỗi diagram zoom vào đúng một hộp** của level trên. Hộp đó trở thành boundary của diagram mới. |
| Nhãn theo level | Hộp bên trong boundary ở C1 là `[Software System]`, riêng microservices dùng `[Microservice]`, `[Edge service]`, `[Platform service]`. Hộp bên trong boundary ở C2 là `[Container: <công nghệ>]`. Hộp bên trong boundary ở C3 là `[Component: <công nghệ>]`. |
| Component-level dependencies | **Hàng xóm nằm ngoài boundary giữ nguyên nhãn** của level mà nó thuộc về. Không vẽ bên trong hàng xóm (ARCH-D04). |
| Microservice nhiều module | **Microservice có nhiều module:** C2 cho thấy các module, rồi mỗi module một C3 riêng. KHÔNG vẽ bên trong nhiều module trên cùng một diagram. |
| Module trong service của CP | Mỗi microservice của CP là một module. Mỗi capability là một component, không chia service thành nhiều module. |
| Kiểm tra token | API Gateway kiểm tra trước, rồi Security Filter của từng service tự kiểm tra lại. |
| Microservice discovery | Xem mandatory check L2. Tên hộp là `Service Discovery`. |
| Microservice database ownership | Mỗi microservice sở hữu database riêng và chỉ service đó nối tới nó (BE-U03). |
| Database boundary | **Database:** tự host thì vẽ trong boundary hệ thống. Bên thứ ba host (MongoDB Atlas, Neon, Supabase, Firebase) thì vẽ ngoài boundary, như một hệ thống ngoài. |
| Be specific | **Mọi hộp PHẢI có mô tả thật và công nghệ thật. Mọi mũi tên PHẢI có nhãn.** Database PHẢI nói rõ lưu dữ liệu gì. |
| Legend | **Mọi diagram PHẢI có legend** giải thích các loại phần tử và các quy ước riêng. |

So sánh C4 gốc với convention của thầy:

| Level | C4 gốc | Cách của thầy (dùng cách này) |
|---|---|---|
| C1 | Hệ thống là một hộp | Hệ thống, bên trong có Frontend và Backend, hoặc mọi microservice |
| C2 | Frontend, Backend, Database | Bên trong Backend, Frontend hoặc một microservice: các layer hoặc module |
| C3 | Các module của Backend | Bên trong **một** layer hoặc module |
| C4 | Bên trong từng module | Không vẽ |

So sánh nhanh hai kiểu backend mà rule phân biệt:

| Tiêu chí | Modular monolith | Microservices (CP dùng) |
|---|---|---|
| Mỗi module/service trên Container diagram | Một Container riêng (dù chung process) | Một Container riêng |
| Database | Một database dùng chung là mặc định | **Mỗi service một** database, chỉ nối với service sở hữu |
| Cửa vào | `Filter` và `Security` | `API Gateway` |
| Service Discovery | Không cần | **Bắt buộc** (L2) |
| Giao tiếp giữa module/service | Qua interface và DTO | Qua Kafka (BE-U02) |

## 3. Mandatory checks

Hai check này bắt buộc:

| Check | Rule |
|---|---|
| **L1 Layered completeness** | Component diagram của một backend service có Controller, Service, Repository, Model, cùng Interface và DTO cho các bên gọi vào. Model là một component riêng. Không có mũi tên từ Controller tới Repository. Bên ngoài chỉ gọi vào qua Interface và DTO. |
| **L2 Discovery mandatory** | Thiết kế microservices có `Service Discovery`. Group microservices có **một** mũi tên tới nó, nhãn "Registers on start-up and sends heartbeats". API Gateway có mũi tên tới nó, nhãn "Looks up healthy instances". Legend có hai câu về mũi tên nối group. |

Trước khi hoàn thành, kiểm tra cả hai. Thiết kế của mình thiếu thì bổ sung. Khi review thì báo lỗi kèm cách sửa.

```mermaid
flowchart LR
    C["Controller"] -- "calls through" --> I["Interface"]
    S["Service"] -- "implements" --> I
    S --> R["Repository"]
    S -- "uses" --> M["Model"]
    R -- "maps rows" --> M
    R --> DB[("Database")]
```

## 4. Design discussion (6 thuộc tính)

M1-P03 yêu cầu **hai ưu điểm và hai hạn chế** cho mỗi thuộc tính, với ví dụ cụ thể từ kiến trúc và data model. Cách viết từng đoạn ở [[c4-rules/04-c4-review-and-discussion|note 04]].

| # | Section | Nội dung bắt buộc |
|---|---|---|
| 1 | Maintainability | Tìm, sửa lỗi và thay đổi phần đang có dễ hay khó, ví dụ nhờ boundary của service và các layer trong component diagram. |
| 2 | Extensibility | Thêm chức năng mới có phải sửa phần đang chạy không, ví dụ thêm service và route, hoặc truyền template cho headless component. |
| 3 | Resilience | Hệ thống chịu và hồi phục sau lỗi thế nào, ví dụ instance dự phòng, circuit breaker, message Kafka. |
| 4 | Scalability | Hệ thống giữ hiệu năng khi tải tăng thế nào, ví dụ shard, thêm instance qua Service Discovery. |
| 5 | Security | Truy cập trái phép bị chặn ở đâu, ví dụ API Gateway, kiểm tra token, DTO, credentials của Service Discovery. |
| 6 | Performance | Thời gian đáp ứng và tài nguyên, ví dụ Redis cache, số bước qua mạng. |

Diagram rules đi kèm phần discussion:
- Evidence chỉ được lấy từ thứ có trên diagram, trong data model hoặc trong đề. Cơ chế nào được dùng làm evidence thì phải nhìn thấy trên hình.
- Container nhiều instance được vẽ thành chồng hộp và có số instance trong mô tả, theo note 03 mục 4 (K72).
- Kafka không vẽ thành hộp. Mũi tên mang tên topic.

## 5. Connectivity

- Mọi person, container, component, database và hệ thống ngoài có ít nhất một quan hệ. Không có hộp đứng một mình.
- Mỗi service có dữ liệu thì nối tới database của chính nó.
- API Gateway nối tới mọi service có HTTP endpoint. Client không đi vòng qua gateway.
- Message Kafka là mũi tên giữa bên gửi và bên nhận.
- Component nối ra các container và hệ thống ngoài mà nó dùng, nhãn cho biết chiều và mục đích.
- Các layer nối đúng thứ tự của L1.
- Trong microservices, group microservices và API Gateway nối tới Service Discovery theo L2.

Các quan hệ PHẢI mô tả:

| Phía | Container diagram | Component diagram |
|---|---|---|
| Frontend | State Management với bất kỳ container nào, layer với layer | UI component với UI component |
| Backend | Redis cache với bất kỳ phần tử nào, giữa các microservice, container với API Gateway hoặc Service Discovery | Giữa các service, container hoặc component với Internal hoặc External Interface |

## 6. Multi-tenancy

Không áp dụng. CP phục vụ khách cá nhân của một hệ thống, và nhiều người dùng hoặc nhiều role trong một hệ thống không phải multi-tenancy. Common Requirements và SRS không yêu cầu, convention của thầy cũng không có rule vẽ cho phần này.

## 7. Xử lý xung đột và thông tin thiếu

Khi tài liệu khóa học xung đột với bộ rule này, làm theo bộ rule và ghi rõ convention đã dùng. Thiếu fact thì ghi là giả định hoặc điểm chưa biết, không đoán.

**Chỗ CP điều chỉnh convention:**

| Điểm | Convention của thầy | CP vẽ | Căn cứ |
|---|---|---|---|
| C2 của microservice | Mỗi microservice một C2 | Component diagram zoom thẳng từ backend container diagram vào service | ARCH-D01 chỉ cho một backend container diagram. Khi đề gọi tên diagram theo C4 gốc, thầy cho vẽ mỗi microservice là một container |
| C1 | Mặc định một C1 cho cả hệ thống | Không vẽ ở M1 | Common Requirements mục 2.1 đòi đúng sáu diagram. Đề M1 trên Canvas (bản sửa gần nhất 2026-11-19) chỉ yêu cầu data model chung của squad |
| Loại của service, gateway, discovery | Loại riêng ở C1 | `[Container: …]` ở backend container diagram | Nhãn theo level |
| Filter và Dispatcher | Container trong C2 của microservice | Component trong component diagram của service | Hệ quả của dòng đầu |
| Tên topic với PP | `kafka_data_<gửi>_to_<nhận>` | Tên trong API contract | ARCH-D06 và M1-P04 yêu cầu nhất quán |
| Nhãn giao thức HTTP | `[HTTPS, JSON]` | Thêm chữ REST | ARCH-D05 |
| Frontend headless | Layered thêm Headless Components | Modularized thêm Headless Components | FE-U01 dựa trên FE-M01 và FE-M02 |
| Phạm vi component diagram backend | Vẽ các module lân cận | Vẽ mọi hàng xóm nối trực tiếp với service trên backend container diagram (T27): gateway, các service gửi hoặc nhận message của nó, PP, PMS (nếu service nối PMS, K36), hệ thống ngoài và nơi lưu dữ liệu. Hộp hàng xóm và nhãn mũi tên chép từ T27. Không vẽ Service Discovery, vì check L2 nằm ở T27 | ARCH-D02 ("Show relevant paths and receiving elements") và K92 |
| Group cha của API trong component diagram backend | Group `API` chứa `Internal API` và `External API`; `External API` chứa một group cho mỗi bên gọi | Vẽ `External API` bọc group của từng bên gọi, ví dụ `events/` và `partner/`. Không vẽ group `API`; service nối thẳng tới Interface và DTO, hoặc tới cả group `Internal API` | K92 |
| Tên hộp in đậm | In đậm | Cỡ chữ lớn hơn | Excalidraw không có chữ đậm |

**Chỗ thầy chưa nói rõ, bản convention đã chọn một cách:**

| Điểm | Cách dùng |
|---|---|
| Frontend, Backend ở C1 | `[Software System]` |
| Filter, Security, Dispatcher, module ở C2 | `[Container: …]` |
| Microservice, gateway, discovery ở C1 | `[Microservice]`, `[Edge service]`, `[Platform service]` |
| Database do bên thứ ba host | Hình trụ, `<Dịch vụ> [Software System]`, ngoài boundary |
| Thư viện DTO dùng chung | `Shared DTOs [Container: Java Module]` |
| Bên trong C2 của API Gateway | `[Container: Spring Cloud Gateway]` |
| Mũi tên không có nhãn mẫu | Một câu mục đích ngắn |
| Mũi tên tới database và cache | Chỉ ghi mục đích, như template. ARCH-D05 chỉ gọi tên REST, Socket và Kafka |

**Điểm lead CP chốt ngày 2026-11-22:**

| # | Điểm | Chốt |
|---|---|---|
| O1 | C1 của squad | Bỏ, chỉ vẽ sáu diagram bắt buộc |
| O2 | Nơi kiểm tra token | Gateway và Security Filter của từng service đều kiểm tra |
| O3 | Tên topic nội bộ của CP | Tên event có tiền tố `cp.`, ví dụ `cp.membership.changed` (K52). Mẫu tên của lab dành cho request và reply |
| O4 | Cách vẽ shard | Mỗi shard một hình trụ |

## 🔗 Liên kết kiến thức
- [[c4-rules/00-index|C4 Rules]]
- [[c4-rules/02-c4-level-rules|C4 Level Rules]]
- [[c4-rules/03-excalidraw-c4-drawing|Excalidraw C4 Drawing]]
- [[c4-rules/04-c4-review-and-discussion|C4 Review and Discussion]]
- [[assignment-requirements/CommonRequirements_v1.1.pdf|Common Requirements]]
