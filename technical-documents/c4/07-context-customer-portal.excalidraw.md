---

excalidraw-plugin: parsed
excalidraw-autoexport: svg
tags: [c4, excalidraw, context, customer-portal, pps]
aliases: [Customer Portal System Context Diagram, CP C1]

---
==⚠  Switch to EXCALIDRAW VIEW in the MORE OPTIONS menu of this document. ⚠== You can decompress Drawing data with the command palette: 'Decompress current Excalidraw file'. For more info check in plugin settings under 'Saving'


# Excalidraw Data

## Text Elements
System Context Diagram: Customer Portal (Microservices) ^5c11f3a7

Customer Portal, Team 18, Squad 9. The system with its frontend and the microservices of its backend, the people who use it, and the systems it talks to.
Databases, caches and every Kafka topic by name are on the backend container diagram (T27). ^5c13e74e

Customer Portal ^5c17ce9c

[Software System] ^5c19c243

Backend ^5c1da991

[Software System] ^5c1f9d38

Microservices ^5c238486

[Microservice Group] ^5c25782d

Customer ^5c2f3a70




[Person]

Searches, books and pays
for rooms, writes reviews,
buys Premium. ^5c312e17

Admin ^5c3af05a




[Person]

Admin staff who create and
manage regional events. ^5c3ce401

Frontend ^5c42bef6




[Software System]

React web app for customers and admins.
Calls the backend only through the API
Gateway. ^5c44b29d

API Gateway ^5c4a8d92




[Edge service]

Spring Cloud Gateway. Single entry:
routes to healthy instances, rate limits,
first token check, circuit breaker for
login. ^5c4c8139

Service Discovery ^5c525c2e




[Platform service]

Eureka. Where each microservice instance
runs. Registration needs credentials. ^5c544fd5

Identity Service x 2 ^5c5c1e71




[Microservice]

Registration, local and Google login,
tokens and profiles; accounts sharded by
country. Runs 2 instances registered
with Service Discovery. ^5c5e1218

Notification Service ^5c63ed0d




[Microservice]

Emails, real-time in-app notifications,
and an inbox for offline customers. ^5c65e0b4

Premium Service ^5c6bbba9




[Microservice]

Premium plan, regional events, and event
favorites sent to the Provider Portal. ^5c6daf50

Order Service ^5c738a45




[Microservice]

Quotes, escrow payment and the booking
saga, through the Provider Portal or the
PMS. ^5c757dec

Search Service ^5c7b58e1




[Microservice]

Room search through the Provider Portal,
or the PMS for the partner squad's
cities. ^5c7d4c88

Review Service x 2 ^5c851b24




[Microservice]

Reviews and rating statistics, sharded
by provider. Runs 2 instances registered
with Service Discovery. ^5c870ecb

PayPal ^5c8ce9c0




[Software System]

Sandbox payments. The platform account
holds booking money in escrow. ^5c8edd67

Property Management System ^5c94b85c




[Software System]

The PMS, shared by Squad 9 and Squad 10
on Machine 5. Keeps a copy of shared
rooms and ratings. ^5c96ac03

Google Identity ^5c9c86f8




[Software System]

Google sign-in (OpenID Connect) for SSO
registration and login. ^5c9e7a9f

Email Provider ^5ca45594




[Software System]

SMTP relay that delivers emails to
customers. ^5ca6493b

Provider Portal ^5cac2430




[Partner system]

Subsystem of Team 17: providers, rooms, quotes, bookings, booking outcomes and room suggestions for events. ^5cae17d7

Searches, books,
pays and reviews
[HTTPS] ^5cb1ff25

Creates and manages regional events
[HTTPS] ^5cb5e673

Makes API calls and
opens notifications
[REST over HTTPS, JSON;
WebSocket, JSON] ^5cb9cdc1

