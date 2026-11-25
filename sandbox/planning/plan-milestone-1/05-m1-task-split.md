---
tags: [planning, milestone-1, teamwork, pps]
aliases: [M1 Task Split, Chia việc M1]
status: proposed
---
# 👥 Chia việc Milestone 1 — Đề xuất cho kickoff Team 18

> [!abstract] Tóm tắt
> Đề xuất chia việc Milestone 1 cho năm người của Team 18, lập ngày 2026-11-22. Cách chia dựa trên cách chia A (6 service) trong đề xuất bounded context và K20: mỗi người sở hữu một mảng dọc gồm data model, mô tả container, ít nhất một diagram, đoạn report và thuộc tính chất lượng tương ứng. Mỗi việc có reviewer, hạn, số giờ ước lượng và Definition of Done. Cả 63 việc đã nằm trên Customer-Portal-Board dưới dạng issue #2 đến #64 của repo vault CP; task Txx là issue số xx + 1. Việc của M1 đã giao cho owner, còn bảy feature T57 đến T63 nằm ở Product Backlog và chưa giao. Lần chỉnh tối 22/11 ghi ở mục 9. Lần chỉnh tối 23/11, theo câu trả lời của thầy, ghi ở mục 10: thêm T64 đến T67 (issue #66 đến #69; từ T64 không còn quy tắc "issue số xx + 1"). Người nhận từng mảng là đề xuất của lead; buổi kickoff xác nhận hoặc đổi, và đổi trên board theo.

**Điều hướng:** ⬆ [[sandbox/planning/plan-milestone-1/00-index|Milestone 1 Planning]] · [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan|Kế hoạch tuần 23–27/11]] · [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|Đề xuất bounded context]]

## Mục lục
1. Nguyên tắc chia
2. Ai sở hữu mảng nào
3. Việc của từng người
4. Việc chung
5. Definition of Done
6. Quy tắc trên board
7. Việc đang chờ người khác
8. Quyền GitHub
9. Điều chỉnh tối 22/11
10. Điều chỉnh tối 23/11

## 1. Nguyên tắc chia

- Mỗi người sở hữu một mảng dọc và commit bằng tài khoản của mình (K20). Lead giữ API Gateway, Service Discovery và Kafka, và đọc lại mọi PR trước khi merge để các phần khớp nhau.
- Mỗi người có sản phẩm riêng ở Data Model, System Architecture và Technical Report. TW-S07 yêu cầu đóng góp ở mọi mảng, và rubric M1 cho 0 điểm phần Data Model với người không đóng góp vào đó. UX/UI nằm ở bảng "làm nếu kịp" trong mục 4, vì M1 không yêu cầu nộp wireframe.
- Reviewer đi theo cặp, để mỗi người vừa có việc của mình vừa có góp ý cho người khác. Dat và Bach Nguyen review chéo, vì order-service và premium-service cùng dùng thư viện payment và cùng có component diagram backend. Quan và Ngoc review chéo, vì identity-service và review-service đều có shard, và FE container diagram phải khớp hai FE component diagram. Việc của Lam phần lớn do Quan và Ngoc review, ghi ở từng dòng.
- Mỗi người viết file riêng để tránh conflict: data model và đoạn report trong `technical-documents/sdd/`, diagram trong `technical-documents/c4/`. Lam vẽ BE container diagram từ năm bản mô tả container, nên không ai phải sửa chung một file diagram.
- Số giờ là ước lượng ban đầu. Owner chỉnh lại khi chuyển task sang Sprint Backlog.
- Nếu kickoff chốt cách chia khác cách chia A, hoặc chọn R1-B hay R2-B, thì mục 2 và mục 3 phải chia lại.

## 2. Ai sở hữu mảng nào

| Người | GitHub | Mảng | Diagram | Thuộc tính chất lượng | Việc thêm | Giờ |
|---|---|---|---|---|---|---|
| Dat Tran Van | trandat1305 | order-service | Component diagram backend của order-service | Resilience | Data model của squad, phần booking của contract PMS | 29 |
| Bach Nguyen | bnt-R | premium-service, gồm cả event | Component diagram backend của premium-service | Extensibility, Maintainability | | 23 |
| Quan Le Dam | damquan1001 | identity-service | FE container diagram | Security | Project Charter, Contribution Declaration, diễn tập interview | 25 |
| Lam Dao Duc | ddl0620 | search-service, notification-service, gateway, discovery, Kafka | BE container diagram | Performance | Thử PayPal, board, chuẩn bị Progress Meeting, ghép report, nộp bài, kế hoạch PMS và phần tìm phòng của contract PMS | 41 |
| Ngoc Duong Bao | ngocbduong | review-service | Hai FE component diagram | Scalability | Data model tổng của CP | 24,5 |

