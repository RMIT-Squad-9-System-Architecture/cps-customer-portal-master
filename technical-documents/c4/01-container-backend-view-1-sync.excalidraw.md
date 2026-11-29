---

excalidraw-plugin: parsed
excalidraw-autoexport: svg
tags: [c4, excalidraw, container, backend, pps]
aliases: [Backend Container Diagram View 1, T27 View 1]

---
==⚠  Switch to EXCALIDRAW VIEW in the MORE OPTIONS menu of this document. ⚠== You can decompress Drawing data with the command palette: 'Decompress current Excalidraw file'. For more info check in plugin settings under 'Saving'


# Excalidraw Data

## Text Elements
Container Diagram: Backend (Microservices), View 1 of 2: Synchronous Calls ^74615f58

Customer Portal, Team 18. Reading view of the backend container diagram (T27), with the same boxes and names. It shows the API Gateway, Service Discovery, the token stores, and the calls that wait
for an answer: to Google Identity, the Email Provider, PayPal and the Provider Portal. Kafka messages, databases and caches are in View 2. ^4844f800

Customer Portal ^6cbbdb00

[Software System] ^704e2700

Backend ^16905600

[Software System] ^37175380

Microservices ^2b981480

[Container Group] ^4c959840

Frontend ^19335c00




[Software System]

React web app for customers and admins. Calls the
backend only through the API Gateway. ^3ac291c0

Rate Limit Store ^19493e00




[Container: Redis]

Request counters of the gateway's rate
limits. ^36335c00

Service Discovery x 2 ^48124b40




[Container: Eureka]

Where each microservice instance runs.
Registration needs credentials.
Runs 2 instances, shared with the Provider Portal. ^2573ea00

API Gateway ^31627000




[Container: Spring Cloud Gateway]

Single entry: routes requests to healthy instances and
answers 503 when none is available, rate limits, first token
check, circuit breaker for login. ^10818040

Token Revocation Store ^366b0780




[Container: Redis]

Dedicated store of revoked tokens,
checked on every signed-in request. ^59ea3900

Identity Service x 2 ^0c2cd800




[Container: Spring Boot]

Registers customers, handles local and Google SSO
login, issues and revokes JWE tokens, manages profiles
and avatars. Runs 2 instances registered with Service
Discovery. ^65100700

Notification Service ^68b8a238




[Container: Spring Boot]

Sends emails and real-time in-app notifications, and
keeps them in an inbox for customers who are offline. ^5da7dd80

Premium Service ^4e4d0840




[Container: Spring Boot]

Sells the yearly Premium plan, lets admins manage
regional events, and sends Premium customers' event
favorites to the Provider Portal. ^78c78b00

Order Service ^0359f100




[Container: Spring Boot]

Quotes and books rooms through the Provider Portal or
the PMS, pays them into escrow and tracks booking
outcomes. ^1ec9bd40

Review Service x 2 ^7a5d2400




[Container: Spring Boot]

Stores customer reviews and calculates rating statistics.
Runs 2 instances registered with Service Discovery. ^29f2c400

Search Service ^3f013600




[Container: Spring Boot]

Forwards room searches to the Provider Portal, or to the
PMS for cities of the partner squad, and caches cities
and result pages. ^792b7e00

Google Identity ^4f79b100




[Software System]

Google sign-in (OpenID Connect) for SSO
registration and login. ^27ae7400

Email Provider ^22f69400




[Software System]

SMTP relay that delivers emails. ^3caef438

PayPal ^3a67be00




[Software System]

Sandbox payments: Premium purchases and escrow booking
payments. ^6c89a600

Provider Portal ^59dd8f00




[Partner system]

Team 17 subsystem: providers, rooms, availability, bookings, escrow release and refund, event suggestions. ^3d526b00

Make API Calls
[REST over HTTPS, JSON] ^08c84200

Opens the notification channel
[WebSocket, JSON] ^56fac900

Looks up healthy
instances [REST, JSON] ^23f87d00

Registers on start-up
and sends heartbeats
[REST, JSON] ^0c799840

Reads/Writes request counters ^3c9e6600

Checks token revocation ^1ea52900

Checks token revocation ^3aa7e000

Writes revoked tokens ^69628b00

