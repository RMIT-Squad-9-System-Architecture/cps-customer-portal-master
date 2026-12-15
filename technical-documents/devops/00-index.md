---
tags: [moc, technical-documents, devops, pps]
aliases: [DevOps and Deployment Configuration]
---
# DevOps — Mục lục

> [!abstract] Phạm vi
> Nơi lưu quy trình build/deploy và registry các biến kiểm soát triển khai. Chỉ ghi biến đã xác định từ thiết kế hoặc cấu hình thực tế; không bịa tên/giá trị và không lưu secrets.

**Điều hướng:** ⬆ [[technical-documents/00-index|Technical Documents]]

## 📚 Danh sách

| # | Tài liệu | Nội dung |
|---|---|---|
| 01 | [[technical-documents/devops/01-live-variable-registry\|Live Variable Registry]] | Biến, secret và file của môi trường live trên Oracle Cloud (T151, K96), theo từng máy: nơi lưu, người giữ, ràng buộc giá trị và ảnh hưởng khi đổi |

## 📋 Deploy variable registry

Registry của môi trường live nằm ở [[technical-documents/devops/01-live-variable-registry|Live Variable Registry]]. Biến mới khai báo ở đó, cùng PR với thay đổi Compose, bằng các trường sau:

| Variable | Purpose | Environment/scope | Required | Source/owner | Value constraints/default | Secret? | Change impact |
|---|---|---|---|---|---|---|---|

Không thêm dòng nếu biến chưa được xác nhận từ thiết kế hoặc cấu hình thực tế.

## 🔐 Quy tắc secrets

- Chỉ ghi tên secret, mục đích, nguồn quản lý và cách cấp quyền; không ghi giá trị thật.
- Giá trị nhạy cảm phải nằm trong secret manager hoặc cơ chế bảo vệ của nền tảng deploy.
- Không commit `.env` chứa credentials; chỉ tạo ví dụ cấu hình khi có yêu cầu và không dùng secret thật.

## 🔗 Liên kết kiến thức
- [[technical-documents/00-index|Technical Documents]]
- [[design-rationales/00-index|Design Rationales]]