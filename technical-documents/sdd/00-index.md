---
tags: [moc, technical-documents, sdd, pps]
aliases: [Software Design Description]
---
# Software Design Description — Mục lục

> [!abstract] Phạm vi
> Tài liệu mô tả thiết kế phần mềm và các thay đổi thiết kế được duyệt.

**Điều hướng:** ⬆ [[technical-documents/00-index|Technical Documents]]

## 📚 Danh sách

| # | Tài liệu | Nội dung |
|---|---|---|
| 01 | [[technical-documents/sdd/01-review-service-data-model\|Review Service Data Model]] | T34: shard, archive, preset option, Kafka events |
| 02 | [[technical-documents/sdd/02-review-service-container\|Review Service Container]] | T35: container description of review-service, input for the backend container diagram (T27) |
| 03 | [[technical-documents/sdd/03-scalability\|Scalability]] | T40: two advantages and two limitations of the design for scalability, the Scalability section of the report (M1-P03) |
| 04 | [[technical-documents/sdd/04-data-model-conventions\|Data Model Conventions]] | Quy ước vẽ data model chung của squad (HO-M1-03 của PP, K45 và K46): ký hiệu, cột khoá, kiểu, đặt tên, stub, bố cục Excalidraw |
| 05 | [[technical-documents/sdd/05-premium-service-data-model\|Premium Service Data Model]] | T09: membership, purchase, regional event, favorite, PP suggestions, Kafka events |
| 06 | [[technical-documents/sdd/06-premium-service-container\|Premium Service Container]] | T10: container description of premium-service, input for the backend container diagram (T27) |
| 07 | [[technical-documents/sdd/07-search-service-data-model\|Search Service Data Model]] | T25: Search Cache keys for PP and PMS answers, expiry, access path |
| 08 | [[technical-documents/sdd/08-notification-service-data-model\|Notification Service Data Model]] | T25: notification inbox, email deliveries, events consumed, state machines |
| 09 | [[technical-documents/sdd/09-order-service-data-model\|Order Service Data Model]] | T02: quote, order, payment with escrow, funds movements, outcomes, PMS partner rooms, replicas of Premium and reviews |
| 10 | [[technical-documents/sdd/10-order-service-container\|Order Service Container]] | T03: container description of order-service, input for the backend container diagram (T27) |
| 11 | [[technical-documents/sdd/11-search-service-container\|Search Service Container]] | T26: container description of search-service, input for the backend container diagram (T27) |
| 12 | [[technical-documents/sdd/12-notification-service-container\|Notification Service Container]] | T26: container description of notification-service, input for the backend container diagram (T27) |
| 13 | [[technical-documents/sdd/13-backend-infrastructure-container\|Backend Infrastructure Container]] | T26: API Gateway, Service Discovery, the six Redis instances and the Kafka topics of every arrow, input for the backend container diagram (T27) |
| 14 | [[technical-documents/sdd/14-identity-service-data-model\|Identity Service Data Model]] | T15: customer_account sharded by country of residence, directory and login identifiers, lockout, tokens, avatar, shard move |
| 15 | [[technical-documents/sdd/15-cp-data-model\|CP Data Model]] | T36: overall CP data model, the six service ERDs side by side with one legend and the common tables, shard keys, Kafka copies, seams, requirement walk-through |
| 16 | [[technical-documents/sdd/16-review-service-report\|Review Service Report Section]] | T39: responsibility, entities, and the write-review and rating-statistics workflows, the review-service section of the report (M1-D01, M1-P02) |
| 17 | [[technical-documents/sdd/17-squad-data-model\|Squad Data Model]] | T05: CP and PP in one Excalidraw file with one legend, cross-team references, data copied between the teams, PMS columns proposed to Squad 10, trace test of booking, review and event favorite |
| 18 | [[technical-documents/sdd/18-identity-service-container\|Identity Service Container]] | T16: container description of identity-service, input for the backend container diagram (T27) |
| 19 | [[technical-documents/sdd/19-identity-service-report\|Identity Service Report Section]] | T18: responsibility, entities, and the registration, sign-in, Google sign-up and profile workflows, the identity-service section of the report (M1-D01, M1-P02) |
| 20 | [[technical-documents/sdd/20-security\|Security]] | T19: two advantages and two limitations of the design for security, the Security section of the report (M1-P03) |
| 21 | [[technical-documents/sdd/21-resilience\|Resilience]] | T07: two advantages and two limitations of the design for resilience (outbox, booking saga and refund, single Kafka broker, PMS path), the Resilience section of the report (M1-P03) |
| 22 | [[technical-documents/sdd/22-order-service-report\|Order Service Report Section]] | T06: responsibility, entities, and the checkout and booking workflows of a Squad 9 room, a Squad 10 room through the PMS, and the booking list with a cancellation, the order-service section of the report (M1-D01, M1-P02) |
| 23 | [[technical-documents/sdd/23-search-notification-gateway-report\|Search, Notification and Gateway Report Section]] | T28: responsibility and entities of search-service, notification-service and the entry point, with the room search, the partner-squad search through the PMS and the cancellation workflows, the search and notification section of the report (M1-D01, M1-P02) |
| 24 | [[technical-documents/sdd/24-performance\|Performance]] | T29: two advantages and two limitations of the design for performance (city list cache, shared result pages, searches with dates, the API Gateway on every request), the Performance section of the report (M1-P03) |
| 25 | [[technical-documents/sdd/25-premium-service-report\|Premium Service Report Section]] | T12: responsibility, entities, and the Premium purchase and event favorite workflows, the premium-service section of the report (M1-D01, M1-P02) |
| 26 | [[technical-documents/sdd/26-extensibility-maintainability\|Extensibility and Maintainability]] | T13: two advantages and two limitations each for extensibility (Premium benefits through `cp.membership.changed`, one active-Premium check, a closed `MembershipTier`, a membership copy per consumer) and maintainability (database per service, one outbox procedure, PayPal called from two services, tracing an event suggestion), the two sections of the report (M1-P03) |

## 🔗 Liên kết kiến thức
- [[technical-documents/c4/00-index|C4 Architecture]]
- [[design-rationales/00-index|Design Rationales]]
