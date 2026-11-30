---
tags: [c4-rules, c4, pps]
aliases: [C4 Level Rules, Universal C4 Rules]
source: "Convention C4 của thầy, bản chốt 2026-11-17: level, template, checklist"
---
# 🧱 C4 Level Rules

> [!abstract] TL;DR
> Rule chi tiết cho từng level C4 (Context, Container, Component), template cho sáu diagram CP phải vẽ, rule chung cho mọi sơ đồ và checklist critic. Nếu có xung đột, [[c4-rules/01-c4-modeling-rules|C4 Modeling Rules]] thắng.

**Điều hướng:** [[c4-rules/00-index|🏠 C4 Rules]] · Prev: [[c4-rules/01-c4-modeling-rules|C4 Modeling Rules]] · Next: [[c4-rules/03-excalidraw-c4-drawing|Excalidraw C4 Drawing]]

## 1. Mục tiêu thiết kế

Vẽ đúng các diagram đề gọi tên, đúng số lượng, còn cách vẽ bên trong theo convention của thầy. Chỉ vẽ phần có tham gia luồng nghiệp vụ. Không thêm phần tử hay lời gọi mà thiết kế không có.

> Áp dụng cho dự án: SRS và Common Requirements viết bằng tiếng Anh nên tên element, mô tả và nhãn trên sơ đồ viết **tiếng Anh**. Tên sáu service theo cách chia A, là đề xuất chờ kickoff chốt.

| Task | Tiêu đề | Boundary, từ ngoài vào trong | Tên file |
|---|---|---|---|
| T27 | Container Diagram: Backend (Microservices) | `Customer Portal [Software System]`, `Backend [Software System]` | `01-container-backend` |
| T17 | Container Diagram: Frontend (Headless) | `Frontend [Software System]` | `02-container-frontend` |
| T04 | Component Diagram: Order Service (Microservices) | `Backend [Software System]`, `Order Service [Container]` | `03-component-order-service` |
| T11 | Component Diagram: Premium Service (Microservices) | `Backend [Software System]`, `Premium Service [Container]` | `04-component-premium-service` |
| T37 | Component Diagram: `<Feature>` Components (Headless) | `Frontend [Software System]`, `<Feature> Components [Container]` | `05-component-<feature>-components` |
| T38 | Component Diagram: Headless Components (Headless) | `Frontend [Software System]`, `Headless Components [Container]` | `06-component-headless-components` |

Đây là đúng bộ sáu diagram của Common Requirements mục 2.1. Không nộp thêm C1 của squad hay container diagram cho từng microservice.

## 2. Rule theo level

| Level | Rule |
|---|---|
| **Context** | Không nộp ở M1 (note 01 mục 7, O1). CP có một C1 để trình bày ở Progress Meeting, `07-context-customer-portal`, vẽ theo rule System Context của note 01 (K73). |
| **Container** | Một diagram cho backend, một cho frontend. Backend cho thấy mọi microservice, mỗi service một container, kèm API Gateway, Service Discovery, nơi lưu dữ liệu, PP và hệ thống ngoài được gọi trực tiếp. Frontend cho thấy các container của kiểu modularized và Headless Components. |
| **Component** | Đúng hai diagram backend (Order Service, Premium Service) và hai diagram frontend (một business component và headless component nó dùng). Boundary là container đang mở, bên trong là component. Container khác, PP và hệ thống ngoài là hộp không có cấu trúc bên trong. |
| **Sequence** | Không thuộc bộ diagram phải nộp. Nếu thêm vào report để giải thích luồng thì không tính thay cho diagram C4. |
| **Code** | Không vẽ. |

### 2.1 Container: backend

| Hộp | Nhãn và mô tả | Vị trí |
|---|---|---|
| Frontend | `Frontend [Software System]` | Trên cùng, trong Customer Portal, ngoài Backend |
| API Gateway | `API Gateway [Container: Spring Cloud Gateway]`, "Single entry: routing, rate limits, first token check", thêm circuit breaker cho login (BE-U08) | Trong Backend, hàng trên |
| Service Discovery | `Service Discovery [Container: Eureka]`, "Where each microservice instance runs", thêm yêu cầu credentials (BE-U06) | Cạnh gateway |
| Sáu service | `Identity Service`, `Search Service`, `Order Service`, `Premium Service`, `Review Service`, `Notification Service`, đều `[Container: Spring Boot]` | Group nét đứt `Microservices [Container Group]` |
| Database | `<Name> Database [Container: PostgreSQL Database]` | Dưới cùng, trong Customer Portal, ngoài Backend |
| Redis | `<Vai trò> [Container: Redis]`, mỗi instance một vai trò một hộp | Cạnh database |
| PP | `Provider Portal [Partner system]` | Ngoài Customer Portal |
| PMS | `Property Management System (PMS) [Software System]`, dùng chung giữa hai squad | Ngoài Customer Portal, góc trên bên phải, phía trên PP |
| PayPal, email, SSO | `<Tên dịch vụ> [Software System]` | Ngoài Customer Portal, gom theo loại |

