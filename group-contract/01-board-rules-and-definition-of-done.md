---
tags: [group-contract, teamwork, board, pps]
aliases: [Board Rules and Definition of Done, Quy tắc board và DoD]
---
# 📋 Quy tắc board, Definition of Done và stand-up của Team 18

> [!abstract] Tóm tắt
> Checklist Definition of Done theo loại việc và quy tắc dùng Customer-Portal-Board của Team 18 (Customer Portal), chép từ mục 5 và mục 6 của note chia việc M1 theo trạng thái tối 2026-11-23. Từ ngày 24/11 bản này được sửa trực tiếp: loại QA cho evidence lấy từ API contract hoặc đề, và loại DM có thêm dòng quy ước data model (K45, K46). Mục 3 là quy tắc stand-up, chép từ mục 4 của kế hoạch tuần 23–27/11. Áp dụng cho mọi task của CP trên board; team PP có thể dùng để đối chiếu khi hai team làm chung. DoD riêng của từng task M1 vẫn nằm trong issue của task đó trên board.

**Điều hướng:** ⬆ [[group-contract/00-index|Group Contract]]

## 1. Definition of Done

Khi tạo task trên board, chép checklist của loại việc vào phần mô tả của issue (TW-U01). Mọi loại trừ DOC kết thúc bằng hai mục chung:
- [ ] Reviewer đã góp ý, owner ghi cách xử lý từng góp ý trong PR hoặc comment của issue (TW-M02)
- [ ] Đã merge vào `main` và đối chiếu với phần liên quan của người khác (cột Staging)

**DM, data model của service**
- [ ] Mỗi entity có field, kiểu dữ liệu, khoá chính và tham chiếu tới entity khác
- [ ] Ghi shard key và lý do, nếu service có shard
- [ ] Ghi bản sao dữ liệu nhận qua Kafka và event cập nhật bản sao đó
- [ ] Tên field khớp API contract
- [ ] Vẽ bằng Excalidraw theo [[technical-documents/sdd/04-data-model-conventions|quy ước data model]] của squad (K45, K46): mỗi service một file có legend ở trên cùng, cột khoá `PK`, `FK`, `UK`, `SK`, `RF`, enum ghi `ENUM(...)` đủ giá trị theo `01-shared-types.md`, stub xám cho bảng của service khác, và đã chạy checklist ở mục 10 của quy ước. Mermaid chỉ để nháp
- [ ] Kiểm tra: đi qua từng requirement của mảng và chỉ ra entity, field phục vụ requirement đó (M1-P01)

**SPEC, mô tả container của service**
- [ ] Trách nhiệm của service, công nghệ và database
- [ ] Topic Kafka service phát và nhận, kèm tên event
- [ ] Kết nối với PP và hệ ngoài, mỗi kết nối ghi protocol REST, WebSocket hoặc Kafka
- [ ] Nếu service có HTTP endpoint: ghi API Gateway kiểm tra token trước và Security Filter của service kiểm tra lại (O2 của c4-rules)
- [ ] Kiểm tra: khớp đề xuất bounded context đã chốt và API contract

**DIA, diagram**
- [ ] Vẽ theo quy ước C4 của thầy (T22)
- [ ] Mỗi hộp có trách nhiệm ngắn, container và component có thêm công nghệ. Đường REST, WebSocket, Kafka và đường tới hệ ngoài ghi protocol (ARCH-D05), còn đường trong process, tới database và cache chỉ ghi mục đích
- [ ] Với component diagram, container khác, PP và hệ ngoài vẽ thành hộp không có cấu trúc bên trong (ARCH-D04)
- [ ] File nguồn và ảnh xuất ra nằm trong `technical-documents/c4/`
- [ ] Kiểm tra: lần theo một luồng tính năng trên diagram từ đầu tới cuối mà không thiếu đường nào, và tên service, topic, entity khớp data model cùng các diagram khác (M1-P02, ARCH-D06)

**RPT, đoạn report của service**
- [ ] Trách nhiệm của service, entity chính và quan hệ giữa chúng (M1-D01)
- [ ] Một luồng tính năng đi qua frontend, gateway, service, data store và PP hoặc hệ ngoài, có dẫn tới diagram (M1-P02)
- [ ] Kiểm tra: mọi tên dùng trong đoạn report đều có trong diagram hoặc data model

**QA, thuộc tính chất lượng**
- [ ] Hai ưu điểm và hai hạn chế, mỗi ý dùng ví dụ cụ thể từ thiết kế CP (M1-P03)
- [ ] Mỗi đoạn theo khung năm phần của thầy: quality, claim, evidence, explanation, context. Đoạn ưu điểm không nhắc tới hạn chế
- [ ] Kiểm tra: mỗi evidence chỉ ra được trên diagram hoặc data model sẽ nộp, trong API contract, hoặc trong đề

**API, phần contract**
- [ ] Request và response JSON có kiểu của từng field (TW-M01) và ví dụ JSON (TW-U04)
- [ ] Ghi service nào của CP sở hữu API hoặc topic
- [ ] Kiểm tra: ví dụ JSON khớp kiểu field đã khai báo

