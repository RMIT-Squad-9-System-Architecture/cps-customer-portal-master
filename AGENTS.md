---
tags: [project-rules, pps]
aliases: [PPS Project Rules, PPS Agent Instructions]
---
# PPS Customer Portal — Project Rules

> [!abstract] Phạm vi
> Quy định cấu trúc, trạng thái dự án và cách làm việc trong repository master của PPS Customer Portal. Các quy định này áp dụng cho mọi contributor và mọi tác nhân tự động.

**Điều hướng:** [[00-index|🏠 Project Index]] · [[obsidian-skills/00-index|Obsidian Skills]]

## 1. Trạng thái dự án

Số liệu lấy lúc 01:34 ngày 02/12/2026 từ board, các PR và xác nhận của lead. Nguồn chính cho từng task là Customer-Portal-Board (org project 4); khi bảng dưới đây khác board thì theo board.

| Hạng mục | Trạng thái hiện tại |
|---|---|
| Milestone 1 | Active. M1 chạy một sprint (Sprint 1) từ 23/11 đến 04/12, nộp bài lúc 18:00 ngày 04/12/2026 |
| Board | 65 task của M1 (T01 đến T56, T64 đến T72): 35 Done, 7 Staging, 5 Review, 1 In-Progress, 6 Sprint Backlog, 8 Documentation, 2 Retrospective Meeting, 1 Progress Meeting with Lecturer. Bảy task của M2 (T57 đến T63) nằm ở Product Backlog. Chín task đã quá hạn mà vẫn ở Review hoặc Staging: T05, T08, T14 và T66 ở Review; T01, T23, T64, T65 và T69 ở Staging. Không tính các task ở ba cột lưu biên bản (Documentation, Retrospective Meeting, Progress Meeting with Lecturer) |
| API contract 1.0.0 | PR #3 của contract đã merge vào `main` thành d290c63 lúc 14:54 ngày 01/12, sau khi Quân approve (29/11) và Hải approve thay PP trong comment lúc 14:38 ngày 01/12. T24 đã Done. T01 và T23 nằm ở Staging chờ Đạt sửa hai điểm của T47 (#48). Bốn góp ý đã nhận (ba của Hải, một của Quân) sẽ vào một PR contract tiếp theo, mở sau khi pms#6 merge |
| PMS với Squad 10 | Kế hoạch PMS (T64) đã merge ở `pms-master` (PR #3 ngày 30/11, bổ sung ở PR #8 đến #10); T64 ở Staging. Phần tìm kiếm của contract PMS (T65) đã merge: draft 0.1 ở PR #5 và draft 0.2 ở PR #7 ngày 30/11; T65 ở Staging. Phần booking (T66, draft 0.1 ở pms#6) và phần Provider Portal của Team 17 (pms#11) còn mở. Hai PR này merge khi Squad 10 approve, hoặc lúc 12:00 ngày 02/12 theo mốc dự phòng đã báo |
| Data model | Data model của sáu service đã merge: order-service (T02), premium-service (T09), identity-service (T15), search-service và notification-service (T25), review-service (T34). Bản tổng của CP (T36) cũng đã merge. Data model của squad (T05) đang ở Review |
| Sơ đồ C4 | Sáu sơ đồ của Common Requirements 2.1 đã merge: backend container (T27), backend component của order-service (T04) và premium-service (T11), frontend container (T17), hai frontend component (T37, T38). Ngoài ra còn context diagram (`c4/07`) và sequence diagram của checkout (`c4/08`) |
| Lịch gần nhất | Ghép report M1 (T30) và tập dượt phỏng vấn (T55) hạn 03/12. Nộp bài M1 lúc 18:00 ngày 04/12 (T32), cùng hạn với Contribution Declaration (T31), stand-up 2 của tuần 30/11–4/12 (T46), sprint review và retrospective (T67). Phỏng vấn M1 tại trường theo thông báo ngày 26/11 của thầy: SGS ngày 5/12 hoặc 9/12, Hà Nội ngày 7/12 |
| Milestone 2 | N/A |
| Repository ứng dụng | Chưa clone; `codebase/` đang để trống và được Git ignore |
| DevOps variable registry | Biến của môi trường live (T151, K96) khai báo tại `technical-documents/devops/01-live-variable-registry.md` ngày 15/12; biến mới khai báo ở đó cùng PR với thay đổi Compose |

Chỉ cập nhật trạng thái khi có bằng chứng trong tài liệu hoặc xác nhận của người dùng. Không tự suy diễn tiến độ, quyết định đã duyệt, đóng góp thành viên hay trạng thái triển khai.

## 2. Cấu trúc thư mục và trách nhiệm

| Thư mục | Trách nhiệm |
|---|---|
| `assignment-requirements/` | Lưu yêu cầu assignment và nguồn chính thức. Phải tuân thủ nghiêm ngặt; ưu tiên tối đa hóa điểm theo rubric tại `milestone-1/01-milestone-1-overview.md`. Không sửa nội dung PDF nguồn. |
| `c4-rules/` | Bộ quy tắc bắt buộc khi thiết kế, vẽ, review và giải thích sơ đồ C4 (nguồn: convention C4 của thầy, cùng quy ước riêng của dự án về Excalidraw và multi-instance). Ưu tiên cao hơn `knowledge/` và sơ đồ cũ. |
| `codebase/` | Chứa các repository ứng dụng sẽ được clone vào sau này. Thư mục này bị ignore toàn bộ; không đưa mã ứng dụng vào repository master. |
| `design-rationales/` | Lưu các quyết định/đề xuất thiết kế kỹ thuật. Mọi prompt thể hiện ý định thay đổi kỹ thuật phải được ghi lại tại đây; phân biệt rõ đề xuất với quyết định đã duyệt. |
| `documents/` | Lưu tài liệu phi kỹ thuật của dự án, ví dụ branding và tài liệu stakeholder. |
| `group-contract/` | Lưu nội quy, cam kết và quy trình phối hợp của dự án. |
| `group-contract/pool/` | Theo dõi điểm/đóng góp từng thành viên cùng tiêu chí và bằng chứng; không tự chấm hoặc ghi điểm nếu chưa có căn cứ/xác nhận. |
| `knowledge/` | Lưu kiến thức vận dụng cần tham khảo, đánh giá và cân nhắc trong dự án. |
| `meeting-minutes/` | Không dùng để lưu biên bản. Thầy trả lời ngày 23/11: "the meeting minutes and retrospective meetings must be included in the corresponding column of your GitHub Project, NOT inside your GitHub repository (the code base) or any other platform". Biên bản stand-up nằm trong issue ở cột Documentation, review và retrospective ở cột Retrospective Meeting của Customer-Portal-Board (K40). Folder giữ lại để không gãy liên kết. |
| `obsidian-skills/` | Chuẩn tài liệu bắt buộc. Mọi tài liệu viết hoặc chỉnh sửa trong dự án phải strictly follow các quy định tại đây. |
| `sandbox/` | Lưu planning theo dự án/task và handoffs. Handoff có thể ngắn gọn, nhưng phải liên kết tới tài liệu liên quan; khi tạo rationale mới, thêm liên kết tới rationale trong handoff thích hợp. |
| `technical-documents/` | Lưu tài liệu kỹ thuật, kiến trúc, SRS/technical updates và các thay đổi kỹ thuật. Mọi thay đổi code/thiết kế kỹ thuật phải cập nhật tài liệu liên quan tại đây. |
| `technical-documents/devops/` | Registry các biến/cấu hình kiểm soát build, environment và deploy. Với mỗi biến cần ghi tên, mục đích, môi trường/phạm vi, bắt buộc hay tùy chọn, nguồn/owner, quy tắc giá trị và có phải secret hay không. Không commit giá trị secret. |
| `templates/` | Lưu các mẫu tài liệu dùng cho công việc dự án; bổ sung mẫu khi có nhu cầu thực tế, không tạo placeholder. |

Mọi thư mục dùng để chứa tài liệu Markdown phải có `00-index.md` làm mục lục. Thư mục chỉ chứa code, PDF hoặc media không bắt buộc có index; các thư mục nội dung hiện chưa có tài liệu vẫn chỉ có index, không tạo placeholder.

## 3. Quy tắc bắt buộc khi viết tài liệu

**Strictly follow `obsidian-skills/` khi tạo hoặc chỉnh sửa bất kỳ tài liệu nào trong dự án — không có ngoại lệ.** Trước khi viết, đọc `obsidian-skills/04-vault-conventions.md`; nếu dùng Mermaid hoặc chart, đồng thời làm theo `03-mermaid-guidelines.md`, `01-obsidian-charts.md` và/hoặc `02-obsidian-chartsview.md`.

- Note nội dung phải theo thứ tự: frontmatter, một H1, callout `[!abstract]` tóm tắt, điều hướng, nội dung, và `## 🔗 Liên kết kiến thức`.
- `00-index.md` là mục lục, không phải note nội dung: có frontmatter `tags: [moc, ...]`, H1, abstract, link lên index cha và bảng danh sách các note/thư mục con.
- Dùng wikilink đường dẫn đầy đủ theo quy ước vault; cập nhật index của thư mục và index cha khi thêm, đổi tên hoặc xóa tài liệu.
- Mermaid phải tương thích với Obsidian và đảm bảo tương phản chữ/nền theo guidelines. Chart phải khai báo đúng cú pháp plugin; radar dùng thang 1–5 và `beginAtZero: true`.
- Biên bản họp giữ nội dung raw; không diễn giải lại quyết định hay phát biểu. Biên bản nằm trong mô tả issue trên board, nên không có frontmatter: loại họp, kênh họp và sprint ghi trong bảng thông tin buổi họp (K40).

## 3a. Quy tắc bắt buộc khi vẽ C4

**Mọi sơ đồ C4 (Context, Container, Component, Sequence, Deployment) phải vẽ bằng Excalidraw** theo hướng dẫn `obsidian-skills/05-excalidraw.md`, và strictly follow bộ quy tắc trong `c4-rules/`, theo convention của thầy. Không dùng Mermaid/PlantUML cho sơ đồ C4 chính thức; Mermaid vẫn được dùng cho sơ đồ minh họa trong note (K65, cùng luật với PP).

1. Đọc theo thứ tự trước khi vẽ: `c4-rules/01-c4-modeling-rules.md` (ưu tiên cao nhất sau đề bài), `02-c4-level-rules.md`, `03-excalidraw-c4-drawing.md`, `04-c4-review-and-discussion.md`.
2. Khi xung đột: đề bài, rubric và câu trả lời của thầy thắng trước, rồi tới `c4-rules/01`, rồi các note còn lại. `c4-rules/` thắng `knowledge/`, C4 chuẩn và sơ đồ cũ. Ghi rõ convention đã dùng.
3. Luôn chạy mandatory checks **L1** (đủ Controller, Service, Repository, Model, Interface và DTO) và **L2** (`Service Discovery` cho microservices) trước khi hoàn thành.
4. **Container nhiều instance**: vẽ đúng N box giống nhau chồng lên nhau, lệch nhẹ sang phải và xuống dưới để thấy là nhiều instance; box trên cùng ghi `<Name> x N` và mô tả vẫn ghi số instance; autoscale vẽ theo số tối thiểu và ghi `Instances: min..max` (K72, theo PP; chi tiết MI-1 đến MI-10 trong `c4-rules/03-excalidraw-c4-drawing.md`).
5. Lưu file `.excalidraw.md` trong `technical-documents/c4/`, kèm ảnh SVG và note giải thích (spec, requirement, luồng tính năng), rồi cập nhật index.

## 3b. Quy tắc bắt buộc khi vẽ data model

**Mọi data model (ERD) vẽ bằng Excalidraw** và strictly follow `technical-documents/sdd/04-data-model-conventions.md`, bộ quy ước chung của squad mà CP nhận từ PP (K45, K46). Mermaid chỉ dùng để nháp.

1. Mỗi service một file `technical-documents/sdd/images/<service>-erd.excalidraw.md`, kèm ảnh SVG xuất từ file đó và một note trong `technical-documents/sdd/` giải thích data model.
2. Ký hiệu crow's foot, cột khoá `PK`, `FK`, `UK`, `SK`, `RF`, enum ghi `ENUM(...)` đủ giá trị theo `01-shared-types.md` của contract, bảng của service khác vẽ thành stub xám ngoài boundary.
3. Chạy checklist ở mục 10 của note quy ước trước khi mở PR.

## 4. Quy trình cập nhật và lưu vết

1. Với yêu cầu/ý định thay đổi kỹ thuật, tạo hoặc cập nhật rationale trong `design-rationales/`; ghi bối cảnh, quyết định/đề xuất, lựa chọn thay thế, trade-offs, tác động quality attributes và trạng thái phê duyệt.
2. Cập nhật các tài liệu liên quan trong `technical-documents/` cùng đợt với thay đổi code/thiết kế. Ghi rõ nguồn yêu cầu và liên kết rationale; không khẳng định điều chưa được xác minh.
3. Với planning hoặc giao việc, ghi kế hoạch trong `sandbox/planning/`; khi chuyển công việc/tạo rationale cần handoff trong `sandbox/handoffs/` với link tới tài liệu liên quan. Sandbox chỉ là planning đang làm dở: issue trên board và tài liệu giao cho team không dẫn tới `sandbox/`, chỉ dẫn tới folder chính thức.
4. Trước khi deploy, cập nhật variable registry trong `technical-documents/devops/`; không đặt secret thật trong tài liệu, source code hoặc repository.
5. Đối chiếu mọi thiết kế/triển khai với yêu cầu chính thức và rubric; ưu tiên phương án có bằng chứng cho functional requirements, architecture requirements, trade-offs, teamwork và khả năng giải trình trong presentation.

## 5. Milestone Tracking

| Index | Status |
|---|---|
| Milestone-1 | Active |
| Milestone-2 | N/A |

## 🔗 Liên kết kiến thức
- [[00-index|Project Index]]
- [[obsidian-skills/00-index|Obsidian Skills]]
- [[assignment-requirements/milestone-1/01-milestone-1-overview|Milestone 1 Overview and Rubric]]
- [[technical-documents/devops/00-index|DevOps Documentation]]
- [[c4-rules/00-index|C4 Rules]]
