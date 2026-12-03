---
tags: [moc, documents, system-walkthrough, latex, cp]
aliases: [System Walkthrough, CP Walkthrough]
---
# System Walkthrough (LaTeX) — Mục lục

> [!abstract] Phạm vi
> Tài liệu A4 giải thích toàn bộ Customer Portal cho cả team: bức tranh tổng thể, từng service, từng hành trình của khách, các chủ đề xuyên suốt, phần luyện phỏng vấn Milestone 1 và nền cho Milestone 2. Provider Portal và PMS của Squad 10 chỉ xuất hiện như hộp đen. Giải thích bằng tiếng Việt, tên và nhãn sơ đồ bằng tiếng Anh. Build: `latexmk` trong thư mục này (XeLaTeX, ra `build/main.pdf`).

**Điều hướng:** ⬆ [[documents/00-index|Documents]]

## 📚 Danh sách

| File / thư mục | Nội dung |
|---|---|
| `main.tex`, `preamble.tex`, `metadata.tex` | File gốc, package, các hộp (Ai cũng phải biết, Ví dụ, Thiết kế chưa chốt) và metadata |
| `chapters/` | Mỗi file một chương: `w1-*` Phần I, `w2-*`, `w3-*`, `w4-*`, `w6-*` các service và hành trình, `w7-*` chủ đề xuyên suốt, `d1-drill` phần luyện phỏng vấn, `d2-app-*` phụ lục |
| `diagrams/` | `lib.mjs` (thư viện vẽ, chép từ `sample-work`), `flow.mjs` (sequence và state), `svg2png.mjs`, và một script `fig-*.mjs` cho mỗi hình |
| `figures/` | PNG xuất từ các script (render 2x bằng Firefox headless); `figures/official/` là ảnh chụp từ SVG đã commit |
| `export/` | PDF chốt để đọc |

## 🔁 Quy tắc

- Mỗi sự thật có đúng một chỗ: thứ tự bước ở chương hành trình, luật, dữ liệu và xử lý lỗi ở chương service.
- Điểm tài liệu thiết kế chưa chốt nằm trong hộp "Thiết kế chưa chốt" và được gom ở Phụ lục B. Note thiết kế gốc không bị sửa.
- Sơ đồ chính thức (C4, ERD) dùng lại nguyên ảnh; hình mới vẽ bằng script trong `diagrams/`.

## 🔗 Liên kết kiến thức
- [[documents/reports/m1-report/00-index|M1 Report (LaTeX)]]
- [[technical-documents/c4/00-index|C4 Diagrams]]
- [[technical-documents/sdd/00-index|SDD]]
