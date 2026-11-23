---
tags: [planning, milestone-1, requirements, pps]
aliases: [M1 Requirements Review, Rà soát requirements M1]
---
# 🔎 Rà soát requirements Milestone 1 — Nguyên văn các điểm mâu thuẫn và chưa rõ

> [!abstract] Tóm tắt
> Rà soát Common Requirements v1.0, hai SRS v1.0, hai trang Milestone trên Canvas và các thông báo của lecturer, cập nhật tối 2026-11-22. Có 41 điểm: 12 điểm đề nói ngược nhau (nhóm A), 22 điểm đọc được hai cách (nhóm B) và 7 điểm đề để team tự quyết (nhóm C). Mỗi điểm có nguyên văn kèm số trang, chỗ chưa rõ, cách xử lý đề xuất và bên xử lý. Mục 2 gom các điểm theo bên xử lý, theo các quyết định của lead CP ngày 2026-11-22 (K01 đến K35 trong kế hoạch tuần 23–27/11).

**Điều hướng:** ⬆ [[sandbox/planning/plan-milestone-1/00-index|Milestone 1 Planning]] · [[assignment-requirements/milestone-1/01-milestone-1-overview|Milestone 1 Rubric]]

## Mục lục
1. Nguồn và cách đọc
2. Tóm tắt theo bên xử lý
3. Nhóm A: Đề nói ngược nhau
4. Nhóm B: Đề đọc được hai cách
5. Nhóm C: Đề để team tự quyết
6. Không phải lỗi của đề
7. Ghi chú về phía PP (chỉ để tham khảo)

## 1. Nguồn và cách đọc

| Nguồn | Phiên bản |
|---|---|
| Common Requirements | v1.0 |
| Customer Portal SRS | v1.0 |
| Provider Portal SRS | v1.0 |
| Trang Milestone 1 và Milestone 2 trên Canvas | Bản trên Canvas tối 2026-11-22, không có số trang. Trang M1 sửa gần nhất ngày 2026-11-19 |
| API contract `squad-9-room-scanner-api-contract` | Bản 0.2.0, commit `58d6f94`; pull lại ngày 2026-11-22, không có commit mới |
| [[assignment-requirements/announcements/00-index\|Các thông báo liên quan tới project]] | Đối chiếu đủ 18 thông báo trên Canvas tối 2026-11-22 |

Nguyên văn được trích bằng `pdftotext` rồi đối chiếu với bản PDF. Số trang là số trang của PDF. Chỉ sửa những từ bị ngắt khi xuống dòng, ví dụ "third-party". Dấu … đánh dấu đoạn được lược bớt.

Common trang 2 có một câu áp cho mọi chỗ đề không nói rõ:

> **Common mục 1** (trang 2): For implementation details left unspecified, teams document fields, access scope, criteria, limits, aggregation rules and failure behavior in their design and agreed API contract.

Vì câu này, các điểm ở nhóm C không cần hỏi lecturer. Team tự quyết rồi ghi vào thiết kế hoặc contract.

## 2. Tóm tắt theo bên xử lý

> [!info] Bản chính thức
> Từ ngày 2026-11-24, cách xử lý đã duyệt của 22 điểm CP tự chốt nằm ở mục 3 của [[design-rationales/01-decisions-log|Decisions Log]]. Note này giữ phần trích đề và phân tích.

| Bên xử lý | Điểm | Ghi chú |
|---|---|---|
| Đã có câu trả lời trên Canvas hoặc trong bài giảng | A9, B12, B17, B19, B20, C7 | K24 đến K27, K29, K30, K33 |
| Đã trả lời trên Project Discussion ngày 23/11 | B14 | K36, K37, [[sandbox/planning/plan-milestone-1/03-lecturer-questions-m1\|câu hỏi M1]] |
| Đã trả lời trên Project Discussion ngày 23/11, không cần email M2 | A6, B7 | Mục 4 của [[sandbox/planning/plan-milestone-2/01-lecturer-questions-m2\|câu hỏi M2]] |
| Chốt với PP | A5, B15, B16, B18, B21 | Lập trường của CP ở [[sandbox/planning/plan-milestone-1/04-pp-alignment-agenda\|các điểm cần chốt với PP]] |
| CP tự chốt, ghi vào thiết kế và report | A1 đến A4, A7, A8, A10, A12, B1, B3 đến B6, B8 đến B11, B13, B18, B22, C1 đến C6 | Lead đã duyệt ngày 2026-11-22. Owner của từng service xác nhận các điểm thuộc mảng của mình; B8 bàn ở kickoff |
| Không cần xử lý | A11, B2 | CP đã chọn Spring Boot, và đã chọn Ultimo cho cả backend lẫn frontend |

B18 nằm ở cả hai dòng: CP tự chốt phần của CP, và hỏi PP có làm PP-EVENT-U01 không. Quyết định và lý do của từng dòng nằm ở Decisions Log trong [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan|kế hoạch tuần 23–27/11]].

## 3. Nhóm A: Đề nói ngược nhau

### A1. Review cho phòng hay cho provider

> **CP SRS mục 2.6** (CP SRS trang 9): Due to the short duration of the project, a review applies to an accommodation provider instead of a room, and an eligible customer may start reviewing on the first day of that booked stay.
>
> **CP-RATING-S01** (CP SRS trang 9): Allow a customer to create a review for a room from the first day of the relevant booked stay, using booking information from Provider Portal to establish eligibility.
>
> **PP SRS mục 2.7** (PP SRS trang 11): Reviews do not target individual rooms; Room remains a rating subcategory where implemented.

- **Chỗ chưa rõ:** mục 2.6 nói review cho provider, còn CP-RATING-S01 nói review cho phòng.
- **Xử lý đề xuất:** review cho provider, theo mục 2.6, PP SRS và contract.
- **Bên xử lý:** CP tự chốt, ghi vào report.

