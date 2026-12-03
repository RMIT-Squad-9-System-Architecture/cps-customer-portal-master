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
| 01 | [[technical-documents/c4/01-container-backend\|Container Diagram: Backend (Microservices)]] | T27, bản nháp: sáu microservice, API Gateway, Service Discovery, database và shard, Redis, PP, PMS và hệ ngoài; file Excalidraw `01-container-backend.excalidraw.md`. Bảy view đọc kèm vừa trang A4 nằm trong cùng note, không phải sơ đồ khác |
| 02 | [[technical-documents/c4/02-container-frontend\|Container Diagram: Frontend (Headless)]] | T17: Main, router, Page, Layout, Security, State Management, bảy feature container, Headless Components, Reusable, HttpUtil và URL Config; Backend, PayPal, Provider Portal và Squad 10 Provider Portal ở ngoài; file Excalidraw `02-container-frontend.excalidraw.md` |
| 03 | [[technical-documents/c4/03-component-order-service\|Component Diagram: Order Service (Microservices)]] | T04, bản nháp: component diagram backend thứ nhất (ARCH-D02). Security Filter, Dispatcher, hai controller, Internal API, `External API` bọc nhóm `events/` và `partner/`, Booking Service, Booking Saga, hai repository, Order Model, PayPal Client và Outbox Relay, cùng mọi hàng xóm nối trực tiếp với Order Service trên T27 (K92): API Gateway, Premium Service, `Review Service x 2`, Notification Service, Token Revocation Store, Order Database, Provider Portal, PMS và PayPal; PMS nối vào chính các component `partner/` (K36); file Excalidraw `03-component-order-service.excalidraw.md` |
| 04 | [[technical-documents/c4/04-component-premium-service\|Component Diagram: Premium Service (Microservices)]] | T11: cấu trúc bên trong `premium-service` (Security Filter, Dispatcher, Controllers, Internal API, `service/`, `External API` bọc `partner/`, PayPal Client, Expiry Job, Outbox Relay) và các đường tới mọi hàng xóm nối trực tiếp với nó trên T27 (K92): API Gateway, Token Revocation Store, Order Service, Notification Service, Provider Portal, PayPal, Premium Database và Premium Cache; file Excalidraw `04-component-premium-service.excalidraw.md` |
| 05 | [[technical-documents/c4/05-component-review-components\|Review Components (T37)]] | Component diagram of the review feature: Provider Reviews, Write Review and My Reviews, each with UI, hook and API component |
| 06 | [[technical-documents/c4/06-component-headless-components\|Headless Components (T38)]] | Component diagram of the headless units the review feature uses: Headless List with Status View, Star Rating and Option Picker |
| 07 | [[technical-documents/c4/07-context-customer-portal\|System Context Diagram: Customer Portal (Microservices)]] | C1 của CP vẽ cho slide 11 của Progress Meeting 27/11 (K73), không thuộc sáu diagram nộp ở M1: Frontend, API Gateway, Service Discovery và sáu microservice trong boundary; Customer, Admin, PP, PMS, PayPal, Google Identity và Email Provider bên ngoài; file Excalidraw `07-context-customer-portal.excalidraw.md` |
| 08 | [[technical-documents/c4/08-sequence-checkout-booking\|Sequence Diagram: Checkout and Booking of a Squad 9 Room (Microservices)]] | Luồng checkout trả tiền trước rồi mới book (K67), vẽ cho slide 14 của Progress Meeting 27/11, không thuộc bộ diagram nộp ở M1: 6 bước quote, pay, book, check, approve, notify và khung `alt` NOT_ENOUGH_ROOMS kết thúc bằng refund; file Excalidraw `08-sequence-checkout-booking.excalidraw.md` |
| 01-1 | [[technical-documents/c4/01-container-backend-view-1-entry.excalidraw\|Container Diagram: Backend (Microservices) - View 1: Entry and Routing]] ([SVG](01-container-backend-view-1-entry.excalidraw.svg)) | Bản vừa trang A4, 11 box, 14 mũi tên |
| 01-2 | [[technical-documents/c4/01-container-backend-view-2-identity.excalidraw\|Container Diagram: Backend (Microservices) - View 2: Identity]] ([SVG](01-container-backend-view-2-identity.excalidraw.svg)) | Bản vừa trang A4, 10 box, 9 mũi tên |
| 01-3 | [[technical-documents/c4/01-container-backend-view-3-notification.excalidraw\|Container Diagram: Backend (Microservices) - View 3: Notification]] ([SVG](01-container-backend-view-3-notification.excalidraw.svg)) | Bản vừa trang A4, 7 box, 7 mũi tên |
| 01-4 | [[technical-documents/c4/01-container-backend-view-4-search.excalidraw\|Container Diagram: Backend (Microservices) - View 4: Search]] ([SVG](01-container-backend-view-4-search.excalidraw.svg)) | Bản vừa trang A4, 5 box, 7 mũi tên |
| 01-5 | [[technical-documents/c4/01-container-backend-view-5-order.excalidraw\|Container Diagram: Backend (Microservices) - View 5: Order]] ([SVG](01-container-backend-view-5-order.excalidraw.svg)) | Bản vừa trang A4, 9 box, 11 mũi tên |
| 01-6 | [[technical-documents/c4/01-container-backend-view-6-premium.excalidraw\|Container Diagram: Backend (Microservices) - View 6: Premium]] ([SVG](01-container-backend-view-6-premium.excalidraw.svg)) | Bản vừa trang A4, 8 box, 9 mũi tên |
| 01-7 | [[technical-documents/c4/01-container-backend-view-7-review.excalidraw\|Container Diagram: Backend (Microservices) - View 7: Review]] ([SVG](01-container-backend-view-7-review.excalidraw.svg)) | Bản vừa trang A4, 10 box, 13 mũi tên |
| 02-1 | [[technical-documents/c4/02-container-frontend-view-1-shell-session.excalidraw\|Container Diagram: Frontend (Headless) - View 1: Shell and Session]] ([SVG](02-container-frontend-view-1-shell-session.excalidraw.svg)) | Bản vừa trang A4, 12 box, 14 mũi tên |
| 02-2 | [[technical-documents/c4/02-container-frontend-view-2-features-backend.excalidraw\|Container Diagram: Frontend (Headless) - View 2: Features, Shared Parts and Systems]] ([SVG](02-container-frontend-view-2-features-backend.excalidraw.svg)) | Bản vừa trang A4, 15 box, 14 mũi tên |
| 03-0 | [[technical-documents/c4/03-order-service-view-0-overview.excalidraw\|Component Diagram: Order Service (Microservices) - View 0: Overview]] ([SVG](03-order-service-view-0-overview.excalidraw.svg)) | Bản vừa trang A4, 18 box, 20 mũi tên |
| 03-1 | [[technical-documents/c4/03-order-service-view-1-requests.excalidraw\|Component Diagram: Order Service (Microservices) - View 1: Customer Requests]] ([SVG](03-order-service-view-1-requests.excalidraw.svg)) | Bản vừa trang A4, 12 box, 12 mũi tên |
| 03-2 | [[technical-documents/c4/03-order-service-view-2-quote-payment.excalidraw\|Component Diagram: Order Service (Microservices) - View 2: Quote and Payment]] ([SVG](03-order-service-view-2-quote-payment.excalidraw.svg)) | Bản vừa trang A4, 10 box, 11 mũi tên |
| 03-3 | [[technical-documents/c4/03-order-service-view-3-booking.excalidraw\|Component Diagram: Order Service (Microservices) - View 3: Booking Requests and Results]] ([SVG](03-order-service-view-3-booking.excalidraw.svg)) | Bản vừa trang A4, 11 box, 13 mũi tên |
| 03-4 | [[technical-documents/c4/03-order-service-view-4-local-copies.excalidraw\|Component Diagram: Order Service (Microservices) - View 4: Local Copies]] ([SVG](03-order-service-view-4-local-copies.excalidraw.svg)) | Bản vừa trang A4, 9 box, 8 mũi tên |
| 04-0 | [[technical-documents/c4/04-premium-service-view-0-overview.excalidraw\|Component Diagram: Premium Service (Microservices) - View 0: Overview]] ([SVG](04-premium-service-view-0-overview.excalidraw.svg)) | Bản vừa trang A4, 20 box, 22 mũi tên |
| 04-1 | [[technical-documents/c4/04-premium-service-view-1-requests.excalidraw\|Component Diagram: Premium Service (Microservices) - View 1: Customer and Admin Requests]] ([SVG](04-premium-service-view-1-requests.excalidraw.svg)) | Bản vừa trang A4, 11 box, 14 mũi tên |
| 04-2 | [[technical-documents/c4/04-premium-service-view-2-membership.excalidraw\|Component Diagram: Premium Service (Microservices) - View 2: Membership and Payment]] ([SVG](04-premium-service-view-2-membership.excalidraw.svg)) | Bản vừa trang A4, 11 box, 11 mũi tên |
| 04-3 | [[technical-documents/c4/04-premium-service-view-3-events.excalidraw\|Component Diagram: Premium Service (Microservices) - View 3: Events and the Provider Portal]] ([SVG](04-premium-service-view-3-events.excalidraw.svg)) | Bản vừa trang A4, 12 box, 13 mũi tên |
| 05-0 | [[technical-documents/c4/05-review-components-view-0-overview.excalidraw\|Component Diagram: Review Components (Headless) - View 0: Overview]] ([SVG](05-review-components-view-0-overview.excalidraw.svg)) | Bản vừa trang A4, 14 box, 18 mũi tên |
| 05-1 | [[technical-documents/c4/05-review-components-view-1-provider-reviews.excalidraw\|Component Diagram: Review Components (Headless) - View 1: Provider Reviews]] ([SVG](05-review-components-view-1-provider-reviews.excalidraw.svg)) | Bản vừa trang A4, 11 box, 12 mũi tên |
| 05-2 | [[technical-documents/c4/05-review-components-view-2-my-reviews.excalidraw\|Component Diagram: Review Components (Headless) - View 2: My Reviews]] ([SVG](05-review-components-view-2-my-reviews.excalidraw.svg)) | Bản vừa trang A4, 12 box, 12 mũi tên |
| 05-3 | [[technical-documents/c4/05-review-components-view-3-write-review.excalidraw\|Component Diagram: Review Components (Headless) - View 3: Write Review]] ([SVG](05-review-components-view-3-write-review.excalidraw.svg)) | Bản vừa trang A4, 12 box, 12 mũi tên |
| 06-A4 | [[technical-documents/c4/06-headless-components-a4.excalidraw\|Component Diagram: Headless Components (Headless)]] ([SVG](06-headless-components-a4.excalidraw.svg)) | Bản vừa trang A4, 10 box, 13 mũi tên |

## 🔗 Liên kết kiến thức
- [[knowledge/w1/03-c4-model/00-index|C4 Model Knowledge]]
- [[design-rationales/00-index|Design Rationales]]