**DOC, biên bản họp**
- [ ] Ghi did, do và blocks của từng người (TW-S04)
- [ ] Việc đang chờ PP hoặc thầy ghi ở blocks
- [ ] Toàn văn nằm trong issue trên board trong 24 giờ sau buổi họp; không lưu bản trong vault (K40)
- [ ] Kiểm tra: biên bản có đủ người dự, quyết định và action item
- [ ] Reviewer đã kiểm tra và comment trên issue (TW-M02)

**UI, wireframe**
- [ ] Mỗi màn hình của mảng có wireframe theo style trong [[design-rationales/frontend-design-rationales/01-ui-styles-rationale|rationale UI]]
- [ ] Mỗi màn hình ghi requirement nó phục vụ và headless component dùng lại, nếu có
- [ ] Kiểm tra: đi hết luồng tính năng của mảng trên các wireframe

DoD riêng của từng task M1 nằm trong issue của task đó trên board; bản gốc ở mục 5 của [[sandbox/planning/plan-milestone-1/05-m1-task-split|note chia việc]].

## 2. Quy tắc trên board

Board [Customer-Portal-Board](https://github.com/orgs/8Knights-Squad-System-Architecture/projects/4) có đủ 8 cột theo Common mục 4.1 và cột Retrospective Meeting ngay sau Documentation (K40). Thầy yêu cầu quản lý task qua GitHub Project để thầy và team kia theo dõi được tiến độ ([[assignment-requirements/lecturer-answers/01-squad-9-clarification-answers|trả lời ngày 23/11]]).

Cách dựng board:
- Bốn trường: Deadline, Estimate (h), Peer reviewer và Sprint. Sprint là trường iteration; Milestone 1 có một Sprint 1 từ 23/11 đến 4/12 (K42). Trường reviewer phải đặt tên Peer reviewer vì GitHub giữ tên Reviewer cho trường Reviewers có sẵn, và trường có sẵn đó chỉ hiện reviewer của pull request.
- Mỗi task là một issue của repo `cps-customer-portal-master`, giao cho owner, gắn milestone "Milestone 1" (riêng bảy feature T57 đến T63 chưa giao, không gắn milestone, mang nhãn `enhancement`) và một trong tám nhãn: `data-model`, `architecture`, `ux-ui`, `report` (bốn mảng đóng góp của TW-S07), `api-contract`, `teamwork`, `minutes`, `optional`.
- Task của tuần đầu nằm ở Sprint Backlog. Task của tuần cuối nằm ở Product Backlog và chuyển sang Sprint Backlog ở buổi review giữa sprint (T44).
- Nội dung task viết bằng tiếng Anh vì thầy đọc board khi chấm. Mỗi issue có bảng owner, reviewer, hạn, giờ, sprint và checklist DoD lấy từ mục 1.

Quy tắc khi làm việc trên board:
- Issue chỉ dẫn tới nguồn chính thức: đề, Canvas và các folder chính thức của vault. Không dẫn tới `sandbox/`, vì sandbox chỉ là planning đang làm dở. Nội dung nào task cần mà chỉ có trong sandbox thì chép sang folder chính thức trước rồi mới dẫn tới.
- Từ Sprint Backlog trở đi, task phải có assignee, deadline, estimate và DoD dạng checklist (TW-S03, Common mục 4.1).
- Task đi lần lượt qua Sprint Backlog, In-Progress, Review, Staging và Done. M1 không cần cột Deployment. Task bỏ qua một cột, hoặc vào Done khi DoD chưa tick hết, là task không hợp lệ, và số task không hợp lệ phải dưới 10% số task vào Done (TW-U02).
- Với việc thiết kế, team coi Staging là bước đã merge vào `main` và đã đối chiếu với phần liên quan của người khác.
- Góp ý của reviewer và cách owner xử lý nằm trong PR hoặc comment của issue (TW-M02). PR ghi "Refs #số-issue" thay vì "Closes", vì workflow mặc định của board chuyển issue vừa đóng thẳng sang Done, bỏ qua Staging.
- Biên bản stand-up và task "API contract" (T53) nằm ở cột Documentation; review và retrospective (T44, T67) nằm ở cột Retrospective Meeting. Toàn văn biên bản chỉ nằm trong issue, không lưu bản trong vault (K40).
- Đổi trạng thái task ngay khi bắt đầu hoặc xong một bước, vì thầy chấm việc dùng board thường xuyên (TW-U03).

## 3. Stand-up

Chép từ mục 4 của [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan|kế hoạch tuần 23–27/11]].

**Stand-up (TW-S04).** Mỗi tuần ít nhất hai buổi. Biên bản ghi did, do, blocks của từng người và được upload lên Project Board trong 24 giờ sau buổi họp. Nếu squad gặp vấn đề tích hợp trong buổi retrospective với thầy, thầy sẽ đọc các biên bản ghi blocks, và team thiếu biên bản hoặc gây trễ bị trừ điểm teamwork. Vì vậy, việc nào CP đang chờ PP (gateway, review contract, các phần bonus) phải được ghi vào cột blocks.

## 🔗 Liên kết kiến thức
- [[design-rationales/01-decisions-log|Decisions Log]]
- [[sandbox/planning/plan-milestone-1/05-m1-task-split|Chia việc M1]]
- [[c4-rules/00-index|C4 Rules]]
- [[assignment-requirements/milestone-1/01-milestone-1-overview|Milestone 1 Overview and Rubric]]