### A2. Quy tắc email

> **CP-REG-M02** (CP SRS trang 3): Validate email: match local-part@domain pattern, fewer than 255 characters, exactly one @, domain has at least one dot. Both domain and local-part permit only alphanumeric characters, hyphen, and underscore. Other special characters are not valid
>
> **PP-REG-M02** (PP SRS trang 3): Validate email using the local-part@domain pattern: fewer than 255 characters and exactly one @. The local part permits only alphanumeric characters, hyphens and underscores. Domain labels permit the same characters and are separated by dots; the domain must contain at least one dot. Reject other special characters.

- **Chỗ chưa rõ:** CP-REG-M02 bắt domain có dấu chấm, nhưng lại không cho phép dấu chấm.
- **Xử lý đề xuất:** theo cách viết của PP-REG-M02. Local-part vẫn không được có dấu chấm, nên cần sửa ví dụ `customer.email` (`linh.nguyen@mail.example`) trong contract. Ví dụ này nằm ở `cp-expected/02-booking-payment.md` (CP tự sửa) và `pp-provided/02-booking-payment.md` (nhờ PP sửa).
- **Bên xử lý:** CP tự chốt.

### A3. Revocation token

> **CP SRS mục 2.2** (CP SRS trang 4): Redis revocation and access/refresh behavior apply to all accounts.
>
> **CP-LOGIN-M04** (CP SRS trang 5): Use a dedicated Redis instance to store and check non-SSO JWE revocation status during token validation.

- **Chỗ chưa rõ:** một chỗ nói mọi account, một chỗ nói "non-SSO".
- **Xử lý đề xuất:** áp revocation cho mọi account.
- **Bên xử lý:** CP tự chốt.

### A4. Refund hay payout khi huỷ booking

> **CP-MONEY-M03** (CP SRS trang 12): Allow customer cancellation requests and coordinate them with Provider Portal, which requires the beneficiary-side to issue a cancel the reservation and trigger a refund as required in CP-Money-M02.
>
> **Evidence mục 2.7.2** (CP SRS trang 12): cancellation returns the actual refund outcome.
>
> **PP-MONEY-M02** (PP SRS trang 9): When the receptionist or an authorized customer cancels a paid booking, cancel the reservation and have the provider issue a separate sandbox payout/transfer from its payment account to the customer. This outgoing payment returns the customer's money; it is separate from the original payment and is not the original payment's refund-API operation.

- **Chỗ chưa rõ:** CP SRS gọi là refund, còn PP SRS nói đó là một khoản payout riêng, không dùng refund API.
- **Xử lý đề xuất:** theo PP-MONEY-M02 và contract (`RETURN_PAYOUT`); giao diện CP gọi là "return payout".
- **Bên xử lý:** CP tự chốt.

### A5. Escrow bắt buộc hay tùy chọn

> **CP-MONEY-U04** (CP SRS trang 12): Implement an escrow payment mechanism to reserve the room.
>
> **PP SRS mục 2.6.3** (PP SRS trang 10): Ultimo requires booking-service redundancy and Escrow payment. When selected, escrow replaces the Medium direct-payment and separate return-payout workflow for the affected bookings.
>
> **PP-MONEY-U01** (PP SRS trang 10): This optional flow replaces Medium direct payments and separate return payouts for bookings using escrow.
>
> **Evidence mục 2.6.3** (PP SRS trang 10): If escrow is implemented, demonstrate held funds, approval/release and cancellation/return outcomes.
>
> **PP SRS mục 3** (PP SRS trang 14): Escrow payment is implemented in Ultimo.

- **Chỗ chưa rõ:** với CP thì escrow là bắt buộc, còn PP SRS vừa nói bắt buộc vừa nói tùy chọn. Release và refund nằm phía PP, nên nếu PP bỏ qua thì CP không tự demo được.
- **Sau thông báo bonus:** [[assignment-requirements/announcements/01-bonus-features-announcement|thông báo của lecturer]] chuyển CP-MONEY-U04 và PP-MONEY-U01 thành bonus, nên không cần hỏi lecturer nữa.
- **Quyết định ngày 2026-11-22:** CP thiết kế escrow ở M1 dù PP có làm PP-MONEY-U01 hay không (K12). Câu "bonus có được tính khi chỉ thiết kế không" là B20. Sang M2, escrow là requirement gốc (K29).
- **Bên xử lý:** chốt với PP phần release và refund của PP.

### A6. Kafka chung máy hay máy riêng

> **DEP-U04** (Common trang 13): Use Machine 4 for Kafka, the API Gateway, and Service Discovery together. The two teams may share this machine.
>
> **Rubric Deployment M2, mức Excellent** (trang Milestone 2): 2) Kafka is hosted in a separate physical or virtual machine. 3) To simplify the setup, API Gateway and Service Discovery can operate together in one physical machine, but they are hosted separately from the frontends and backends.

- **Chỗ chưa rõ:** DEP-U04 đặt Kafka chung máy với Gateway và Discovery, còn rubric ghi Kafka ở máy riêng.
- **Xử lý tạm:** chưa ảnh hưởng M1.
- **Trả lời (Project Discussion, 23/11, 16:51):** "If you host on a PC, that is surely enough. The Kafka, API Gateway and Service Discovery have very low computing operations, but you may need to give decent storage space for Kafka."
- **Bên xử lý:** đã có câu trả lời, không cần email M2 (K09).

### A7. Hạn báo sai contribution declaration

> **TW-S09** (Common trang 7): For each milestone, submit a contribution declaration accurately reflecting every member's contribution and the team's Project Charter. Report any incorrect information to the Lecturer/Instructor within 24 hours after submission.
>
> **Trang Milestone 2:** If you disagree with the submitted contribution declaration of your team, send an email to the lecturer within 12 hours after the submission and the case will be investigated.

