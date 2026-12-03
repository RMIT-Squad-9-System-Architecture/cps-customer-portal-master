---
tags: [c4, component, frontend, headless, milestone-1, pps]
aliases: [Headless Components, T38]
status: draft
---
# 🧩 Component Diagram: Headless Components (Headless) (T38)

> [!abstract] Summary
> Frontend component diagram of the headless components used by the review business component (ARCH-D03, T37). `Headless Components [Container]` holds three headless units: Headless List, Star Rating and Option Picker, each a hook with its default templates, plus Status View for loading and error states. They hold shared logic and know nothing about reviews, providers or the backend. As in the lecturer's Headless Table example (W3, pages 16 to 18), the business components pass them loaders, item templates, options and limits.

**Navigation:** ⬆ [[technical-documents/c4/00-index|C4 Architecture]] · Issue: cps-customer-portal-master#39 · Business component: [[technical-documents/c4/05-component-review-components|T37]] · Container diagram: T17 (#18)

![[technical-documents/c4/06-component-headless-components.excalidraw]]

## A4 version

The same 10 boxes and 13 arrows as the diagram above, arranged for one A4 page. The report uses this version.

| View | Boxes | Arrows | File |
|---|---|---|---|
| One A4 page | 10 | 13 | [[technical-documents/c4/06-headless-components-a4.excalidraw\|Excalidraw]] ([SVG](06-headless-components-a4.excalidraw.svg)) |

## Contents
1. Spec
2. How T37 uses each unit
3. Feature workflows (test)
4. Design justification
5. Open points
6. Consistency check

## 1. Spec

Title and level: Component Diagram: Headless Components (Headless)
Boundaries, outer to inner: `Frontend [Software System]`, `Headless Components [Container]`

| Name | Label | Description | Position | Requirements |
|---|---|---|---|---|
| Headless List | `[Component: React]` | Shows a list of items with the item template it is given | Headless List group, top left | CP-RATING-M03, S02; FE-U01 |
| Status View | `[Component: React]` | Shows a loading or error state from the values it is given | In the boundary, outside the groups (shared by Headless List and Review Form) | All review screens |
| useListData | `[Component: React]` | Calls the given loader; returns items, loading, error and reload | Headless List group, bottom | CP-RATING-M03, S02, S04 |
| Star Rating | `[Component: React]` | Shows 1 to 5 stars with the template it is given, or a default star | Star Rating group, top | CP-RATING-S02, M01 |
| useStarRating | `[Component: React]` | Holds the value, hover and keyboard input | Star Rating group, bottom | CP-RATING-S02, M01 |
| Option Picker | `[Component: React]` | Shows the choices it is given and marks the selected ones | Option Picker group, top left | CP-RATING-M02 |
| Option Chip | `[Component: React]` | Default template for one choice | Option Picker group, top right | CP-RATING-M02 |
| useOptionPicker | `[Component: React]` | Holds the selection and stops at a selection limit | Option Picker group, bottom | CP-RATING-M02 |
| Review Components | `[Container: React]` | Business components of the review feature; pass loaders, item templates, star and option templates, options, limits and loading state (internals in T37) | Top, outside the boundary | CP-RATING-S01 to S04, M01 to M03 |
| Reusable | `[Container: React]` | Atomic UI elements used by components of pages | Bottom, outside the boundary | All |

| From | To | Label with [protocol] | Requirements |
|---|---|---|---|
| Review Components | Headless List | Passes a loader and an item template | M03, S02, FE-U01 |
| Review Components | Status View | Passes the loading state | S01 |
| Review Components | Star Rating | Passes the star template | S02, M01 |
| Review Components | Option Picker | Passes the options, the limit and the option template | M02 |
| Headless List | Status View | Shows while loading or on error | All |
| Headless List | Review Components | Renders each item with the passed template (item, reload) | M03, S02, S04 |
| Option Picker | Option Chip | Renders each choice (default template) | M02 |
| Headless List | useListData | Passes the loader; gets items, loading and error | M03, S02 |
| Star Rating | useStarRating | Reads and sets the value | M01 |
| Option Picker | useOptionPicker | Reads and toggles the selection | M02 |
| Status View, Star Rating, Option Chip | Reusable | Uses atomic UI elements | All |

Legend: Component and neighbouring Container boxes; solid frame for a boundary, dashed frame for a group; each group is one headless unit; arrows without a protocol are in-process (React props to UI components, function calls to hooks).

