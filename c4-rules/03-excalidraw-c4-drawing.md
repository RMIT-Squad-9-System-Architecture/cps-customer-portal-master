---
tags: [c4-rules, c4, excalidraw, pps]
aliases: [Excalidraw C4 Drawing, Quy tắc vẽ C4 bằng Excalidraw, Multi-instance Rule]
---
# ✏️ Vẽ C4 bằng Excalidraw

> [!abstract] TL;DR
> Mọi sơ đồ C4 của CP (Context, Container, Component, Sequence, Deployment) **bắt buộc vẽ bằng Excalidraw** (plugin Obsidian Excalidraw, hướng dẫn tại [[obsidian-skills/05-excalidraw|Excalidraw Skill]]), không dùng Mermaid hay PlantUML cho sơ đồ C4 nộp bài. Ký hiệu và nhãn theo convention của thầy. Container chạy nhiều instance vẫn là **một hộp**, số instance ghi trong mô tả.

**Điều hướng:** [[c4-rules/00-index|🏠 C4 Rules]] · Prev: [[c4-rules/02-c4-level-rules|C4 Level Rules]] · Next: [[c4-rules/04-c4-review-and-discussion|C4 Review and Discussion]]

## 1. Công cụ và vị trí file

| Hạng mục | Quy định |
|---|---|
| Công cụ | Obsidian Excalidraw plugin (file `.excalidraw.md`). Agent có thể dùng Excalidraw CLI của plugin (Obsidian ≥ 1.12.2, xem lệnh `obsidian-excalidraw-plugin:help`) theo [[obsidian-skills/05-excalidraw\|Excalidraw Skill]] (K65). |
| Cài đặt trên mỗi máy | Tắt **Compress Excalidraw JSON in Markdown** để PR và agent đọc được file. Bật **Auto-export SVG** và **Keep the .SVG and/or .PNG filenames in sync with the drawing file**. Tắt **Export image with theme** để ảnh luôn nền sáng. |
| Thư viện | "C4 Architecture" của Dmitry Burnyshev. Tải file tại [libraries.excalidraw.com](https://libraries.excalidraw.com) rồi mở từ menu Library. Nhãn mẫu của thư viện phải sửa theo mục 2. |
| Không dùng | Mermaid, PlantUML/C4-PlantUML hoặc ảnh chụp tay cho sơ đồ C4 chính thức. Mermaid vẫn được dùng cho sơ đồ minh họa trong note (theo Obsidian Skills, K65). |
| Vị trí | `technical-documents/c4/`, một file Excalidraw cho mỗi sơ đồ, kèm một note Markdown giải thích (spec, requirement, luồng tính năng). |
| Đặt tên | `NN-<level>-<scope>.excalidraw.md`, theo bảng ở note 02 mục 1, ví dụ `01-container-backend.excalidraw.md`. |
| Nhúng | Note giải thích nhúng bằng `![[technical-documents/c4/<file>.excalidraw]]`. Commit kèm ảnh `<file>.excalidraw.svg` được xuất tự động. |
| Index | Thêm file mới vào `technical-documents/c4/00-index.md` cùng đợt. |

## 2. Ký hiệu element

| Element | Hình dạng Excalidraw | Nhãn |
|---|---|---|
| Person | Ellipse (đầu) và rectangle bo góc (thân), group lại | `Customer [Person]` |
| Hệ thống của nhóm, Frontend, Backend | Rectangle bo góc, hoặc boundary khi đang mở | `Frontend [Software System]` |
| External System | Rectangle bo góc | `PayPal [Software System]` |
| Managed DB bên thứ ba | Hình trụ, ngoài boundary hệ thống | `MongoDB Atlas [Software System]` |
| Hệ thống của team khác trong squad | Rectangle bo góc | `Provider Portal [Partner system]` |
| Container | Rectangle bo góc | `Order Service [Container: Spring Boot]` |
| Container, database tự host | Hình trụ | `Order Database [Container: PostgreSQL Database]` |
| Container, cache tự host | Rectangle bo góc | `Review Cache [Container: Redis]` |
| Container, thư viện dùng chung | Rectangle bo góc | `Shared DTOs [Container: Java Module]` |
| Container, frontend | Rectangle bo góc | `Page [Container: React]` |
| Component | Rectangle bo góc | `Order Controller [Component: Spring Boot]` |
| System / Container boundary | Rectangle bo góc **nét mảnh, liền**, không nền | `Backend [Software System]`, `Order Service [Container]` |
| Group | Rectangle bo góc **nét đứt**, không nền | `Components [Container Group]`, `Login [Component Group]` |

Dùng màu mặc định của thư viện shape. Nếu dùng màu để phân biệt thì giữ nhất quán và giải thích trong legend.

Nội dung chữ trong mỗi box theo thứ tự 3 phần:

```text
<Name>
[<Kind>: <Technology>]

<Một câu ngắn nói hộp làm gì>
```

Ví dụ: `Review Service` / `[Container: Spring Boot]` / `Stores reviews and answers rating requests`. Boundary ghi tên dòng trên, `[<Loại>]` dòng dưới ở **góc dưới bên trái**, và không ghi công nghệ.

## 3. Quan hệ (arrow)

| Quy định | Chi tiết |
|---|---|
| Hình dạng | Arrow một chiều, đi từ **bên gọi hoặc bên gửi** tới **bên nhận**. Tránh cắt chéo. |
| Binding | Đầu và cuối arrow phải **bind** vào element để không bị rời khi di chuyển box. |
| Nhãn | Dòng 1 là mục đích, bắt đầu bằng động từ. Dòng 2 là `[<Giao thức>, <Định dạng hoặc topic>]` khi áp dụng. Lời gọi giữa các module hoặc service ghi ý nghĩa nghiệp vụ. |
| Giao thức | Đường REST, Socket, Kafka và đường tới hệ thống ngoài ghi giao thức. Lời gọi trong cùng process, đường tới database và cache chỉ ghi mục đích, như template của thầy. |
| Cách ghi giao thức | `[REST over HTTPS, JSON]` qua internet, `[REST, JSON]` trong mạng nội bộ, `[WebSocket, JSON]`, `[Kafka, <topic>]`. Giao thức khác ghi tên thật. |
| Kafka | **Không vẽ hộp broker.** Arrow đi thẳng giữa hai bên. Request và response là hai arrow ngược chiều. Topic cùng chiều và cùng mục đích có thể chung một arrow, liệt kê đủ tên. |
| Tên topic | Với PP lấy đúng tên trong API contract (tiền tố `rs.`). Nội bộ CP dùng tên event có tiền tố `cp.`, ví dụ `cp.membership.changed` (K52, như O3 ở `c4-rules/01`). Với PMS theo contract PMS. |
| Nối group | Được phép. Legend PHẢI có hai câu nguyên văn của thầy ở mục 5. |
| Nét | Một kiểu nét cho cả bộ diagram. Nếu cần phân biệt, nét đứt chỉ dành cho phụ thuộc lúc build, ví dụ "Imports DTOs". |

```text
Requests a quote
[Kafka, rs.booking.quote.request]
```

## 4. Rule nhiều instance (quy ước dự án)

> Quy ước riêng của dự án, vì convention của thầy không quy định cách thể hiện instance và coi hộp trùng là lỗi.

| # | Rule |
|---|---|
| MI-1 | Container có N instance vẫn vẽ **một box**. Không vẽ các box chồng nhau. |
| MI-2 | Số instance là một câu trong mô tả, ví dụ "Runs 2 instances registered with Service Discovery." |
| MI-3 | Tên box không có hậu tố `x N`, để tên giữ nguyên giữa các level. |
| MI-4 | Container autoscale ghi dải trong mô tả, ví dụ "Runs 2 to 10 instances.", khi thiết kế có quy định. |
| MI-5 | Không có requirement hay thiết kế nào quy định số instance thì không ghi. |
| MI-6 | Database có replica vẫn là một hình trụ, mô tả ghi "Primary + 2 replicas". |
| MI-7 | Shard khác replica vì chứa dữ liệu khác nhau: mỗi shard một hình trụ, tên riêng, mô tả ghi shard key. |
| MI-8 | Không áp dụng cho Person, External System, Component và boundary. |
| MI-9 | Số instance trên hình, trong mô tả container và trong design discussion phải **khớp nhau**. |

Minh họa:

```text
┌──────────────────────────────────────────┐
│ Review Service                           │
│ [Container: Spring Boot]                 │
│                                          │
│ Stores reviews and answers rating        │
│ requests. Runs 2 instances registered    │
│ with Service Discovery.                  │
└──────────────────────────────────────────┘
```

## 5. Legend và trình bày

| Quy định | Chi tiết |
|---|---|
| Tiêu đề | Góc trên, dạng `<Level name> Diagram: <Scope> (<Style>)`. |
| Legend | Bắt buộc. Liệt kê các loại element đã dùng, các loại riêng, ý nghĩa của nét đứt và các câu bên dưới khi có dùng. |
| Font | Một font thống nhất (Normal). Tên hộp cỡ lớn hơn. Nét kiểu Architect. |
| Export | SVG nền sáng, chữ đọc được ở 100% khi chèn vào report. |
| Nhất quán | Cùng một thứ dùng cùng tên ở mọi level. Vị trí tương đối giữ giống nhau giữa các sơ đồ. |

Các câu dùng trong legend:
- "A Partner system is the subsystem of the other team in the squad."
- "The Kafka broker is not drawn. An arrow labelled `[Kafka, <topic>]` is a message on that topic."
- "When we draw an arrow connects to a group, the 'from' container has a relationship to ALL inner group elements."
- "When we draw an arrow connects a group to an element, ALL elements in the group has a relationship the connected element."

Hai câu cuối là nguyên văn của thầy, không sửa ngữ pháp.

## 6. Checklist trước khi lưu sơ đồ

- [ ] Đã vẽ bằng Excalidraw, file nằm trong `technical-documents/c4/` và đã cập nhật index
- [ ] Đúng level và đúng boundary theo [[c4-rules/02-c4-level-rules|Level Rules]]
- [ ] Mọi container/component có `[Kind: Technology]`, mọi arrow có nhãn và giao thức theo mục 3
- [ ] Mọi element có ít nhất một quan hệ
- [ ] L1: component diagram backend đủ Controller, Service, Repository, Model, Interface và DTO
- [ ] L2: có Service Discovery, hai mũi tên bắt buộc và hai câu của legend
- [ ] Không có hộp Kafka broker, không có box chồng nhau
- [ ] Có legend, file không bị nén, có SVG đi kèm và note giải thích

## 🔗 Liên kết kiến thức
- [[c4-rules/01-c4-modeling-rules|C4 Modeling Rules]]
- [[c4-rules/02-c4-level-rules|C4 Level Rules]]
- [[technical-documents/c4/00-index|C4 Architecture]]