Routes /api/<service>/**
[REST, JSON] ^5cbdb50f

Looks up healthy
instances [REST, JSON] ^5cc19c5d

Registers on start-up
and sends heartbeats
[REST, JSON] ^5cc583ab

Creates and captures Premium payments
[REST over HTTPS, JSON] ^5cc96af9

Authorizes, captures and refunds booking payments
[REST over HTTPS, JSON] ^5ccd5247

Requests partner-squad quotes and bookings
[Kafka, pms.booking.*.request] ^5cd13995

Returns quotes and booking results, sends outcomes
[Kafka, pms.booking.*.response, pms.booking.outcome] ^5cd520e3

Searches partner-squad providers and rooms
[Kafka, pms.search.*.request] ^5cd90831

Returns search results
[Kafka, pms.search.*.response] ^5cdcef7f

Requests ratings and reviews of shared providers
[Kafka, pms.rating.*.request] ^5ce0d6cd

Returns ratings and reviews
[Kafka, pms.rating.*.response] ^5ce4be1b

Authenticates SSO users
[OpenID Connect over HTTPS] ^5ce8a569

Sends emails
[SMTP] ^5cec8cb7

Sends event favorites
and gets cities [Kafka,
rs.event.favorite;
REST over HTTPS, JSON] ^5cf07405

Publishes event
suggestions [Kafka,
rs.event.notification] ^5cf45b53

Requests quotes, bookings
and cancellations, reads
booking status [Kafka,
rs.booking.*.request;
REST over HTTPS, JSON] ^5cf842a1

Returns quotes and
results, sends outcomes
[Kafka, rs.booking.*.response,
rs.booking.outcome] ^5cfc29ef

Searches providers and
rooms, gets cities [Kafka,
rs.search.*.request;
REST over HTTPS, JSON] ^5d00113d

Returns search results
[Kafka,
rs.search.*.response] ^5d03f88b

Requests ratings and
reviews, returns review
eligibility [Kafka,
rs.rating.*.request,
rs.booking.eligibility.response] ^5d07dfd9

Returns ratings and reviews,
asks for review eligibility
[Kafka, rs.rating.*.response,
rs.booking.eligibility.request] ^5d0bc727

Legend ^5d0fae75

Person: someone who uses the Customer Portal ^5d1395c3

Part of the Customer Portal: [Software System], [Microservice],
[Edge service], [Platform service] ^5d177d11

Outside the Customer Portal: [Software System], [Partner system] ^5d1b645f

Boundary of a system; dashed: a group of microservices ^5d1f4bad

A Partner system is the subsystem of the other team in the squad.
The Kafka broker is not drawn. An arrow labelled [Kafka, <topic>] is a message on that topic.
One arrow per direction sums up the messages and calls between two elements; * stands for
the topics listed by name on the backend container diagram (T27).
Text in [brackets] gives the protocol and the format.
When we draw an arrow connects to a group, the 'from' container has a relationship to ALL inner group elements.
When we draw an arrow connects a group to an element, ALL elements in the group has a relationship the connected element.
A microservice that runs several instances is drawn as that many stacked boxes; its description gives the same count. ^5d213f54

%%
## Drawing
```json
{
	"type": "excalidraw",
	"version": 2,
	"source": "https://github.com/zsviczian/obsidian-excalidraw-plugin",
	"elements": [
		{
			"id": "5c11f3a7",
			"type": "text",
			"x": 0,
			"y": 0,
			"width": 935,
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
			"seed": 1168389,
			"version": 1,
			"versionNonce": 8713863,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "System Context Diagram: Customer Portal (Microservices)",
			"originalText": "System Context Diagram: Customer Portal (Microservices)",
			"rawText": "System Context Diagram: Customer Portal (Microservices)",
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
			"id": "5c13e74e",
			"type": "text",
			"x": 0,
			"y": 50,
			"width": 1132.2,
			"height": 37.5,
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
			"seed": 2205778,
			"version": 1,
			"versionNonce": 16450726,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Customer Portal, Team 18, Squad 9. The system with its frontend and the microservices of its backend, the people who use it, and the systems it talks to.\nDatabases, caches and every Kafka topic by name are on the backend container diagram (T27).",
			"originalText": "Customer Portal, Team 18, Squad 9. The system with its frontend and the microservices of its backend, the people who use it, and the systems it talks to.\nDatabases, caches and every Kafka topic by name are on the backend container diagram (T27).",
			"rawText": "Customer Portal, Team 18, Squad 9. The system with its frontend and the microservices of its backend, the people who use it, and the systems it talks to.\nDatabases, caches and every Kafka topic by name are on the backend container diagram (T27).",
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
			"id": "5c15daf5",
			"type": "rectangle",
			"x": 360,
			"y": 150,
			"width": 2660,
			"height": 1105,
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
			"seed": 3243167,
			"version": 1,
			"versionNonce": 24187589,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "a2",
			"r": 3020,
			"b": 1255
		},
		{
			"id": "5c17ce9c",
			"type": "text",
			"x": 376,
			"y": 1205,
			"width": 129,
			"height": 20,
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
			"seed": 4280556,
			"version": 1,
			"versionNonce": 31924452,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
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
			"id": "5c19c243",
			"type": "text",
			"x": 376,
			"y": 1225,
			"width": 112.19999999999999,
			"height": 16.25,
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
			"seed": 5317945,
			"version": 1,
			"versionNonce": 39661315,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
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
			"id": "5c1bb5ea",
			"type": "rectangle",
			"x": 960,
			"y": 200,
			"width": 2020,
			"height": 1010,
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
			"seed": 6355334,
			"version": 1,
			"versionNonce": 47398178,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "a5",
			"r": 2980,
			"b": 1210
		},
		{
			"id": "5c1da991",
			"type": "text",
			"x": 976,
			"y": 1160,
			"width": 60.199999999999996,
			"height": 20,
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
			"seed": 7392723,
			"version": 1,
			"versionNonce": 55135041,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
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
			"id": "5c1f9d38",
			"type": "text",
			"x": 976,
			"y": 1180,
			"width": 112.19999999999999,
			"height": 16.25,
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
			"seed": 8430112,
			"version": 1,
			"versionNonce": 62871904,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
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
			"id": "5c2190df",
			"type": "rectangle",
			"x": 1000,
			"y": 870,
			"width": 1940,
			"height": 280,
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
			"seed": 9467501,
			"version": 1,
			"versionNonce": 70608767,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "5cbbc168"
				},
				{
					"type": "arrow",
					"id": "5cc39004"
				}
			],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "a8",
			"r": 2940,
			"b": 1150
		},
		{
			"id": "5c238486",
			"type": "text",
			"x": 1016,
			"y": 1100,
			"width": 111.8,
			"height": 20,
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
			"seed": 10504890,
			"version": 1,
			"versionNonce": 78345630,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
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
			"id": "5c25782d",
			"type": "text",
			"x": 1016,
			"y": 1120,
			"width": 132,
			"height": 16.25,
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
			"seed": 11542279,
			"version": 1,
			"versionNonce": 86082493,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "[Microservice Group]",
			"originalText": "[Microservice Group]",
			"rawText": "[Microservice Group]",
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
			"id": "5c295f7b",
			"type": "ellipse",
			"x": 60,
			"y": 200,
			"width": 80,
			"height": 80,
			"angle": 0,
			"strokeColor": "#073B6F",
			"backgroundColor": "#08427B",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5c276bd40000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 12579668,
			"version": 1,
			"versionNonce": 93819356,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "aB"
		},
		{
			"id": "5c2d46c9",
			"type": "rectangle",
			"x": 0,
			"y": 270,
			"width": 200,
			"height": 140,
			"angle": 0,
			"strokeColor": "#073B6F",
			"backgroundColor": "#08427B",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5c276bd40000"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 13617057,
			"version": 1,
			"versionNonce": 101556219,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5c312e17"
				},
				{
					"type": "arrow",
					"id": "5cb00b7e"
				}
			],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "aC",
			"cx": 100,
			"cy": 340,
			"r": 200,
			"b": 410
		},
		{
			"id": "5c2f3a70",
			"type": "text",
			"x": 61.6,
			"y": 282,
			"width": 76.8,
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
				"5c276bd40000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 14654446,
			"version": 1,
			"versionNonce": 109293082,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Customer",
			"originalText": "Customer",
			"rawText": "Customer",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aD"
		},
		{
			"id": "5c312e17",
			"type": "text",
			"x": 14.200000000000003,
			"y": 275,
			"width": 171.6,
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
				"5c276bd40000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 15691835,
			"version": 1,
			"versionNonce": 117029945,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Person]\n\nSearches, books and pays\nfor rooms, writes reviews,\nbuys Premium.",
			"originalText": "\n\n\n[Person]\n\nSearches, books and pays\nfor rooms, writes reviews,\nbuys Premium.",
			"rawText": "\n\n\n[Person]\n\nSearches, books and pays\nfor rooms, writes reviews,\nbuys Premium.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "5c2d46c9",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aE"
		},
		{
			"id": "5c351565",
			"type": "ellipse",
			"x": 60,
			"y": 470,
			"width": 80,
			"height": 80,
			"angle": 0,
			"strokeColor": "#073B6F",
			"backgroundColor": "#08427B",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5c3321be0000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 16729224,
			"version": 1,
			"versionNonce": 124766808,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "aF"
		},
		{
			"id": "5c38fcb3",
			"type": "rectangle",
			"x": 0,
			"y": 540,
			"width": 200,
			"height": 140,
			"angle": 0,
			"strokeColor": "#073B6F",
			"backgroundColor": "#08427B",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5c3321be0000"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 17766613,
			"version": 1,
			"versionNonce": 132503671,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5c3ce401"
				},
				{
					"type": "arrow",
					"id": "5cb3f2cc"
				}
			],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "aG",
			"cx": 100,
			"cy": 610,
			"r": 200,
			"b": 680
		},
		{
			"id": "5c3af05a",
			"type": "text",
			"x": 76,
			"y": 552,
			"width": 48,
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
				"5c3321be0000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 18804002,
			"version": 1,
			"versionNonce": 140240534,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Admin",
			"originalText": "Admin",
			"rawText": "Admin",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aH"
		},
		{
			"id": "5c3ce401",
			"type": "text",
			"x": 14.200000000000003,
			"y": 545,
			"width": 171.6,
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
				"5c3321be0000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 19841391,
			"version": 1,
			"versionNonce": 147977397,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Person]\n\nAdmin staff who create and\nmanage regional events.",
			"originalText": "\n\n\n[Person]\n\nAdmin staff who create and\nmanage regional events.",
			"rawText": "\n\n\n[Person]\n\nAdmin staff who create and\nmanage regional events.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "5c38fcb3",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aI"
		},
		{
			"id": "5c40cb4f",
			"type": "rectangle",
			"x": 480,
			"y": 250,
			"width": 300,
			"height": 170,
			"angle": 0,
			"strokeColor": "#0B4884",
			"backgroundColor": "#1168BD",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5c3ed7a80000"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 20878780,
			"version": 1,
			"versionNonce": 155714260,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5c44b29d"
				},
				{
					"type": "arrow",
					"id": "5cb00b7e"
				},
				{
					"type": "arrow",
					"id": "5cb3f2cc"
				},
				{
					"type": "arrow",
					"id": "5cb7da1a"
				}
			],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "aJ",
			"cx": 630,
			"cy": 335,
			"r": 780,
			"b": 420
		},
		{
			"id": "5c42bef6",
			"type": "text",
			"x": 591.6,
			"y": 262,
			"width": 76.8,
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
				"5c3ed7a80000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 21916169,
			"version": 1,
			"versionNonce": 163451123,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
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
			"index": "aK"
		},
		{
			"id": "5c44b29d",
			"type": "text",
			"x": 501.3,
			"y": 255,
			"width": 257.4,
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
				"5c3ed7a80000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 22953558,
			"version": 1,
			"versionNonce": 171187986,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Software System]\n\nReact web app for customers and admins.\nCalls the backend only through the API\nGateway.",
			"originalText": "\n\n\n[Software System]\n\nReact web app for customers and admins.\nCalls the backend only through the API\nGateway.",
			"rawText": "\n\n\n[Software System]\n\nReact web app for customers and admins.\nCalls the backend only through the API\nGateway.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "5c40cb4f",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aL"
		},
		{
			"id": "5c4899eb",
			"type": "rectangle",
			"x": 1020,
			"y": 250,
			"width": 300,
			"height": 170,
			"angle": 0,
			"strokeColor": "#0B4884",
			"backgroundColor": "#1168BD",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5c46a6440000"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 23990947,
			"version": 1,
			"versionNonce": 178924849,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5c4c8139"
				},
				{
					"type": "arrow",
					"id": "5cb7da1a"
				},
				{
					"type": "arrow",
					"id": "5cbbc168"
				},
				{
					"type": "arrow",
					"id": "5cbfa8b6"
				}
			],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "aM",
			"cx": 1170,
			"cy": 335,
			"r": 1320,
			"b": 420
		},
		{
			"id": "5c4a8d92",
			"type": "text",
			"x": 1117.2,
			"y": 262,
			"width": 105.6,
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
				"5c46a6440000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 25028336,
			"version": 1,
			"versionNonce": 186661712,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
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
			"index": "aN"
		},
		{
			"id": "5c4c8139",
			"type": "text",
			"x": 1034.7,
			"y": 255,
			"width": 270.59999999999997,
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
				"5c46a6440000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 26065725,
			"version": 1,
			"versionNonce": 194398575,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Edge service]\n\nSpring Cloud Gateway. Single entry:\nroutes to healthy instances, rate limits,\nfirst token check, circuit breaker for\nlogin.",
			"originalText": "\n\n\n[Edge service]\n\nSpring Cloud Gateway. Single entry:\nroutes to healthy instances, rate limits,\nfirst token check, circuit breaker for\nlogin.",
			"rawText": "\n\n\n[Edge service]\n\nSpring Cloud Gateway. Single entry:\nroutes to healthy instances, rate limits,\nfirst token check, circuit breaker for\nlogin.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "5c4899eb",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aO"
		},
		{
			"id": "5c506887",
			"type": "rectangle",
			"x": 1480,
			"y": 250,
			"width": 300,
			"height": 170,
			"angle": 0,
			"strokeColor": "#0B4884",
			"backgroundColor": "#1168BD",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5c4e74e00000"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 27103114,
			"version": 1,
			"versionNonce": 202135438,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5c544fd5"
				},
				{
					"type": "arrow",
					"id": "5cbfa8b6"
				},
				{
					"type": "arrow",
					"id": "5cc39004"
				}
			],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "aP",
			"cx": 1630,
			"cy": 335,
			"r": 1780,
			"b": 420
		},
		{
			"id": "5c525c2e",
			"type": "text",
			"x": 1548.4,
			"y": 262,
			"width": 163.2,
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
				"5c4e74e00000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 28140503,
			"version": 1,
			"versionNonce": 209872301,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Service Discovery",
			"originalText": "Service Discovery",
			"rawText": "Service Discovery",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aQ"
		},
		{
			"id": "5c544fd5",
			"type": "text",
			"x": 1498,
			"y": 255,
			"width": 264,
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
				"5c4e74e00000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 29177892,
			"version": 1,
			"versionNonce": 217609164,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Platform service]\n\nEureka. Where each microservice instance\nruns. Registration needs credentials.",
			"originalText": "\n\n\n[Platform service]\n\nEureka. Where each microservice instance\nruns. Registration needs credentials.",
			"rawText": "\n\n\n[Platform service]\n\nEureka. Where each microservice instance\nruns. Registration needs credentials.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "5c506887",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aR"
		},
		{
			"id": "5c583723",
			"type": "rectangle",
			"x": 1030,
			"y": 910,
			"width": 290,
			"height": 170,
			"angle": 0,
			"strokeColor": "#0B4884",
			"backgroundColor": "#1168BD",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5c56437c0000"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 30215281,
			"version": 1,
			"versionNonce": 225346027,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "aS"
		},
		{
			"id": "5c5a2aca",
			"type": "rectangle",
			"x": 1020,
			"y": 900,
			"width": 290,
			"height": 170,
			"angle": 0,
			"strokeColor": "#0B4884",
			"backgroundColor": "#1168BD",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5c56437c0000"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 31252670,
			"version": 1,
			"versionNonce": 233082890,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5c5e1218"
				},
				{
					"type": "arrow",
					"id": "5ce6b1c2"
				}
			],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "aT",
			"cx": 1165,
			"cy": 985,
			"r": 1310,
			"b": 1070
		},
		{
			"id": "5c5c1e71",
			"type": "text",
			"x": 1069,
			"y": 912,
			"width": 192,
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
				"5c56437c0000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 32290059,
			"version": 1,
			"versionNonce": 240819753,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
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
			"index": "aU"
		},
		{
			"id": "5c5e1218",
			"type": "text",
			"x": 1033,
			"y": 905,
			"width": 264,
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
				"5c56437c0000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 33327448,
			"version": 1,
			"versionNonce": 248556616,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Microservice]\n\nRegistration, local and Google login,\ntokens and profiles; accounts sharded by\ncountry. Runs 2 instances registered\nwith Service Discovery.",
			"originalText": "\n\n\n[Microservice]\n\nRegistration, local and Google login,\ntokens and profiles; accounts sharded by\ncountry. Runs 2 instances registered\nwith Service Discovery.",
			"rawText": "\n\n\n[Microservice]\n\nRegistration, local and Google login,\ntokens and profiles; accounts sharded by\ncountry. Runs 2 instances registered\nwith Service Discovery.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "5c5a2aca",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aV"
		},
		{
			"id": "5c61f966",
			"type": "rectangle",
			"x": 1340,
			"y": 900,
			"width": 290,
			"height": 170,
			"angle": 0,
			"strokeColor": "#0B4884",
			"backgroundColor": "#1168BD",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5c6005bf0000"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 34364837,
			"version": 1,
			"versionNonce": 256293479,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5c65e0b4"
				},
				{
					"type": "arrow",
					"id": "5cea9910"
				}
			],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "aW",
			"cx": 1485,
			"cy": 985,
			"r": 1630,
			"b": 1070
		},
		{
			"id": "5c63ed0d",
			"type": "text",
			"x": 1389,
			"y": 912,
			"width": 192,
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
				"5c6005bf0000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 35402226,
			"version": 1,
			"versionNonce": 264030342,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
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
			"index": "aX"
		},
		{
			"id": "5c65e0b4",
			"type": "text",
			"x": 1356.3,
			"y": 905,
			"width": 257.4,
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
				"5c6005bf0000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 36439615,
			"version": 1,
			"versionNonce": 271767205,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Microservice]\n\nEmails, real-time in-app notifications,\nand an inbox for offline customers.",
			"originalText": "\n\n\n[Microservice]\n\nEmails, real-time in-app notifications,\nand an inbox for offline customers.",
			"rawText": "\n\n\n[Microservice]\n\nEmails, real-time in-app notifications,\nand an inbox for offline customers.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "5c61f966",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aY"
		},
		{
			"id": "5c69c802",
			"type": "rectangle",
			"x": 1660,
			"y": 900,
			"width": 290,
			"height": 170,
			"angle": 0,
			"strokeColor": "#0B4884",
			"backgroundColor": "#1168BD",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5c67d45b0000"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 37477004,
			"version": 1,
			"versionNonce": 279504068,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5c6daf50"
				},
				{
					"type": "arrow",
					"id": "5cc77752"
				},
				{
					"type": "arrow",
					"id": "5cee805e"
				},
				{
					"type": "arrow",
					"id": "5cf267ac"
				}
			],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "aZ",
			"cx": 1805,
			"cy": 985,
			"r": 1950,
			"b": 1070
		},
		{
			"id": "5c6bbba9",
			"type": "text",
			"x": 1733,
			"y": 912,
			"width": 144,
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
				"5c67d45b0000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 38514393,
			"version": 1,
			"versionNonce": 287240931,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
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
			"index": "aa"
		},
		{
			"id": "5c6daf50",
			"type": "text",
			"x": 1673,
			"y": 905,
			"width": 264,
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
				"5c67d45b0000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 39551782,
			"version": 1,
			"versionNonce": 294977794,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Microservice]\n\nPremium plan, regional events, and event\nfavorites sent to the Provider Portal.",
			"originalText": "\n\n\n[Microservice]\n\nPremium plan, regional events, and event\nfavorites sent to the Provider Portal.",
			"rawText": "\n\n\n[Microservice]\n\nPremium plan, regional events, and event\nfavorites sent to the Provider Portal.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "5c69c802",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ab"
		},
		{
			"id": "5c71969e",
			"type": "rectangle",
			"x": 1980,
			"y": 900,
			"width": 290,
			"height": 170,
			"angle": 0,
			"strokeColor": "#0B4884",
			"backgroundColor": "#1168BD",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5c6fa2f70000"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 40589171,
			"version": 1,
			"versionNonce": 302714657,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5c757dec"
				},
				{
					"type": "arrow",
					"id": "5ccb5ea0"
				},
				{
					"type": "arrow",
					"id": "5ccf45ee"
				},
				{
					"type": "arrow",
					"id": "5cd32d3c"
				},
				{
					"type": "arrow",
					"id": "5cf64efa"
				},
				{
					"type": "arrow",
					"id": "5cfa3648"
				}
			],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "ac",
			"cx": 2125,
			"cy": 985,
			"r": 2270,
			"b": 1070
		},
		{
			"id": "5c738a45",
			"type": "text",
			"x": 2062.6,
			"y": 912,
			"width": 124.8,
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
				"5c6fa2f70000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 41626560,
			"version": 1,
			"versionNonce": 310451520,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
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
			"index": "ad"
		},
		{
			"id": "5c757dec",
			"type": "text",
			"x": 1993,
			"y": 905,
			"width": 264,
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
				"5c6fa2f70000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 42663949,
			"version": 1,
			"versionNonce": 318188383,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Microservice]\n\nQuotes, escrow payment and the booking\nsaga, through the Provider Portal or the\nPMS.",
			"originalText": "\n\n\n[Microservice]\n\nQuotes, escrow payment and the booking\nsaga, through the Provider Portal or the\nPMS.",
			"rawText": "\n\n\n[Microservice]\n\nQuotes, escrow payment and the booking\nsaga, through the Provider Portal or the\nPMS.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "5c71969e",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ae"
		},
		{
			"id": "5c79653a",
			"type": "rectangle",
			"x": 2300,
			"y": 900,
			"width": 290,
			"height": 170,
			"angle": 0,
			"strokeColor": "#0B4884",
			"backgroundColor": "#1168BD",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5c7771930000"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 43701338,
			"version": 1,
			"versionNonce": 325925246,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5c7d4c88"
				},
				{
					"type": "arrow",
					"id": "5cd7148a"
				},
				{
					"type": "arrow",
					"id": "5cdafbd8"
				},
				{
					"type": "arrow",
					"id": "5cfe1d96"
				},
				{
					"type": "arrow",
					"id": "5d0204e4"
				}
			],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "af",
			"cx": 2445,
			"cy": 985,
			"r": 2590,
			"b": 1070
		},
		{
			"id": "5c7b58e1",
			"type": "text",
			"x": 2377.8,
			"y": 912,
			"width": 134.4,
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
				"5c7771930000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 44738727,
			"version": 1,
			"versionNonce": 333662109,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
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
			"index": "ag"
		},
		{
			"id": "5c7d4c88",
			"type": "text",
			"x": 2313,
			"y": 905,
			"width": 264,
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
				"5c7771930000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 45776116,
			"version": 1,
			"versionNonce": 341398972,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Microservice]\n\nRoom search through the Provider Portal,\nor the PMS for the partner squad's\ncities.",
			"originalText": "\n\n\n[Microservice]\n\nRoom search through the Provider Portal,\nor the PMS for the partner squad's\ncities.",
			"rawText": "\n\n\n[Microservice]\n\nRoom search through the Provider Portal,\nor the PMS for the partner squad's\ncities.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "5c79653a",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ah"
		},
		{
			"id": "5c8133d6",
			"type": "rectangle",
			"x": 2630,
			"y": 910,
			"width": 290,
			"height": 170,
			"angle": 0,
			"strokeColor": "#0B4884",
			"backgroundColor": "#1168BD",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5c7f402f0000"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 46813505,
			"version": 1,
			"versionNonce": 349135835,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "ai"
		},
		{
			"id": "5c83277d",
			"type": "rectangle",
			"x": 2620,
			"y": 900,
			"width": 290,
			"height": 170,
			"angle": 0,
			"strokeColor": "#0B4884",
			"backgroundColor": "#1168BD",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5c7f402f0000"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 47850894,
			"version": 1,
			"versionNonce": 356872698,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5c870ecb"
				},
				{
					"type": "arrow",
					"id": "5cdee326"
				},
				{
					"type": "arrow",
					"id": "5ce2ca74"
				},
				{
					"type": "arrow",
					"id": "5d05ec32"
				},
				{
					"type": "arrow",
					"id": "5d09d380"
				}
			],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "aj",
			"cx": 2765,
			"cy": 985,
			"r": 2910,
			"b": 1070
		},
		{
			"id": "5c851b24",
			"type": "text",
			"x": 2678.6,
			"y": 912,
			"width": 172.79999999999998,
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
				"5c7f402f0000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 48888283,
			"version": 1,
			"versionNonce": 364609561,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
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
			"index": "ak"
		},
		{
			"id": "5c870ecb",
			"type": "text",
			"x": 2633,
			"y": 905,
			"width": 264,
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
				"5c7f402f0000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 49925672,
			"version": 1,
			"versionNonce": 372346424,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Microservice]\n\nReviews and rating statistics, sharded\nby provider. Runs 2 instances registered\nwith Service Discovery.",
			"originalText": "\n\n\n[Microservice]\n\nReviews and rating statistics, sharded\nby provider. Runs 2 instances registered\nwith Service Discovery.",
			"rawText": "\n\n\n[Microservice]\n\nReviews and rating statistics, sharded\nby provider. Runs 2 instances registered\nwith Service Discovery.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "5c83277d",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "al"
		},
		{
			"id": "5c8af619",
			"type": "rectangle",
			"x": 3450,
			"y": 400,
			"width": 300,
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
				"5c8902720000"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 50963061,
			"version": 1,
			"versionNonce": 380083287,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5c8edd67"
				},
				{
					"type": "arrow",
					"id": "5cc77752"
				},
				{
					"type": "arrow",
					"id": "5ccb5ea0"
				}
			],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "am",
			"cx": 3600,
			"cy": 475,
			"r": 3750,
			"b": 550
		},
		{
			"id": "5c8ce9c0",
			"type": "text",
			"x": 3571.2,
			"y": 412,
			"width": 57.599999999999994,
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
				"5c8902720000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 52000450,
			"version": 1,
			"versionNonce": 387820150,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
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
			"index": "an"
		},
		{
			"id": "5c8edd67",
			"type": "text",
			"x": 3474.6,
			"y": 405,
			"width": 250.79999999999998,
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
				"5c8902720000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 53037839,
			"version": 1,
			"versionNonce": 395557013,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Software System]\n\nSandbox payments. The platform account\nholds booking money in escrow.",
			"originalText": "\n\n\n[Software System]\n\nSandbox payments. The platform account\nholds booking money in escrow.",
			"rawText": "\n\n\n[Software System]\n\nSandbox payments. The platform account\nholds booking money in escrow.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "5c8af619",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ao"
		},
		{
			"id": "5c92c4b5",
			"type": "rectangle",
			"x": 3450,
			"y": 570,
			"width": 300,
			"height": 290,
			"angle": 0,
			"strokeColor": "#8A8A8A",
			"backgroundColor": "#999999",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5c90d10e0000"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 54075228,
			"version": 1,
			"versionNonce": 403293876,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5c96ac03"
				},
				{
					"type": "arrow",
					"id": "5ccf45ee"
				},
				{
					"type": "arrow",
					"id": "5cd32d3c"
				},
				{
					"type": "arrow",
					"id": "5cd7148a"
				},
				{
					"type": "arrow",
					"id": "5cdafbd8"
				},
				{
					"type": "arrow",
					"id": "5cdee326"
				},
				{
					"type": "arrow",
					"id": "5ce2ca74"
				}
			],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "ap",
			"cx": 3600,
			"cy": 715,
			"r": 3750,
			"b": 860
		},
		{
			"id": "5c94b85c",
			"type": "text",
			"x": 3475.2,
			"y": 582,
			"width": 249.6,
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
				"5c90d10e0000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 55112617,
			"version": 1,
			"versionNonce": 411030739,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Property Management System",
			"originalText": "Property Management System",
			"rawText": "Property Management System",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aq"
		},
		{
			"id": "5c96ac03",
			"type": "text",
			"x": 3471.3,
			"y": 575,
			"width": 257.4,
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
				"5c90d10e0000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 56150006,
			"version": 1,
			"versionNonce": 418767602,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Software System]\n\nThe PMS, shared by Squad 9 and Squad 10\non Machine 5. Keeps a copy of shared\nrooms and ratings.",
			"originalText": "\n\n\n[Software System]\n\nThe PMS, shared by Squad 9 and Squad 10\non Machine 5. Keeps a copy of shared\nrooms and ratings.",
			"rawText": "\n\n\n[Software System]\n\nThe PMS, shared by Squad 9 and Squad 10\non Machine 5. Keeps a copy of shared\nrooms and ratings.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "5c92c4b5",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ar"
		},
		{
			"id": "5c9a9351",
			"type": "rectangle",
			"x": 1020,
			"y": 1430,
			"width": 290,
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
				"5c989faa0000"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 57187395,
			"version": 1,
			"versionNonce": 426504465,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5c9e7a9f"
				},
				{
					"type": "arrow",
					"id": "5ce6b1c2"
				}
			],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "as",
			"cx": 1165,
			"cy": 1505,
			"r": 1310,
			"b": 1580
		},
		{
			"id": "5c9c86f8",
			"type": "text",
			"x": 1093,
			"y": 1442,
			"width": 144,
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
				"5c989faa0000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 58224784,
			"version": 1,
			"versionNonce": 434241328,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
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
			"index": "at"
		},
		{
			"id": "5c9e7a9f",
			"type": "text",
			"x": 1036.3,
			"y": 1435,
			"width": 257.4,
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
				"5c989faa0000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 59262173,
			"version": 1,
			"versionNonce": 441978191,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Software System]\n\nGoogle sign-in (OpenID Connect) for SSO\nregistration and login.",
			"originalText": "\n\n\n[Software System]\n\nGoogle sign-in (OpenID Connect) for SSO\nregistration and login.",
			"rawText": "\n\n\n[Software System]\n\nGoogle sign-in (OpenID Connect) for SSO\nregistration and login.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "5c9a9351",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "au"
		},
		{
			"id": "5ca261ed",
			"type": "rectangle",
			"x": 1340,
			"y": 1430,
			"width": 290,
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
				"5ca06e460000"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 60299562,
			"version": 1,
			"versionNonce": 449715054,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5ca6493b"
				},
				{
					"type": "arrow",
					"id": "5cea9910"
				}
			],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "av",
			"cx": 1485,
			"cy": 1505,
			"r": 1630,
			"b": 1580
		},
		{
			"id": "5ca45594",
			"type": "text",
			"x": 1417.8,
			"y": 1442,
			"width": 134.4,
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
				"5ca06e460000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 61336951,
			"version": 1,
			"versionNonce": 457451917,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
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
			"index": "aw"
		},
		{
			"id": "5ca6493b",
			"type": "text",
			"x": 1372.8,
			"y": 1435,
			"width": 224.39999999999998,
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
				"5ca06e460000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 62374340,
			"version": 1,
			"versionNonce": 465188780,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Software System]\n\nSMTP relay that delivers emails to\ncustomers.",
			"originalText": "\n\n\n[Software System]\n\nSMTP relay that delivers emails to\ncustomers.",
			"rawText": "\n\n\n[Software System]\n\nSMTP relay that delivers emails to\ncustomers.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "5ca261ed",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ax"
		},
		{
			"id": "5caa3089",
			"type": "rectangle",
			"x": 1660,
			"y": 1430,
			"width": 1260,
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
				"5ca83ce20000"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 63411729,
			"version": 1,
			"versionNonce": 472925643,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5cae17d7"
				},
				{
					"type": "arrow",
					"id": "5cee805e"
				},
				{
					"type": "arrow",
					"id": "5cf267ac"
				},
				{
					"type": "arrow",
					"id": "5cf64efa"
				},
				{
					"type": "arrow",
					"id": "5cfa3648"
				},
				{
					"type": "arrow",
					"id": "5cfe1d96"
				},
				{
					"type": "arrow",
					"id": "5d0204e4"
				},
				{
					"type": "arrow",
					"id": "5d05ec32"
				},
				{
					"type": "arrow",
					"id": "5d09d380"
				}
			],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "ay",
			"cx": 2290,
			"cy": 1505,
			"r": 2920,
			"b": 1580
		},
		{
			"id": "5cac2430",
			"type": "text",
			"x": 2218,
			"y": 1442,
			"width": 144,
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
				"5ca83ce20000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 64449118,
			"version": 1,
			"versionNonce": 480662506,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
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
			"index": "az"
		},
		{
			"id": "5cae17d7",
			"type": "text",
			"x": 1936.9,
			"y": 1435,
			"width": 706.1999999999999,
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
				"5ca83ce20000"
			],
			"frameId": null,
			"roundness": null,
			"seed": 65486507,
			"version": 1,
			"versionNonce": 488399369,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Partner system]\n\nSubsystem of Team 17: providers, rooms, quotes, bookings, booking outcomes and room suggestions for events.",
			"originalText": "\n\n\n[Partner system]\n\nSubsystem of Team 17: providers, rooms, quotes, bookings, booking outcomes and room suggestions for events.",
			"rawText": "\n\n\n[Partner system]\n\nSubsystem of Team 17: providers, rooms, quotes, bookings, booking outcomes and room suggestions for events.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "5caa3089",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b10"
		},
		{
			"id": "5cb00b7e",
			"type": "arrow",
			"x": 200,
			"y": 335,
			"width": 280,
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
			"seed": 66523896,
			"version": 1,
			"versionNonce": 496136232,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					140,
					0
				],
				[
					280,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5c2d46c9",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5c40cb4f",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b11"
		},
		{
			"id": "5cb1ff25",
			"type": "text",
			"x": 368,
			"y": 285,
			"width": 97.6,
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
			"seed": 67561285,
			"version": 1,
			"versionNonce": 503873095,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Searches, books,\npays and reviews\n[HTTPS]",
			"originalText": "Searches, books,\npays and reviews\n[HTTPS]",
			"rawText": "Searches, books,\npays and reviews\n[HTTPS]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b12"
		},
		{
			"id": "5cb3f2cc",
			"type": "arrow",
			"x": 200,
			"y": 605,
			"width": 430,
			"height": 185,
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
			"seed": 68598674,
			"version": 1,
			"versionNonce": 511609958,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					430,
					0
				],
				[
					430,
					-185
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5c38fcb3",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5c40cb4f",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b13"
		},
		{
			"id": "5cb5e673",
			"type": "text",
			"x": 368,
			"y": 612,
			"width": 213.5,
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
			"seed": 69636063,
			"version": 1,
			"versionNonce": 519346821,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Creates and manages regional events\n[HTTPS]",
			"originalText": "Creates and manages regional events\n[HTTPS]",
			"rawText": "Creates and manages regional events\n[HTTPS]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b14"
		},
		{
			"id": "5cb7da1a",
			"type": "arrow",
			"x": 780,
			"y": 335,
			"width": 240,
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
			"seed": 70673452,
			"version": 1,
			"versionNonce": 527083684,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					120,
					0
				],
				[
					240,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5c40cb4f",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5c4899eb",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b15"
		},
		{
			"id": "5cb9cdc1",
			"type": "text",
			"x": 788,
			"y": 345,
			"width": 140.29999999999998,
			"height": 60,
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
			"seed": 71710841,
			"version": 1,
			"versionNonce": 534820547,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Makes API calls and\nopens notifications\n[REST over HTTPS, JSON;\nWebSocket, JSON]",
			"originalText": "Makes API calls and\nopens notifications\n[REST over HTTPS, JSON;\nWebSocket, JSON]",
			"rawText": "Makes API calls and\nopens notifications\n[REST over HTTPS, JSON;\nWebSocket, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b16"
		},
		{
			"id": "5cbbc168",
			"type": "arrow",
			"x": 1170,
			"y": 420,
			"width": 0,
			"height": 450,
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
			"seed": 72748230,
			"version": 1,
			"versionNonce": 542557410,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					225
				],
				[
					0,
					450
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5c4899eb",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5c2190df",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b17"
		},
		{
			"id": "5cbdb50f",
			"type": "text",
			"x": 1180,
			"y": 620,
			"width": 146.39999999999998,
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
			"seed": 73785619,
			"version": 1,
			"versionNonce": 550294273,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Routes /api/<service>/**\n[REST, JSON]",
			"originalText": "Routes /api/<service>/**\n[REST, JSON]",
			"rawText": "Routes /api/<service>/**\n[REST, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b18"
		},
		{
			"id": "5cbfa8b6",
			"type": "arrow",
			"x": 1320,
			"y": 300,
			"width": 160,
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
			"seed": 74823008,
			"version": 1,
			"versionNonce": 558031136,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					80,
					0
				],
				[
					160,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5c4899eb",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5c506887",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b19"
		},
		{
			"id": "5cc19c5d",
			"type": "text",
			"x": 1328,
			"y": 262,
			"width": 134.2,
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
			"seed": 75860397,
			"version": 1,
			"versionNonce": 565767999,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Looks up healthy\ninstances [REST, JSON]",
			"originalText": "Looks up healthy\ninstances [REST, JSON]",
			"rawText": "Looks up healthy\ninstances [REST, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1A"
		},
		{
			"id": "5cc39004",
			"type": "arrow",
			"x": 1580,
			"y": 870,
			"width": 0,
			"height": 450,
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
			"seed": 76897786,
			"version": 1,
			"versionNonce": 573504862,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					-225
				],
				[
					0,
					-450
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5c2190df",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5c506887",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1B"
		},
		{
			"id": "5cc583ab",
			"type": "text",
			"x": 1441.9,
			"y": 600,
			"width": 128.1,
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
			"seed": 77935175,
			"version": 1,
			"versionNonce": 581241725,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Registers on start-up\nand sends heartbeats\n[REST, JSON]",
			"originalText": "Registers on start-up\nand sends heartbeats\n[REST, JSON]",
			"rawText": "Registers on start-up\nand sends heartbeats\n[REST, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "right",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1C"
		},
		{
			"id": "5cc77752",
			"type": "arrow",
			"x": 1915,
			"y": 900,
			"width": 1535,
			"height": 450,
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
			"seed": 78972564,
			"version": 1,
			"versionNonce": 588978588,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					-450
				],
				[
					1535,
					-450
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5c69c802",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5c8af619",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1D"
		},
		{
			"id": "5cc96af9",
			"type": "text",
			"x": 3035,
			"y": 418,
			"width": 225.7,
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
			"seed": 80009953,
			"version": 1,
			"versionNonce": 596715451,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Creates and captures Premium payments\n[REST over HTTPS, JSON]",
			"originalText": "Creates and captures Premium payments\n[REST over HTTPS, JSON]",
			"rawText": "Creates and captures Premium payments\n[REST over HTTPS, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1E"
		},
		{
			"id": "5ccb5ea0",
			"type": "arrow",
			"x": 2030,
			"y": 900,
			"width": 1420,
			"height": 400,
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
			"seed": 81047342,
			"version": 1,
			"versionNonce": 604452314,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					-400
				],
				[
					1420,
					-400
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5c71969e",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5c8af619",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1F"
		},
		{
			"id": "5ccd5247",
			"type": "text",
			"x": 3035,
			"y": 468,
			"width": 298.9,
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
			"seed": 82084731,
			"version": 1,
			"versionNonce": 612189177,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Authorizes, captures and refunds booking payments\n[REST over HTTPS, JSON]",
			"originalText": "Authorizes, captures and refunds booking payments\n[REST over HTTPS, JSON]",
			"rawText": "Authorizes, captures and refunds booking payments\n[REST over HTTPS, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1G"
		},
		{
			"id": "5ccf45ee",
			"type": "arrow",
			"x": 2130,
			"y": 900,
			"width": 1320,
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
			"seed": 83122120,
			"version": 1,
			"versionNonce": 619926040,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					-290
				],
				[
					1320,
					-290
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5c71969e",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5c92c4b5",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1H"
		},
		{
			"id": "5cd13995",
			"type": "text",
			"x": 3035,
			"y": 578,
			"width": 256.2,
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
			"seed": 84159509,
			"version": 1,
			"versionNonce": 627662903,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Requests partner-squad quotes and bookings\n[Kafka, pms.booking.*.request]",
			"originalText": "Requests partner-squad quotes and bookings\n[Kafka, pms.booking.*.request]",
			"rawText": "Requests partner-squad quotes and bookings\n[Kafka, pms.booking.*.request]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1I"
		},
		{
			"id": "5cd32d3c",
			"type": "arrow",
			"x": 3450,
			"y": 655,
			"width": 1220,
			"height": 245,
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
			"seed": 85196898,
			"version": 1,
			"versionNonce": 635399766,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					-1220,
					0
				],
				[
					-1220,
					245
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5c92c4b5",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5c71969e",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1J"
		},
		{
			"id": "5cd520e3",
			"type": "text",
			"x": 3035,
			"y": 623,
			"width": 317.2,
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
			"seed": 86234287,
			"version": 1,
			"versionNonce": 643136629,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Returns quotes and booking results, sends outcomes\n[Kafka, pms.booking.*.response, pms.booking.outcome]",
			"originalText": "Returns quotes and booking results, sends outcomes\n[Kafka, pms.booking.*.response, pms.booking.outcome]",
			"rawText": "Returns quotes and booking results, sends outcomes\n[Kafka, pms.booking.*.response, pms.booking.outcome]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1K"
		},
		{
			"id": "5cd7148a",
			"type": "arrow",
			"x": 2380,
			"y": 900,
			"width": 1070,
			"height": 200,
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
			"seed": 87271676,
			"version": 1,
			"versionNonce": 650873492,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					-200
				],
				[
					1070,
					-200
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5c79653a",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5c92c4b5",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1L"
		},
		{
			"id": "5cd90831",
			"type": "text",
			"x": 3035,
			"y": 668,
			"width": 256.2,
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
			"seed": 88309065,
			"version": 1,
			"versionNonce": 658610355,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Searches partner-squad providers and rooms\n[Kafka, pms.search.*.request]",
			"originalText": "Searches partner-squad providers and rooms\n[Kafka, pms.search.*.request]",
			"rawText": "Searches partner-squad providers and rooms\n[Kafka, pms.search.*.request]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1M"
		},
		{
			"id": "5cdafbd8",
			"type": "arrow",
			"x": 3450,
			"y": 745,
			"width": 950,
			"height": 155,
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
			"seed": 89346454,
			"version": 1,
			"versionNonce": 666347218,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					-950,
					0
				],
				[
					-950,
					155
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5c92c4b5",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5c79653a",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1N"
		},
		{
			"id": "5cdcef7f",
			"type": "text",
			"x": 3035,
			"y": 713,
			"width": 183,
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
			"seed": 90383843,
			"version": 1,
			"versionNonce": 674084081,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Returns search results\n[Kafka, pms.search.*.response]",
			"originalText": "Returns search results\n[Kafka, pms.search.*.response]",
			"rawText": "Returns search results\n[Kafka, pms.search.*.response]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1O"
		},
		{
			"id": "5cdee326",
			"type": "arrow",
			"x": 3450,
			"y": 790,
			"width": 750,
			"height": 110,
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
			"seed": 91421232,
			"version": 1,
			"versionNonce": 681820944,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					-750,
					0
				],
				[
					-750,
					110
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5c92c4b5",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5c83277d",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1P"
		},
		{
			"id": "5ce0d6cd",
			"type": "text",
			"x": 3035,
			"y": 758,
			"width": 292.79999999999995,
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
			"seed": 92458621,
			"version": 1,
			"versionNonce": 689557807,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Requests ratings and reviews of shared providers\n[Kafka, pms.rating.*.request]",
			"originalText": "Requests ratings and reviews of shared providers\n[Kafka, pms.rating.*.request]",
			"rawText": "Requests ratings and reviews of shared providers\n[Kafka, pms.rating.*.request]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1Q"
		},
		{
			"id": "5ce2ca74",
			"type": "arrow",
			"x": 2820,
			"y": 900,
			"width": 630,
			"height": 65,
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
			"seed": 93496010,
			"version": 1,
			"versionNonce": 697294670,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					-65
				],
				[
					630,
					-65
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5c83277d",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5c92c4b5",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1R"
		},
		{
			"id": "5ce4be1b",
			"type": "text",
			"x": 3035,
			"y": 803,
			"width": 183,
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
			"seed": 94533399,
			"version": 1,
			"versionNonce": 705031533,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Returns ratings and reviews\n[Kafka, pms.rating.*.response]",
			"originalText": "Returns ratings and reviews\n[Kafka, pms.rating.*.response]",
			"rawText": "Returns ratings and reviews\n[Kafka, pms.rating.*.response]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1S"
		},
		{
			"id": "5ce6b1c2",
			"type": "arrow",
			"x": 1165,
			"y": 1070,
			"width": 0,
			"height": 360,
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
			"seed": 95570788,
			"version": 1,
			"versionNonce": 712768396,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					180
				],
				[
					0,
					360
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5c5a2aca",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5c9a9351",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1T"
		},
		{
			"id": "5ce8a569",
			"type": "text",
			"x": 1173,
			"y": 1265,
			"width": 164.7,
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
			"seed": 96608177,
			"version": 1,
			"versionNonce": 720505259,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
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
			"index": "b1U"
		},
		{
			"id": "5cea9910",
			"type": "arrow",
			"x": 1485,
			"y": 1070,
			"width": 0,
			"height": 360,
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
			"seed": 97645566,
			"version": 1,
			"versionNonce": 728242122,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					180
				],
				[
					0,
					360
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5c61f966",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5ca261ed",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1V"
		},
		{
			"id": "5cec8cb7",
			"type": "text",
			"x": 1493,
			"y": 1345,
			"width": 73.19999999999999,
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
			"seed": 98682955,
			"version": 1,
			"versionNonce": 735978985,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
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
			"index": "b1W"
		},
		{
			"id": "5cee805e",
			"type": "arrow",
			"x": 1700,
			"y": 1070,
			"width": 0,
			"height": 360,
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
			"seed": 99720344,
			"version": 1,
			"versionNonce": 743715848,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					180
				],
				[
					0,
					360
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5c69c802",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5caa3089",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1X"
		},
		{
			"id": "5cf07405",
			"type": "text",
			"x": 1551.7,
			"y": 1265,
			"width": 140.29999999999998,
			"height": 60,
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
			"seed": 100757733,
			"version": 1,
			"versionNonce": 751452711,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Sends event favorites\nand gets cities [Kafka,\nrs.event.favorite;\nREST over HTTPS, JSON]",
			"originalText": "Sends event favorites\nand gets cities [Kafka,\nrs.event.favorite;\nREST over HTTPS, JSON]",
			"rawText": "Sends event favorites\nand gets cities [Kafka,\nrs.event.favorite;\nREST over HTTPS, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "right",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1Y"
		},
		{
			"id": "5cf267ac",
			"type": "arrow",
			"x": 1830,
			"y": 1430,
			"width": 0,
			"height": 360,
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
			"seed": 101795122,
			"version": 1,
			"versionNonce": 759189574,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					-180
				],
				[
					0,
					-360
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5caa3089",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5c69c802",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1Z"
		},
		{
			"id": "5cf45b53",
			"type": "text",
			"x": 1838,
			"y": 1345,
			"width": 134.2,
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
			"seed": 102832511,
			"version": 1,
			"versionNonce": 766926437,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Publishes event\nsuggestions [Kafka,\nrs.event.notification]",
			"originalText": "Publishes event\nsuggestions [Kafka,\nrs.event.notification]",
			"rawText": "Publishes event\nsuggestions [Kafka,\nrs.event.notification]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1a"
		},
		{
			"id": "5cf64efa",
			"type": "arrow",
			"x": 2020,
			"y": 1070,
			"width": 0,
			"height": 360,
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
			"seed": 103869900,
			"version": 1,
			"versionNonce": 774663300,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					180
				],
				[
					0,
					360
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5c71969e",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5caa3089",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1b"
		},
		{
			"id": "5cf842a1",
			"type": "text",
			"x": 1859.5,
			"y": 1265,
			"width": 152.5,
			"height": 75,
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
			"seed": 104907289,
			"version": 1,
			"versionNonce": 782400163,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Requests quotes, bookings\nand cancellations, reads\nbooking status [Kafka,\nrs.booking.*.request;\nREST over HTTPS, JSON]",
			"originalText": "Requests quotes, bookings\nand cancellations, reads\nbooking status [Kafka,\nrs.booking.*.request;\nREST over HTTPS, JSON]",
			"rawText": "Requests quotes, bookings\nand cancellations, reads\nbooking status [Kafka,\nrs.booking.*.request;\nREST over HTTPS, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "right",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1c"
		},
		{
			"id": "5cfa3648",
			"type": "arrow",
			"x": 2150,
			"y": 1430,
			"width": 0,
			"height": 360,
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
			"seed": 105944678,
			"version": 1,
			"versionNonce": 790137026,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					-180
				],
				[
					0,
					-360
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5caa3089",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5c71969e",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1d"
		},
		{
			"id": "5cfc29ef",
			"type": "text",
			"x": 2158,
			"y": 1345,
			"width": 183,
			"height": 60,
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
			"seed": 106982067,
			"version": 1,
			"versionNonce": 797873889,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Returns quotes and\nresults, sends outcomes\n[Kafka, rs.booking.*.response,\nrs.booking.outcome]",
			"originalText": "Returns quotes and\nresults, sends outcomes\n[Kafka, rs.booking.*.response,\nrs.booking.outcome]",
			"rawText": "Returns quotes and\nresults, sends outcomes\n[Kafka, rs.booking.*.response,\nrs.booking.outcome]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1e"
		},
		{
			"id": "5cfe1d96",
			"type": "arrow",
			"x": 2340,
			"y": 1070,
			"width": 0,
			"height": 360,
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
			"seed": 108019456,
			"version": 1,
			"versionNonce": 805610752,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					180
				],
				[
					0,
					360
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5c79653a",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5caa3089",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1f"
		},
		{
			"id": "5d00113d",
			"type": "text",
			"x": 2173.4,
			"y": 1265,
			"width": 158.6,
			"height": 60,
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
			"seed": 109056845,
			"version": 1,
			"versionNonce": 813347615,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Searches providers and\nrooms, gets cities [Kafka,\nrs.search.*.request;\nREST over HTTPS, JSON]",
			"originalText": "Searches providers and\nrooms, gets cities [Kafka,\nrs.search.*.request;\nREST over HTTPS, JSON]",
			"rawText": "Searches providers and\nrooms, gets cities [Kafka,\nrs.search.*.request;\nREST over HTTPS, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "right",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1g"
		},
		{
			"id": "5d0204e4",
			"type": "arrow",
			"x": 2470,
			"y": 1430,
			"width": 0,
			"height": 360,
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
			"seed": 110094234,
			"version": 1,
			"versionNonce": 821084478,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					-180
				],
				[
					0,
					-360
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5caa3089",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5c79653a",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1h"
		},
		{
			"id": "5d03f88b",
			"type": "text",
			"x": 2478,
			"y": 1345,
			"width": 134.2,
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
			"seed": 111131623,
			"version": 1,
			"versionNonce": 828821341,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Returns search results\n[Kafka,\nrs.search.*.response]",
			"originalText": "Returns search results\n[Kafka,\nrs.search.*.response]",
			"rawText": "Returns search results\n[Kafka,\nrs.search.*.response]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1i"
		},
		{
			"id": "5d05ec32",
			"type": "arrow",
			"x": 2660,
			"y": 1430,
			"width": 0,
			"height": 360,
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
			"seed": 112169012,
			"version": 1,
			"versionNonce": 836558204,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					-180
				],
				[
					0,
					-360
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5caa3089",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5c83277d",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1j"
		},
		{
			"id": "5d07dfd9",
			"type": "text",
			"x": 2456.8,
			"y": 1265,
			"width": 195.2,
			"height": 75,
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
			"seed": 113206401,
			"version": 1,
			"versionNonce": 844295067,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Requests ratings and\nreviews, returns review\neligibility [Kafka,\nrs.rating.*.request,\nrs.booking.eligibility.response]",
			"originalText": "Requests ratings and\nreviews, returns review\neligibility [Kafka,\nrs.rating.*.request,\nrs.booking.eligibility.response]",
			"rawText": "Requests ratings and\nreviews, returns review\neligibility [Kafka,\nrs.rating.*.request,\nrs.booking.eligibility.response]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "right",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1k"
		},
		{
			"id": "5d09d380",
			"type": "arrow",
			"x": 2790,
			"y": 1070,
			"width": 0,
			"height": 360,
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
			"seed": 114243790,
			"version": 1,
			"versionNonce": 852031930,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					180
				],
				[
					0,
					360
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "5c83277d",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "5caa3089",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1l"
		},
		{
			"id": "5d0bc727",
			"type": "text",
			"x": 2798,
			"y": 1345,
			"width": 189.1,
			"height": 60,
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
			"seed": 115281179,
			"version": 1,
			"versionNonce": 859768793,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Returns ratings and reviews,\nasks for review eligibility\n[Kafka, rs.rating.*.response,\nrs.booking.eligibility.request]",
			"originalText": "Returns ratings and reviews,\nasks for review eligibility\n[Kafka, rs.rating.*.response,\nrs.booking.eligibility.request]",
			"rawText": "Returns ratings and reviews,\nasks for review eligibility\n[Kafka, rs.rating.*.response,\nrs.booking.eligibility.request]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1m"
		},
		{
			"id": "5d0dbace",
			"type": "rectangle",
			"x": 0,
			"y": 1300,
			"width": 940,
			"height": 350,
			"angle": 0,
			"strokeColor": "#666666",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 116318568,
			"version": 1,
			"versionNonce": 867505656,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "b1n"
		},
		{
			"id": "5d0fae75",
			"type": "text",
			"x": 20,
			"y": 1316,
			"width": 57.599999999999994,
			"height": 22.5,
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
			"seed": 117355957,
			"version": 1,
			"versionNonce": 875242519,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Legend",
			"originalText": "Legend",
			"rawText": "Legend",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1o"
		},
		{
			"id": "5d11a21c",
			"type": "rectangle",
			"x": 20,
			"y": 1352,
			"width": 40,
			"height": 24,
			"angle": 0,
			"strokeColor": "#073B6F",
			"backgroundColor": "#08427B",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 118393346,
			"version": 1,
			"versionNonce": 882979382,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "b1p"
		},
		{
			"id": "5d1395c3",
			"type": "text",
			"x": 72,
			"y": 1355,
			"width": 290.4,
			"height": 16.25,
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
			"seed": 119430735,
			"version": 1,
			"versionNonce": 890716245,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Person: someone who uses the Customer Portal",
			"originalText": "Person: someone who uses the Customer Portal",
			"rawText": "Person: someone who uses the Customer Portal",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1q"
		},
		{
			"id": "5d15896a",
			"type": "rectangle",
			"x": 20,
			"y": 1386,
			"width": 40,
			"height": 24,
			"angle": 0,
			"strokeColor": "#0B4884",
			"backgroundColor": "#1168BD",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 120468124,
			"version": 1,
			"versionNonce": 898453108,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "b1r"
		},
		{
			"id": "5d177d11",
			"type": "text",
			"x": 72,
			"y": 1389,
			"width": 415.79999999999995,
			"height": 32.5,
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
			"seed": 121505513,
			"version": 1,
			"versionNonce": 906189971,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Part of the Customer Portal: [Software System], [Microservice],\n[Edge service], [Platform service]",
			"originalText": "Part of the Customer Portal: [Software System], [Microservice],\n[Edge service], [Platform service]",
			"rawText": "Part of the Customer Portal: [Software System], [Microservice],\n[Edge service], [Platform service]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1s"
		},
		{
			"id": "5d1970b8",
			"type": "rectangle",
			"x": 20,
			"y": 1430,
			"width": 40,
			"height": 24,
			"angle": 0,
			"strokeColor": "#8A8A8A",
			"backgroundColor": "#999999",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 122542902,
			"version": 1,
			"versionNonce": 913926834,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "b1t"
		},
		{
			"id": "5d1b645f",
			"type": "text",
			"x": 72,
			"y": 1433,
			"width": 422.4,
			"height": 16.25,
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
			"seed": 123580291,
			"version": 1,
			"versionNonce": 921663697,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Outside the Customer Portal: [Software System], [Partner system]",
			"originalText": "Outside the Customer Portal: [Software System], [Partner system]",
			"rawText": "Outside the Customer Portal: [Software System], [Partner system]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1u"
		},
		{
			"id": "5d1d5806",
			"type": "rectangle",
			"x": 20,
			"y": 1464,
			"width": 40,
			"height": 24,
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
			"seed": 124617680,
			"version": 1,
			"versionNonce": 929400560,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"index": "b1v"
		},
		{
			"id": "5d1f4bad",
			"type": "text",
			"x": 72,
			"y": 1467,
			"width": 356.4,
			"height": 16.25,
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
			"seed": 125655069,
			"version": 1,
			"versionNonce": 937137423,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "Boundary of a system; dashed: a group of microservices",
			"originalText": "Boundary of a system; dashed: a group of microservices",
			"rawText": "Boundary of a system; dashed: a group of microservices",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1w"
		},
		{
			"id": "5d213f54",
			"type": "text",
			"x": 20,
			"y": 1504,
			"width": 738.0999999999999,
			"height": 120,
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
			"seed": 126692458,
			"version": 1,
			"versionNonce": 944874286,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795700000000,
			"link": null,
			"locked": false,
			"text": "A Partner system is the subsystem of the other team in the squad.\nThe Kafka broker is not drawn. An arrow labelled [Kafka, <topic>] is a message on that topic.\nOne arrow per direction sums up the messages and calls between two elements; * stands for\nthe topics listed by name on the backend container diagram (T27).\nText in [brackets] gives the protocol and the format.\nWhen we draw an arrow connects to a group, the 'from' container has a relationship to ALL inner group elements.\nWhen we draw an arrow connects a group to an element, ALL elements in the group has a relationship the connected element.\nA microservice that runs several instances is drawn as that many stacked boxes; its description gives the same count.",
			"originalText": "A Partner system is the subsystem of the other team in the squad.\nThe Kafka broker is not drawn. An arrow labelled [Kafka, <topic>] is a message on that topic.\nOne arrow per direction sums up the messages and calls between two elements; * stands for\nthe topics listed by name on the backend container diagram (T27).\nText in [brackets] gives the protocol and the format.\nWhen we draw an arrow connects to a group, the 'from' container has a relationship to ALL inner group elements.\nWhen we draw an arrow connects a group to an element, ALL elements in the group has a relationship the connected element.\nA microservice that runs several instances is drawn as that many stacked boxes; its description gives the same count.",
			"rawText": "A Partner system is the subsystem of the other team in the squad.\nThe Kafka broker is not drawn. An arrow labelled [Kafka, <topic>] is a message on that topic.\nOne arrow per direction sums up the messages and calls between two elements; * stands for\nthe topics listed by name on the backend container diagram (T27).\nText in [brackets] gives the protocol and the format.\nWhen we draw an arrow connects to a group, the 'from' container has a relationship to ALL inner group elements.\nWhen we draw an arrow connects a group to an element, ALL elements in the group has a relationship the connected element.\nA microservice that runs several instances is drawn as that many stacked boxes; its description gives the same count.",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1x"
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