No component has a business word in its name or description, and none has an arrow to an API component, URL Config, HttpUtil or the backend (`c4-rules/02` section 2.4: a headless component never calls a service or a business hook). Headless List calls a loader, but the loader is a function the business component passes in, so the headless side never imports it.

The arrows from `Review Components` split the three arrows of T37 to Headless Components (rule U1):

| T37 arrow | T38 arrows |
|---|---|
| Provider Review List and My Review List: "Passes the (my) review loader and the (My) Review Card template" | Headless List: "Passes a loader and an item template" |
| Review Form: "Passes the star and option templates, options, limits, loading state" | Star Rating, Option Picker and Status View |
| Headless Components to Review Card and My Review Card: "Renders each item with this template" | Headless List → Review Components: "Renders each item with the passed template (item, reload)" |

Data flow back to the caller: Headless List renders each item with the item template the business component passed in (Review Card or My Review Card in T37) and gives it the item and `reload`. This is the lecturer's "the Headless Table gets the UI rendering of Cards from the User Card UI" (slide 18) and the tutorial's "illustrate how data flows between components". The arrow points back to `Review Components`, but Headless List only calls what it was given; it never imports a business component.

Star Rating and Option Picker also render the templates they are given, but they get no arrow back to `Review Components`. Their star and option templates are small render functions inside Review Form, not separate components in T37, so the arrow would only point back to Review Form, which already passes them in. Headless List is different: it renders Review Card and My Review Card, which T37 draws as their own boxes.

Hook inside or passed in: the lecturer's code shows both. `GridTable` keeps its loading hook inside the headless package and receives only the service and the card (`itemLoadApi`, `CardComponent`); `Carousel` receives its hook from outside (`carouselEventHandlers`). T38 follows GridTable, because each unit has one fixed logic (list loading, star value, selection limit) and only the data and the look change.

Headless placement: the lecturer's slide 17 keeps headless elements inside the `Reusable` container. CP draws them as a separate `Headless Components [Container]` because the team's frontend container template does (`c4-rules/02` section 2.3, T17); the relationships are the same.

## 2. How T37 uses each unit

| Unit | Used by (T37) | What the business component passes | What it gets back |
|---|---|---|---|
| Headless List | Provider Review List, My Review List | A loader (from useProviderReviews or useMyReviews) and an item template (Review Card or My Review Card) | The rendered list, with loading and error shown by Status View. Each item template receives its item and a `reload` function; My Review Card calls `reload` after a delete |
| Status View | Headless List (loading and error); Review Form during the eligibility check (loading) | The loading state, and the error state from Headless List | — |
| Star Rating | Review Form | Star template and initial value | The chosen value 1 to 5 |
| Option Picker | Review Form, once per subcategory | The two preset options of the star group of the subcategory score (1–2, 3 or 4–5), the limit 2, an option template or none | The selected option ids |

The review rules stay in T37: `useReviewForm` picks the two options of the current star group and the limit of two (CP-RATING-M02), and it validates the whole form, including that Overall is required. The headless units only apply the values they are given, so none of them knows that preset options have a star group or that Overall is mandatory.

## 3. Feature workflows (test)

**Show a provider's reviews** (CP-RATING-M03), the lecturer's Headless Table flow:

1. **Review Components** (Provider Review List) passes its review loader and the Review Card template to **Headless List**.
2. Headless List passes the loader to **useListData**, which calls it and returns `loading` and then `items`.
3. While `loading` is true, Headless List shows **Status View**; then it renders one Review Card per item. My Review List uses the same units with its own loader and My Review Card.

**Score a subcategory** (CP-RATING-M01, M02):

1. Review Form passes its star template to **Star Rating**. The customer clicks the fourth star; **useStarRating** returns 4.
2. useReviewForm (T37) keeps the two preset options of the 4–5 group, and Review Form passes them with the limit 2 to **Option Picker**. **useOptionPicker** holds the selection, and **Option Chip** renders each option with atomic elements from **Reusable**.
3. The customer selects both options; a third selection is refused because the limit is reached.

## 4. Design justification

### SOLID