Routes /api/identity/**
[REST, JSON] ^4de54700

Routes
/api/notification/**
[REST, JSON] ^1366f300

Opens the
notification channel
[WebSocket, JSON] ^71dbd440

Routes /api/premium/**
[REST, JSON] ^5e0f8400

Routes /api/order/**
[REST, JSON] ^2dc9b740

Routes /api/review/**
[REST, JSON] ^23a61bc0

Routes /api/search/**
[REST, JSON] ^44470100

Authenticates SSO users
[OpenID Connect over HTTPS] ^645f5200

Sends emails
[SMTP] ^759dc040

Creates and captures
Premium payments
[REST over HTTPS, JSON] ^378e8c40

Authorizes, captures and
refunds booking payments
(escrow) [REST over HTTPS, JSON] ^0683a640

Reads the booking status when
an outcome is missing
[REST over HTTPS, JSON] ^1022f040

Gets supported cities
[REST over HTTPS, JSON] ^6250db00

Gets supported cities
[REST over HTTPS, JSON] ^334c8b40

Legend ^1419e838

Container ^1ccbff40

Container that runs N instances: N stacked boxes, the name ends with x N ^1ee92100

Software System that belongs to the Customer Portal ^0fb4b700

Software System outside the Customer Portal, or the Partner system ^6f2a9f00

Boundary of a software system (name and type in the lower left corner) ^4f7a4200

Group of containers ^25429900

Relationship from the caller or sender to the receiver ^62875040

Views 1 and 2 split the one backend container diagram (T27) for reading. Each element keeps its name and text from that diagram;
together the two views show all of its elements and relationships.

A Partner system is the subsystem of the other team in the squad.

Text in [brackets] gives the protocol and the format. Arrows to Redis stores give the purpose only.

When we draw an arrow connects to a group, the 'from' container has a relationship to ALL inner group elements.

When we draw an arrow connects a group to an element, ALL elements in the group has a relationship the connected element.

A container that runs several instances is drawn as that many stacked boxes; its description gives the same count. ^012ae000

%%
## Drawing
```json
{
	"type": "excalidraw",
	"version": 2,
	"source": "https://github.com/zsviczian/obsidian-excalidraw-plugin",
	"elements": [
		{
			"id": "74615f58",
			"type": "text",
			"x": 0,
			"y": 0,
			"width": 1097.216,
			"height": 40,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1318230016,
			"version": 1,
			"versionNonce": 784001024,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Container Diagram: Backend (Microservices), View 1 of 2: Synchronous Calls",
			"originalText": "Container Diagram: Backend (Microservices), View 1 of 2: Synchronous Calls",
			"rawText": "Container Diagram: Backend (Microservices), View 1 of 2: Synchronous Calls",
			"fontSize": 32,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "a0"
		},
		{
			"id": "4844f800",
			"type": "text",
			"x": 0,
			"y": 50,
			"width": 1340.58,
			"height": 37.5,
			"angle": 0,
			"strokeColor": "#424949",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 418236416,
			"version": 1,
			"versionNonce": 1076779072,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Customer Portal, Team 18. Reading view of the backend container diagram (T27), with the same boxes and names. It shows the API Gateway, Service Discovery, the token stores, and the calls that wait\nfor an answer: to Google Identity, the Email Provider, PayPal and the Provider Portal. Kafka messages, databases and caches are in View 2.",
			"originalText": "Customer Portal, Team 18. Reading view of the backend container diagram (T27), with the same boxes and names. It shows the API Gateway, Service Discovery, the token stores, and the calls that wait\nfor an answer: to Google Identity, the Email Provider, PayPal and the Provider Portal. Kafka messages, databases and caches are in View 2.",
			"rawText": "Customer Portal, Team 18. Reading view of the backend container diagram (T27), with the same boxes and names. It shows the API Gateway, Service Discovery, the token stores, and the calls that wait\nfor an answer: to Google Identity, the Email Provider, PayPal and the Provider Portal. Kafka messages, databases and caches are in View 2.",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "a1"
		},
		{
			"id": "r741f430049b",
			"type": "rectangle",
			"x": 0,
			"y": 150,
			"width": 4450,
			"height": 1150,
			"angle": 0,
			"strokeColor": "#666666",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.2,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 64297728,
			"version": 1,
			"versionNonce": 1911992120,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "a2",
			"_name": "Customer Portal"
		},
		{
			"id": "6cbbdb00",
			"type": "text",
			"x": 16,
			"y": 1249.75,
			"width": 115.584,
			"height": 20,
			"angle": 0,
			"strokeColor": "#333333",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1790340864,
			"version": 1,
			"versionNonce": 1602188032,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Customer Portal",
			"originalText": "Customer Portal",
			"rawText": "Customer Portal",
			"fontSize": 16,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "a3"
		},
		{
			"id": "704e2700",
			"type": "text",
			"x": 16,
			"y": 1269.75,
			"width": 105.482,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#333333",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1260964608,
			"version": 1,
			"versionNonce": 1882758912,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "[Software System]",
			"originalText": "[Software System]",
			"rawText": "[Software System]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "a4"
		},
		{
			"id": "r028de300639",
			"type": "rectangle",
			"x": 320,
			"y": 380,
			"width": 4090,
			"height": 860,
			"angle": 0,
			"strokeColor": "#666666",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.2,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 517333760,
			"version": 1,
			"versionNonce": 1580980032,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "a5",
			"_name": "Backend"
		},
		{
			"id": "16905600",
			"type": "text",
			"x": 336,
			"y": 1189.75,
			"width": 62.256,
			"height": 20,
			"angle": 0,
			"strokeColor": "#333333",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 430493248,
			"version": 1,
			"versionNonce": 557285760,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Backend",
			"originalText": "Backend",
			"rawText": "Backend",
			"fontSize": 16,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "a6"
		},
		{
			"id": "37175380",
			"type": "text",
			"x": 336,
			"y": 1209.75,
			"width": 105.482,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#333333",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 627031424,
			"version": 1,
			"versionNonce": 645980032,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "[Software System]",
			"originalText": "[Software System]",
			"rawText": "[Software System]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "a7"
		},
		{
			"id": "r05f859806f0",
			"type": "rectangle",
			"x": 600,
			"y": 790,
			"width": 3770,
			"height": 360,
			"angle": 0,
			"strokeColor": "#666666",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "dashed",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 469496064,
			"version": 1,
			"versionNonce": 330550592,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "a1f24b140482"
				},
				{
					"type": "arrow",
					"id": "a3fc48200124"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "a8",
			"_name": "Microservices"
		},
		{
			"id": "2b981480",
			"type": "text",
			"x": 616,
			"y": 1099.75,
			"width": 97.776,
			"height": 20,
			"angle": 0,
			"strokeColor": "#333333",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1090513536,
			"version": 1,
			"versionNonce": 90834944,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Microservices",
			"originalText": "Microservices",
			"rawText": "Microservices",
			"fontSize": 16,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "a9"
		},
		{
			"id": "4c959840",
			"type": "text",
			"x": 616,
			"y": 1119.75,
			"width": 103.324,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#333333",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 831881984,
			"version": 1,
			"versionNonce": 2090006272,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "[Container Group]",
			"originalText": "[Container Group]",
			"rawText": "[Container Group]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aA"
		},
		{
			"id": "r6a8f5c00351",
			"type": "rectangle",
			"x": 1300,
			"y": 180,
			"width": 360,
			"height": 140,
			"angle": 0,
			"strokeColor": "#0B4884",
			"backgroundColor": "#1168BD",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5bd55c0043e0"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1490639872,
			"version": 1,
			"versionNonce": 915692544,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "3ac291c0"
				},
				{
					"type": "arrow",
					"id": "a4c81f700369"
				},
				{
					"type": "arrow",
					"id": "a62c9f9002fd"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "aB",
			"_name": "Frontend"
		},
		{
			"id": "19335c00",
			"type": "text",
			"x": 1443.982,
			"y": 192,
			"width": 72.036,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5bd55c0043e0"
			],
			"frameId": null,
			"roundness": null,
			"seed": 149314624,
			"version": 1,
			"versionNonce": 330364800,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Frontend",
			"originalText": "Frontend",
			"rawText": "Frontend",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aC"
		},
		{
			"id": "3ac291c0",
			"type": "text",
			"x": 1331.163,
			"y": 185,
			"width": 297.674,
			"height": 113.75,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5bd55c0043e0"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1203814144,
			"version": 1,
			"versionNonce": 21201664,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Software System]\n\nReact web app for customers and admins. Calls the\nbackend only through the API Gateway.",
			"originalText": "\n\n\n[Software System]\n\nReact web app for customers and admins. Calls the\nbackend only through the API Gateway.",
			"rawText": "\n\n\n[Software System]\n\nReact web app for customers and admins. Calls the\nbackend only through the API Gateway.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r6a8f5c00351",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aD"
		},
		{
			"id": "r7625f7405af",
			"type": "rectangle",
			"x": 40,
			"y": 170,
			"width": 260,
			"height": 140,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6da8f7381994"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 2146430464,
			"version": 1,
			"versionNonce": 665617920,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "36335c00"
				},
				{
					"type": "arrow",
					"id": "a2c7dc60067e"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "aE",
			"_name": "Rate Limit Store"
		},
		{
			"id": "19493e00",
			"type": "text",
			"x": 105.479,
			"y": 182,
			"width": 129.042,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6da8f7381994"
			],
			"frameId": null,
			"roundness": null,
			"seed": 152278592,
			"version": 1,
			"versionNonce": 1251912064,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Rate Limit Store",
			"originalText": "Rate Limit Store",
			"rawText": "Rate Limit Store",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aF"
		},
		{
			"id": "36335c00",
			"type": "text",
			"x": 57.4785,
			"y": 175,
			"width": 225.043,
			"height": 113.75,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6da8f7381994"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1642486784,
			"version": 1,
			"versionNonce": 119364608,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Container: Redis]\n\nRequest counters of the gateway's rate\nlimits.",
			"originalText": "\n\n\n[Container: Redis]\n\nRequest counters of the gateway's rate\nlimits.",
			"rawText": "\n\n\n[Container: Redis]\n\nRequest counters of the gateway's rate\nlimits.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r7625f7405af",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aG"
		},
		{
			"id": "raf786858858",
			"type": "rectangle",
			"x": 630,
			"y": 460,
			"width": 320,
			"height": 160,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"21885c406caa"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1852129911,
			"version": 1,
			"versionNonce": 756526757,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"_back": true,
			"index": "aGV"
		},
		{
			"id": "r660d5b00676",
			"type": "rectangle",
			"x": 620,
			"y": 450,
			"width": 320,
			"height": 160,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"21885c406caa"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 686617344,
			"version": 1,
			"versionNonce": 284010240,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "2573ea00"
				},
				{
					"type": "arrow",
					"id": "a7b946d00256"
				},
				{
					"type": "arrow",
					"id": "a1f24b140482"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "aH",
			"_name": "Service Discovery"
		},
		{
			"id": "48124b40",
			"type": "text",
			"x": 693.483,
			"y": 462,
			"width": 173.034,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"21885c406caa"
			],
			"frameId": null,
			"roundness": null,
			"seed": 909621760,
			"version": 2,
			"versionNonce": 1408545718,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Service Discovery x 2",
			"originalText": "Service Discovery x 2",
			"rawText": "Service Discovery x 2",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aI"
		},
		{
			"id": "2573ea00",
			"type": "text",
			"x": 635.856,
			"y": 455,
			"width": 288.288,
			"height": 130,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"21885c406caa"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1067897344,
			"version": 2,
			"versionNonce": 1245876214,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Container: Eureka]\n\nWhere each microservice instance runs.\nRegistration needs credentials.\nRuns 2 instances, shared with the Provider Portal.",
			"originalText": "\n\n\n[Container: Eureka]\n\nWhere each microservice instance runs.\nRegistration needs credentials.\nRuns 2 instances, shared with the Provider Portal.",
			"rawText": "\n\n\n[Container: Eureka]\n\nWhere each microservice instance runs.\nRegistration needs credentials.\nRuns 2 instances, shared with the Provider Portal.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r660d5b00676",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aJ"
		},
		{
			"id": "r18dfcd0055c",
			"type": "rectangle",
			"x": 1160,
			"y": 450,
			"width": 380,
			"height": 180,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0874c20038d2"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 795168768,
			"version": 1,
			"versionNonce": 1820540928,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "10818040"
				},
				{
					"type": "arrow",
					"id": "a4c81f700369"
				},
				{
					"type": "arrow",
					"id": "a62c9f9002fd"
				},
				{
					"type": "arrow",
					"id": "a7b946d00256"
				},
				{
					"type": "arrow",
					"id": "a2c7dc60067e"
				},
				{
					"type": "arrow",
					"id": "a288e6e003e2"
				},
				{
					"type": "arrow",
					"id": "a6b689700638"
				},
				{
					"type": "arrow",
					"id": "a49e78300537"
				},
				{
					"type": "arrow",
					"id": "a3f205400325"
				},
				{
					"type": "arrow",
					"id": "a168dc8007d4"
				},
				{
					"type": "arrow",
					"id": "a0590a400488"
				},
				{
					"type": "arrow",
					"id": "a7f734600076"
				},
				{
					"type": "arrow",
					"id": "a7542b100255"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "aK",
			"_name": "API Gateway"
		},
		{
			"id": "31627000",
			"type": "text",
			"x": 1297.476,
			"y": 462,
			"width": 105.048,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0874c20038d2"
			],
			"frameId": null,
			"roundness": null,
			"seed": 621404160,
			"version": 1,
			"versionNonce": 125079552,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "API Gateway",
			"originalText": "API Gateway",
			"rawText": "API Gateway",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aL"
		},
		{
			"id": "10818040",
			"type": "text",
			"x": 1182.378,
			"y": 455,
			"width": 335.244,
			"height": 130,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0874c20038d2"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1840728960,
			"version": 1,
			"versionNonce": 1963742720,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Container: Spring Cloud Gateway]\n\nSingle entry: routes requests to healthy instances and\nanswers 503 when none is available, rate limits, first token\ncheck, circuit breaker for login.",
			"originalText": "\n\n\n[Container: Spring Cloud Gateway]\n\nSingle entry: routes requests to healthy instances and\nanswers 503 when none is available, rate limits, first token\ncheck, circuit breaker for login.",
			"rawText": "\n\n\n[Container: Spring Cloud Gateway]\n\nSingle entry: routes requests to healthy instances and\nanswers 503 when none is available, rate limits, first token\ncheck, circuit breaker for login.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r18dfcd0055c",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aM"
		},
		{
			"id": "r6c1cb98041c",
			"type": "rectangle",
			"x": 40,
			"y": 820,
			"width": 260,
			"height": 140,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"1c74ce00087f"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 339405824,
			"version": 1,
			"versionNonce": 419343424,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "59ea3900"
				},
				{
					"type": "arrow",
					"id": "a288e6e003e2"
				},
				{
					"type": "arrow",
					"id": "a3fc48200124"
				},
				{
					"type": "arrow",
					"id": "a4cd9b0002c5"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "aN",
			"_name": "Token Revocation Store"
		},
		{
			"id": "366b0780",
			"type": "text",
			"x": 73.457,
			"y": 832,
			"width": 193.086,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"1c74ce00087f"
			],
			"frameId": null,
			"roundness": null,
			"seed": 349921664,
			"version": 1,
			"versionNonce": 572371904,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Token Revocation Store",
			"originalText": "Token Revocation Store",
			"rawText": "Token Revocation Store",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aO"
		},
		{
			"id": "59ea3900",
			"type": "text",
			"x": 65.591,
			"y": 825,
			"width": 208.819,
			"height": 113.75,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"1c74ce00087f"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1008235776,
			"version": 2,
			"versionNonce": 1660931821,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795945412082,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Container: Redis]\n\nDedicated store of revoked tokens,\nchecked on every signed-in request.",
			"originalText": "\n\n\n[Container: Redis]\n\nDedicated store of revoked tokens,\nchecked on every signed-in request.",
			"rawText": "\n\n\n[Container: Redis]\n\nDedicated store of revoked tokens,\nchecked on every signed-in request.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r6c1cb98041c",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aP"
		},
		{
			"id": "r75f54b00784",
			"type": "rectangle",
			"x": 670,
			"y": 870,
			"width": 360,
			"height": 230,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"151e9d403172"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 436375552,
			"version": 1,
			"versionNonce": 989298752,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"_back": true,
			"index": "aQ"
		},
		{
			"id": "r36ef3a8006a",
			"type": "rectangle",
			"x": 660,
			"y": 860,
			"width": 360,
			"height": 230,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"151e9d403172"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 621059776,
			"version": 1,
			"versionNonce": 869681152,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "65100700"
				},
				{
					"type": "arrow",
					"id": "a4cd9b0002c5"
				},
				{
					"type": "arrow",
					"id": "a6b689700638"
				},
				{
					"type": "arrow",
					"id": "a1398054078d"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "aR",
			"_name": "Identity Service x 2"
		},
		{
			"id": "0c2cd800",
			"type": "text",
			"x": 763.968,
			"y": 872,
			"width": 152.064,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"151e9d403172"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1760045120,
			"version": 1,
			"versionNonce": 1218237184,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Identity Service x 2",
			"originalText": "Identity Service x 2",
			"rawText": "Identity Service x 2",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aS"
		},
		{
			"id": "65100700",
			"type": "text",
			"x": 677.435,
			"y": 865,
			"width": 325.13,
			"height": 146.25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"151e9d403172"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1408576256,
			"version": 1,
			"versionNonce": 880639744,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Container: Spring Boot]\n\nRegisters customers, handles local and Google SSO\nlogin, issues and revokes JWE tokens, manages profiles\nand avatars. Runs 2 instances registered with Service\nDiscovery.",
			"originalText": "\n\n\n[Container: Spring Boot]\n\nRegisters customers, handles local and Google SSO\nlogin, issues and revokes JWE tokens, manages profiles\nand avatars. Runs 2 instances registered with Service\nDiscovery.",
			"rawText": "\n\n\n[Container: Spring Boot]\n\nRegisters customers, handles local and Google SSO\nlogin, issues and revokes JWE tokens, manages profiles\nand avatars. Runs 2 instances registered with Service\nDiscovery.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r36ef3a8006a",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aT"
		},
		{
			"id": "r74a71b4068f",
			"type": "rectangle",
			"x": 1290,
			"y": 860,
			"width": 360,
			"height": 230,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"502143001293"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1519366656,
			"version": 1,
			"versionNonce": 57342464,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5da7dd80"
				},
				{
					"type": "arrow",
					"id": "a49e78300537"
				},
				{
					"type": "arrow",
					"id": "a3f205400325"
				},
				{
					"type": "arrow",
					"id": "a2d454a4010a"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "aU",
			"_name": "Notification Service"
		},
		{
			"id": "68b8a238",
			"type": "text",
			"x": 1392.978,
			"y": 872,
			"width": 154.044,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"502143001293"
			],
			"frameId": null,
			"roundness": null,
			"seed": 123359744,
			"version": 1,
			"versionNonce": 309402176,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Notification Service",
			"originalText": "Notification Service",
			"rawText": "Notification Service",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aV"
		},
		{
			"id": "5da7dd80",
			"type": "text",
			"x": 1316.0995,
			"y": 865,
			"width": 307.801,
			"height": 113.75,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"502143001293"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1458995200,
			"version": 1,
			"versionNonce": 569683968,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Container: Spring Boot]\n\nSends emails and real-time in-app notifications, and\nkeeps them in an inbox for customers who are offline.",
			"originalText": "\n\n\n[Container: Spring Boot]\n\nSends emails and real-time in-app notifications, and\nkeeps them in an inbox for customers who are offline.",
			"rawText": "\n\n\n[Container: Spring Boot]\n\nSends emails and real-time in-app notifications, and\nkeeps them in an inbox for customers who are offline.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r74a71b4068f",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aW"
		},
		{
			"id": "r4ee8c000039",
			"type": "rectangle",
			"x": 1920,
			"y": 860,
			"width": 360,
			"height": 230,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"22cf20002df0"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 262889528,
			"version": 1,
			"versionNonce": 110704640,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "78c78b00"
				},
				{
					"type": "arrow",
					"id": "a168dc8007d4"
				},
				{
					"type": "arrow",
					"id": "a558d3e804d2"
				},
				{
					"type": "arrow",
					"id": "a7ea72700050"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "aX",
			"_name": "Premium Service"
		},
		{
			"id": "4e4d0840",
			"type": "text",
			"x": 2031.492,
			"y": 872,
			"width": 137.016,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"22cf20002df0"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1892692736,
			"version": 1,
			"versionNonce": 1781524224,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Premium Service",
			"originalText": "Premium Service",
			"rawText": "Premium Service",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aY"
		},
		{
			"id": "78c78b00",
			"type": "text",
			"x": 1943.779,
			"y": 865,
			"width": 312.442,
			"height": 130,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"22cf20002df0"
			],
			"frameId": null,
			"roundness": null,
			"seed": 995122944,
			"version": 1,
			"versionNonce": 942318336,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Container: Spring Boot]\n\nSells the yearly Premium plan, lets admins manage\nregional events, and sends Premium customers' event\nfavorites to the Provider Portal.",
			"originalText": "\n\n\n[Container: Spring Boot]\n\nSells the yearly Premium plan, lets admins manage\nregional events, and sends Premium customers' event\nfavorites to the Provider Portal.",
			"rawText": "\n\n\n[Container: Spring Boot]\n\nSells the yearly Premium plan, lets admins manage\nregional events, and sends Premium customers' event\nfavorites to the Provider Portal.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r4ee8c000039",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aZ"
		},
		{
			"id": "r48818f40644",
			"type": "rectangle",
			"x": 2550,
			"y": 860,
			"width": 360,
			"height": 230,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"79d19700043f"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 284247552,
			"version": 1,
			"versionNonce": 1578040896,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "1ec9bd40"
				},
				{
					"type": "arrow",
					"id": "a0590a400488"
				},
				{
					"type": "arrow",
					"id": "a7509df4042b"
				},
				{
					"type": "arrow",
					"id": "a4aba7580023"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "aa",
			"_name": "Order Service"
		},
		{
			"id": "0359f100",
			"type": "text",
			"x": 2674.488,
			"y": 872,
			"width": 111.024,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"79d19700043f"
			],
			"frameId": null,
			"roundness": null,
			"seed": 985255224,
			"version": 1,
			"versionNonce": 250847488,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Order Service",
			"originalText": "Order Service",
			"rawText": "Order Service",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ab"
		},
		{
			"id": "1ec9bd40",
			"type": "text",
			"x": 2570.3145,
			"y": 865,
			"width": 319.371,
			"height": 130,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"79d19700043f"
			],
			"frameId": null,
			"roundness": null,
			"seed": 856638592,
			"version": 1,
			"versionNonce": 1600084608,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Container: Spring Boot]\n\nQuotes and books rooms through the Provider Portal or\nthe PMS, pays them into escrow and tracks booking\noutcomes.",
			"originalText": "\n\n\n[Container: Spring Boot]\n\nQuotes and books rooms through the Provider Portal or\nthe PMS, pays them into escrow and tracks booking\noutcomes.",
			"rawText": "\n\n\n[Container: Spring Boot]\n\nQuotes and books rooms through the Provider Portal or\nthe PMS, pays them into escrow and tracks booking\noutcomes.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r48818f40644",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ac"
		},
		{
			"id": "r37446600433",
			"type": "rectangle",
			"x": 3200,
			"y": 870,
			"width": 360,
			"height": 230,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"282cb8000b1a"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 2015155712,
			"version": 1,
			"versionNonce": 1903906304,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"_back": true,
			"index": "ad"
		},
		{
			"id": "r7fbc184033f",
			"type": "rectangle",
			"x": 3190,
			"y": 860,
			"width": 360,
			"height": 230,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"282cb8000b1a"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1722541056,
			"version": 1,
			"versionNonce": 1856521216,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "29f2c400"
				},
				{
					"type": "arrow",
					"id": "a7f734600076"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "ae",
			"_name": "Review Service x 2"
		},
		{
			"id": "7a5d2400",
			"type": "text",
			"x": 3293.482,
			"y": 872,
			"width": 153.036,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"282cb8000b1a"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1386251264,
			"version": 1,
			"versionNonce": 781214720,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Review Service x 2",
			"originalText": "Review Service x 2",
			"rawText": "Review Service x 2",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "af"
		},
		{
			"id": "29f2c400",
			"type": "text",
			"x": 3208.891,
			"y": 865,
			"width": 322.218,
			"height": 113.75,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"282cb8000b1a"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1813357568,
			"version": 1,
			"versionNonce": 1966015488,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Container: Spring Boot]\n\nStores customer reviews and calculates rating statistics.\nRuns 2 instances registered with Service Discovery.",
			"originalText": "\n\n\n[Container: Spring Boot]\n\nStores customer reviews and calculates rating statistics.\nRuns 2 instances registered with Service Discovery.",
			"rawText": "\n\n\n[Container: Spring Boot]\n\nStores customer reviews and calculates rating statistics.\nRuns 2 instances registered with Service Discovery.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r7fbc184033f",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ag"
		},
		{
			"id": "r00d6244063b",
			"type": "rectangle",
			"x": 3950,
			"y": 860,
			"width": 360,
			"height": 230,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"503ce4000f65"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 741942784,
			"version": 1,
			"versionNonce": 568942080,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "792b7e00"
				},
				{
					"type": "arrow",
					"id": "a7542b100255"
				},
				{
					"type": "arrow",
					"id": "a2645630001b"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "ah",
			"_name": "Search Service"
		},
		{
			"id": "3f013600",
			"type": "text",
			"x": 4068.98,
			"y": 872,
			"width": 122.04,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"503ce4000f65"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1979198976,
			"version": 1,
			"versionNonce": 1823458816,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Search Service",
			"originalText": "Search Service",
			"rawText": "Search Service",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ai"
		},
		{
			"id": "792b7e00",
			"type": "text",
			"x": 3967.799,
			"y": 865,
			"width": 324.402,
			"height": 130,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"503ce4000f65"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1273550336,
			"version": 1,
			"versionNonce": 1196903936,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Container: Spring Boot]\n\nForwards room searches to the Provider Portal, or to the\nPMS for cities of the partner squad, and caches cities\nand result pages.",
			"originalText": "\n\n\n[Container: Spring Boot]\n\nForwards room searches to the Provider Portal, or to the\nPMS for cities of the partner squad, and caches cities\nand result pages.",
			"rawText": "\n\n\n[Container: Spring Boot]\n\nForwards room searches to the Provider Portal, or to the\nPMS for cities of the partner squad, and caches cities\nand result pages.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r00d6244063b",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aj"
		},
		{
			"id": "r4faa76001f8",
			"type": "rectangle",
			"x": 840,
			"y": 1380,
			"width": 330,
			"height": 150,
			"angle": 0,
			"strokeColor": "#8A8A8A",
			"backgroundColor": "#999999",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"4df06600526f"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 312149504,
			"version": 1,
			"versionNonce": 1272299072,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "27ae7400"
				},
				{
					"type": "arrow",
					"id": "a1398054078d"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "ak",
			"_name": "Google Identity"
		},
		{
			"id": "4f79b100",
			"type": "text",
			"x": 944.466,
			"y": 1392,
			"width": 121.068,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"4df06600526f"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1354665216,
			"version": 1,
			"versionNonce": 2115516672,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Google Identity",
			"originalText": "Google Identity",
			"rawText": "Google Identity",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "al"
		},
		{
			"id": "27ae7400",
			"type": "text",
			"x": 883.619,
			"y": 1385,
			"width": 242.762,
			"height": 113.75,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"4df06600526f"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1151308800,
			"version": 1,
			"versionNonce": 1326068736,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Software System]\n\nGoogle sign-in (OpenID Connect) for SSO\nregistration and login.",
			"originalText": "\n\n\n[Software System]\n\nGoogle sign-in (OpenID Connect) for SSO\nregistration and login.",
			"rawText": "\n\n\n[Software System]\n\nGoogle sign-in (OpenID Connect) for SSO\nregistration and login.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r4faa76001f8",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "am"
		},
		{
			"id": "r700f1400468",
			"type": "rectangle",
			"x": 1450,
			"y": 1380,
			"width": 330,
			"height": 150,
			"angle": 0,
			"strokeColor": "#8A8A8A",
			"backgroundColor": "#999999",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"7b305400252b"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1592513536,
			"version": 1,
			"versionNonce": 1023505408,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "3caef438"
				},
				{
					"type": "arrow",
					"id": "a2d454a4010a"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "an",
			"_name": "Email Provider"
		},
		{
			"id": "22f69400",
			"type": "text",
			"x": 1556.491,
			"y": 1392,
			"width": 117.018,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"7b305400252b"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2081764352,
			"version": 1,
			"versionNonce": 48190464,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Email Provider",
			"originalText": "Email Provider",
			"rawText": "Email Provider",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ao"
		},
		{
			"id": "3caef438",
			"type": "text",
			"x": 1521.8095,
			"y": 1385,
			"width": 186.381,
			"height": 97.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"7b305400252b"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1077361664,
			"version": 1,
			"versionNonce": 332184576,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Software System]\n\nSMTP relay that delivers emails.",
			"originalText": "\n\n\n[Software System]\n\nSMTP relay that delivers emails.",
			"rawText": "\n\n\n[Software System]\n\nSMTP relay that delivers emails.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r700f1400468",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ap"
		},
		{
			"id": "r088c3b007fa",
			"type": "rectangle",
			"x": 2235,
			"y": 1380,
			"width": 420,
			"height": 150,
			"angle": 0,
			"strokeColor": "#8A8A8A",
			"backgroundColor": "#999999",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"37743c406059"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1397386752,
			"version": 1,
			"versionNonce": 942999040,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "6c89a600"
				},
				{
					"type": "arrow",
					"id": "a558d3e804d2"
				},
				{
					"type": "arrow",
					"id": "a7509df4042b"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "aq",
			"_name": "PayPal"
		},
		{
			"id": "3a67be00",
			"type": "text",
			"x": 2416.488,
			"y": 1392,
			"width": 57.024,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"37743c406059"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1846547968,
			"version": 1,
			"versionNonce": 1200459264,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "PayPal",
			"originalText": "PayPal",
			"rawText": "PayPal",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ar"
		},
		{
			"id": "6c89a600",
			"type": "text",
			"x": 2268.343,
			"y": 1385,
			"width": 353.314,
			"height": 113.75,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"37743c406059"
			],
			"frameId": null,
			"roundness": null,
			"seed": 187686400,
			"version": 1,
			"versionNonce": 218478144,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Software System]\n\nSandbox payments: Premium purchases and escrow booking\npayments.",
			"originalText": "\n\n\n[Software System]\n\nSandbox payments: Premium purchases and escrow booking\npayments.",
			"rawText": "\n\n\n[Software System]\n\nSandbox payments: Premium purchases and escrow booking\npayments.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r088c3b007fa",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "as"
		},
		{
			"id": "r1b96fc00281",
			"type": "rectangle",
			"x": 2800,
			"y": 1380,
			"width": 1530,
			"height": 150,
			"angle": 0,
			"strokeColor": "#8A8A8A",
			"backgroundColor": "#999999",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"7e7649803bc2"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1020106496,
			"version": 1,
			"versionNonce": 1368095488,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "3d526b00"
				},
				{
					"type": "arrow",
					"id": "a4aba7580023"
				},
				{
					"type": "arrow",
					"id": "a2645630001b"
				},
				{
					"type": "arrow",
					"id": "a7ea72700050"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "at",
			"_name": "Provider Portal"
		},
		{
			"id": "59dd8f00",
			"type": "text",
			"x": 3505.483,
			"y": 1392,
			"width": 119.034,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"7e7649803bc2"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1592267520,
			"version": 1,
			"versionNonce": 1352288000,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Provider Portal",
			"originalText": "Provider Portal",
			"rawText": "Provider Portal",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "au"
		},
		{
			"id": "3d526b00",
			"type": "text",
			"x": 3253.234,
			"y": 1385,
			"width": 623.532,
			"height": 97.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"7e7649803bc2"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2058469120,
			"version": 1,
			"versionNonce": 534807296,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Partner system]\n\nTeam 17 subsystem: providers, rooms, availability, bookings, escrow release and refund, event suggestions.",
			"originalText": "\n\n\n[Partner system]\n\nTeam 17 subsystem: providers, rooms, availability, bookings, escrow release and refund, event suggestions.",
			"rawText": "\n\n\n[Partner system]\n\nTeam 17 subsystem: providers, rooms, availability, bookings, escrow release and refund, event suggestions.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r1b96fc00281",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "av"
		},
		{
			"id": "a4c81f700369",
			"type": "arrow",
			"x": 1380,
			"y": 320,
			"width": 0,
			"height": 130,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 211349248,
			"version": 1,
			"versionNonce": 1341125440,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					65
				],
				[
					0,
					130
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r6a8f5c00351",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r18dfcd0055c",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "aw",
			"_free": {
				"id": "08c84200",
				"type": "text",
				"x": 1225.3,
				"y": 337,
				"width": 146.7,
				"height": 30,
				"angle": 0,
				"strokeColor": "#1a1a1a",
				"backgroundColor": "transparent",
				"fillStyle": "solid",
				"strokeWidth": 1,
				"strokeStyle": "solid",
				"roughness": 0,
				"opacity": 100,
				"groupIds": [],
				"frameId": null,
				"roundness": null,
				"seed": 1298156096,
				"version": 1,
				"versionNonce": 1981762816,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Make API Calls\n[REST over HTTPS, JSON]",
				"originalText": "Make API Calls\n[REST over HTTPS, JSON]",
				"rawText": "Make API Calls\n[REST over HTTPS, JSON]",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "right",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "ax",
				"_freeLabel": "a4c81f700369"
			}
		},
		{
			"id": "08c84200",
			"type": "text",
			"x": 1225.3,
			"y": 337,
			"width": 146.7,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1298156096,
			"version": 1,
			"versionNonce": 1981762816,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Make API Calls\n[REST over HTTPS, JSON]",
			"originalText": "Make API Calls\n[REST over HTTPS, JSON]",
			"rawText": "Make API Calls\n[REST over HTTPS, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "right",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ax",
			"_freeLabel": "a4c81f700369"
		},
		{
			"id": "a62c9f9002fd",
			"type": "arrow",
			"x": 1500,
			"y": 320,
			"width": 0,
			"height": 130,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1163247872,
			"version": 1,
			"versionNonce": 1817271552,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					65
				],
				[
					0,
					130
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r6a8f5c00351",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r18dfcd0055c",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "ay",
			"_free": {
				"id": "56fac900",
				"type": "text",
				"x": 1510,
				"y": 337,
				"width": 161.424,
				"height": 30,
				"angle": 0,
				"strokeColor": "#1a1a1a",
				"backgroundColor": "transparent",
				"fillStyle": "solid",
				"strokeWidth": 1,
				"strokeStyle": "solid",
				"roughness": 0,
				"opacity": 100,
				"groupIds": [],
				"frameId": null,
				"roundness": null,
				"seed": 1745208576,
				"version": 1,
				"versionNonce": 1786450176,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Opens the notification channel\n[WebSocket, JSON]",
				"originalText": "Opens the notification channel\n[WebSocket, JSON]",
				"rawText": "Opens the notification channel\n[WebSocket, JSON]",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "left",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "az",
				"_freeLabel": "a62c9f9002fd"
			}
		},
		{
			"id": "56fac900",
			"type": "text",
			"x": 1510,
			"y": 337,
			"width": 161.424,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1745208576,
			"version": 1,
			"versionNonce": 1786450176,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Opens the notification channel\n[WebSocket, JSON]",
			"originalText": "Opens the notification channel\n[WebSocket, JSON]",
			"rawText": "Opens the notification channel\n[WebSocket, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "az",
			"_freeLabel": "a62c9f9002fd"
		},
		{
			"id": "a7b946d00256",
			"type": "arrow",
			"x": 1160,
			"y": 530,
			"width": 220,
			"height": 0,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 573003008,
			"version": 1,
			"versionNonce": 1151688960,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "23f87d00"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					-110,
					0
				],
				[
					-220,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r18dfcd0055c",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r660d5b00676",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b00"
		},
		{
			"id": "23f87d00",
			"type": "text",
			"x": 984.312,
			"y": 515,
			"width": 131.376,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 887318784,
			"version": 1,
			"versionNonce": 80864512,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Looks up healthy\ninstances [REST, JSON]",
			"originalText": "Looks up healthy\ninstances [REST, JSON]",
			"rawText": "Looks up healthy\ninstances [REST, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a7b946d00256",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b01"
		},
		{
			"id": "a1f24b140482",
			"type": "arrow",
			"x": 600,
			"y": 820,
			"width": 150,
			"height": 290,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1078867968,
			"version": 1,
			"versionNonce": 106825728,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "0c799840"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					-130,
					0
				],
				[
					-130,
					-140
				],
				[
					-130,
					-290
				],
				[
					20,
					-290
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r05f859806f0",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r660d5b00676",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b02"
		},
		{
			"id": "0c799840",
			"type": "text",
			"x": 412.298,
			"y": 657.5,
			"width": 115.404,
			"height": 45,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1571390336,
			"version": 1,
			"versionNonce": 1010707968,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Registers on start-up\nand sends heartbeats\n[REST, JSON]",
			"originalText": "Registers on start-up\nand sends heartbeats\n[REST, JSON]",
			"rawText": "Registers on start-up\nand sends heartbeats\n[REST, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a1f24b140482",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b03"
		},
		{
			"id": "a2c7dc60067e",
			"type": "arrow",
			"x": 1200,
			"y": 450,
			"width": 900,
			"height": 210,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1667683840,
			"version": 1,
			"versionNonce": 738020864,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "3c9e6600"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					-210
				],
				[
					-440,
					-210
				],
				[
					-670,
					-210
				],
				[
					-900,
					-210
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r18dfcd0055c",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r7625f7405af",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b04"
		},
		{
			"id": "3c9e6600",
			"type": "text",
			"x": 677.638,
			"y": 232.5,
			"width": 164.724,
			"height": 15,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1988468224,
			"version": 1,
			"versionNonce": 1627944448,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Reads/Writes request counters",
			"originalText": "Reads/Writes request counters",
			"rawText": "Reads/Writes request counters",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a2c7dc60067e",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b05"
		},
		{
			"id": "a288e6e003e2",
			"type": "arrow",
			"x": 1175,
			"y": 450,
			"width": 1005,
			"height": 410,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 457948672,
			"version": 1,
			"versionNonce": 656676416,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "1ea52900"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					-40
				],
				[
					-475,
					-40
				],
				[
					-1005,
					-40
				],
				[
					-1005,
					370
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r18dfcd0055c",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r6c1cb98041c",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b06"
		},
		{
			"id": "1ea52900",
			"type": "text",
			"x": 634.306,
			"y": 402.5,
			"width": 131.388,
			"height": 15,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 349218112,
			"version": 1,
			"versionNonce": 2125466752,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Checks token revocation",
			"originalText": "Checks token revocation",
			"rawText": "Checks token revocation",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a288e6e003e2",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b07"
		},
		{
			"id": "a3fc48200124",
			"type": "arrow",
			"x": 600,
			"y": 860,
			"width": 300,
			"height": 0,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1350693440,
			"version": 1,
			"versionNonce": 2091111680,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "3aa7e000"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					-150,
					0
				],
				[
					-300,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r05f859806f0",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r6c1cb98041c",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b08"
		},
		{
			"id": "3aa7e000",
			"type": "text",
			"x": 384.306,
			"y": 852.5,
			"width": 131.388,
			"height": 15,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1606062080,
			"version": 1,
			"versionNonce": 2052030464,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Checks token revocation",
			"originalText": "Checks token revocation",
			"rawText": "Checks token revocation",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a3fc48200124",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b09"
		},
		{
			"id": "a4cd9b0002c5",
			"type": "arrow",
			"x": 660,
			"y": 920,
			"width": 360,
			"height": 0,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 131977216,
			"version": 1,
			"versionNonce": 1322369088,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "69628b00"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					-180,
					0
				],
				[
					-360,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r36ef3a8006a",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r6c1cb98041c",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0A"
		},
		{
			"id": "69628b00",
			"type": "text",
			"x": 420.648,
			"y": 912.5,
			"width": 118.704,
			"height": 15,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1733254912,
			"version": 1,
			"versionNonce": 633185024,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Writes revoked tokens",
			"originalText": "Writes revoked tokens",
			"rawText": "Writes revoked tokens",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a4cd9b0002c5",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0B"
		},
		{
			"id": "a6b689700638",
			"type": "arrow",
			"x": 1350,
			"y": 630,
			"width": 630,
			"height": 230,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 896569088,
			"version": 1,
			"versionNonce": 645862144,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "4de54700"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					90
				],
				[
					-630,
					90
				],
				[
					-630,
					122
				],
				[
					-630,
					149
				],
				[
					-630,
					176
				],
				[
					-630,
					230
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r18dfcd0055c",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r36ef3a8006a",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0C"
		},
		{
			"id": "4de54700",
			"type": "text",
			"x": 662.64,
			"y": 737,
			"width": 114.72,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1883335424,
			"version": 1,
			"versionNonce": 2088025856,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Routes /api/identity/**\n[REST, JSON]",
			"originalText": "Routes /api/identity/**\n[REST, JSON]",
			"rawText": "Routes /api/identity/**\n[REST, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a6b689700638",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0D"
		},
		{
			"id": "a49e78300537",
			"type": "arrow",
			"x": 1350,
			"y": 630,
			"width": 0,
			"height": 230,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 695687936,
			"version": 1,
			"versionNonce": 1737223936,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "1366f300"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					122
				],
				[
					0,
					230
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r18dfcd0055c",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r74a71b4068f",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0E"
		},
		{
			"id": "1366f300",
			"type": "text",
			"x": 1303.644,
			"y": 729.5,
			"width": 92.712,
			"height": 45,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 316647232,
			"version": 1,
			"versionNonce": 1236264576,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Routes\n/api/notification/**\n[REST, JSON]",
			"originalText": "Routes\n/api/notification/**\n[REST, JSON]",
			"rawText": "Routes\n/api/notification/**\n[REST, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a49e78300537",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0F"
		},
		{
			"id": "a3f205400325",
			"type": "arrow",
			"x": 1350,
			"y": 630,
			"width": 130,
			"height": 230,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 763302912,
			"version": 1,
			"versionNonce": 255046656,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "71dbd440"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					90
				],
				[
					130,
					90
				],
				[
					130,
					122
				],
				[
					130,
					149
				],
				[
					130,
					176
				],
				[
					130,
					230
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r18dfcd0055c",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r74a71b4068f",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0G"
		},
		{
			"id": "71dbd440",
			"type": "text",
			"x": 1426.648,
			"y": 729.5,
			"width": 106.704,
			"height": 45,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1589972736,
			"version": 1,
			"versionNonce": 2121896704,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Opens the\nnotification channel\n[WebSocket, JSON]",
			"originalText": "Opens the\nnotification channel\n[WebSocket, JSON]",
			"rawText": "Opens the\nnotification channel\n[WebSocket, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a3f205400325",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0H"
		},
		{
			"id": "a168dc8007d4",
			"type": "arrow",
			"x": 1350,
			"y": 630,
			"width": 630,
			"height": 230,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 985613312,
			"version": 1,
			"versionNonce": 1646797824,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5e0f8400"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					90
				],
				[
					630,
					90
				],
				[
					630,
					122
				],
				[
					630,
					149
				],
				[
					630,
					176
				],
				[
					630,
					230
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r18dfcd0055c",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r4ee8c000039",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0I"
		},
		{
			"id": "5e0f8400",
			"type": "text",
			"x": 1918.314,
			"y": 737,
			"width": 123.372,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1590912000,
			"version": 1,
			"versionNonce": 544850944,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Routes /api/premium/**\n[REST, JSON]",
			"originalText": "Routes /api/premium/**\n[REST, JSON]",
			"rawText": "Routes /api/premium/**\n[REST, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a168dc8007d4",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0J"
		},
		{
			"id": "a0590a400488",
			"type": "arrow",
			"x": 1350,
			"y": 630,
			"width": 1350,
			"height": 230,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 860061440,
			"version": 1,
			"versionNonce": 510608128,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "2dc9b740"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					90
				],
				[
					1350,
					90
				],
				[
					1350,
					122
				],
				[
					1350,
					149
				],
				[
					1350,
					176
				],
				[
					1350,
					230
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r18dfcd0055c",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r48818f40644",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0K"
		},
		{
			"id": "2dc9b740",
			"type": "text",
			"x": 2647.644,
			"y": 737,
			"width": 104.712,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1882764800,
			"version": 1,
			"versionNonce": 1402580480,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Routes /api/order/**\n[REST, JSON]",
			"originalText": "Routes /api/order/**\n[REST, JSON]",
			"rawText": "Routes /api/order/**\n[REST, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a0590a400488",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0L"
		},
		{
			"id": "a7f734600076",
			"type": "arrow",
			"x": 1350,
			"y": 630,
			"width": 1900,
			"height": 230,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 421025344,
			"version": 1,
			"versionNonce": 254044544,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "23a61bc0"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					90
				],
				[
					1900,
					90
				],
				[
					1900,
					122
				],
				[
					1900,
					149
				],
				[
					1900,
					176
				],
				[
					1900,
					230
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r18dfcd0055c",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r7fbc184033f",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0M"
		},
		{
			"id": "23a61bc0",
			"type": "text",
			"x": 3194.314,
			"y": 737,
			"width": 111.372,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 11436288,
			"version": 1,
			"versionNonce": 1000021304,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Routes /api/review/**\n[REST, JSON]",
			"originalText": "Routes /api/review/**\n[REST, JSON]",
			"rawText": "Routes /api/review/**\n[REST, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a7f734600076",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0N"
		},
		{
			"id": "a7542b100255",
			"type": "arrow",
			"x": 1350,
			"y": 630,
			"width": 2660,
			"height": 230,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1737046272,
			"version": 1,
			"versionNonce": 2060154112,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "44470100"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					90
				],
				[
					2660,
					90
				],
				[
					2660,
					122
				],
				[
					2660,
					149
				],
				[
					2660,
					176
				],
				[
					2660,
					230
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r18dfcd0055c",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r00d6244063b",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0O"
		},
		{
			"id": "44470100",
			"type": "text",
			"x": 3953.642,
			"y": 737,
			"width": 112.716,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 2055838976,
			"version": 1,
			"versionNonce": 141428992,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Routes /api/search/**\n[REST, JSON]",
			"originalText": "Routes /api/search/**\n[REST, JSON]",
			"rawText": "Routes /api/search/**\n[REST, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a7542b100255",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0P"
		},
		{
			"id": "a1398054078d",
			"type": "arrow",
			"x": 1005,
			"y": 1090,
			"width": 0,
			"height": 290,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1867178496,
			"version": 1,
			"versionNonce": 2143185408,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					145
				],
				[
					0,
					290
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r36ef3a8006a",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r4faa76001f8",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0Q",
			"_free": {
				"id": "645f5200",
				"type": "text",
				"x": 1015,
				"y": 1180,
				"width": 165.396,
				"height": 30,
				"angle": 0,
				"strokeColor": "#1a1a1a",
				"backgroundColor": "transparent",
				"fillStyle": "solid",
				"strokeWidth": 1,
				"strokeStyle": "solid",
				"roughness": 0,
				"opacity": 100,
				"groupIds": [],
				"frameId": null,
				"roundness": null,
				"seed": 865212928,
				"version": 1,
				"versionNonce": 354501120,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Authenticates SSO users\n[OpenID Connect over HTTPS]",
				"originalText": "Authenticates SSO users\n[OpenID Connect over HTTPS]",
				"rawText": "Authenticates SSO users\n[OpenID Connect over HTTPS]",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "left",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "b0R",
				"_freeLabel": "a1398054078d"
			}
		},
		{
			"id": "645f5200",
			"type": "text",
			"x": 1015,
			"y": 1180,
			"width": 165.396,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 865212928,
			"version": 1,
			"versionNonce": 354501120,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Authenticates SSO users\n[OpenID Connect over HTTPS]",
			"originalText": "Authenticates SSO users\n[OpenID Connect over HTTPS]",
			"rawText": "Authenticates SSO users\n[OpenID Connect over HTTPS]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0R",
			"_freeLabel": "a1398054078d"
		},
		{
			"id": "a2d454a4010a",
			"type": "arrow",
			"x": 1610,
			"y": 1090,
			"width": 0,
			"height": 290,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 2042034496,
			"version": 1,
			"versionNonce": 442093568,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					145
				],
				[
					0,
					290
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r74a71b4068f",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r700f1400468",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0S",
			"_free": {
				"id": "759dc040",
				"type": "text",
				"x": 1620,
				"y": 1180,
				"width": 72.024,
				"height": 30,
				"angle": 0,
				"strokeColor": "#1a1a1a",
				"backgroundColor": "transparent",
				"fillStyle": "solid",
				"strokeWidth": 1,
				"strokeStyle": "solid",
				"roughness": 0,
				"opacity": 100,
				"groupIds": [],
				"frameId": null,
				"roundness": null,
				"seed": 373197568,
				"version": 1,
				"versionNonce": 150691648,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Sends emails\n[SMTP]",
				"originalText": "Sends emails\n[SMTP]",
				"rawText": "Sends emails\n[SMTP]",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "left",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "b0T",
				"_freeLabel": "a2d454a4010a"
			}
		},
		{
			"id": "759dc040",
			"type": "text",
			"x": 1620,
			"y": 1180,
			"width": 72.024,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 373197568,
			"version": 1,
			"versionNonce": 150691648,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Sends emails\n[SMTP]",
			"originalText": "Sends emails\n[SMTP]",
			"rawText": "Sends emails\n[SMTP]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0T",
			"_freeLabel": "a2d454a4010a"
		},
		{
			"id": "a558d3e804d2",
			"type": "arrow",
			"x": 2255,
			"y": 1090,
			"width": 0,
			"height": 290,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1729432576,
			"version": 1,
			"versionNonce": 362695680,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					145
				],
				[
					0,
					290
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r4ee8c000039",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r088c3b007fa",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0U",
			"_free": {
				"id": "378e8c40",
				"type": "text",
				"x": 2265,
				"y": 1172.5,
				"width": 146.7,
				"height": 45,
				"angle": 0,
				"strokeColor": "#1a1a1a",
				"backgroundColor": "transparent",
				"fillStyle": "solid",
				"strokeWidth": 1,
				"strokeStyle": "solid",
				"roughness": 0,
				"opacity": 100,
				"groupIds": [],
				"frameId": null,
				"roundness": null,
				"seed": 1340958464,
				"version": 1,
				"versionNonce": 125242112,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Creates and captures\nPremium payments\n[REST over HTTPS, JSON]",
				"originalText": "Creates and captures\nPremium payments\n[REST over HTTPS, JSON]",
				"rawText": "Creates and captures\nPremium payments\n[REST over HTTPS, JSON]",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "left",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "b0V",
				"_freeLabel": "a558d3e804d2"
			}
		},
		{
			"id": "378e8c40",
			"type": "text",
			"x": 2265,
			"y": 1172.5,
			"width": 146.7,
			"height": 45,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1340958464,
			"version": 1,
			"versionNonce": 125242112,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Creates and captures\nPremium payments\n[REST over HTTPS, JSON]",
			"originalText": "Creates and captures\nPremium payments\n[REST over HTTPS, JSON]",
			"rawText": "Creates and captures\nPremium payments\n[REST over HTTPS, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0V",
			"_freeLabel": "a558d3e804d2"
		},
		{
			"id": "a7509df4042b",
			"type": "arrow",
			"x": 2575,
			"y": 1090,
			"width": 0,
			"height": 290,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1962546688,
			"version": 1,
			"versionNonce": 87002624,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					145
				],
				[
					0,
					290
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r48818f40644",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r088c3b007fa",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0W",
			"_free": {
				"id": "0683a640",
				"type": "text",
				"x": 2585,
				"y": 1172.5,
				"width": 196.032,
				"height": 45,
				"angle": 0,
				"strokeColor": "#1a1a1a",
				"backgroundColor": "transparent",
				"fillStyle": "solid",
				"strokeWidth": 1,
				"strokeStyle": "solid",
				"roughness": 0,
				"opacity": 100,
				"groupIds": [],
				"frameId": null,
				"roundness": null,
				"seed": 943028608,
				"version": 1,
				"versionNonce": 852093824,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Authorizes, captures and\nrefunds booking payments\n(escrow) [REST over HTTPS, JSON]",
				"originalText": "Authorizes, captures and\nrefunds booking payments\n(escrow) [REST over HTTPS, JSON]",
				"rawText": "Authorizes, captures and\nrefunds booking payments\n(escrow) [REST over HTTPS, JSON]",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "left",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "b0X",
				"_freeLabel": "a7509df4042b"
			}
		},
		{
			"id": "0683a640",
			"type": "text",
			"x": 2585,
			"y": 1172.5,
			"width": 196.032,
			"height": 45,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 943028608,
			"version": 1,
			"versionNonce": 852093824,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Authorizes, captures and\nrefunds booking payments\n(escrow) [REST over HTTPS, JSON]",
			"originalText": "Authorizes, captures and\nrefunds booking payments\n(escrow) [REST over HTTPS, JSON]",
			"rawText": "Authorizes, captures and\nrefunds booking payments\n(escrow) [REST over HTTPS, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0X",
			"_freeLabel": "a7509df4042b"
		},
		{
			"id": "a4aba7580023",
			"type": "arrow",
			"x": 2880,
			"y": 1090,
			"width": 0,
			"height": 290,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1040517176,
			"version": 1,
			"versionNonce": 66437120,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					145
				],
				[
					0,
					290
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r48818f40644",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r1b96fc00281",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0Y",
			"_free": {
				"id": "1022f040",
				"type": "text",
				"x": 2890,
				"y": 1172.5,
				"width": 167.424,
				"height": 45,
				"angle": 0,
				"strokeColor": "#1a1a1a",
				"backgroundColor": "transparent",
				"fillStyle": "solid",
				"strokeWidth": 1,
				"strokeStyle": "solid",
				"roughness": 0,
				"opacity": 100,
				"groupIds": [],
				"frameId": null,
				"roundness": null,
				"seed": 362019712,
				"version": 1,
				"versionNonce": 1268991424,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Reads the booking status when\nan outcome is missing\n[REST over HTTPS, JSON]",
				"originalText": "Reads the booking status when\nan outcome is missing\n[REST over HTTPS, JSON]",
				"rawText": "Reads the booking status when\nan outcome is missing\n[REST over HTTPS, JSON]",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "left",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "b0Z",
				"_freeLabel": "a4aba7580023"
			}
		},
		{
			"id": "1022f040",
			"type": "text",
			"x": 2890,
			"y": 1172.5,
			"width": 167.424,
			"height": 45,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 362019712,
			"version": 1,
			"versionNonce": 1268991424,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Reads the booking status when\nan outcome is missing\n[REST over HTTPS, JSON]",
			"originalText": "Reads the booking status when\nan outcome is missing\n[REST over HTTPS, JSON]",
			"rawText": "Reads the booking status when\nan outcome is missing\n[REST over HTTPS, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0Z",
			"_freeLabel": "a4aba7580023"
		},
		{
			"id": "a2645630001b",
			"type": "arrow",
			"x": 4135,
			"y": 1090,
			"width": 0,
			"height": 290,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1152924472,
			"version": 1,
			"versionNonce": 1775007488,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					145
				],
				[
					0,
					290
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r00d6244063b",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r1b96fc00281",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0a",
			"_free": {
				"id": "6250db00",
				"type": "text",
				"x": 4145,
				"y": 1180,
				"width": 146.7,
				"height": 30,
				"angle": 0,
				"strokeColor": "#1a1a1a",
				"backgroundColor": "transparent",
				"fillStyle": "solid",
				"strokeWidth": 1,
				"strokeStyle": "solid",
				"roughness": 0,
				"opacity": 100,
				"groupIds": [],
				"frameId": null,
				"roundness": null,
				"seed": 1629974272,
				"version": 1,
				"versionNonce": 1000108800,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Gets supported cities\n[REST over HTTPS, JSON]",
				"originalText": "Gets supported cities\n[REST over HTTPS, JSON]",
				"rawText": "Gets supported cities\n[REST over HTTPS, JSON]",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "left",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "b0b",
				"_freeLabel": "a2645630001b"
			}
		},
		{
			"id": "6250db00",
			"type": "text",
			"x": 4145,
			"y": 1180,
			"width": 146.7,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1629974272,
			"version": 1,
			"versionNonce": 1000108800,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Gets supported cities\n[REST over HTTPS, JSON]",
			"originalText": "Gets supported cities\n[REST over HTTPS, JSON]",
			"rawText": "Gets supported cities\n[REST over HTTPS, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0b",
			"_freeLabel": "a2645630001b"
		},
		{
			"id": "a7ea72700050",
			"type": "arrow",
			"x": 1950,
			"y": 1090,
			"width": 890,
			"height": 510,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 587729984,
			"version": 1,
			"versionNonce": 396945152,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "334c8b40"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					510
				],
				[
					445,
					510
				],
				[
					890,
					510
				],
				[
					890,
					440
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r4ee8c000039",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r1b96fc00281",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0c"
		},
		{
			"id": "334c8b40",
			"type": "text",
			"x": 2321.65,
			"y": 1585,
			"width": 146.7,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 495254016,
			"version": 1,
			"versionNonce": 1909105216,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Gets supported cities\n[REST over HTTPS, JSON]",
			"originalText": "Gets supported cities\n[REST over HTTPS, JSON]",
			"rawText": "Gets supported cities\n[REST over HTTPS, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a7ea72700050",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0d"
		},
		{
			"id": "r6e36c5007b5",
			"type": "rectangle",
			"x": 0,
			"y": 1680,
			"width": 1880,
			"height": 382,
			"angle": 0,
			"strokeColor": "#666666",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1.2,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 2142072064,
			"version": 1,
			"versionNonce": 34445312,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0e"
		},
		{
			"id": "1419e838",
			"type": "text",
			"x": 24,
			"y": 1698,
			"width": 73.392,
			"height": 27.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1192828928,
			"version": 1,
			"versionNonce": 762499072,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Legend",
			"originalText": "Legend",
			"rawText": "Legend",
			"fontSize": 22,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0f"
		},
		{
			"id": "r3542c00003e",
			"type": "rectangle",
			"x": 24,
			"y": 1744,
			"width": 60,
			"height": 34,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.2,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 781541440,
			"version": 1,
			"versionNonce": 174959360,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0g"
		},
		{
			"id": "1ccbff40",
			"type": "text",
			"x": 100,
			"y": 1752,
			"width": 65.025,
			"height": 18.75,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 371285632,
			"version": 1,
			"versionNonce": 771779776,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Container",
			"originalText": "Container",
			"rawText": "Container",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0h"
		},
		{
			"id": "r13d0fe00116",
			"type": "rectangle",
			"x": 34,
			"y": 1796,
			"width": 60,
			"height": 34,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.2,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 902588800,
			"version": 1,
			"versionNonce": 1227758464,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0i"
		},
		{
			"id": "r7a02e600395",
			"type": "rectangle",
			"x": 24,
			"y": 1788,
			"width": 60,
			"height": 34,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.2,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 71366144,
			"version": 1,
			"versionNonce": 1587342912,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0j"
		},
		{
			"id": "1ee92100",
			"type": "text",
			"x": 100,
			"y": 1796,
			"width": 494.385,
			"height": 18.75,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 928070976,
			"version": 1,
			"versionNonce": 1841349632,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Container that runs N instances: N stacked boxes, the name ends with x N",
			"originalText": "Container that runs N instances: N stacked boxes, the name ends with x N",
			"rawText": "Container that runs N instances: N stacked boxes, the name ends with x N",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0k"
		},
		{
			"id": "r0ecba40030a",
			"type": "rectangle",
			"x": 24,
			"y": 1832,
			"width": 60,
			"height": 34,
			"angle": 0,
			"strokeColor": "#0B4884",
			"backgroundColor": "#1168BD",
			"fillStyle": "solid",
			"strokeWidth": 1.2,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 2054586112,
			"version": 1,
			"versionNonce": 2032550656,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0l"
		},
		{
			"id": "0fb4b700",
			"type": "text",
			"x": 100,
			"y": 1840,
			"width": 353.49,
			"height": 18.75,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1236540224,
			"version": 1,
			"versionNonce": 360532480,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Software System that belongs to the Customer Portal",
			"originalText": "Software System that belongs to the Customer Portal",
			"rawText": "Software System that belongs to the Customer Portal",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0m"
		},
		{
			"id": "r0ee4b240232",
			"type": "rectangle",
			"x": 24,
			"y": 1876,
			"width": 60,
			"height": 34,
			"angle": 0,
			"strokeColor": "#8A8A8A",
			"backgroundColor": "#999999",
			"fillStyle": "solid",
			"strokeWidth": 1.2,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 466605952,
			"version": 1,
			"versionNonce": 1479012800,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0n"
		},
		{
			"id": "6f2a9f00",
			"type": "text",
			"x": 100,
			"y": 1884,
			"width": 455.175,
			"height": 18.75,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1268245248,
			"version": 1,
			"versionNonce": 148231936,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Software System outside the Customer Portal, or the Partner system",
			"originalText": "Software System outside the Customer Portal, or the Partner system",
			"rawText": "Software System outside the Customer Portal, or the Partner system",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0o"
		},
		{
			"id": "r348ebb40715",
			"type": "rectangle",
			"x": 24,
			"y": 1920,
			"width": 60,
			"height": 34,
			"angle": 0,
			"strokeColor": "#666666",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.2,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 651186688,
			"version": 1,
			"versionNonce": 1806637568,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0p"
		},
		{
			"id": "4f7a4200",
			"type": "text",
			"x": 100,
			"y": 1928,
			"width": 471.03,
			"height": 18.75,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 589974016,
			"version": 1,
			"versionNonce": 395162112,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Boundary of a software system (name and type in the lower left corner)",
			"originalText": "Boundary of a software system (name and type in the lower left corner)",
			"rawText": "Boundary of a software system (name and type in the lower left corner)",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0q"
		},
		{
			"id": "r5f90fa402a7",
			"type": "rectangle",
			"x": 24,
			"y": 1964,
			"width": 60,
			"height": 34,
			"angle": 0,
			"strokeColor": "#666666",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.2,
			"strokeStyle": "dashed",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 44181760,
			"version": 1,
			"versionNonce": 1032430904,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0r"
		},
		{
			"id": "25429900",
			"type": "text",
			"x": 100,
			"y": 1972,
			"width": 131.73,
			"height": 18.75,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 2113492224,
			"version": 1,
			"versionNonce": 1494179840,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Group of containers",
			"originalText": "Group of containers",
			"rawText": "Group of containers",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0s"
		},
		{
			"id": "a5acc100035c",
			"type": "arrow",
			"x": 24,
			"y": 2025,
			"width": 60,
			"height": 0,
			"angle": 0,
			"strokeColor": "#4d4d4d",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1309093888,
			"version": 1,
			"versionNonce": 162504704,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					60,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0t"
		},
		{
			"id": "62875040",
			"type": "text",
			"x": 100,
			"y": 2016,
			"width": 348.465,
			"height": 18.75,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 2140199680,
			"version": 1,
			"versionNonce": 1432842240,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Relationship from the caller or sender to the receiver",
			"originalText": "Relationship from the caller or sender to the receiver",
			"rawText": "Relationship from the caller or sender to the receiver",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0u"
		},
		{
			"id": "012ae000",
			"type": "text",
			"x": 960,
			"y": 1744,
			"width": 868.74,
			"height": 225,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1333891128,
			"version": 1,
			"versionNonce": 392931328,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Views 1 and 2 split the one backend container diagram (T27) for reading. Each element keeps its name and text from that diagram;\ntogether the two views show all of its elements and relationships.\n\nA Partner system is the subsystem of the other team in the squad.\n\nText in [brackets] gives the protocol and the format. Arrows to Redis stores give the purpose only.\n\nWhen we draw an arrow connects to a group, the 'from' container has a relationship to ALL inner group elements.\n\nWhen we draw an arrow connects a group to an element, ALL elements in the group has a relationship the connected element.\n\nA container that runs several instances is drawn as that many stacked boxes; its description gives the same count.",
			"originalText": "Views 1 and 2 split the one backend container diagram (T27) for reading. Each element keeps its name and text from that diagram;\ntogether the two views show all of its elements and relationships.\n\nA Partner system is the subsystem of the other team in the squad.\n\nText in [brackets] gives the protocol and the format. Arrows to Redis stores give the purpose only.\n\nWhen we draw an arrow connects to a group, the 'from' container has a relationship to ALL inner group elements.\n\nWhen we draw an arrow connects a group to an element, ALL elements in the group has a relationship the connected element.\n\nA container that runs several instances is drawn as that many stacked boxes; its description gives the same count.",
			"rawText": "Views 1 and 2 split the one backend container diagram (T27) for reading. Each element keeps its name and text from that diagram;\ntogether the two views show all of its elements and relationships.\n\nA Partner system is the subsystem of the other team in the squad.\n\nText in [brackets] gives the protocol and the format. Arrows to Redis stores give the purpose only.\n\nWhen we draw an arrow connects to a group, the 'from' container has a relationship to ALL inner group elements.\n\nWhen we draw an arrow connects a group to an element, ALL elements in the group has a relationship the connected element.\n\nA container that runs several instances is drawn as that many stacked boxes; its description gives the same count.",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0v"
		}
	],
	"appState": {
		"theme": "light",
		"viewBackgroundColor": "#ffffff",
		"currentItemFontFamily": 2,
		"currentItemRoughness": 0,
		"currentItemStrokeColor": "#1a1a1a",
		"currentItemBackgroundColor": "transparent",
		"gridSize": null
	},
	"files": {}
}
```
%%