| Từ | Đến | Nhãn |
|---|---|---|
| Frontend | API Gateway | Make API Calls `[REST over HTTPS, JSON]` |
| API Gateway | Service có HTTP endpoint | Route, ví dụ `/api/order/**`, `[REST, JSON]` |
| API Gateway | Service Discovery | Looks up healthy instances `[REST, JSON]` |
| Group Microservices | Service Discovery | Registers on start-up and sends heartbeats `[REST, JSON]` |
| Frontend | API Gateway | Mục đích của kết nối thông báo `[WebSocket, JSON]` |
| API Gateway | Notification Service | Cùng mục đích `[WebSocket, JSON]` |
| Service | Service khác | Mục đích `[Kafka, <topic>]` |
| Service | Database của nó | Read/Write `<dữ liệu>` |
| API Gateway | Token Revocation Store | Checks token revocation |
| Group Microservices | Token Revocation Store | Checks token revocation |
| Service hoặc API Gateway | Redis khác mà nó dùng | Read/Write `<dữ liệu>` |
| Service | PP, và chiều ngược lại | Mục đích `[Kafka, <topic>]`, không qua gateway |
| Service | PP, với PP-API-01 và PP-API-09 | Mục đích `[REST over HTTPS, JSON]`, hai API này chỉ chạy REST |
| Search Service, Order Service, Review Service | PMS, và chiều ngược lại | Mục đích `[Kafka, <topic pms.*>]` theo contract PMS, không qua gateway (BE-U09). Review Service trả lời PMS về rating summary và review (K57) |
| Service | Hệ thống ngoài | Mục đích và giao thức thật, ví dụ `[OAuth2]` |

PMS vẽ là hệ thống ngoài dùng chung giữa hai squad. Thầy trả lời ngày 23/11 rằng mọi team phải nối với PMS, nên Search Service và Order Service có đường tới PMS (K36). Tên topic `pms.*` theo contract PMS (T65, T66); trước khi contract được merge, ghi trong note cạnh diagram rằng tên là tạm.

### 2.2 Component: backend

Theo template mở rộng của thầy cho thiết kế dùng Kafka. `<X>` là tên service, `<C>` là tên capability. Tên component không trùng tên service đang mở.

| Hộp | Nhãn và mô tả | Vị trí |
|---|---|---|
| Security Filter | `<X> Security Filter [Component: Spring Security]`, "Checks every token itself" | Trên cùng, nếu service có HTTP endpoint |
| Dispatcher | `<X> Dispatcher [Component: Spring Boot]`, "Routes a path to a controller" | Cạnh Security Filter |
| Controller | `<C> Controller [Component: Spring Boot]`, "Define the endpoints interaction" | Mỗi capability có HTTP endpoint một hộp |
| Internal API | `Internal Interface [Component: Java Interface]`, `Internal DTOs [Component: Java Record]` | Group `Internal API`. Không vẽ group cha `API` (K92) |
| External API | `Interface [Component: Java Interface]`, `DTO In`, `DTO Out` `[Component: Java Record]`, `Kafka Listener` (bên nhận) hoặc `Kafka Requester` (bên gửi) `[Component: Spring Kafka]` | Một group cho mỗi bên giao tiếp, ví dụ `partner/`, trong group `External API` |
| Service | `<C> Service [Component: Spring Boot]`, "Handle Business Logic" | Group `service/` |
| Repository | `<C> Repository [Component: Spring Data JPA]`, "Define and Execute Queries" | Group `service/` |
| Model | `<C> Model [Component: Spring Boot]`, "Define Object Representation in the System" | Ngoài group `service/` |
| Phần khác của thiết kế | Ví dụ `PayPal Client`, `Booking Saga`, `Outbox Relay`, đều `[Component: <công nghệ>]` | Cạnh service dùng nó |