Giờ trong bảng chưa tính wireframe ở mục 4, thời gian review và họp.

Lý do giao như trên:
- Dat và Bach Nguyen vẽ hai component diagram backend (K06), là hai diagram nặng nhất, nên không nhận thêm việc chung lớn. Dat nhận thêm data model của squad vì order-service là service trao đổi với PP nhiều nhất.
- identity-service không có phần nào trong PR contract 1.0.0, nên Quan có thời gian viết Project Charter trong tuần đầu (hạn 27/11). Quan cũng nhận Contribution Declaration và diễn tập interview để bớt việc cho lead.
- Lam nhận search và notification vì đây là hai service ít dữ liệu nhất, và notification nhận event từ mọi service khác, hợp với vai trò giữ phần tích hợp của lead.
- Mỗi thuộc tính chất lượng giao cho người có ví dụ rõ nhất trong mảng của mình: Security ở identity (JWE, revocation token, khoá tài khoản sau 5 lần sai trong 60 giây), Resilience ở order (saga, outbox, tự hoàn tiền khi PP từ chối), Scalability ở review (shard theo `providerId`, hai instance), Performance ở search (đường nóng, cache danh sách thành phố), Extensibility và Maintainability ở premium (event và các bonus thêm vào gói Premium, thư viện payment dùng chung với order).
- Ai nhận mảng nào chưa tính sở trường của từng người, vì vault chưa ghi thông tin này. Lead đổi người ở kickoff nếu cần; cột reviewer đổi theo.

## 3. Việc của từng người

Cột DoD ghi loại checklist ở mục 5. Việc thử PayPal của lead (K23) có ở đây dưới mã T52 vì cần reviewer và DoD trên board. Các việc điều phối khác của lead (gặp lead PP, chuẩn bị kickoff) nằm ở [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan|kế hoạch tuần]].

### Dat Tran Van (trandat1305), order-service

| ID | Việc | Reviewer | Hạn | Giờ | DoD |
|---|---|---|---|---|---|
| T01 | Phần order-service trong PR contract 1.0.0: R-01, R-02, R-03, R-06, R-07 và trường `payee` trong Quote (K16), dựa trên kết quả thử PayPal của lead (K23) | Người PP review PR | 25/11 | 3 | API |
| T02 | Data model order-service: Order, payment, escrow (K12), snapshot thông tin khách, provider và phòng lúc đặt, outcome đã xử lý, outbox, bản sao validUntil (N3) và danh sách provider khách đã review (N4) | Bach Nguyen | 28/11 | 5 | DM |
| T03 | Mô tả container của order-service | Bach Nguyen | 28/11 | 1,5 | SPEC |
| T04 | Component diagram backend của order-service (K06) | Bach Nguyen | 30/11 | 6 | DIA |
| T05 | Data model của squad: bản gộp đầy đủ model CP (T36) và model PP, vẽ bằng draw.io, mỗi service một boundary (K39). Hai bên nối bằng ID, không dùng chung database | Người PP review | 1/12 | 4,5 | Riêng |
| T06 | Đoạn report của order-service, kèm luồng checkout và booking | Bach Nguyen | 2/12 | 3 | RPT |
| T07 | Resilience: hai ưu điểm và hai hạn chế | Bach Nguyen | 2/12 | 2 | QA |
| T66 | Phần booking của contract PMS với squad đối tác (K38), issue #68 | Lam; người của squad đối tác review PR | 28/11 | 2 | API |

### Bach Nguyen (bnt-R), premium-service

