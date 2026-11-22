---
tags: [moc, c4-rules, c4, pps]
aliases: [C4 Rules, Quy tắc vẽ C4]
---
# C4 Rules — Mục lục

> [!abstract] Phạm vi
> Bộ quy tắc **bắt buộc** khi thiết kế, vẽ, review hoặc giải thích sơ đồ C4 của Customer Portal. Nguồn ưu tiên cao nhất sau đề bài là convention C4 của thầy (bản chốt ngày 2026-11-17). Rule vẽ bằng Excalidraw và rule thể hiện số instance là quy ước riêng của dự án.

**Điều hướng:** ⬆ [[00-index|🏠 Project Index]] · [[AGENTS|Project Rules]]

## 📚 Danh sách

| # | Note | Nội dung |
|---|---|---|
| 01 | [[c4-rules/01-c4-modeling-rules\|C4 Modeling Rules]] | ⚠️ Nguồn follow strictly nhất: convention của thầy, mandatory checks L1/L2, design discussion, connectivity, các chỗ CP phải điều chỉnh |
| 02 | [[c4-rules/02-c4-level-rules\|C4 Level Rules]] | Rule theo từng level, template cho các diagram CP phải vẽ, universal rules, critic checklist |
| 03 | [[c4-rules/03-excalidraw-c4-drawing\|Excalidraw C4 Drawing]] | Bắt buộc vẽ C4 bằng Excalidraw: cài đặt, ký hiệu, nhãn, mũi tên, rule **nhiều instance**, legend |
| 04 | [[c4-rules/04-c4-review-and-discussion\|C4 Review and Discussion]] | Khung viết design discussion theo sáu thuộc tính chất lượng và khung review sơ đồ C4 |

## 🧭 Thứ tự áp dụng

```mermaid
flowchart TB
    A["01 Modeling Rules<br/>(ưu tiên cao nhất)"] --> B["02 Level Rules<br/>(chi tiết từng level)"]
    B --> C["03 Excalidraw Drawing<br/>(cách vẽ và ký hiệu)"]
    C --> D["04 Review & Discussion<br/>(tự kiểm tra trước khi nộp)"]
```

Đề bài, rubric và câu trả lời của thầy luôn đứng trên bộ rule này. Khi các tài liệu còn lại xung đột, `01` thắng `02` đến `04`, và mọi note trong `c4-rules/` thắng note tham khảo trong `knowledge/` và sơ đồ cũ.

## 🔗 Liên kết kiến thức
- [[AGENTS|Project Rules and State]]
- [[technical-documents/c4/00-index|C4 Architecture]]
- [[assignment-requirements/milestone-1/01-milestone-1-overview|Milestone 1 Overview and Rubric]]
