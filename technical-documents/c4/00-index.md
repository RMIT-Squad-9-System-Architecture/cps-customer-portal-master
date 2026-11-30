---
tags: [moc, technical-documents, c4, pps]
aliases: [C4 Architecture Documents]
---
# C4 Architecture — Mục lục

> [!abstract] Phạm vi
> Tài liệu và sơ đồ kiến trúc C4 của PPS; cập nhật đồng bộ khi có thay đổi kiến trúc hoặc phạm vi subsystem.

**Điều hướng:** ⬆ [[technical-documents/00-index|Technical Documents]]

## 📚 Danh sách

| # | Tài liệu | Nội dung |
|---|---|---|
| 01 | [[technical-documents/c4/01-container-backend\|Container Diagram: Backend (Microservices)]] | T27, bản nháp: sáu microservice, API Gateway, Service Discovery, database và shard, Redis, PP, PMS và hệ ngoài; file Excalidraw `01-container-backend.excalidraw.md`. Hai view đọc kèm (gọi đồng bộ; Kafka và dữ liệu) nằm trong cùng note, không phải sơ đồ thứ hai |
| 02 | [[technical-documents/c4/02-container-frontend\|Container Diagram: Frontend (Headless)]] | T17: Main, router, Page, Layout, Security, State Management, bảy feature container, Headless Components, Reusable, HttpUtil và URL Config; Backend, PayPal, Provider Portal và Squad 10 Provider Portal ở ngoài; file Excalidraw `02-container-frontend.excalidraw.md` |
| 03 | [[technical-documents/c4/03-component-order-service\|Component Diagram: Order Service (Microservices)]] | T04, bản nháp: component diagram backend thứ nhất (ARCH-D02). Security Filter, Dispatcher, hai controller, Internal API, `External API` bọc nhóm `events/` và `partner/`, Booking Service, Booking Saga, hai repository, Order Model, PayPal Client và Outbox Relay, cùng mọi hàng xóm nối trực tiếp với Order Service trên T27 (K92): API Gateway, Premium Service, `Review Service x 2`, Notification Service, Token Revocation Store, Order Database, Provider Portal, PMS và PayPal; PMS nối vào chính các component `partner/` (K36); file Excalidraw `03-component-order-service.excalidraw.md` |
| 04 | [[technical-documents/c4/04-component-premium-service\|Component Diagram: Premium Service (Microservices)]] | T11: cấu trúc bên trong `premium-service` (Security Filter, Dispatcher, Controllers, Internal API, `service/`, `External API` bọc `partner/`, PayPal Client, Expiry Job, Outbox Relay) và các đường tới mọi hàng xóm nối trực tiếp với nó trên T27 (K92): API Gateway, Token Revocation Store, Order Service, Notification Service, Provider Portal, PayPal, Premium Database và Premium Cache; file Excalidraw `04-component-premium-service.excalidraw.md` |
| 05 | [[technical-documents/c4/05-component-review-components\|Review Components (T37)]] | Component diagram of the review feature: Provider Reviews, Write Review and My Reviews, each with UI, hook and API component |
| 06 | [[technical-documents/c4/06-component-headless-components\|Headless Components (T38)]] | Component diagram of the headless units the review feature uses: Headless List with Status View, Star Rating and Option Picker |
| 07 | [[technical-documents/c4/07-context-customer-portal\|System Context Diagram: Customer Portal (Microservices)]] | C1 của CP vẽ cho slide 11 của Progress Meeting 27/11 (K73), không thuộc sáu diagram nộp ở M1: Frontend, API Gateway, Service Discovery và sáu microservice trong boundary; Customer, Admin, PP, PMS, PayPal, Google Identity và Email Provider bên ngoài; file Excalidraw `07-context-customer-portal.excalidraw.md` |
| 08 | [[technical-documents/c4/08-sequence-checkout-booking\|Sequence Diagram: Checkout and Booking of a Squad 9 Room (Microservices)]] | Luồng checkout trả tiền trước rồi mới book (K67), vẽ cho slide 14 của Progress Meeting 27/11, không thuộc bộ diagram nộp ở M1: 6 bước quote, pay, book, check, approve, notify và khung `alt` NOT_ENOUGH_ROOMS kết thúc bằng refund; file Excalidraw `08-sequence-checkout-booking.excalidraw.md` |

## 🔗 Liên kết kiến thức
- [[knowledge/w1/03-c4-model/00-index|C4 Model Knowledge]]
- [[design-rationales/00-index|Design Rationales]]