| ID | Việc | Reviewer | Hạn | Giờ | DoD |
|---|---|---|---|---|---|
| T08 | Phần premium-service trong PR 1.0.0: R-08 và R-09 | Người PP review PR | 25/11 | 3 | API |
| T09 | Data model premium-service: gói Premium, giao dịch mua, Event, Favorite, gợi ý nhận từ PP | Dat | 28/11 | 4 | DM |
| T10 | Mô tả container của premium-service | Dat | 28/11 | 1,5 | SPEC |
| T11 | Component diagram backend của premium-service (K06) | Dat | 30/11 | 6 | DIA |
| T12 | Đoạn report của premium-service, kèm luồng mua Premium và luồng favorite event | Dat | 2/12 | 3 | RPT |
| T13 | Extensibility và Maintainability: mỗi thuộc tính hai ưu điểm và hai hạn chế | Dat | 2/12 | 4 | QA |

### Quan Le Dam (damquan1001), identity-service

| ID | Việc | Reviewer | Hạn | Giờ | DoD |
|---|---|---|---|---|---|
| T14 | Project Charter của Team 18 theo template trên Canvas (K02) | Lam | 27/11 | 4 | Riêng |
| T15 | Data model identity-service: Account có shard theo B8, credential, liên kết SSO, role, profile, avatar, refresh token, bảng định tuyến từ email và phone sang shard | Ngoc | 28/11 | 4 | DM |
| T16 | Mô tả container của identity-service | Ngoc | 28/11 | 1,5 | SPEC |
| T17 | FE container diagram | Ngoc | 30/11 | 5 | DIA |
| T18 | Đoạn report của identity-service, kèm luồng đăng ký, kích hoạt và login | Ngoc | 2/12 | 3 | RPT |
| T19 | Security: hai ưu điểm và hai hạn chế | Ngoc | 2/12 | 2 | QA |
| T31 | Contribution Declaration M1 | Lam | 4/12 | 2 | Riêng |
| T55 | Diễn tập interview M1 theo bốn tiêu chí Presentation, kèm SOLID | Lam | 3/12 | 2 | Riêng |

### Lam Dao Duc (ddl0620), search-service, notification-service, gateway, discovery, Kafka

| ID | Việc | Reviewer | Hạn | Giờ | DoD |
|---|---|---|---|---|---|
| T20 | Thiết lập board theo việc 3 của kế hoạch tuần, rồi tạo task từ note này | Quan | Trước kickoff | 1,5 | Riêng |
| T21 | Sửa thành viên hai team GitHub theo mục 8 | Quan | 25/11 | 0,5 | Riêng |
| T22 | Đưa quy ước vẽ C4 của thầy và khung justification năm phần vào vault | Quan | 25/11 | 1,5 | Riêng |
| T23 | Phần search và gateway trong PR 1.0.0: R-04, R-05, R-11, R-12 kèm ngưỡng rate limit phía CP (B6), ví dụ email theo A2 | Người PP review PR | 25/11 | 2,5 | API |
| T24 | Mở PR 1.0.0, mời một người PP review, merge khi mọi góp ý đã có cách xử lý | Người PP review PR | 27/11 | 1,5 | API |
| T25 | Data model search-service (cache danh sách thành phố) và notification-service (lịch sử thông báo, hộp thư cho khách đang offline) | Ngoc | 28/11 | 2,5 | DM |
| T26 | Mô tả container của search, notification, gateway, Service Discovery, Redis và các topic Kafka | Ngoc | 28/11 | 1,5 | SPEC |
| T27 | BE container diagram, vẽ từ năm bản mô tả container | Quan | 30/11 | 5 | DIA |
| T28 | Đoạn report của search, notification và gateway, kèm luồng tìm phòng | Ngoc | 2/12 | 3 | RPT |
| T29 | Performance: hai ưu điểm và hai hạn chế | Ngoc | 2/12 | 2 | QA |
| T30 | Ghép report và kiểm tra report, diagram, data model, contract khớp nhau | Bach Nguyen | 3/12 | 4 | Riêng |
| T32 | Đóng gói zip, nộp Canvas và GitHub Release (K05), phối hợp lead PP | Ngoc | 4/12, trước 12:00 | 2 | Riêng |
| T52 | Thử PayPal sandbox trước buổi gặp lead PP (K23, việc 6 của kế hoạch tuần) | Dat | Ngày gặp PP, tạm ghi 25/11 | 3 | Riêng |
| T54 | Chuẩn bị Progress Meeting với thầy và ghi biên bản | Quan | 24 giờ sau slot đã book, tạm ghi 25/11 | 2 | Riêng |
| T64 | Kế hoạch PMS với squad đối tác và lead PP (K37, K38), issue #66 | Dat | 26/11 | 3 | Riêng |
| T65 | Phần tìm phòng của contract PMS (K38), issue #67 | Dat; người của squad đối tác review PR | 28/11 | 2 | API |

