---
tags: [moc, technical-documents, external-systems, pps]
aliases: [External Systems]
---
# External Systems — Mục lục

> [!abstract] Phạm vi
> Ghi nhận các hệ thống ngoài, API hoặc dịch vụ phụ thuộc và các quyết định tích hợp liên quan.

**Điều hướng:** ⬆ [[technical-documents/00-index|Technical Documents]]

## 📚 Danh sách

| # | Tài liệu | Nội dung |
|---|---|---|
| 01 | [[technical-documents/external-systems/01-pms-contract-search-operations\|PMS contract, phần tìm kiếm]] | Bản copy phần tìm kiếm của contract PMS với Squad 10 (T65, draft 0.2) từ `pms-master` tại commit 08bdaf9, theo yêu cầu mỗi squad giữ một bản trong repo của mình. Search Service gửi tìm kiếm không có ngày tới module Listing Search (PMS-API-01 đến PMS-API-05). Squad 9 đề xuất; Group 19 đã xác nhận open point 3 và quy tắc `ALL`, các điểm khác chờ Squad 10 xác nhận |
| 02 | [[technical-documents/external-systems/02-pms-contract-booking-operations\|PMS contract, phần booking]] | Bản copy phần booking của contract PMS với Squad 10 (T66, draft 0.1) từ `pms-master` tại commit feeb30d (PR #6, merge thành d72b5fa ngày 2/12). Order Service báo giá, đặt và hủy phòng của squad kia qua module Booking Relay, và nhận outcome sau đó (PMS-API-06 đến PMS-API-09). Squad 9 đề xuất, chờ Squad 10 xác nhận các open point ở mục 12 |
| 03 | [[technical-documents/external-systems/03-pms-contract-provider-portal-operations\|PMS contract, phần Provider Portal]] | Bản copy phần Provider Portal của contract PMS (draft 0.1, Team 17 viết) từ `pms-master` tại merge commit feeb30d (PR #11, ngày 2/12). Provider Portal đăng và rút phòng chia sẻ, nhận yêu cầu booking do Booking Relay chuyển tới và nhận rating của squad kia (PMS-API-10 đến PMS-API-16). Squad 9 đề xuất, chờ Squad 10 xác nhận các open point ở mục 14 |

## 🔗 Liên kết kiến thức
- [[technical-documents/SRS/00-index|SRS]]
- [[design-rationales/00-index|Design Rationales]]