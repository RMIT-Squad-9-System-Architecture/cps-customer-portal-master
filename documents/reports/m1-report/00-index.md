---
tags: [moc, documents, reports, report, milestone-1, latex, pps]
aliases: [M1 Report LaTeX, M1 Report]
---
# M1 Report (LaTeX) — Mục lục

> [!abstract] Phạm vi
> Bộ LaTeX của report Milestone 1 của Customer Portal (T30, #31). Format chép từ report của Team 17 (`documents/reports/m1-report` trong vault PP): cùng preamble, trang bìa, Declaration, Abstract, TOC/LOF/LOT, 10 chương theo cùng thứ tự, bảng booktabs, hình kèm "Explanatory note", Pre-submission Checklist, Appendix và References. Nội dung chỉ lấy từ note và sơ đồ đã merge vào `main`. Build: `latexmk` trong thư mục này.

**Điều hướng:** ⬆ [[documents/reports/00-index|Reports]]

## 📚 Danh sách

| File / thư mục | Nội dung |
|---|---|
| `main.tex` | File gốc, gọi các phần theo thứ tự của report Team 17 |
| `preamble.tex` | Package, format, macro `\tofill`, `\blocked`, `\reportfigure`. Chép nguyên từ Team 17, không sửa |
| `metadata.tex` | Tên môn, team, squad, campus |
| `frontmatter/` | `titlepage.tex`, `declaration.tex`, `abstract.tex` |
| `chapters/` | `01-interpretation` đến `10-teamwork`, mỗi chương một file, mỗi khối có dòng `% SRC:` ghi note nguồn |
| `sections/` | Phần "Report text" (mục 1) của các note sdd, chép nguyên chữ sang LaTeX; chương 5 và 9 gọi các file này |
| `backmatter/` | `rubric-checklist.tex`, `appendix.tex`, `references.tex` |
| `figures/` | PNG của sơ đồ, theo sổ hình bên dưới |
| `media/` | Logo RMIT |
| `.latexmkrc`, `.gitignore` | Cấu hình XeLaTeX, bỏ qua `build/` |
| `export/` | PDF chốt để nộp |

## 🔁 Quy tắc đồng bộ

- Chữ trong `sections/` là bản chép của mục 1 trong note. Muốn sửa thì sửa note, merge, rồi chép lại vào report; không sửa thẳng trong `sections/`. Caption và label của bảng do bước chép thêm vào.
- Phần chưa có trên `main` ghi `\blocked{...}` (chữ đỏ). Phần có nguồn nhưng chưa viết ghi `\tofill{...}`. Hình chưa có file hiện khung `[FIGURE PENDING]`, nên report luôn build được. Chương 8 không có sơ đồ deployment, vì Common Requirements mục 2 ghi deployment không bắt buộc ở M1 (lead chốt 02/12).
- PNG trong `figures/` chụp từ file SVG đã commit cạnh mỗi `.excalidraw.md`, ở kích thước gốc (tối đa 6200 px chiều ngang) để zoom được trong PDF. Owner sửa sơ đồ thì chụp lại hình tương ứng.

## 📊 Trạng thái các phần (02/12/2026, `main` tại 21d4c1e)

| Phần trong report | Task | Note nguồn | Trạng thái |
|---|---|---|---|
| 5.3 Identity Service | T18 | `technical-documents/sdd/19-identity-service-report` | Đã chép (825bfd0) |
| 5.4 Search, Notifications and the Entry Point | T28 | `technical-documents/sdd/23-search-notification-gateway-report` | Đã chép (cc4bc8a) |
| 5.5 Premium Service | T12 | `technical-documents/sdd/25-premium-service-report` | Đã chép (2995ae8, PR #158) |
| 5.6 Review Service | T39 | `technical-documents/sdd/16-review-service-report` | Đã chép (4f7d41d) |
| 5.7 Order Service | T06 | `technical-documents/sdd/22-order-service-report` | Đã chép (017b941) |
| 9.1 Maintainability, 9.2 Extensibility | T13 | `technical-documents/sdd/26-extensibility-maintainability`, mục 2 và mục 1 | Đã chép (fedfebc) |
| 9.3 Resilience | T07 | `technical-documents/sdd/21-resilience` | Đã chép (f3ef7cf) |
| 9.4 Scalability | T40 | `technical-documents/sdd/03-scalability` | Đã chép (e891177) |
| 9.5 Security | T19 | `technical-documents/sdd/20-security` | Đã chép (88142a8) |
| 9.6 Performance | T29 | `technical-documents/sdd/24-performance` | Đã chép (4139b48) |
| 4.4 Squad Data Model, integration deadline | T05 | `technical-documents/sdd/17-squad-data-model`; biên bản #44, #46; Canvas thread 9 | Đã viết (9e9d2f3) |
| Các explanatory note, chương 1, 2, 3, 4.1 đến 4.3, 6, 7, 8, 10, Abstract, Checklist, Appendix | T30 | Note ghi ở dòng `% SRC:` của từng khối | Đã viết (02/12) |
| Trang bìa: mã số sinh viên và tên School | T30 | Chưa có trong vault | Đã điền (PR #197) |

Rà soát T30 ngày 03/12: sửa mục 1 của note 16, 19, 22, 23, 25 (bỏ mã K, C, T và PR khỏi chữ report, sửa CP-SEARCH-S01 đến S03, `pms_booking_id`, hai hộp chồng nhau của Identity Service và Review Service) rồi chép lại vào `sections/`. Build 84 trang, 0 overfull, 0 reference undefined.

## 🖼️ Sổ hình

| Hình | File trong `figures/` | Nguồn | Task |
|---|---|---|---|
| F01 | `c4-07-context.png` | `technical-documents/c4/07-context-customer-portal.excalidraw.svg`, đặt ở Appendix A (lead chốt 02/12) | K73 |
| F02 | `erd-cp-all-services.png` | `technical-documents/sdd/images/cp-erd-all-services.excalidraw.svg` | T36 |
| F02-1 | `erd-identity.png` | `technical-documents/sdd/images/identity-service-erd.excalidraw.svg` | T36 |
| F02-2 | `erd-search.png` | `technical-documents/sdd/images/search-service-erd.excalidraw.svg` | T36 |
| F02-3 | `erd-notification.png` | `technical-documents/sdd/images/notification-service-erd.excalidraw.svg` | T36 |
| F02-4 | `erd-premium.png` | `technical-documents/sdd/images/premium-service-erd.excalidraw.svg` | T36 |
| F02-5 | `erd-order.png` | `technical-documents/sdd/images/order-service-erd.excalidraw.svg` | T36 |
| F02-6 | `erd-review.png` | `technical-documents/sdd/images/review-service-erd.excalidraw.svg` | T36 |
| F03 | `erd-squad-merged.png` | `technical-documents/sdd/images/squad-erd.excalidraw.svg`; SVG cỡ gốc nằm trong folder nộp bài | T05 |
| F04 | `c4-01-container-backend.png` | `technical-documents/c4/01-container-backend.excalidraw.svg` | T27 |
| F04-1 | `c4-01-container-backend-view-1-entry.png` | `technical-documents/c4/01-container-backend-view-1-entry.excalidraw.svg` | T27 |
| F04-2 | `c4-01-container-backend-view-2-identity.png` | `technical-documents/c4/01-container-backend-view-2-identity.excalidraw.svg` | T27 |
| F04-3 | `c4-01-container-backend-view-3-notification.png` | `technical-documents/c4/01-container-backend-view-3-notification.excalidraw.svg` | T27 |
| F04-4 | `c4-01-container-backend-view-4-search.png` | `technical-documents/c4/01-container-backend-view-4-search.excalidraw.svg` | T27 |
| F04-5 | `c4-01-container-backend-view-5-order.png` | `technical-documents/c4/01-container-backend-view-5-order.excalidraw.svg` | T27 |
| F04-6 | `c4-01-container-backend-view-6-premium.png` | `technical-documents/c4/01-container-backend-view-6-premium.excalidraw.svg` | T27 |
| F04-7 | `c4-01-container-backend-view-7-review.png` | `technical-documents/c4/01-container-backend-view-7-review.excalidraw.svg` | T27 |
| F05 | `c4-03-component-order-service.png` | `technical-documents/c4/03-component-order-service.excalidraw.svg` | T04 |
| F05-0 | `c4-03-order-service-view-0-overview.png` | `technical-documents/c4/03-order-service-view-0-overview.excalidraw.svg` | T04 |
| F05-1 | `c4-03-order-service-view-1-requests.png` | `technical-documents/c4/03-order-service-view-1-requests.excalidraw.svg` | T04 |
| F05-2 | `c4-03-order-service-view-2-quote-payment.png` | `technical-documents/c4/03-order-service-view-2-quote-payment.excalidraw.svg` | T04 |
| F05-3 | `c4-03-order-service-view-3-booking.png` | `technical-documents/c4/03-order-service-view-3-booking.excalidraw.svg` | T04 |
| F05-4 | `c4-03-order-service-view-4-local-copies.png` | `technical-documents/c4/03-order-service-view-4-local-copies.excalidraw.svg` | T04 |
| F06 | `c4-04-component-premium-service.png` | `technical-documents/c4/04-component-premium-service.excalidraw.svg` | T11 |
| F06-0 | `c4-04-premium-service-view-0-overview.png` | `technical-documents/c4/04-premium-service-view-0-overview.excalidraw.svg` | T11 |
| F06-1 | `c4-04-premium-service-view-1-requests.png` | `technical-documents/c4/04-premium-service-view-1-requests.excalidraw.svg` | T11 |
| F06-2 | `c4-04-premium-service-view-2-membership.png` | `technical-documents/c4/04-premium-service-view-2-membership.excalidraw.svg` | T11 |
| F06-3 | `c4-04-premium-service-view-3-events.png` | `technical-documents/c4/04-premium-service-view-3-events.excalidraw.svg` | T11 |
| F07 | `c4-02-container-frontend.png` | `technical-documents/c4/02-container-frontend.excalidraw.svg` | T17 |
| F07-1 | `c4-02-container-frontend-view-1-shell-session.png` | `technical-documents/c4/02-container-frontend-view-1-shell-session.excalidraw.svg` | T17 |
| F07-2 | `c4-02-container-frontend-view-2-features-backend.png` | `technical-documents/c4/02-container-frontend-view-2-features-backend.excalidraw.svg` | T17 |
| F08 | `c4-05-component-review-components.png` | `technical-documents/c4/05-component-review-components.excalidraw.svg` | T37 |
| F08-0 | `c4-05-review-components-view-0-overview.png` | `technical-documents/c4/05-review-components-view-0-overview.excalidraw.svg` | T37 |
| F08-1 | `c4-05-review-components-view-1-provider-reviews.png` | `technical-documents/c4/05-review-components-view-1-provider-reviews.excalidraw.svg` | T37 |
| F08-2 | `c4-05-review-components-view-2-my-reviews.png` | `technical-documents/c4/05-review-components-view-2-my-reviews.excalidraw.svg` | T37 |
| F08-3 | `c4-05-review-components-view-3-write-review.png` | `technical-documents/c4/05-review-components-view-3-write-review.excalidraw.svg` | T37 |
| F09 | `c4-06-component-headless-components.png` | `technical-documents/c4/06-component-headless-components.excalidraw.svg` | T38 |
| F09-A4 | `c4-06-headless-components-a4.png` | `technical-documents/c4/06-headless-components-a4.excalidraw.svg` | T38 |

## ✅ Kiểm tra trước khi xuất PDF

1. Không còn `[TO FILL` và `[BLOCKED` trong PDF (`pdftotext build/main.pdf - | grep -c "TO FILL\|BLOCKED"` ra 0).
2. Không còn `[FIGURE PENDING]`.
3. Log không có `Overfull \hbox` và không có reference undefined.
4. Chép `build/main.pdf` sang `export/` với tên file nộp bài.

## 🔗 Liên kết kiến thức
- [[documents/reports/00-index|Reports]]
- [[technical-documents/sdd/00-index|Software Design Description]]
- [[technical-documents/c4/00-index|C4 Architecture]]
- [[assignment-requirements/milestone-1/01-milestone-1-overview|Milestone 1 Overview and Rubric]]