### Ngoc Duong Bao (ngocbduong), review-service

| ID | Việc | Reviewer | Hạn | Giờ | DoD |
|---|---|---|---|---|---|
| T33 | Phần review-service trong PR 1.0.0: shard key `providerId` (R-10), mô tả `reviewerName` nếu chốt N6 | Người PP review PR | 25/11 | 2 | API |
| T34 | Data model review-service: Review có shard theo `providerId`, bản archive, preset option | Quan | 28/11 | 3 | DM |
| T35 | Mô tả container của review-service, gồm hai instance | Quan | 28/11 | 1,5 | SPEC |
| T36 | Data model tổng của CP, đánh dấu các ID của PP là tham chiếu ngoài | Lam | 30/11 | 3 | DM |
| T37 | FE component diagram thứ nhất: business component, đề xuất form review | Quan | 1/12 | 4 | DIA |
| T38 | FE component diagram thứ hai: headless component của business component đó (ARCH-D03) | Quan | 1/12 | 4 | DIA |
| T39 | Đoạn report của review-service, kèm luồng viết review và luồng PP hỏi thống kê rating | Quan | 2/12 | 3 | RPT |
| T40 | Scalability: hai ưu điểm và hai hạn chế | Quan | 2/12 | 2 | QA |

## 4. Việc chung

Biên bản họp là record nên nằm ở cột Documentation (Common mục 4.1); review và retrospective nằm ở cột Retrospective Meeting, và toàn văn chỉ nằm trong issue (thầy trả lời 23/11, K40). Theo TW-U01, mỗi record vẫn có bước kiểm tra và một reviewer: Lam cho T41, T43, T45 và T46, lead PP cho T42, Quan cho T44, Ngoc cho T53. Thư ký xoay vòng theo roster, Lam chủ trì. Hạn của mọi biên bản là 24 giờ sau buổi họp (TW-S04).

| ID | Việc | Người làm | Giờ |
|---|---|---|---|
| T41 | Biên bản kickoff, tính là stand-up thứ nhất của tuần | Dat | 1 |
| T42 | Biên bản buổi gặp lead PP | Lam | 0,5 |
| T43 | Biên bản stand-up khoảng 26/11 | Bach Nguyen | 0,5 |
| T44 | Biên bản review và retrospective giữa sprint, khoảng 29/11, cột Retrospective Meeting (TW-S05, K42) | Lam | 1,5 |
| T45 | Biên bản stand-up khoảng 30/11 | Quan | 0,5 |
| T46 | Biên bản stand-up khoảng 3/12. Diễn tập interview tách thành T55; phần review và retrospective tách thành T67 | Ngoc | 0,5 |
| T67 | Biên bản review và retrospective cuối sprint, cột Retrospective Meeting, issue #69 (K40) | Ngoc | 1 |
| T53 | Task ghi lại API contract, tách riêng theo Common mục 4.1, hạn 27/11 | Lam | 0,5 |
| T56 | Peer review feedback, tối đa một trang A4, mỗi người tự nộp trước 18:00 ngày 6/12 (TW-S08). Trên board chỉ xác nhận đã nộp, không ghi nội dung | Cả năm người, mỗi người 1 giờ | 5 |

**Làm nếu kịp.** M1 không yêu cầu nộp wireframe, nhưng TW-S07 tính đóng góp UX/UI của từng người, và wireframe giúp vẽ luồng tính năng trong report. Hạn 2/12, reviewer theo cặp như mục 3, DoD loại UI.

| ID | Người | Màn hình | Giờ |
|---|---|---|---|
| T47 | Dat | Checkout, danh sách booking ba nhóm | 4 |
| T48 | Bach Nguyen | Mua Premium, danh sách event, quản lý event của admin | 5 |
| T49 | Quan | Đăng ký, login, profile | 3 |
| T50 | Lam | Tìm kiếm, kết quả, trang provider, hộp thông báo | 4 |
| T51 | Ngoc | Form review, danh sách review của provider | 3 |

## 5. Definition of Done