| Principle | Where it shows |
|---|---|
| Single Responsibility | Each unit does one job: list items, score with stars, choose from given options, show a status. In each unit the hook holds the logic and the UI only displays. Business rules (which options are visible, that Overall is required) have one owner, `useReviewForm` in T37 |
| Open/Closed | A new list is a new loader and card; a new look is a new template; a new selection rule is a new limit or a new option list from the caller. None of them changes headless code |
| Liskov Substitution | Weak in React, which has no inheritance: any item template that follows the item props can replace another, which is how Review Card and My Review Card share Headless List |
| Interface Segregation | Each hook offers one small interface: `{items, loading, error, reload}`, `{value, setValue}`, `{selected, toggle}` |
| Dependency Inversion | Headless List declares that it needs a loader and an item template, and the business component passes them in (the lecturer's `loadItemApi` and `CardComponent`), so the shared component never imports a business service or card |

### Coupling and cohesion

| Where | Level | Reason |
|---|---|---|
| Review Components to every unit | Data coupling | Only values, templates and functions are passed in; nothing is shared or global. No flag changes how a unit works (no control coupling), and no unit relies on a business field of the data it receives |
| Between the three units | No interaction | No unit knows about another |
| Headless List to Status View, Option Picker to Option Chip | Data coupling | Values are passed as props |
| Headless List to the item template | Data coupling | Each item template receives its item and a `reload` function (callback) |
| Each unit | Functional cohesion | Every element of the unit serves one task. Status View stands outside the groups because Headless List and Review Form both use it |
| Headless Components (container) | Logical cohesion (lecturer's template) | Grouped as "shared, no business concept"; accepted because each unit inside is functional |

### Design patterns (K41)

| Pattern | Where | Course source |
|---|---|---|
| Headless component (Bridge) | Logic in the hooks, display in the templates; either side changes alone | W3 Frontend Architecture Styles, pages 15 to 18 |
| Template Method | Headless List fixes the steps (load, show status, render each item) and the caller supplies the item template; Option Picker does the same with Option Chip as the default | W3 (Headless Table, User Card); W5 Template Method |
| Strategy | The loader comes from the caller, so the same list serves any data source | W5 Strategy |

### Course and test requirements

| Requirement | Source | Where it is met |
|---|---|---|
| FE-U01: headless for two common UI elements and two business components that share templates or actions | Common Requirements | Star Rating and Option Picker; Headless List shared by Provider Review List and My Review List |
| Mandatory UI to UI relationship in a component diagram | Lab Test 1 | Headless List to Status View; Option Picker to Option Chip |
| Headless UI design for one view component and one small UI component, such as a button or a text field | Lab Test 2 rubric, Specialized Architecture, Excellent (frontend) | Headless List (view component) and Star Rating (small UI component) |

### Quality attributes

| Attribute | Effect |
|---|---|
| Maintainability | A fix in a hook reaches every screen that uses it |
| Extensibility | Other features can reuse the units: Headless List for search results or events, Option Picker for search filters, Star Rating for event ratings |
| Resilience | Status View gives every list the same loading and error handling, so a failed call shows a message instead of breaking the page |

## 5. Open points

| # | Point | Owner | Status |
|---|---|---|---|
| 1 | T17 shows which two common UI elements and which two business components use headless components (FE-U01); T37 and T38 propose Star Rating and Option Picker, and the two review lists sharing Headless List | Quân (T17) | Closed (T17 section 3 takes this pair) |
| 2 | Container names `Headless Components`, `Review Components` and `Reusable` must match T17 | Quân (T17) | Closed (T17 uses the same names) |

## 6. Consistency check

| Check | Result |
|---|---|
| No business concept in any name or description in the boundary | Yes |
| No arrow from a headless component to an API component, URL Config, HttpUtil or the backend | Yes |
| Arrows from Review Components split T37's three arrows to Headless Components (U1) | Yes, see the table in section 1 |
| Lab Test mandatory relationship UI Component to UI Component | Yes, two |
| Every element has at least one relationship | Yes |
| Labels match T37's arrows to Headless Components (loaders and item templates, star and option templates, options, limits, loading state) | Yes |
| Data flow in both directions: what the caller passes in, and the items handed to the caller's template | Yes |
| Requirement codes are in this note, not on the drawing (`c4-rules/02` section 3) | Yes |

## 🔗 Liên kết kiến thức
- [[technical-documents/c4/00-index|C4 Architecture]]
- [[technical-documents/c4/05-component-review-components|Review Components (T37)]]
- [[c4-rules/02-c4-level-rules|C4 Level Rules]]
- [[c4-rules/03-excalidraw-c4-drawing|Excalidraw C4 Drawing]]
- [[design-rationales/architecture-design-rationales/01-cp-architecture-levels-and-stack|CP Architecture Levels and Stack (D2 headless)]]