- **Chỗ chưa rõ:** 24 giờ hay 12 giờ.
- **Xử lý đề xuất:** theo mốc chặt hơn là 12 giờ.
- **Bên xử lý:** CP tự chốt.

### A8. Nộp zip ở GitHub hay Canvas

> **TW-E03** (Common trang 9): Submit the squad's final deliverable ZIP file on GitHub.
>
> **P3** (Common trang 15): NOT submitting the zip file of your squad's final deliverable on GitHub results in 3 points penalty.
>
> **Common mục 3, Required evidence** (Common trang 5): squad final-deliverable ZIP submitted to Canvas.
>
> **Trang Milestone 1:** Submitting a file upload. File Types zip

- **Chỗ chưa rõ:** nộp ở GitHub hay Canvas.
- **Quyết định ngày 2026-11-22:** nộp ở cả Canvas lẫn GitHub, file zip đặt trong một Release của repo squad (K05). Cách này không tốn thêm công và tránh được P3 dù thầy hiểu theo cách nào.
- **Bên xử lý:** CP tự chốt, không hỏi thầy.

### A9. Sub-region và số nước

> **Common mục 1** (Common trang 2): Each squad is assigned a sub-region (e.g., South East Asia, West Europe) and must select at least two countries to provide the room booking services; accommodation providers offer rooms at locations in that country.
>
> **CP SRS mục 1** (CP SRS trang 2): Each squad is assigned a sub-region (e.g., South East Asia, West Europe), and must select two countries to provide the room booking services.
>
> **PP-ROOM-S01** (PP SRS trang 6): The city and country of the branch must be in the squad's assigned subregion.

- **Chỗ chưa rõ:** chọn "two" hay "at least two" nước; và chưa thấy Squad 9 được giao sub-region nào. Danh sách thành phố (`cityCode`) và seed data phụ thuộc vào điểm này.
- **Trả lời (Canvas 19/11):** "Furthermore, since the squad number is set, I will not appoint a country to your squad to avoid further confusion. You are free to choose two countries at the interest of your squad to implement your system in Milestone 2 ;)" Squad tự chọn hai nước cùng PP, và so với sub-region của squad đối tác PMS trước khi chốt (K27).
- **Bên xử lý:** chốt với PP, không cần hỏi thầy.

### A10. Danh sách tiện ích

> **CP-SEARCH-S02** (CP SRS trang 7): Provide at least 4 services, e.g., Free WiFi, Private Bathroom, Air-conditioning, Facilities for Disabled Guests,
>
> **PP-ROOM-S06** (PP SRS trang 7): Represent the four room amenities: Free Wifi, Kitchen, Washing Machine and Pets Allowed.

- **Chỗ chưa rõ:** hai SRS liệt kê hai bộ tiện ích khác nhau.
- **Xử lý đề xuất:** contract đã gộp thành 7 giá trị `Amenity`; bộ lọc của CP hiển thị đủ 7 giá trị.
- **Bên xử lý:** CP tự chốt, đã thống nhất trong contract.

### A11. Backend có phải viết bằng Java

> **Common mục 1** (Common trang 2): b) Backend: Spring Boot, Nest.js, or Node.js with ExpressJS
>
> **Rubric Backend Programming M2, mức Excellent** (trang Milestone 2): (2) Java program does not contain errors, does not crash, and does not unexpectantly terminate.

- **Chỗ chưa rõ:** đề cho phép Node.js, nhưng rubric viết theo Java.
- **Bên xử lý:** không cần xử lý, vì CP dùng Spring Boot.

### A12. Lỗi đánh số trong CP SRS

- CP-BOOK-S02 xuất hiện hai lần ở CP SRS trang 11: một lần cho "enforce room quantity <= adults + children", một lần cho "Display Bookings as three separate groups in the UI".
- CP-MONEY-M02 xuất hiện ở bảng Simplex (CP SRS trang 11): "Leave business approval/completion or cancellation/refund to Provider Portal." Và ở bảng Medium (CP SRS trang 12): "When PP system cancel the booking, CP is informed when the cancellation is successful and display a real-time notification to the customer."
- CP-SEARCH-S02 (CP SRS trang 7) viết "Offer keyword searching as stated in CP-SEARCH-01", nhưng không có ID này.
- Không có CP-LOGIN-U05 (CP SRS trang 5); thứ tự nhảy từ U04 sang U06.
- **Xử lý đề xuất:** trong bảng trace gọi là CP-BOOK-S02a, CP-BOOK-S02b, CP-MONEY-M02a và CP-MONEY-M02b; hiểu "CP-SEARCH-01" là CP-SEARCH-S01.
- **Bên xử lý:** CP tự chốt.

## 4. Nhóm B: Đề đọc được hai cách

### B1. ARCH-D02

> **ARCH-D02** (Common trang 4): Submit exactly two backend component diagrams. Select two modules, microservices, or N-Tier layers whose internal components communicate with each other AND interact with the partner subsystem AND an external system. Show relevant paths and receiving elements.

- **Chỗ chưa rõ:** mỗi module được chọn phải giao tiếp với cả PP lẫn một external system, hay chỉ cần hai module cộng lại có đủ.
- **Quyết định ngày 2026-11-22:** order-service và premium-service, cặp duy nhất của cách chia A đúng với mọi cách đọc (K06). Lý do và điều kiện phải xem lại ở [[design-rationales/architecture-design-rationales/03-be-component-diagram-selection|rationale chọn component diagram]]. Chỉ hỏi thầy nếu kickoff chọn cách chia làm mất cặp này.
- **Bên xử lý:** CP tự chốt.

### B2. "All levels" trong rubric M1