| Từ | Đến | Nhãn |
|---|---|---|
| API Gateway | Security Filter | Cùng route và giao thức như container diagram |
| Security Filter | Token Revocation Store | Checks token revocation |
| Security Filter | Dispatcher | Forward Authenticated Requests |
| Dispatcher | Controller | Route của controller |
| Controller | Internal Interface | Calls Internal API |
| Service | Interface và DTO mà nó cài đặt, hoặc cả group `Internal API` | Implements, và một mũi tên Uses DTOs |
| Kafka Listener | Interface cùng group | Calls the interface |
| Service | Kafka Requester | Calls kafka/request |
| Service | Repository | Load / save |
| Service | Model | Uses the Model |
| Repository | Model | Maps rows |
| Repository | Database | Cùng nhãn như container diagram |
| Service | Client của hệ thống ngoài | Mục đích |
| Listener, Requester, client | Service khác, PP, hệ thống ngoài | Cùng nhãn như container diagram |

Service không có HTTP endpoint thì bỏ Security Filter, Dispatcher, Controller và mũi tên từ gateway.

### 2.3 Container: frontend

Công nghệ trong bảng là ví dụ của thầy, thay bằng công nghệ CP dùng thật. Bỏ container nào CP không có.

| Hộp | Nhãn và mô tả | Vị trí |
|---|---|---|
| Vai trò người dùng | `Customer [Person]`, `Admin [Person]` | Trên cùng, ngoài boundary |
| Main | `Main [Container: React]`, "Root Component" | Trong Frontend, trên |
| Browser Router | `Browser Router [Container: React Router]`, "Route and authorize page access" | Dưới Main |
| Page | `Page [Container: React]`, "Pages of the application" | Dưới Main |
| Layout | `Layout [Container: React]`, "Store Templates, Navbar, Footer" | Cạnh Page |
| Assets | `Assets [Container: Static Files]`, "Images, icons, fonts" | Cạnh Page |
| Security | `Security [Container: React]`, mô tả việc kiểm tra quyền vào trang | Cạnh Browser Router |
| State Management | `State Management [Container: Redux]`, mô tả state được lưu | Cạnh group Components |
| Feature | `<Feature> Components [Container: React]`, mỗi feature một hộp và một mô tả riêng | Group nét đứt `Components [Container Group]` |
| Headless Components | `Headless Components [Container: React]`, logic và template dùng chung, không có nghiệp vụ | Cạnh group Components |
| Reusable | `Reusable [Container: React]`, "Atomic UI elements used by components of pages" | Dưới group Components |
| URL Config | `URL Config [Container: React]`, "Global Configuration of Backend URL" | Dưới group Components |
| HttpUtil | `HttpUtil [Container: Axios]`, "Send REST requests and store responses from the backend" | Dưới cùng trong Frontend |
| Backend | `Backend [Software System]` | Dưới cùng, ngoài boundary |

| Từ | Đến | Nhãn |
|---|---|---|
| Person | Main | Mục đích của vai trò |
| Main | Browser Router | Sets up routing |
| Main | Page | Renders the current page |
| Browser Router | Security | Checks page access |
| Browser Router | Layout | Wraps pages in the layout |
| Page | Group Components | Renders feature components |
| Group Components | Assets | Loads images and icons |
| Group Components | State Management | Reads and updates shared state |
| Group Components | Reusable | Uses atomic UI elements |
| Group Components | URL Config | Reads backend URL |
| Group Components | HttpUtil | Sends REST requests |
| Feature dùng headless | Headless Components | Uses headless logic |
| HttpUtil | Backend | Make API Calls `[REST over HTTPS, JSON]` |
| Container nhận thông báo | Backend | Mục đích `[WebSocket, JSON]` |

### 2.4 Component: frontend

| Hộp | Nhãn và mô tả | Vị trí |
|---|---|---|
| Feature | UI, hook, service của feature, đều `[Component: React]` | Diagram T37, trong `<Feature> Module [Component Group]` |
| Sub-feature | Một chuỗi UI, hook, service riêng | Một group nét đứt cho mỗi sub-feature, khi feature lớn |
| Headless | UI và hook dùng chung, đều `[Component: React]`, tên và mô tả không có khái niệm nghiệp vụ | Diagram T38 |
| Hàng xóm | Page, Assets, State Management, Reusable, URL Config, HttpUtil, container còn lại của cặp | Ngoài boundary, giữ nhãn Container |

| Từ | Đến | Nhãn |
|---|---|---|
| Page | UI | Renders `<tên UI>` |
| UI | Hook | Hành động của người dùng, ví dụ Submits the review |
| Hook | Service | Mục đích nghiệp vụ |
| Hook | State Management | Reads and updates shared state |
| UI | Reusable | Uses atomic UI elements |
| Service | URL Config | Reads backend URL |
| Service | HttpUtil | Sends REST requests |
| Feature | Headless Components | Thứ được truyền vào, ví dụ Passes the ReviewCard template |

