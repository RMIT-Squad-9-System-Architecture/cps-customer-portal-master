---
tags: [c4-rules, c4, review, pps]
aliases: [C4 Review and Discussion, C4 Design Discussion Frame]
source: "Convention C4 của thầy (bản chốt 2026-11-17), khung justification thầy chốt ngày 2026-11-17, M1-P03"
---
# 🧪 C4 Review và Design Discussion

> [!abstract] TL;DR
> Hai khung cố định dùng khi viết phần giải thích thiết kế và khi tự review sơ đồ C4. Design discussion có sáu thuộc tính chất lượng của M1-P03, mỗi đoạn theo khung năm phần của thầy và nêu pattern trong phần Explanation (K41), kèm một đoạn mẫu ở mục 1.1. Review luôn có năm phần và luôn chấm thêm Connectivity cùng hai mandatory checks L1/L2.

**Điều hướng:** [[c4-rules/00-index|🏠 C4 Rules]] · Prev: [[c4-rules/03-excalidraw-c4-drawing|Excalidraw C4 Drawing]]

## 1. Khung design discussion

Dùng đúng sáu mục sau theo thứ tự. Report nộp bài viết tiếng Anh nên dùng heading ở cột phải.

| # | Heading tiếng Việt | Heading tiếng Anh |
|---|---|---|
| 1 | Khả năng bảo trì | Maintainability |
| 2 | Khả năng mở rộng chức năng | Extensibility |
| 3 | Khả năng chịu lỗi và phục hồi | Resilience |
| 4 | Khả năng mở rộng theo tải | Scalability |
| 5 | Bảo mật | Security |
| 6 | Hiệu năng | Performance |

Mỗi mục có hai đoạn ưu điểm và hai đoạn hạn chế. Mỗi đoạn có năm phần:

| # | Phần | Cách viết |
|---|---|---|
| 1 | Quality | Tên thuộc tính và hướng: advantage hoặc limitation. |
| 2 | Claim | Một câu theo định nghĩa của thuộc tính, chỉ đọc được theo một hướng. |
| 3 | Evidence | Chỉ thứ có trong bài nộp hoặc trong đề: phần tử, mũi tên, mô tả trên diagram; bảng, cột trong data model; quy định trong API contract; fact trong đề. Note nội bộ như rationale hay đề xuất bounded context không phải evidence, vì thầy không xem được. |
| 4 | Explanation | Cơ chế, kể bằng danh từ của RoomScanner, và tên pattern tạo ra cơ chế đó (K41). Tình huống giả định nằm ở đây. |
| 5 | Context | RoomScanner được hay mất gì: khách, doanh thu, chi phí, thời gian ra tính năng, uptime, dữ liệu. |

Đoạn ưu điểm không nhắc tới hạn chế và đoạn hạn chế không khen. Trade-off thể hiện bằng các đoạn riêng. Mỗi đoạn nêu pattern của chính nó trong phần Explanation, không viết thành câu riêng ở cuối đoạn, nên đoạn vẫn kết thúc bằng Context (K41).

> Liên hệ rubric Milestone 1: M1-P03 yêu cầu hai ưu điểm và hai hạn chế cho mỗi thuộc tính, kèm ví dụ cụ thể từ hệ thống. Tiêu chí Presentation chấm khả năng giải thích các ý này khi interview.

### 1.1 Đoạn mẫu

Đoạn dưới viết bằng tiếng Anh như trong report. Evidence lấy từ đề (CP-SEARCH-S01, BE-M08), API contract (PP-API-01) và backend container diagram. Hộp `Search Cache [Container: Redis]` và mũi tên "Reads/Writes cities and result pages" trong đoạn lấy đúng tên hộp và nhãn mũi tên trên backend container diagram (T27, [[technical-documents/c4/01-container-backend|Container Diagram: Backend]]); report cũng dùng đúng các tên này.

> **Performance, advantage.** The search page waits for the Provider Portal about once a day instead of on every visit. CP-SEARCH-S01 makes the customer pick a city before searching, and the API contract lets CP cache the PP-API-01 city list for 24 hours. On the backend container diagram, Search Service has the arrow "Reads/Writes cities and result pages" to Search Cache [Container: Redis], and CP keeps the list there with a 24-hour expiry, which is the backend caching BE-M08 asks for. Search Service follows the cache-aside pattern: it reads the city list from Search Cache first, and only when the list is missing or has expired does it call the Provider Portal over the network and store the answer for another 24 hours. All other visits are answered from Redis, so a slow Provider Portal at peak time does not hold them up. Almost every customer can choose a city and start searching straight away, even at the busiest booking times, so fewer of them leave before they search and RoomScanner keeps the bookings that a slow first page would lose.