> **Rubric M1, Architecture Design, mức Excellent** (trang Milestone 1): The UML Component / C4 Model Architecture Diagrams address the architecture requirements of all levels to an outstanding degree.
>
> **Common mục 5** (Common trang 9): Select the backend and frontend levels independently; for example, an Ultimo backend may use a Medium frontend.

- **Chỗ chưa rõ:** muốn đạt Excellent thì có cần cả backend lẫn frontend ở Ultimo không.
- **Bên xử lý:** không cần xử lý, vì CP đã chọn Ultimo cho cả hai.

### B3. BE-M07 và BE-M08 khi backend là Ultimo

> **BE-U01** (Common trang 10): Use microservices with bounded contexts for specific business capabilities or related capability groups. Internally, a service may use N-Tier layers, business-capability modules satisfying BE-M01 to BE-M06 requirements, or another suitable pattern.
>
> **BE-M07** (Common trang 10): Shard Primary Resource data and execute queries against relevant shards.
>
> **BE-M08** (Common trang 10): Apply backend caching with Redis to reduce repeated retrieval or computation. Identify cached data, its access path, and the expiry or invalidation behavior used to keep cached results appropriate after underlying changes.

- **Chỗ chưa rõ:** BE-U01 chỉ nhắc BE-M01 đến BE-M06, nên không rõ ở Ultimo thì BE-M07 và BE-M08 còn áp dụng không.
- **Xử lý đề xuất:** vẫn shard review (theo CP-RATING-U02) và account (theo CP-REG-U03), và vẫn dùng Redis cache, vì rubric Deployment M2 có nhắc "redis cache".
- **Bên xử lý:** CP tự chốt.

### B4. BE-U02

> **BE-U02** (Common trang 10): Communicate among microservices through the Kafka message broker. API Gateway routing does not replace this broker-based inter-service communication.

- **Chỗ chưa rõ:** không nói có cấm gọi REST trực tiếp giữa các service không.
- **Xử lý đề xuất:** mọi giao tiếp giữa các service của CP đi qua Kafka.
- **Bên xử lý:** CP tự chốt.

### B5. BE-U03

> **BE-U03** (Common trang 10): Give each microservice ownership of its database or databases and a database connection string specific to that microservice.

- **Chỗ chưa rõ:** không nói các service có được dùng chung một database server không.
- **Xử lý đề xuất:** mỗi service một database riêng, có thể nằm chung một PostgreSQL server; diagram vẽ mỗi service một database.
- **Bên xử lý:** CP tự chốt.

### B6. BE-U04

> **BE-U04** (Common trang 10): Rate-limit requests entering the microservice system. Define the request scope, configured threshold, time window, and response when the limit is exceeded.

- **Chỗ chưa rõ:** không rõ có tính cả request Kafka của PP, vốn đi thẳng vào topic mà không qua gateway.
- **Xử lý đề xuất:** rate limit ở gateway cho request HTTP. Với request Kafka của PP, dùng quota của Kafka theo user SASL của PP. Ghi rõ cách hiểu này trong report.
- **Bên xử lý:** CP tự chốt.

### B7. Số máy khi backend là microservices

> **DEP-U01** (Common trang 13): Deploy each team's microservice system on at least five distinct machines using the allocation below.
>
> **Rubric Deployment M2, mức Sufficient** (trang Milestone 2): 4) The components of the subsystem is hosted in one or at most 2 different physical or virtual machines.

- **Chỗ chưa rõ:** chọn microservices thì có bắt buộc deploy theo level Ultimo không.
- **Xử lý tạm:** chốt level deploy ở M2; M1 chỉ yêu cầu container diagram và component diagram.
- **Trả lời (Project Discussion, 23/11, 16:51):** "You can deploy in two machines and accept and lower Deployment mark. The 5 machines setting is for HD Deployment requirements."
- **Bên xử lý:** đã có câu trả lời, không cần email M2; chốt số máy ở M2 (K10).

### B8. Shard key của account

> **CP-REG-U03** (CP SRS trang 4): Choose and justify an account shard key and save new accounts in the correct shard. Design account placement and routing consistently with Login to enable authentication of registered customers.
>
> **CP-PROFILE-U02** (CP SRS trang 6): If an allowed edit changes the actual shard key and destination shard, migrate the complete account record. Profile retrieval and email/phone login must still locate it correctly; otherwise update its existing shard.
>
> **Evidence mục 2.3.3** (CP SRS trang 6): Edits persist in the correct shard; an allowed placement-changing edit migrates the account and preserves working profile access and login.
>
> **CP-REG-S04** (CP SRS trang 3): Provide country of residence as a selectable list. Do not equate it with the phone's country code or the accommodation's country.

- **Chỗ chưa rõ:** requirement viết dạng điều kiện "nếu", nhưng evidence lại mô tả như thể phải demo việc chuyển shard.
- **Xử lý đề xuất:** shard theo country of residence để demo được việc chuyển shard. Khách có thể sống ở bất kỳ nước nào (CP-REG-S04), nên cần một bảng gom các nước vào số shard cố định.
- **Bên xử lý:** CP tự chốt.

### B9. Ba nhóm booking

> **CP-BOOK-S02, ID thứ hai** (CP SRS trang 11): Display Bookings as three separate groups in the UI: 1/ Pending and Active, i.e., bookings with complete payment status and are before the final booking date. 2/ Not Reviewed 3/ Past, i.e., reviewed and the current date is after the final booking date.

- **Chỗ chưa rõ:** "final booking date" là ngày nào; booking đã huỷ nằm ở nhóm nào; booking đang ở mà chưa review thuộc nhóm 1 hay nhóm 2.
- **Xử lý đề xuất:** final booking date là ngày check-out. Nhóm 1 gồm booking chưa qua ngày check-out. Nhóm 2 gồm booking đã qua check-out mà chưa review. Nhóm 3 gồm booking đã qua check-out và đã review. Booking đã huỷ nằm ở một tab riêng.
- **Bên xử lý:** CP tự chốt.