> [!info] Bản chính thức
> Từ ngày 2026-11-24, DoD theo loại việc nằm ở [[group-contract/01-board-rules-and-definition-of-done|Quy tắc board và Definition of Done]]. DoD riêng của từng task: bản hiện hành là issue trên board, đã sửa thêm ngày 24/11 (K41, K45 đến K47). Mục này giữ bản lập ngày 22–23/11 để lưu vết.

Khi tạo task trên board, chép checklist của loại việc vào phần mô tả của issue (TW-U01). Mọi loại trừ DOC kết thúc bằng hai mục chung:
- [ ] Reviewer đã góp ý, owner ghi cách xử lý từng góp ý trong PR hoặc comment của issue (TW-M02)
- [ ] Đã merge vào `main` và đối chiếu với phần liên quan của người khác (cột Staging)

**DM, data model của service**
- [ ] Mỗi entity có field, kiểu dữ liệu, khoá chính và tham chiếu tới entity khác
- [ ] Ghi shard key và lý do, nếu service có shard
- [ ] Ghi bản sao dữ liệu nhận qua Kafka và event cập nhật bản sao đó
- [ ] Tên field khớp API contract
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
- [ ] Kiểm tra: mỗi evidence chỉ ra được trên diagram hoặc data model sẽ nộp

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

**Việc riêng**

| Việc | Definition of Done |
|---|---|
| T05 Data model của squad | Có entity của cả CP và PP, ghi bên sở hữu. Mọi đường nối là tham chiếu ID theo contract. Đánh dấu dữ liệu sao chép. Kiểm tra bằng ba luồng booking, review và favorite event. Hai folder nộp bài dùng cùng một bản |
| T14 Project Charter | Nộp cùng M1 (Canvas 13/11). Đủ các mục của template trên Canvas, milestone theo sprint hai tuần, có chữ ký của năm người. Thành viên theo thứ tự roster. Cả team đồng ý ở stand-up khoảng 26/11. Bản cuối lưu trong `group-contract/` |
| T20 Board | Có trường Deadline (Date), Estimate (Number, đơn vị giờ), Peer reviewer (Single select gồm năm người và PP reviewer) và Sprint (Iteration, đã gộp thành một Sprint 1 từ 23/11 đến 4/12, K42). Có cột Retrospective Meeting ngay sau Documentation (K40). Có task "API contract" ở cột Documentation. Mọi việc trong note này và việc của lead trong kế hoạch tuần đều có task với assignee, deadline, estimate, reviewer và DoD |
| T21 Quyền GitHub | Mọi thành viên có quyền write trên vault CP và repo contract. Thành viên hai team khớp roster. Mỗi người push thử được một branch |
| T22 Quy ước C4 và khung justification | Quy ước vẽ C4 của thầy nằm trong `c4-rules/`. Khung năm phần kèm một đoạn mẫu nằm trong note 04 của `c4-rules/`. Team được nhắc đọc ở stand-up trước khi vẽ |
| T30 Ghép report | Report có data model của CP, hai container diagram, bốn component diagram, luồng tính năng và sáu thuộc tính chất lượng (M1-D01, M1-P02, M1-P03). Kiểm tra: tên service, topic, entity và API khớp giữa report, diagram, data model và contract. Mọi mã requirement của CP trỏ được tới diagram hoặc data model, hoặc được ghi là điểm mở. Thuật ngữ thống nhất (M1-P04) |
| T31 Contribution Declaration | Theo template TeamworkContribution.xlsx. Có bằng chứng GitHub của từng người (TW-E01), lấy sau khi repo public, tức không sớm hơn 18:00 ngày 3/12 và sau khi quét secret. Mỗi người xác nhận dòng của mình. Kèm Project Charter (TW-S09) |
| T32 Nộp bài | Một đại diện squad nộp một zip gồm hai folder. Mỗi folder có report của team, data model của squad, Contribution Declaration và Project Charter. Xem group nộp bài trên Canvas là team hay squad, nếu là team thì hai team nộp cùng một zip. Không public repo trước 18:00 ngày 3/12 và quét secret trước khi public. Nộp Canvas và đặt cùng file vào một GitHub Release (K05). Nộp xong trước 12:00 ngày 4/12 |
| T52 Thử PayPal | `payee` đưa tiền thẳng tới tài khoản sandbox của provider. Email PayPal của khách có trong kết quả capture (R-01). Authorize rồi capture vào tài khoản platform. App thứ hai trên cùng tài khoản platform gửi được Payout và refund được (R-03). Kết quả và ảnh chụp ghi vào rationale tích hợp và thanh toán |
| T53 API contract | Link tới từng phiên bản contract: 0.2.0 ở commit `58d6f94`, rồi 1.0.0. Link tới PR 1.0.0 cùng góp ý của người PP review và câu trả lời của CP (TW-M02). Kiểm tra mọi link mở đúng phiên bản, và reviewer đã comment |
| T54 Progress Meeting | Squad book đúng một slot. Trước buổi họp có bản nháp data model và BE container diagram, danh sách việc bị chặn, và mỗi người đã tập một câu kiến trúc, một câu data model. Biên bản lên board trong 24 giờ. Reviewer đã comment |
| T55 Diễn tập interview | Mỗi người tập đủ bốn tiêu chí Presentation và giải thích được SOLID ở phần của mình. Tài liệu mở nhanh (M1-P04). Ghi lại chỗ còn hổng. Reviewer đã comment |
| T56 Peer review | Mỗi người tự nộp tối đa một trang A4 trước 18:00 ngày 6/12 và xác nhận trên issue, không ghi nội dung. Lead kiểm đủ năm xác nhận |
| T57 đến T63 Feature | Trước khi vào Sprint Backlog phải chia task có assignee, deadline, estimate, reviewer. Đủ mọi requirement của mục SRS, kiểm theo Required evidence, được review và qua cột Deployment ở M2 |

