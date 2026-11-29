---
tags: [moc, design-rationales, integration, pps]
aliases: [Integration Design Rationales]
---
# Integration Design Rationales — Mục lục

> [!abstract] Phạm vi
> Các rationale về tích hợp giữa Customer Portal với Provider Portal và với external system như payment gateway.

**Điều hướng:** ⬆ [[design-rationales/00-index|Design Rationales]]

## 📚 Danh sách

| # | Tài liệu | Nội dung |
|---|---|---|
| 01 | [[design-rationales/integration-design-rationales/01-cp-pp-integration-and-payment-positions\|Lập trường tích hợp và thanh toán của CP]] | PayPal, escrow ở tài khoản platform với release vào ngày check-in, Kafka cho mọi tương tác, ba nhóm bonus, lập trường B16 và câu trả lời cho R-01 đến R-12. PP đã nhận ngày 24/11; `payee` trong Quote (I2) bị K47 thay |
| 02 | [[design-rationales/integration-design-rationales/02-internal-event-payloads\|Payload của event nội bộ giữa các service CP]] | Thêm `reason` và `changedAt` vào `cp.membership.changed`, để bản sao `membership_replica` bỏ được event cũ; trả lời open point 2 của T02 |

## 🔗 Liên kết kiến thức
- [[sandbox/planning/plan-milestone-1/04-pp-alignment-agenda|Các điểm cần chốt với lead PP]]
- [[sandbox/handoffs/handoffs-milestone-1/00-index|Milestone 1 Handoffs]]