### B10. Thông báo event

> **CP-EVENT-U02** (CP SRS trang 9): Use a dedicated Kafka consumer to receive Provider Portal's event messages and display notifications in the Customer Portal frontend only to eligible active Premium customers who favored that event.
>
> **CP-EVENT-U03** (CP SRS trang 9): Coordinate with Provider Portal so a favorite is notified in real-time in the frontend when the event is ongoing or begins within two months; … Tim will be notified immediately as he favorites the event after 11 February 2027 (two months before the event starts), while Andy receives the notification on 11 February 2027, as he favorited the event before the two-month milestone.

- **Chỗ chưa rõ:** không nói trường hợp khách đã gỡ favorite. Và "two months" tính theo lịch thì là ngày 12/2, nhưng ví dụ lấy ngày 11/2 cho event ngày 12/4/2027, tức 60 ngày.
- **Xử lý đề xuất:** bỏ thông báo nếu khách đã gỡ favorite, và tính 60 ngày. Contract đã ghi cả hai điểm này.
- **Sau thông báo bonus:** CP-EVENT-U03 là bonus ở M1 theo [[assignment-requirements/announcements/01-bonus-features-announcement|thông báo của lecturer]], và là requirement gốc ở M2 (K29). Cách tính 60 ngày vì vậy vẫn cần, và cách xử lý favorite đã gỡ áp cho cả CP-EVENT-U02.
- **Bên xử lý:** CP tự chốt.

### B11. Business component trong FE-U01

> **FE-U01** (Common trang 12): Apply headless UI components to at least two common UI elements from FE-M01 and two business components from FE-M02 that share templates or actions. Allow their presentation to be customized for the page context.
>
> **FE-M02** (Common trang 12): Package each reusable component's HTML/JSX presentation, subcomponents, service calls, event handlers, and CSS where applicable. Place these elements in separate files within the package instead of one component JavaScript file.

- **Chỗ chưa rõ:** FE-M02 chỉ nói về "reusable component", không định nghĩa business component.
- **Xử lý đề xuất:** chọn hai component nghiệp vụ dùng lại ở nhiều trang, ví dụ form review và form đặt phòng.
- **Bên xử lý:** CP tự chốt.

### B12. Bài nộp M1

> **Trang Milestone 1:** One representative of the Squad submits a zip file containing two folders. Each folder contains the following deliverables of a team:
>
> **Trang Milestone 1, bản sửa 19/11:** Each Team submits the Squad's Data Model in the team's submission on Canvas

- **Thay đổi:** bản lưu ngày 17/11 ghi "Squad's System Design and Data Model". Bản sửa ngày 19/11 chỉ còn data model của squad.
- **Xử lý:** T36 là data model của CP, T05 là data model của squad, không vẽ C1 của squad (K24). Một đại diện squad nộp một zip có hai folder. Còn phải kiểm trên Canvas xem group nộp bài là team hay squad (K25).
- **Bên xử lý:** CP và PP, không cần hỏi thầy.

### B13. Data model được chấm ở đâu

> **M1-D01** (Common trang 3): Submit the design report, a complete data model, and the required C4 diagrams stated in Section 2.1. Explain entities, relationships, and feature coverage. Data-model completeness is assessed; justify database and architectural decisions during the presentation.
>
> **Rubric M1, Teamwork** (trang Milestone 1): IMPORTANT NOTE: The proportion of individual contribution AFFECTS THEIR GRADEs of Data Model and Architecture Design sections.

- **Chỗ chưa rõ:** bảng rubric M1 chỉ có 4 tiêu chí (Functional Requirements, Architecture Design, Teamwork, Presentation) và không có tiêu chí Data Model riêng.
- **Xử lý đề xuất:** vẫn làm data model đầy đủ. Tiêu chí Presentation có mục "Data Model Justification".
- **Bên xử lý:** CP tự chốt.

### B14. PMS

> **Common mục 1** (Common trang 2): One advanced requirement is to provide a Cross-ecosystem operations with a shared Property Management System (PMS) to store accommodations available for booking by all joined RoomScanner from different squad(s).
>
> **Trang Milestone 2:** Collaboration between Squads are required to develop a Property Management System to enable booking of hotels from different platforms around the world.
>
> **BE-U09** (Common trang 11): Communicate with other ecosystems through the Property Management System using a message broker such as Kafka.
>
> **CP SRS mục 3** (CP SRS trang 14): Cross-ecosystem PMS Provides Only squad-agreed customer/order fields required by authorized PMS operations. Consumes Only squad-agreed cross-platform operations/data; Partner reference Provider Portal, partnered Squad(s), and shared PMS
>
> **PP-PMS-S02** (PP SRS trang 13): Permit the agreed cross-platform customer/room operations only while the premium membership is active.

- **Đã rõ:** thông báo 26/10 ghi "This semester also includes an "Ultra HD" requirement involving collaboration across Squads." PP SRS mục 3 ghi "implementation ownership agreed by the two integrating squads.", nên ai xây và host là do hai squad thoả thuận, với máy dùng chung theo DEP-U05. "Premium membership" ở PP-PMS-S02 được hiểu là gói PMS của provider, vì PP SRS mục 2.9 tách gói này khỏi Premium của khách. Lead cho biết đã có squad đối tác, nhưng vault chưa ghi số squad.
- **Trả lời (Project Discussion, 23/11, 16:51):** "The PMS would require every team in the participating Squads to contribute and connect to this PMS." Thầy không trả lời PMS lưu gì: "draft a plan first, then we can discuss your solution".
- **Quyết định ngày 2026-11-23:** CP nối PMS qua Search Service và Order Service (K36). Lập trường của CP cho kế hoạch PMS: PMS giữ bản sao các phòng được chia sẻ (K37).
- **Bên xử lý:** squad đối tác và PP, qua kế hoạch PMS (T64) và contract PMS (T65, T66).

