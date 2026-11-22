---
tags: [c4-rules, c4, review, pps]
aliases: [C4 Review and Discussion, C4 Design Discussion Frame]
source: "Convention C4 của thầy (bản chốt 2026-11-17), khung justification thầy chốt ngày 2026-11-17, M1-P03"
---
# 🧪 C4 Review và Design Discussion

> [!abstract] TL;DR
> Hai khung cố định dùng khi viết phần giải thích thiết kế và khi tự review sơ đồ C4. Design discussion có sáu thuộc tính chất lượng của M1-P03, mỗi đoạn theo khung năm phần của thầy. Review luôn có năm phần và luôn chấm thêm Connectivity cùng hai mandatory checks L1/L2.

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
| 3 | Evidence | Chỉ phần tử, mũi tên, mô tả có trên diagram, data model, hoặc fact trong đề. |
| 4 | Explanation | Cơ chế, kể bằng danh từ của RoomScanner. Tình huống giả định nằm ở đây. |
| 5 | Context | RoomScanner được hay mất gì: khách, doanh thu, chi phí, thời gian ra tính năng, uptime, dữ liệu. |

Đoạn ưu điểm không nhắc tới hạn chế và đoạn hạn chế không khen. Trade-off thể hiện bằng các đoạn riêng.

> Liên hệ rubric Milestone 1: M1-P03 yêu cầu hai ưu điểm và hai hạn chế cho mỗi thuộc tính, kèm ví dụ cụ thể từ hệ thống. Tiêu chí Presentation chấm khả năng giải thích các ý này khi interview.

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
- [[c4-rules/03-excalidraw-c4-drawing|Excalidraw C4 Drawing]]
- [[assignment-requirements/milestone-1/01-milestone-1-overview|Milestone 1 Overview and Rubric]]
