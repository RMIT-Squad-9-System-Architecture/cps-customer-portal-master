---
tags: [c4, component, backend, premium-service, milestone-1, pps]
aliases: [Premium Service Component Diagram, T11]
status: draft
---
# 🧩 Component Diagram: Premium Service (Microservices) — T11

> [!abstract] Summary
> Component-level design of premium-service, showing its internal structure and selected dependencies on the API Gateway, Provider Portal, PayPal, its data stores, and Order Service.

**Navigation:** ⬆ [[technical-documents/c4/00-index|C4 Architecture]] · Issue: cps-customer-portal-master#12

## 1. Spec

Title and level: Component Diagram: Premium Service (Microservices)  
Boundaries, outer to inner: `Backend [Software System]`, `Premium Service [Container]`

Scope: Show the internal structure of premium-service and its relevant paths to the API Gateway, Provider Portal, PayPal, its data stores, and Order Service for `cp.membership.changed`. Keep neighboring containers and external systems abstract. Notification Service is not shown in this diagram; its delivery path remains on T27. Check L2 against T27 rather than adding Service Discovery here.

## 🔗 Liên kết kiến thức
- [[c4-rules/01-c4-modeling-rules|C4 Modeling Rules]]
- [[c4-rules/02-c4-level-rules|C4 Level Rules]]
- [[c4-rules/03-excalidraw-c4-drawing|Excalidraw C4 Drawing]]
- [[technical-documents/sdd/05-premium-service-data-model|Premium Service Data Model (T09)]]
- [[technical-documents/sdd/06-premium-service-container|Premium Service Container (T10)]]
- [[technical-documents/c4/01-container-backend|Backend Container Diagram (T27)]]
- [[design-rationales/architecture-design-rationales/03-be-component-diagram-selection|Backend Component Diagram Selection]]