### B15. Tài khoản nhận tiền của provider ở Medium

> **PP-MONEY-M01** (PP SRS trang 9): Support direct customer-to-provider payment through a third-party payment sandbox. CP sends the booking order only after payment succeeds.
>
> **CP-MONEY-M01** (CP SRS trang 12): Initiate the reservation payment through a sandbox environment of a third-party payment gateway (e.g., Stripe or Paypal). Failed transaction must be reported to the user with the exact error cause. A booking order is sent only after a successful payment. Tracking the balance of customer or accommodation provider is not required in this setting.

- **Chỗ chưa rõ:** CP là bên thu tiền, nhưng tiền phải đi thẳng tới provider. Đề không nói tài khoản nhận tiền của provider lấy từ đâu.
- **Xử lý đề xuất:** chọn một trong hai cách: một tài khoản sandbox chung cho mọi provider, hoặc PP trả thông tin người nhận tiền trong Quote.
- **Contract 0.2.0:** chưa giải quyết điểm này. Trường `payment.payoutReceiver` mà PP thêm vào PP-API-07 (R-01) là chiều ngược lại, tức nơi nhận khoản payout trả về khách khi huỷ. R-03 đề xuất một tài khoản platform sandbox chung, nhưng chỉ nói cho escrow.
- **Lập trường của CP ngày 2026-11-22:** gateway là PayPal sandbox, và PP trả `payee` của provider trong Quote (PP-API-06), để tiền đi thẳng tới provider (K15, K16).
- **Bên xử lý:** chốt với PP.

### B16. Level lệch giữa hai SRS

> **PP-EVENT-S02, Simplex** (PP SRS trang 13): Respond to CP through REST API with two most highly rated accommodation providers in the City of the favorited event.
>
> **CP-EVENT-M01, Medium** (CP SRS trang 8): Allow only active Premium customers to favorite individual regional events and persist those selected targets.
>
> **PP-RATING-S01, Simplex** (PP SRS trang 11): Retrieve and display CP's Overall rating statistics and comments for the selected accommodation provider.
>
> **CP-RATING-M03, Medium** (CP SRS trang 10): Provide review data and calculate the requested Overall and subcategory statistics.
>
> **INT-S01** (Common trang 14): Provide backend APIs needed to enable the partner subsystem's functionality, as specified by the functional requirements.

- **Chỗ chưa rõ:** PP cần favorite và thống kê rating từ Simplex, nhưng trong CP SRS hai phần này nằm ở Medium.
- **Xử lý đề xuất:** theo INT-S01, CP cung cấp các API này từ Simplex. CP nhắm tới Ultimo nên đã bao gồm.
- **Bên xử lý:** chốt với PP.

### B17. Hạn API contract của M2

> **Common mục 4** (Common trang 5): The deadline is 18:00 on Friday of the second week before the Milestone submission. For example, Milestone 1 dues on Week 6, thus the API contract must be uploaded before 18:00 on Friday of Week 4.
>
> **TW-S06** (Common trang 7): Record the contract as a separate repository in the Squad GitHub Organization by Friday of Week N−2 for submission in Week N

- **Trả lời (bài giảng 27/10, phút 14, phụ đề tự động):** "And this is on Friday of week 4 and Friday of week 10." Tuần 1 bắt đầu ngày 26/10/2026, nên thứ Sáu tuần 10 là 1/1/2027. Chưa có thông báo nào dời hạn vì ngày lễ.
- **Xử lý:** giữ hạn nội bộ 18:00 ngày 31/12/2026 (K30).
- **Bên xử lý:** CP tự chốt, không cần hỏi lại.

### B18. Event qua Kafka sau thông báo bonus

> **Thông báo của lecturer:** Notification of Favorited Event within the two-month period (CP-EVENT-U03, PP-EVENT-U01, PP-EVENT-U02)
>
> **PP-EVENT-U01** (PP SRS trang 14): Publish the regional-event notification message to the Kafka topic created by CP, including event information, location, and two most highly rated accommodation providers.
>
> **CP-EVENT-U01** (CP SRS trang 9): Upon the favorite of a regional-event, send a Kafka messaging topic and provide the agreed event and city information to Provider Portal, which returns a Kafka notification message containing suggestions of available rooms at the event location with data stated in CP-EVENT-M02.
>
> **CP-EVENT-U02** (CP SRS trang 9): Use a dedicated Kafka consumer to receive Provider Portal's event messages and display notifications in the Customer Portal frontend only to eligible active Premium customers who favored that event.

- **Chỗ chưa rõ:** tên của nhóm bonus chỉ nói tới mốc hai tháng, nhưng danh sách lại có PP-EVENT-U01, tức toàn bộ việc PP publish thông báo qua Kafka. CP-EVENT-U01 và CP-EVENT-U02 không nằm trong danh sách. Nếu PP không làm PP-EVENT-U01 thì CP không có tin Kafka nào để nhận khi demo với PP thật.
- **Quyết định ngày 2026-11-22:** CP vẫn thiết kế CP-EVENT-U01 và CP-EVENT-U02 như requirement bắt buộc (K08), và đối chiếu lại khi bản requirement sửa đổi được đăng. Ở M2, PP-EVENT-U01 là requirement gốc (K29), nên câu hỏi cho PP chỉ còn cho phần thiết kế ở M1.
- **Bên xử lý:** CP tự chốt phần của CP; hỏi PP có làm PP-EVENT-U01 không.

### B19. Project Charter nộp riêng hay nằm trong zip