UI không gọi service hay backend. Headless component không gọi service hay hook nghiệp vụ.

## 3. Universal rules (mọi sơ đồ)

| # | Rule |
|---|---|
| U1 | Cùng một thứ dùng cùng tên ở mọi sơ đồ. Tên mũi tên giữ nguyên khi zoom. Mũi tên gộp chỉ được tách khi level dưới cho thấy nhiều đích hoặc nhiều thứ được truyền. |
| U2 | Chỉ vẽ phần có tham gia luồng nghiệp vụ, và mỗi phần truy được về requirement mà nó phục vụ (M1-P02). |
| U3 | Mọi mũi tên có nhãn bắt đầu bằng động từ, hoặc là route. Giao thức theo note 03 mục 3. |
| U4 | Mọi hộp có mô tả riêng. Container và component luôn có công nghệ. Software System và Partner system không ghi công nghệ. |
| U5 | Số instance ghi theo note 03 mục 4. Person, hệ thống ngoài và component không có số instance. |
| U6 | Connectivity theo note 01 mục 5. |
| U7 | Bên gọi ở trên cùng, database ở dưới cùng, hệ thống ngoài ở hai bên hoặc dưới cùng và gom theo loại. Ở component diagram, hàng xóm nằm về phía mũi tên đi tới. |

Ghi chú áp dụng khi vẽ Excalidraw: mã requirement của SRS (ví dụ `CP-RATING-U01`) ghi trong note đi kèm sơ đồ, không ghi lên hình.

## 4. Spec trước khi vẽ

Trước khi vẽ, lập spec theo shape sau (để trong note đi kèm sơ đồ) để kiểm tra coverage và connectivity:

```markdown
Title and level: <Level name> Diagram: <Scope> (<Style>)
Boundaries, outer to inner: <Name> [<Type>], <Name> [<Type>]

| Name | Label | Description | Position | Requirements |
|---|---|---|---|---|

| From | To | Label with [protocol] | Requirements |
|---|---|---|---|

Legend: <element types, custom types and conventions used>
```

## 5. Critic checklist (tự kiểm tra sau khi vẽ)

| # | Check | Rule |
|---|---|---|
| 1 | Bộ diagram | Đúng diagram và đúng số lượng ở mục 1. |
| 2 | Tiêu đề | Dạng `<Tên level> Diagram: <Phạm vi> (<Kiểu kiến trúc>)`. |
| 3 | Boundary | Ghi tên và loại ở góc dưới bên trái, có boundary cha. |
| 4 | Đủ phần tử | Backend container diagram có Frontend, mọi microservice, PP và các hệ thống ngoài. Frontend container diagram có mọi vai trò. |
| 5 | Container | Hộp trong boundary là `[Container: công nghệ thật]`. |
| 6 | Component | Hộp trong boundary là `[Component: công nghệ thật]`. Hàng xóm giữ nhãn level của nó. |
| 7 | Layered completeness | Đạt L1. Không có Controller tới Repository, bên ngoài chỉ gọi vào qua Interface. |
| 8 | Service Discovery | Đạt L2. |
| 9 | Module | Không vẽ bên trong nhiều module trên cùng một diagram. |
| 10 | Database | Đặt đúng theo bên host, mô tả nói lưu dữ liệu gì. |
| 11 | Chữ | Mô tả thật, không còn "Description", "technology", "Text", "[]". |
| 12 | Mũi tên | Có nhãn, có giao thức theo note 03 mục 3, tên giữ nguyên khi zoom. |
| 13 | Legend | Đủ theo note 03 mục 5. |
| 14 | Luồng tính năng | Lần theo được một luồng từ đầu tới cuối, tên khớp data model, API contract và các sơ đồ khác. |

Khi **sửa** một sơ đồ đã có, giữ nguyên mọi phần tử và quan hệ mà thay đổi không chạm tới. Chỉ sửa thêm ở level khác những gì cần để các sơ đồ vẫn khớp nhau.

## 🔗 Liên kết kiến thức
- [[c4-rules/01-c4-modeling-rules|C4 Modeling Rules]]
- [[c4-rules/03-excalidraw-c4-drawing|Excalidraw C4 Drawing]]
- [[c4-rules/04-c4-review-and-discussion|C4 Review and Discussion]]
- [[technical-documents/c4/00-index|C4 Architecture]]