**Mục thêm cho từng task**

| Việc | Mục thêm ngoài checklist của loại |
|---|---|
| T17 | Chỉ ra hai UI element và hai business component dùng headless (FE-U01) |
| T24 | README của contract không còn chờ thầy giao sub-region |
| T26, T27 | Kafka thể hiện bằng topic, không thành hộp. PMS vẽ là hệ thống ngoài, nối với Search Service và Order Service (BE-U09, K36) |
| T46 | Review kết quả đã làm, và retrospective ghi điều hiệu quả, rào cản, rủi ro, cải thiện (TW-S05) |

## 6. Quy tắc trên board

> [!info] Bản chính thức
> Từ ngày 2026-11-24, quy tắc trên board nằm ở [[group-contract/01-board-rules-and-definition-of-done|Quy tắc board và Definition of Done]]. Mục này giữ để lưu vết.

Board [Customer-Portal-Board](https://github.com/orgs/8Knights-Squad-System-Architecture/projects/4) có đủ 8 cột theo Common mục 4.1, cộng cột Retrospective Meeting từ ngày 23/11 (K40). Ngày 22/11 lead đã chuẩn bị board cho M1 (T20, đang chờ Quan review):
- Thêm bốn trường: Deadline, Estimate (h), Peer reviewer và Sprint. Sprint là trường iteration; lúc tạo gồm Sprint 1 (23–29/11) và Sprint 2 (30/11–4/12), từ ngày 23/11 gộp thành một Sprint 1 từ 23/11 đến 4/12 (K42). Trường reviewer phải đặt tên Peer reviewer vì GitHub giữ tên Reviewer cho trường Reviewers có sẵn, và trường có sẵn đó chỉ hiện reviewer của pull request.
- Tạo 53 task là issue #2 đến #54 (tối cùng ngày thêm #55 đến #64, xem mục 9) của repo `cps-customer-portal-master`, giao cho owner, gắn milestone "Milestone 1" (riêng bảy feature T57 đến T63 chưa giao, không gắn milestone, mang nhãn `enhancement`) và một trong tám nhãn: `data-model`, `architecture`, `ux-ui`, `report` (bốn mảng đóng góp của TW-S07), `api-contract`, `teamwork`, `minutes`, `optional`.
- Lúc tạo, task của tuần đầu nằm ở Sprint Backlog. Task của tuần cuối nằm ở Product Backlog và chuyển sang Sprint Backlog ở buổi review giữa sprint (T44). Biên bản stand-up và T53 nằm ở Documentation; review và retrospective (T44, T67) nằm ở Retrospective Meeting.
- Nội dung task viết bằng tiếng Anh vì thầy đọc board khi chấm. Mỗi issue có bảng owner, reviewer, hạn, giờ, sprint và checklist DoD lấy từ mục 5.

- Từ Sprint Backlog trở đi, task phải có assignee, deadline, estimate và DoD dạng checklist (TW-S03, Common mục 4.1).
- Task đi lần lượt qua Sprint Backlog, In-Progress, Review, Staging và Done. M1 không cần cột Deployment. Task bỏ qua một cột, hoặc vào Done khi DoD chưa tick hết, là task không hợp lệ, và số task không hợp lệ phải dưới 10% số task vào Done (TW-U02).
- Với việc thiết kế, team coi Staging là bước đã merge vào `main` và đã đối chiếu với phần liên quan của người khác.
- Góp ý của reviewer và cách owner xử lý nằm trong PR hoặc comment của issue (TW-M02). PR ghi "Refs #số-issue" thay vì "Closes", vì workflow mặc định của board chuyển issue vừa đóng thẳng sang Done, bỏ qua Staging.
- Biên bản họp và task "API contract" nằm ở cột Documentation.
- Đổi trạng thái task ngay khi bắt đầu hoặc xong một bước, vì thầy chấm việc dùng board thường xuyên (TW-U03).

## 7. Việc đang chờ người khác

Khi một việc còn chờ, owner ghi vào cột blocks của stand-up (TW-S04).

| Việc | Chờ gì | Trong lúc chờ |
|---|---|---|
| T01, T02, T04 | PP đồng ý PayPal và trường `payee` (điểm 1 và 2 của agenda PP); PP có làm release và refund của escrow không (điểm 3) | Thiết kế theo lập trường CP (K12, K15, K16) |
| T08, T09, T11 | PP có làm phần hẹn giờ mốc 60 ngày (điểm 4) và PP-EVENT-U01 (điểm 6) không | Thiết kế theo K13 và K08 |
| T23, T28 | PP có làm Full Text Search không và khớp kiểu OR hay AND (điểm 5); danh sách `cityCode` chờ squad chọn hai nước (Canvas 19/11, thầy không giao vùng) | Gửi `matchMode` `ANY` theo K14; giữ mẫu `^[A-Z]{2}-[A-Z]{3}$`, chưa điền danh sách |
| T15 | Shard key của account (B8) | Chốt ở kickoff |
| T33, T34 | Shard key của review (R-10) | Chốt ở kickoff |
| T37, T38 | Business component cho FE component diagram (việc 11 của handoff) | Chốt ở kickoff |
| T05 | Data model của PP | Xin lead PP, chưa có thì ghi blocks |
| T26, T27, T02, T04 | Contract PMS: squad đối tác review tên topic và field (T65, T66) | Vẽ theo tên tạm `pms.*`, sửa khi contract được merge (K36) |
| T32 | Biết group nộp bài trên Canvas là team hay squad | Làm một zip hai folder theo đề M1 |

## 8. Quyền GitHub

Kiểm tra bằng `gh` ngày 22/11:
- Kiểm lại lúc 18:54: cả tám sinh viên đều là owner của org, nên không ai bị chặn commit dù quyền cấp team còn thiếu.
- Thành viên hai team chưa khớp roster: lbibi1805-dot nằm trong Team 18, còn ngocbduong và ddl0620 nằm trong Team 17.

T21 chỉ còn sửa thành viên hai team và cho mỗi người push thử một branch, hạn 25/11 (dời vì 24/11 là ngày nghỉ lễ, K43).

## 9. Điều chỉnh tối 22/11

Lead duyệt sau khi đối chiếu board với Canvas (sync 18:54), Common Requirements, CP SRS và [[c4-rules/00-index|c4-rules]]. Board đã được sửa theo bảng này.

| Việc | Thay đổi | Căn cứ |
|---|---|---|
| T05, T36 | T36 giữ data model của CP. T05 đổi từ C1 thành data model của squad | Đề M1 sửa 19/11 chỉ còn đòi data model của squad |
| T14 | Charter nộp cùng M1 | Canvas 13/11 |
| T24 | Contract không chờ thầy giao sub-region | Canvas 19/11 |
| T32 | Không chờ B12, làm một zip hai folder | Đề M1 |
| T03, T10, T16, T19, T26, T35 | Gateway và từng service đều kiểm tra token | O2 của c4-rules |
| T04, T11, T17, T22, T26, T27, T37, T38 | Theo c4-rules. PMS là điểm mở ở T26 và T27 | c4-rules, BE-U09 |
| T30 | Thêm đối chiếu mọi mã requirement | Rubric Functional |
| T41 đến T46, T53 | Thêm bước kiểm tra và reviewer | TW-U01 |
| T21 | Chỉ còn sửa membership | Cả tám sinh viên là owner của org |
| T31 | Chuyển từ Lam sang Quan | Cân giờ |
| T54, T55, T56 | Thêm Progress Meeting, diễn tập interview và peer review | Canvas 19/11, rubric Presentation, TW-S08 |
| T57 đến T63 | Thêm bảy feature của CP SRS mục 2.1 đến 2.7 vào Product Backlog, chưa giao người | Common mục 4.1 |

Còn chờ, chưa sửa trên board:
- Gộp thành một sprint hai tuần từ 23/11 đến 4/12 và đổi T44 thành checkpoint giữa sprint, sau khi lead báo nhóm chung.
- Dời các hạn 24 và 25/11 theo giờ kickoff, gặp PP và slot Progress Meeting.

## 10. Điều chỉnh tối 23/11

Theo câu trả lời của thầy trên Project Discussion ngày 23/11 (16:51 và 17:19) và thông báo cùng ngày (15:20, 15:24). Lead duyệt qua phỏng vấn tối 23/11 (K36 đến K43 trong [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan|kế hoạch tuần]]). Board đã được sửa theo bảng này; mỗi issue bị đổi có dòng "Revised 2026-11-23".