| Phần | Câu trong đoạn mẫu |
|---|---|
| Quality | "Performance, advantage." |
| Claim | "The search page waits for the Provider Portal about once a day instead of on every visit." |
| Evidence | CP-SEARCH-S01 bắt khách chọn thành phố trước khi tìm (đề); contract cho CP cache danh sách thành phố của PP-API-01 trong 24 giờ (API contract); mũi tên "Reads/Writes cities and result pages" từ Search Service tới Search Cache [Container: Redis] (backend container diagram); danh sách hết hạn sau 24 giờ, đúng loại backend caching mà BE-M08 yêu cầu (đề). |
| Explanation | Pattern cache-aside: Search Service đọc Search Cache trước, chỉ gọi PP qua mạng khi danh sách chưa có hoặc đã hết hạn, rồi lưu lại 24 giờ. Các lượt mở trang còn lại được trả từ Redis, nên PP chậm lúc cao điểm không làm chậm các lượt đó. |
| Context | Gần như mọi khách chọn được thành phố và tìm ngay cả lúc đông khách, ít người bỏ đi trước khi tìm, RoomScanner giữ được booking. |

Bốn lỗi hay gặp: evidence là thứ không có trên diagram, trong data model, trong API contract hay trong đề, ví dụ một note nội bộ; claim hoặc context mạnh hơn evidence, ví dụ viết "without waiting" trong khi khách vẫn phải chờ những lúc cache trống; đoạn ưu điểm có câu "However"; đoạn dừng ở cơ chế kỹ thuật mà không nói RoomScanner được gì.

## 2. Khung review sơ đồ

Dùng đúng các mục sau, theo thứ tự:

| # | Heading | Nội dung |
|---|---|---|
| 1 | Tóm tắt nhận xét | Hai đến bốn câu: kết luận chung và vấn đề quan trọng nhất. |
| 2 | Đánh giá theo tiêu chí | Bảng `Tiêu chí \| Điểm \| Nhận xét`, điểm dạng "x/10". Các dòng gồm: đáp ứng requirement, đúng kiến trúc và level đã chọn, đúng ký hiệu theo convention của thầy, nhất quán giữa các sơ đồ, rõ ràng. Luôn thêm một dòng cho mỗi thuộc tính ở mục 1, một dòng "Connectivity" và một dòng "Mandatory checks (L1, L2)". Dòng không áp dụng ghi "N/A" kèm lý do. |
| 3 | Yêu cầu chưa đáp ứng | Requirement mà sơ đồ không cho thấy và mọi mandatory check bị trượt. Không có thì ghi "Không có". |
| 4 | Lỗi ký hiệu C4 | Lỗi theo bảng bên dưới, checklist ở note 02 mục 5 và rule MI-1 đến MI-9. |
| 5 | Đề xuất sửa (ưu tiên) | Danh sách đánh số, việc quan trọng nhất trước, đủ cụ thể để sửa ngay. |

Lỗi ký hiệu hay gặp:

| Lỗi | Vẽ đúng |
|---|---|
| Hộp bên trong boundary của component diagram gắn `[Container: …]` | `[Component: <công nghệ>]` |
| Một phần tử hoặc một hệ thống ngoài có nhiều hộp | Mỗi phần tử một hộp, đúng tên |
| Nhiều hộp dùng chung một mô tả, hoặc mô tả bị tráo | Mỗi hộp một mô tả đúng trách nhiệm |
| Còn chữ mẫu "Description", "technology", "Text", "[]" | Mô tả và công nghệ thật |
| Hộp chỉ ghi `[React]` | `[Container: React]` hoặc `[Component: React]` theo level |
| Container bên trong Frontend gắn `[Software System]` | `[Container: React]` |
| Group có nhãn rỗng | Group có tên, hoặc không có nhãn |
| Tiêu đề bị che | Tiêu đề luôn đọc được |

Chỉ nhận xét những gì có trong thiết kế, không tự thêm phần tử mà thiết kế không có.

## 🔗 Liên kết kiến thức
- [[c4-rules/01-c4-modeling-rules|C4 Modeling Rules]]
- [[c4-rules/02-c4-level-rules|C4 Level Rules]]
- [[c4-rules/03-excalidraw-c4-drawing|Excalidraw C4 Drawing]]
- [[design-rationales/01-decisions-log|Decisions Log]]
- [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|CP Bounded Context Proposal]]
- [[assignment-requirements/milestone-1/01-milestone-1-overview|Milestone 1 Overview and Rubric]]