> **M1-D02** (Common trang 3): Submit the Project Charter before Milestone 1.
>
> **TW-E04** (Common trang 9): Submit the Project Charter before Milestone 1.
>
> **P4** (Common trang 15): NOT submitting the Project Charter before Milestone 1 results in 2 points penalty.
>
> **TW-S09** (Common trang 7): For each milestone, submit a contribution declaration accurately reflecting every member's contribution and the team's Project Charter.
>
> **Trang Milestone 1:** Project Charter according to this template

- **Trả lời (Canvas 13/11):** "The Project Charter is submitted on Milestone 1, NOT before Milestone 1, as we started the project late." Đề M1 đặt Charter trong folder của từng team, nên mỗi team một bản.
- **Xử lý:** nộp cùng M1, giữ hạn nội bộ 27/11 (K26, T14).
- **Bên xử lý:** CP tự làm, không cần hỏi thầy.

### B20. Bonus có được tính khi chỉ thiết kế ở M1

> **Thông báo của lecturer:** if you implement them, you get a bonus, but if not, no penalty is applied.

- **Trả lời (Canvas 13/11):** "Note that the bonus features applied only to Milestone 1, Milestone 2 still have the original requirements." M1 chỉ có thiết kế, nên team suy ra bonus của M1 tính trên thiết kế. Đây là suy luận, thầy chưa nói nguyên văn như vậy.
- **Xử lý:** thiết kế cả ba nhóm ở M1. Ở M2 phải code vì chúng là requirement gốc (K29).
- **Bên xử lý:** không cần hỏi lại.

### B21. "OR semantics" của Full Text Search

> **CP-SEARCH-M01** (CP SRS trang 7): Use the partner's multi-field Full-Text Search capability through the agreed API, and combine it with room and service filters using an OR semantics. For example, searching "Single Bed Free WiFi Homestay" returns all Homestay providers offering Single Bed and Free WiFi.

- **Chỗ chưa rõ:** đề ghi OR, nhưng ví dụ đọc như AND, vì kết quả là provider có đủ cả Single Bed lẫn Free WiFi. Có thể "OR" chỉ nghĩa là mỗi từ được khớp ở bất kỳ trường nào. Contract 0.2.0 đang hiểu là khớp bất kỳ từ nào rồi xếp hạng theo `matchScore`.
- **Xử lý đề xuất:** CP thiết kế bonus này ở M1 (K14). PP là bên làm phần tìm kiếm nên PP ghi rõ cách hiểu trong contract.
- **Bên xử lý:** chốt với PP.

### B22. Phạm vi Kafka của INT-U01

> **INT-U01** (Common trang 14): Provide services to and consume services from the actual partner subsystem through Kafka, according to the functional requirements.

- **Chỗ chưa rõ:** "according to the functional requirements" có thể nghĩa là mọi tương tác với partner đều qua Kafka, hoặc chỉ những tương tác mà FR có ghi Kafka. CP SRS chỉ ghi Kafka ở booking, event và thống kê rating.
- **Quyết định ngày 2026-11-22:** Kafka cho mọi tương tác như contract 0.2.0, trừ PP-API-01 và PP-API-09 (K17). Cách này đúng với cả hai cách đọc.
- **Bên xử lý:** CP tự chốt; xác nhận khối lượng với PP.

## 5. Nhóm C: Đề để team tự quyết

Các điểm dưới đây thuộc phạm vi của câu "teams document … in their design and agreed API contract" ở mục 1.

### C1. Khoá tài khoản

> **CP-LOGIN-M02** (CP SRS trang 4): Block an account after five failed login attempts within 60 seconds. Combine attempts through its email and phone into the same account-level count; document the lockout duration and recovery policy.

- **Đề xuất:** khoá 15 phút; khách có thể mở sớm bằng link đặt lại mật khẩu gửi qua email.

### C2. Login bằng phone ở Ultimo

> **CP-LOGIN-U03** (CP SRS trang 5): Route both email and phone login to the account's correct shard before querying the account. Do not broadcast or sequentially probe unrelated account shards to discover the user.
>
> **CP-LOGIN-U04** (CP SRS trang 5): For email login, use Redis to map email to shard ID, optionally user ID; query the selected shard and then verify credentials. The routing mapping is not authentication.

- **Chỗ chưa rõ:** U03 bắt định tuyến cho cả email lẫn phone, nhưng U04 chỉ nói cách làm cho email.
- **Đề xuất:** thêm một bảng định tuyến từ phone sang shard trong Redis, giống như với email.

### C3. Mẫu số của phần trăm preset option

> **CP-RATING-M03** (CP SRS trang 10): Provide review data and calculate the requested Overall and subcategory statistics. Including the counts of all ratings and percentages for each preset feedback option, e.g., 60% of customers chose “The food is delicious” feedback.
>
> **PP SRS mục 2.7** (PP SRS trang 11): Teams define statistical measures and percentage denominators, allowing zero, one or both preset options to be selected.

- **Đề xuất:** đã chốt trong contract (CP-API-01). Mẫu số là số review có điểm của subcategory đó rơi vào nhóm sao của option.

### C4. Premium

> **CP-SUB-S02** (CP SRS trang 8): Persist the active subscription period and end Premium entitlement at annual expiry unless a new subscription is purchased. Display the resulting status. Renewal and automatic-renewal features are not required.
>
> **Evidence mục 2.5.1** (CP SRS trang 8): A sandbox purchase updates the visible membership; failed payment grants no benefit. Expiry updates status/access and sends configured emails.

- **Chỗ chưa rõ:** không nói có cho mua lại khi gói còn hạn không, và không nói gửi email gì.
- **Đề xuất:** không cho mua lại khi gói còn hạn; gửi email vào ngày hết hạn.

### C5. Tài khoản admin

> **CP-EVENT-S01** (CP SRS trang 8): Allow admin staff to create and manage special regional events, including information and location of the event. Display the content of regional events only to Premium Customers.

