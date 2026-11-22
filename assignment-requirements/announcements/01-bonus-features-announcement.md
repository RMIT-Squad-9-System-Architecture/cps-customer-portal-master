---
tags: [requirements, announcement, milestone-1, milestone-2, pps]
aliases: [Bonus Features Announcement, Thông báo chuyển requirement thành bonus]
---
# 📢 Thông báo của lecturer — Ba nhóm requirement chuyển thành bonus

> [!abstract] Tóm tắt
> Lecturer Tri Huynh thông báo trên Canvas rằng vì các nhóm được chốt muộn, ba nhóm requirement chuyển thành tính năng bonus: làm thì được cộng điểm, không làm thì không bị trừ. Ba nhóm gồm Escrow Payment, thông báo event đã favorite trong khoảng hai tháng, và Full Text Search. Bản requirement sửa đổi sẽ được đăng sau. Thông báo đăng lúc 17:53 ngày 2026-11-19. Theo [[assignment-requirements/announcements/04-project-clarification|thông báo ngày 13/11]], bonus chỉ áp dụng ở M1, sang M2 ba nhóm này là requirement gốc.

**Điều hướng:** ⬆ [[assignment-requirements/announcements/00-index|Announcements]] · [[sandbox/planning/plan-milestone-1/01-m1-requirements-review|Rà soát requirements M1]]

## 1. Nguyên văn thông báo

> Dear Students,
>
> Due to the late group finalization, I would like to convert the following requirements to bonus features. That is, if you implement them, you get a bonus, but if not, no penalty is applied. Note the CP is for requirement in Customer Portal and PP is for Provider Portal.
>
> - Escrow Payment (CP-MONEY-U04, PP-MONEY-U01)
> - Notification of Favorited Event within the two-month period (CP-EVENT-U03, PP-EVENT-U01, PP-EVENT-U02)
> - Full Text Search (CP-SEARCH-M01, PP-SEARCH-M01)
>
> The amended requirements will be uploaded to Canvas soon.
>
> Wishing you good luck on the project.
>
> Warm Regards,
>
> Tri Huynh

## 2. Các requirement chuyển thành bonus

| Nhóm | Requirement của CP | Requirement của PP | Phần tương ứng trong contract |
|---|---|---|---|
| Escrow Payment | CP-MONEY-U04 | PP-MONEY-U01 | `PaymentMode` `ESCROW` |
| Thông báo event đã favorite trong khoảng hai tháng | CP-EVENT-U03 | PP-EVENT-U01, PP-EVENT-U02 | Lịch publish 60 ngày của PP-API-12 |
| Full Text Search | CP-SEARCH-M01 | PP-SEARCH-M01 | `matchMode` `ANY` của PP-API-02 |

Cả ba phần đều cần hai team cùng làm. Squad có làm phần nào không được theo dõi ở điểm A5 của [[sandbox/planning/plan-milestone-1/01-m1-requirements-review|note rà soát]].

Nguyên văn ba requirement của CP:

> **CP-MONEY-U04** (CP SRS trang 12): Implement an escrow payment mechanism to reserve the room. Escrow’s mechanism means a third party holds the customer’s money until the agreed conditions for releasing it are satisfied. There are five operations in this payment method:
>
> **CP-EVENT-U03** (CP SRS trang 9): Coordinate with Provider Portal so a favorite is notified in real-time in the frontend when the event is ongoing or begins within two months;
>
> **CP-SEARCH-M01** (CP SRS trang 7): Use the partner's multi-field Full-Text Search capability through the agreed API, and combine it with room and service filters using an OR semantics. For example, searching “Single Bed Free WiFi Homestay” returns all Homestay providers offering Single Bed and Free WiFi.

## 3. Phần CP vẫn phải làm ở M1

> **Thông báo ngày 13/11:** Note that the bonus features applied only to Milestone 1, Milestone 2 still have the original requirements.

Vì vậy bảng dưới đây chỉ đúng cho M1. Ở M2, CP làm cả cột "Thành bonus". Bảng dựa trên thông báo. Khi bản requirement sửa đổi được đăng, cần đối chiếu lại.

| Nhóm | CP vẫn phải làm | Thành bonus |
|---|---|---|
| Thanh toán booking | Order và thanh toán giả lập ở Simplex (CP-MONEY-S01). Thanh toán qua sandbox trước khi gửi booking ở Medium (CP-MONEY-M01). Gửi booking và nhận kết quả qua Kafka, và điều phối việc huỷ với PP ở Ultimo (CP-MONEY-U01 đến CP-MONEY-U03) | Escrow với năm bước authorize, capture, release, payout và refund (CP-MONEY-U04) |
| Event | Favorite, gửi thông tin event sang PP và hiện thông báo real-time (CP-EVENT-M01 đến CP-EVENT-M03). Gửi favorite và nhận thông báo qua Kafka (CP-EVENT-U01, CP-EVENT-U02) | Mốc thông báo hai tháng (CP-EVENT-U03) |
| Search | Tìm chuỗi con không phân biệt hoa thường và bộ lọc dịch vụ (CP-SEARCH-S01 đến CP-SEARCH-S03). Lazy load và giao diện responsive (CP-SEARCH-M02, CP-SEARCH-M03) | Full Text Search kết hợp bộ lọc theo OR (CP-SEARCH-M01) |

Thông báo còn một điểm chưa rõ: danh sách bonus có PP-EVENT-U01, là toàn bộ việc PP publish thông báo qua Kafka, nhưng không có CP-EVENT-U01 và CP-EVENT-U02. Phân tích và cách xử lý tạm nằm ở điểm B18 của [[sandbox/planning/plan-milestone-1/01-m1-requirements-review|note rà soát]].

## 🔗 Liên kết kiến thức
- [[assignment-requirements/announcements/04-project-clarification|Thông báo làm rõ project ngày 13/11]]
- [[sandbox/planning/plan-milestone-1/01-m1-requirements-review|Rà soát requirements M1]]
- [[sandbox/handoffs/handoffs-milestone-1/01-cp-architecture-levels-handoff|Handoff: kiến trúc CP và việc tiếp theo]]
- [[assignment-requirements/milestone-2/01-milestone-2-overview|Milestone 2 Overview and Rubric]]
