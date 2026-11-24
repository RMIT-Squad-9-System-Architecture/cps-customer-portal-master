---
tags: [requirements, lecturer-answer, data-model, pps]
aliases: [Data Model Answers, Trả lời về data model]
---
# 💬 Trả lời của lecturer ngày 23/11: ký hiệu và cách trình bày data model

> [!abstract] Tóm tắt
> Câu trả lời của lecturer trên board Project Discussion cho câu hỏi của team PP về data model của Milestone 1. Ký hiệu nào cũng được nếu dùng nhất quán, và hai team phải thống nhất vì cả squad dùng chung một data model. Thiết kế theo database per service và chia boundary theo service. Tham chiếu giữa các service vẽ cách nào cũng được nếu nhất quán. Data model của squad nên là bản gộp CP và PP.

**Điều hướng:** ⬆ [[assignment-requirements/lecturer-answers/00-index|Lecturer Answers]]

## 1. Nguyên văn câu trả lời

Nguồn: [Project Discussion](https://rmit.instructure.com/courses/181252/discussion_topics/3258114), thread 4. Team PP hỏi lúc 15:54 ngày 2026-11-23; Tri Huynh trả lời lúc 17:19 cùng ngày. Thầy chép lại từng câu hỏi ngay trước câu trả lời của mình.

> Hi Khai,
>
> Thank you for your questions, expressing your ideas consistently is indeed not an easy task:
>
> 1. Is a crow's-foot ERD (tables with attributes, types, PK/FK, cardinality) acceptable, or do you expect a specific notation such as Chen or a UML class diagram?
>
> I am fine with both notations, but you have to use them consistently across the Data Model. Note that two teams shall have the same data model, so the notation must be agreed on both teams.
> 2. As we're designing for Ultimo with database per service, should the ERD be grouped by microservice (each service's tables in its own boundary), or presented as one logical ERD of the whole subsystem?
>
> You shall design with database per service. You splitting them into boundary would help us discussing your architecture further, so you could proceed with that option.
>
> 3. We show references between services as dashed "reference by ID" lines rather than foreign keys. Is that the representation you expect?
>
> I am fine with both ways, just ensure that the references are expressed consistently in your diagram.
> 4. Besides each team's own ERD, the brief asks each team to include the squad's data model. Should that be one merged CP + PP diagram, or a higher-level view showing each subsystem's data and the IDs that link them (e.g., customer_id, room_id, reservation_id)?
>
> I prefer a merged version. If you think this is too large, include the image in your submission folder and put the hyperlink in your document. I will open the image to see it.
>
> If you need further clarifications, feel free to reply to this conversation, but ideally not close to the deadline.
> Warm Regards,

## 2. Ảnh hưởng tới Customer Portal

- Crow's foot hay ký hiệu khác đều được, nhưng phải dùng nhất quán trên toàn data model. Hai team có cùng một data model nên phải thống nhất ký hiệu với nhau. Ngày 24/11, CP nhận toàn bộ bộ quy ước ERD HO-M1-03 mà PP đề xuất, trong đó có crow's foot (K45). Phần CP dùng nằm ở [[technical-documents/sdd/04-data-model-conventions|quy ước data model]].
- Phải thiết kế theo database per service. Chia data model theo boundary của từng service giúp thầy bàn về kiến trúc, nên mọi data model của CP vẽ mỗi service một boundary (K45).
- Tham chiếu giữa các service vẽ bằng foreign key hay đường nét đứt "reference by ID" đều được, miễn nhất quán; CP vẽ nét đứt (K45).
- Data model của squad: thầy muốn bản gộp CP và PP (K24, K46, T05). Nếu bản gộp quá lớn thì để ảnh trong folder nộp bài và đặt hyperlink trong tài liệu (T05, T32).

## 🔗 Liên kết kiến thức
- [[design-rationales/01-decisions-log|Decisions Log]]
- [[assignment-requirements/lecturer-answers/01-squad-9-clarification-answers|Trả lời câu hỏi chung của Squad 9 ngày 23/11]]
- [[assignment-requirements/milestone-1/01-milestone-1-overview|Milestone 1 Overview and Rubric]]