- **Chỗ chưa rõ:** không nói tài khoản admin được tạo thế nào, và trang admin nằm ở đâu.
- **Đề xuất:** seed sẵn tài khoản có role ADMIN. Trang admin là một khu vực trong frontend CP mà chỉ role ADMIN vào được.

### C6. Thông báo khi khách đang offline

> **CP-EVENT-M03** (CP SRS trang 8): Display a real-time in-app notification in the Customer Portal Frontend with brief event information, its location, data of the top two Accommodation Providers, and a link opening Customer Portal's search UI for all accommodation providers available in the event's city.

- **Chỗ chưa rõ:** không nói trường hợp khách không online lúc có thông báo.
- **Đề xuất:** giữ thông báo trong hộp thư và hiện khi khách vào lại, nếu lúc đó Premium vẫn còn hạn.

### C7. Project Board theo team hay theo squad

> **TW-S01** (Common trang 6): Use GitHub frequently to manage versions of documentation, diagrams, and code, and use GitHub Project Board to organize development tasks into the defined stages.
>
> **TW-S02** (Common trang 6): Maintain one GitHub Organization for the squad.
>
> **TW-U02** (Common trang 8): Invalid tasks must be strictly less than 10% of all tasks moved to Done during the milestone.

- **Trả lời (Canvas 13/11):** mỗi team một board: "every team has their own GitHub Project."
- **Quyết định ngày 2026-11-22:** board riêng cho CP (K19, K33). Board `Customer-Portal-Board` đã có đủ 8 cột, các trường Deadline, Estimate (h), Peer reviewer, Sprint và 63 task. Ngày 2026-11-23 thêm cột Retrospective Meeting, gộp thành một sprint và thêm T64 đến T67 (K40, K42).

## 6. Không phải lỗi của đề

### Họ tên khách

> **CP-REG-S01** (CP SRS trang 3): Allow customers to register using only email, phone number, country of residence, birthday, password, repeat password, and an optional passport number. Email, phone number, password, birthday and country are required;

Đề không yêu cầu họ tên ở đâu. Trường `customer.fullName` bắt buộc trong PP-API-07 và trường `reviewerName` trong CP-API-03 là do contract mà CP tự viết. Đề xuất: họ tên nhập ở form đặt phòng; profile có thêm tên hiển thị tùy chọn, dùng cho review. Xem dòng N2 và N6 trong [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|đề xuất bounded context]].

## 7. Ghi chú về phía PP (chỉ để tham khảo)

Các điểm dưới đây thuộc phạm vi của team PP. Team CP không phải xử lý; note chỉ ghi lại để biết khi làm việc chung.

**PP1. Quy ước C4 của PP khác ARCH-D01.** Không ảnh hưởng tới CP, vì CP vẽ theo quy ước của thầy.

> **Vault PP, `c4-rules/02-c4-level-rules.md`:** Produce one Container diagram with the relevant frontend and backend containers together; do not split them into separate frontend and backend diagrams.
>
> **ARCH-D01** (Common trang 4): Use the C4 model and submit exactly one backend container diagram and one frontend container diagram.

**PP2. Comments trong kết quả search.** Ảnh hưởng một chút tới CP: trang provider của CP lấy comment từ dữ liệu review của chính CP, như contract đã ghi.

> **PP-SEARCH-S02** (PP SRS trang 8): Return the permitted provider summaries and detailed data needed by the partner, including applicable quantity, provider icon, services, rating, comments, and offered room types.

**PP3. Form đăng ký provider.** Không ảnh hưởng tới CP.

> **CP SRS mục 2.1** (CP SRS trang 3): The same permitted form fields apply to the provider-account registration.
>
> **PP SRS mục 2.1** (PP SRS trang 2): Provider/property details belong to the provider profile, outside the registration form.
>
> **PP-REG-S01** (PP SRS trang 3): Allow providers to register using only email, phone number, country, company name, address, password, and repeat password. All fields are required.

**PP4. Câu chữ của yêu cầu search.** Không ảnh hưởng tới CP, vì contract theo cách hiểu của CP-SEARCH-S01 (CP SRS trang 7), nơi từ khoá "he" là chuỗi con của tên provider.

> **PP-SEARCH-S01** (PP SRS trang 7): Provide CP the list of Accommodation Provider whose name is included in the search term and rooms matched a selected city and room category (Resort, Hotel, Hostel/Motel, and Homestay).

**PP5. Số người của team PP.** Team PP có 3 người, và thông báo ngày 13/11 cho team 3 người làm 80% functional requirement. Việc PP bỏ phần nào là của PP, nhưng nếu phần đó chạm API CP dùng thì CP phải sửa contract và diagram, nên CP hỏi ở điểm 16 của agenda.

> **Trang Milestone 1 và Milestone 2:** Squad: Comprises of 2 teams, with 4-5 students per team

## 🔗 Liên kết kiến thức
- [[sandbox/planning/plan-milestone-1/02-m1-week-5-plan|Kế hoạch tuần 23–27/11 và Decisions Log]]
- [[assignment-requirements/milestone-1/01-milestone-1-overview|Milestone 1 Overview and Rubric]]
- [[assignment-requirements/milestone-2/01-milestone-2-overview|Milestone 2 Overview and Rubric]]
- [[design-rationales/architecture-design-rationales/01-cp-architecture-levels-and-stack|Level kiến trúc và stack CP]]
- [[design-rationales/architecture-design-rationales/02-cp-bounded-context-proposal|Đề xuất bounded context CP]]
- [[assignment-requirements/announcements/01-bonus-features-announcement|Thông báo chuyển ba nhóm requirement thành bonus]]
- [[sandbox/handoffs/handoffs-milestone-1/01-cp-architecture-levels-handoff|Handoff: kiến trúc CP và việc tiếp theo]]