| Việc | Thay đổi | Căn cứ |
|---|---|---|
| Board | Thêm cột Retrospective Meeting ngay sau Documentation. Gộp hai iteration thành một Sprint 1 từ 23/11 đến 4/12 (12 ngày); 30 task của Sprint 2 cũ được gán lại Sprint 1 | K40, K42 |
| T64, T65 (mới, Lam) | Kế hoạch PMS (#66, 26/11, 3 giờ) và phần tìm phòng của contract PMS (#67, 28/11, 2 giờ) | K36 đến K38 |
| T66 (mới, Dat) | Phần booking của contract PMS (#68, 28/11, 2 giờ) | K36 đến K38 |
| T67 (mới, Ngoc) | Biên bản review và retrospective cuối sprint (#69, 4/12, 1 giờ), cột Retrospective Meeting | K40 |
| T46 | Chỉ còn phần stand-up, 0,5 giờ | K40 |
| T44 | Thành review và retrospective giữa sprint, chuyển sang cột Retrospective Meeting | K40, K42 |
| T05 | Bản gộp đầy đủ CP và PP bằng draw.io; 2 giờ thành 4,5 giờ | K39 |
| T36 | Vẽ bằng draw.io, mỗi service một boundary | K39 |
| T02, T04, T06, T07, T25, T26, T27, T28 | Thêm đường của Search Service và Order Service tới PMS, và resilience của đường PMS | K36, K37 |
| T06, T12, T18, T28, T39, T55 | Câu design pattern trong report và trong buổi tập interview | K41 |
| T41 đến T46, T54 | Biên bản chỉ nằm trong issue trên board | K40 |
| T21, T22, T52, T54, T41 | Kickoff dời sang thứ Tư 25/11 vì 24/11 là ngày nghỉ lễ: bốn hạn 24/11 thành 25/11, biên bản kickoff hạn 26/11 | K43 |

Giờ ước lượng ở mục 2 sau điều chỉnh (chưa tính wireframe, review và họp): Dat 29, Bach Nguyen 23, Quan 25, Lam 41, Ngoc 24,5.

## 🔗 Liên kết kiến thức
- [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|Đề xuất bounded context CP]]
- [[design-rationales/architecture-design-rationales/03-be-component-diagram-selection|Rationale chọn component diagram backend]]
- [[design-rationales/integration-design-rationales/01-cp-pp-integration-and-payment-positions|Rationale: lập trường tích hợp và thanh toán của CP]]
- [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan|Kế hoạch tuần 23–27/11]]
- [[sandbox/planning/plan-milestone-1/04-pp-alignment-agenda|Các điểm cần chốt với lead PP]]
- [[sandbox/handoffs/handoffs-milestone-1/01-cp-architecture-levels-handoff|Handoff: kiến trúc CP và việc tiếp theo]]
- [[assignment-requirements/milestone-1/01-milestone-1-overview|Milestone 1 Overview and Rubric]]
