---

excalidraw-plugin: parsed
excalidraw-autoexport: svg
tags: [c4, excalidraw, component, backend, premium-service, pps]
aliases: [Premium Service Component Diagram, T11]

---
==⚠  Switch to EXCALIDRAW VIEW in the MORE OPTIONS menu of this document. ⚠== You can decompress Drawing data with the command palette: 'Decompress current Excalidraw file'. For more info check in plugin settings under 'Saving'


# Excalidraw Data

## Text Elements
Component Diagram: Premium Service (Microservices) ^GzQNjthV

Customer Portal, Team 18. Internal components of premium-service and selected dependencies. ^UwuWHcyt

Backend
[Software System] ^5tHAX96b

Premium Service
[Container] ^AEZporTA

Internal API
[Component Group] ^ku5QB4fM

service/
[Component Group] ^DDjnYo2u

partner/
[Component Group] ^En5m5Ii4

External API
[Component Group] ^7c476397

Token Revocation Store ^33BL9WU1

[Container: Redis] ^nClEnil7

Dedicated store of revoked tokens,
checked on every signed-in request. ^NAwpn4nY

API Gateway ^MfcEQ0q3

[Container: Spring Cloud Gateway] ^aMKZnJzL

Single entry: routes requests to healthy instances and
answers 503 when none is available, rate limits, first
token check, circuit breaker for login. ^Jg7pmzqZ

Order Service ^NtoH7MMD

[Container: Spring Boot] ^lXNwvd8R

Quotes and books rooms through the
Provider Portal or the PMS, pays them
into escrow and tracks booking
outcomes. ^NNxDYFkc

Notification Service ^196b3bd0

[Container: Spring Boot] ^51123984

Sends emails and real-time in-app notifications, and
keeps them in an inbox for customers who are offline. ^17ca3e01

Provider Portal ^tsOgM4gr

[Partner system] ^ZOMm7R69

Team 17 subsystem ^cjYw08iu

PayPal ^iJPQ0HIX

[Software System] ^50hsg4HM

Sandbox payment system ^o7czcqAN

Premium Database ^wxtZdp7l

[Container: PostgreSQL Database] ^PF6kzNc9

Stores memberships, purchases, regional events, favorites,
suggestions, supported-city copy, outbox_message and
processed_message ^yKqjV1NU

Premium Cache ^xNqMvt1a

[Container: Redis] ^J658553d

Published event list, 5 minutes. ^yigabLEm

Premium Security Filter ^4vHyuWp9

[Component: Spring Security] ^7GX9HnCE

Re-checks the JWE and token
revocation; reads the account ID and
role and enforces CUSTOMER or ADMIN
access ^yH98jzwi

Premium Dispatcher ^dBvv7IR6

[Component: Spring Boot] ^pHVjfgMe

Routes authenticated paths to the
relevant controller ^KCBe6xnT

Membership Controller ^zS7ktYtn

[Component: Spring Boot] ^SLk8wIxL

Handles membership status, Premium
purchase initiation and capture ^tBD4Ax8q

Event Controller ^g9m7JdN1

[Component: Spring Boot] ^kT3nHbin

Lists and reads events and adds or
removes customer favorites ^690jSZ1O

Event Admin Controller ^JWz22skr

[Component: Spring Boot] ^qz3syNUO

Lists, creates, edits, archives and
restores regional events ^S6Q64hfJ

Internal Interface ^LL4ht0vz

[Component: Java Interface] ^9p5F9RKM

Defines operations called by the
controllers ^EGR4SLwq

Internal DTOs ^sO0WFg8m

[Component: Java Record] ^VOeguQjm

Carries request and response data
for membership and event operations ^dnx9igaC

Membership Service ^9SFqKNA1

[Component: Spring Boot] ^7cJMZcxb

Handles Premium purchase,
activation and expiry ^OU3rSbn5

Event Service ^uBbjRIWd

[Component: Spring Boot] ^zY5anlOw

Handles regional events, favorites,
suggestions and supported-city data ^BaKrS7E2

Membership Repository ^oQwkMNxE

[Component: Spring Data JPA] ^qf25n2Nl

Queries and persists membership and
premium_purchase ^M9lozrjC

Event Repository ^iKzeU8z7

[Component: Spring Data JPA] ^buenVrz9

Queries and persists regional_event,
city_replica, event_favorite,
event_suggestion_replica and consumed
message IDs in processed_message ^YPHEPqrF

Outbox Repository ^c6KR0E4y

[Component: Spring Data JPA] ^j1fYPkW7

Persists outbound messages in
outbox_message ^QOgbPRNJ

Premium Model ^ZiaNrIZK

[Component: Spring Boot] ^KbEHXG28

Defines object representation for
Premium Service domain data ^uQY6nSDy

Expiry Job ^rkV6EsGS

[Component: Spring Scheduling] ^2sJHi0iQ

Triggers processing of
expired Premium
memberships daily ^zSgELeDt

PayPal Client ^xy0to2VM

[Component: Spring RestClient] ^e14iKkbV

Creates and captures
Premium payments through
PayPal Orders v2 ^UCtM0tEX

Outbox Relay ^lsLm73Nr

[Component: Spring Kafka] ^f3udWRxf

Publishes pending
transactional-outbox messages to
Kafka ^lxNuarie

Partner Interface ^JIbuF293

[Component: Java Interface] ^VSYHuEPG

Incoming operations called by
Suggestion Listener ^vJRF24ck

Suggestion Listener ^dZM8VbZq

[Component: Spring Kafka] ^cvhW2owS

Consumes event suggestions
from the Provider Portal on
rs.event.notification ^8nSXOU0Q

Partner DTO In ^DTsVlrcs

[Component: Java Record] ^6iqKgWKf

Represents EventSuggestion and
CityRef received from the
Provider Portal ^3XvHr3St

Partner DTO Out ^lw3X1E6o

[Component: Java Record] ^fMtKD91L

Represents EventFavorite sent to
the Provider Portal ^2DWZPvkZ

City Client ^VsBBYEUo

[Component: Spring Web] ^siq5A4w6

Retrieves supported cities from
the Provider Portal once every 24
hours ^hXHdamqK

Routes /api/premium/**
[REST, JSON] ^C3LqxnKW

Checks token revocation ^O8xswxT7

Forwards authenticated
requests ^BfbAik7H

Routes membership and
purchase operations ^ymIZozPY

Routes customer event
and favorite operations ^qtkBlL2a

Routes admin event
operations ^pCNzxtd1

Calls Internal API ^GFi2UDcq

Calls Internal API ^JqRVTaZG

Calls Internal API ^pzs9xnBF

Implements ^h9SU3VA7

Uses DTOs ^tzycB1iM

Implements ^8o7gTOYZ

Uses DTOs ^Chnc4cut

Checks active Premium ^pRrBxPG0

Checks/records consumed message IDs;
loads/saves event, city, favorite
and suggestion data ^uLjCyGCT

Loads and saves
memberships and
purchase attempts ^irIFI57p

Reads/Writes the
published event list ^8gAeootN

Uses the Model ^MMSylSeZ

Uses the Model ^JBLjFnhJ

Maps rows ^l5ITPZN8

Maps rows ^rJetjxWv

Reads/writes regional_event,
city_replica, event_favorite,
event_suggestion_replica
and processed_message ^rnQSqmQ3

Reads/writes membership
and premium_purchase ^aFWUiC8x

Reads/writes
outbox_message ^9MCkZTpt

Implements ^OhKnRFTe

Uses DTOs ^T19iIJUp

Uses DTOs ^4vRmZVeE

Calls the
interface ^Dg4yj3gN

Publishes event suggestions
[Kafka over SASL, rs.event.notification] ^3VVMFSwN

Refreshes the
supported-city list ^0D6rnYzH

Gets supported cities
[REST over HTTPS, JSON] ^JPG5zCqg

Saves favorite and
event-notification
request messages ^X0fwbukL

Saves membership-change and
expiry-notification request messages ^oYNl2cuK

Loads pending messages ^tAk6A1QW

Sends event favorites
[Kafka over SASL, rs.event.favorite] ^zZ0FFyVa

Reports membership changes
[Kafka over SASL, cp.membership.changed] ^rOEmbM8g

Creates and captures
Premium payments ^GA6kOhjR

Creates and captures
Premium payments
[REST over HTTPS, JSON] ^ntU3W6BX

Ends expired
plans ^f1Lcm7Np

Legend
Element types: Software System boundary, Container boundary, Container, Partner system, Software System, Component and Component Group.
Thin solid frames show boundaries; dashed frames show named groups such as service/, partner/ and Internal API.
Blue box: neighbouring Container (#438DD5); light blue box: Component (#85BBF0); grey box: Partner / external Software System (#999999).
In-process arrows omit protocols; database and cache arrows state purpose only; REST and Kafka arrows show their protocol and topic or data format.
Neighboring containers, partner systems and external systems are abstract; no internals are shown.
A Partner system is the subsystem of the other team in the squad.
The Kafka broker is not drawn. An arrow labelled [Kafka over SASL, <topic>] is a message on that topic; every subsystem connects to the broker with its own SASL/SCRAM user.
When we draw an arrow connects to a group, the 'from' container has a relationship to ALL inner group elements.
When we draw an arrow connects a group to an element, ALL elements in the group has a relationship the connected element.
Scope: every container and system that talks to Premium Service directly on the backend container diagram (T27). Service Discovery is not drawn; every service registers with it on T27. ^vLG5YTeL

Requests event and expiry notifications
[Kafka over SASL, cp.notification.requested] ^cc402df5

%%
## Drawing
```json
{
	"type": "excalidraw",
	"version": 2,
	"source": "https://github.com/zsviczian/obsidian-excalidraw-plugin/releases/tag/2.29.4",
	"elements": [
		{
			"id": "GzQNjthV",
			"type": "text",
			"x": 20,
			"y": 20,
			"width": 733.5205078125,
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
			"seed": 452105006,
			"version": 2,
			"versionNonce": 1997047747,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaaa",
			"text": "Component Diagram: Premium Service (Microservices)",
			"originalText": "Component Diagram: Premium Service (Microservices)",
			"rawText": "Component Diagram: Premium Service (Microservices)",
			"fontSize": 30,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "UwuWHcyt",
			"type": "text",
			"x": 20,
			"y": 65,
			"width": 598.41796875,
			"height": 17.5,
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
			"seed": 438170720,
			"version": 2,
			"versionNonce": 51432410,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaab",
			"text": "Customer Portal, Team 18. Internal components of premium-service and selected dependencies.",
			"originalText": "Customer Portal, Team 18. Internal components of premium-service and selected dependencies.",
			"rawText": "Customer Portal, Team 18. Internal components of premium-service and selected dependencies.",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "1d66a79e2a7b",
			"type": "rectangle",
			"x": 360,
			"y": 115,
			"width": 2500,
			"height": 1745,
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
			"seed": 385464244,
			"version": 2,
			"versionNonce": 1849415344,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaac",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "5tHAX96b",
			"type": "text",
			"x": 376,
			"y": 1816,
			"width": 113.5927734375,
			"height": 35,
			"angle": 0,
			"strokeColor": "#444444",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 200945102,
			"version": 2,
			"versionNonce": 953483672,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaad",
			"text": "Backend\n[Software System]",
			"originalText": "Backend\n[Software System]",
			"rawText": "Backend\n[Software System]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "f97ac716cba8",
			"type": "rectangle",
			"x": 400,
			"y": 345,
			"width": 2070,
			"height": 1310,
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
			"seed": 1167122668,
			"version": 2,
			"versionNonce": 1398021874,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaae",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "AEZporTA",
			"type": "text",
			"x": 416,
			"y": 1611,
			"width": 106.5791015625,
			"height": 35,
			"angle": 0,
			"strokeColor": "#444444",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 9131603,
			"version": 2,
			"versionNonce": 1739602272,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaaf",
			"text": "Premium Service\n[Container]",
			"originalText": "Premium Service\n[Container]",
			"rawText": "Premium Service\n[Container]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "fdb4bdf073d6",
			"type": "rectangle",
			"x": 520,
			"y": 755,
			"width": 1280,
			"height": 175,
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
			"seed": 1733361809,
			"version": 2,
			"versionNonce": 193338169,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "3ceab3b8cd76",
					"type": "arrow"
				},
				{
					"id": "81dc5702bf57",
					"type": "arrow"
				},
				{
					"id": "56397de3dc71",
					"type": "arrow"
				},
				{
					"id": "9c96897d730f",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaag",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "ku5QB4fM",
			"type": "text",
			"x": 536,
			"y": 886,
			"width": 122.9580078125,
			"height": 35,
			"angle": 0,
			"strokeColor": "#444444",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1044240457,
			"version": 2,
			"versionNonce": 1651276302,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaah",
			"text": "Internal API\n[Component Group]",
			"originalText": "Internal API\n[Component Group]",
			"rawText": "Internal API\n[Component Group]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "d5a2d7d19822",
			"type": "rectangle",
			"x": 730,
			"y": 975,
			"width": 980,
			"height": 445,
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
			"seed": 1386504160,
			"version": 2,
			"versionNonce": 1992551459,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaai",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "DDjnYo2u",
			"type": "text",
			"x": 746,
			"y": 1376,
			"width": 122.9580078125,
			"height": 35,
			"angle": 0,
			"strokeColor": "#444444",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 31619197,
			"version": 2,
			"versionNonce": 1568840668,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaaj",
			"text": "service/\n[Component Group]",
			"originalText": "service/\n[Component Group]",
			"rawText": "service/\n[Component Group]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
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
			"seed": 900000,
			"version": 1,
			"versionNonce": 900001,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1796000000000,
			"link": null,
			"locked": false,
			"id": "6b3c37251939",
			"type": "rectangle",
			"x": 1775,
			"y": 960,
			"width": 680,
			"height": 615
		},
		{
			"id": "feed3a39f8db",
			"type": "rectangle",
			"x": 1790,
			"y": 975,
			"width": 650,
			"height": 550,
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
			"seed": 189223660,
			"version": 2,
			"versionNonce": 1199257950,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaak",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "En5m5Ii4",
			"type": "text",
			"x": 1806,
			"y": 1481,
			"width": 122.9580078125,
			"height": 35,
			"angle": 0,
			"strokeColor": "#444444",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 576166561,
			"version": 2,
			"versionNonce": 1829257308,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaal",
			"text": "partner/\n[Component Group]",
			"originalText": "partner/\n[Component Group]",
			"rawText": "partner/\n[Component Group]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"angle": 0,
			"strokeColor": "#444444",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 900002,
			"version": 1,
			"versionNonce": 900003,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1796000000000,
			"link": null,
			"locked": false,
			"id": "7c476397",
			"type": "text",
			"x": 1791,
			"y": 1531,
			"width": 122.948,
			"height": 35,
			"text": "External API\n[Component Group]",
			"originalText": "External API\n[Component Group]",
			"rawText": "External API\n[Component Group]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true
		},
		{
			"id": "552b72e0d5e6",
			"type": "rectangle",
			"x": 20,
			"y": 160,
			"width": 290,
			"height": 115,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"e5177e17010f"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 294437384,
			"version": 2,
			"versionNonce": 1721342898,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "4df5685fc807",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaam",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "33BL9WU1",
			"type": "text",
			"x": 69.4453125,
			"y": 172,
			"width": 191.109375,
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
				"e5177e17010f"
			],
			"frameId": null,
			"roundness": null,
			"seed": 510925825,
			"version": 2,
			"versionNonce": 844775908,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaan",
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
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "nClEnil7",
			"type": "text",
			"x": 112.974609375,
			"y": 197,
			"width": 104.05078125,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"e5177e17010f"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1849850657,
			"version": 2,
			"versionNonce": 1197457422,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaao",
			"text": "[Container: Redis]",
			"originalText": "[Container: Redis]",
			"rawText": "[Container: Redis]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "NAwpn4nY",
			"type": "text",
			"x": 60.577880859375,
			"y": 219,
			"width": 208.84423828125,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"e5177e17010f"
			],
			"frameId": null,
			"roundness": null,
			"seed": 627940974,
			"version": 2,
			"versionNonce": 930756840,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaap",
			"text": "Dedicated store of revoked tokens,\nchecked on every signed-in request.",
			"originalText": "Dedicated store of revoked tokens,\nchecked on every signed-in request.",
			"rawText": "Dedicated store of revoked tokens,\nchecked on every signed-in request.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "c1b6f4af9a5d",
			"type": "rectangle",
			"x": 1050,
			"y": 160,
			"width": 420,
			"height": 115,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"d4bed6d006fd"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1754135876,
			"version": 2,
			"versionNonce": 473675522,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "dc54f5f0f0da",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaaq",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "MfcEQ0q3",
			"type": "text",
			"x": 1207.4765625,
			"y": 172,
			"width": 105.046875,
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
				"d4bed6d006fd"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1446313453,
			"version": 2,
			"versionNonce": 881449300,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaar",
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
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "aMKZnJzL",
			"type": "text",
			"x": 1159.557861328125,
			"y": 197,
			"width": 200.88427734375,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"d4bed6d006fd"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1513315282,
			"version": 2,
			"versionNonce": 765785004,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaas",
			"text": "[Container: Spring Cloud Gateway]",
			"originalText": "[Container: Spring Cloud Gateway]",
			"rawText": "[Container: Spring Cloud Gateway]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "Jg7pmzqZ",
			"type": "text",
			"x": 1105.35205078125,
			"y": 219,
			"width": 309.2958984375,
			"height": 48.75,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"d4bed6d006fd"
			],
			"frameId": null,
			"roundness": null,
			"seed": 97882527,
			"version": 2,
			"versionNonce": 661896388,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaat",
			"text": "Single entry: routes requests to healthy instances and\nanswers 503 when none is available, rate limits, first\ntoken check, circuit breaker for login.",
			"originalText": "Single entry: routes requests to healthy instances and\nanswers 503 when none is available, rate limits, first\ntoken check, circuit breaker for login.",
			"rawText": "Single entry: routes requests to healthy instances and\nanswers 503 when none is available, rate limits, first\ntoken check, circuit breaker for login.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "0d3a27360aa0",
			"type": "rectangle",
			"x": 2540,
			"y": 1540,
			"width": 290,
			"height": 135,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"d1b1b47361e1"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 250606988,
			"version": 2,
			"versionNonce": 394284871,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "d12b2b439733",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaau",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "NtoH7MMD",
			"type": "text",
			"x": 2629.48388671875,
			"y": 1552,
			"width": 111.0322265625,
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
				"d1b1b47361e1"
			],
			"frameId": null,
			"roundness": null,
			"seed": 241011788,
			"version": 2,
			"versionNonce": 635958482,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaav",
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
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "lXNwvd8R",
			"type": "text",
			"x": 2615.62646484375,
			"y": 1577,
			"width": 138.7470703125,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"d1b1b47361e1"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1040534562,
			"version": 2,
			"versionNonce": 1720437748,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaaw",
			"text": "[Container: Spring Boot]",
			"originalText": "[Container: Spring Boot]",
			"rawText": "[Container: Spring Boot]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "NNxDYFkc",
			"type": "text",
			"x": 2574.09375,
			"y": 1599,
			"width": 221.8125,
			"height": 65,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"d1b1b47361e1"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1178487286,
			"version": 2,
			"versionNonce": 87949744,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaax",
			"text": "Quotes and books rooms through the\nProvider Portal or the PMS, pays them\ninto escrow and tracks booking\noutcomes.",
			"originalText": "Quotes and books rooms through the\nProvider Portal or the PMS, pays them\ninto escrow and tracks booking\noutcomes.",
			"rawText": "Quotes and books rooms through the\nProvider Portal or the PMS, pays them\ninto escrow and tracks booking\noutcomes.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"7de8a4a82a53"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 900004,
			"version": 1,
			"versionNonce": 900005,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "bfffcf46c04b"
				}
			],
			"updated": 1796000000000,
			"link": null,
			"locked": false,
			"id": "5244719b41e2",
			"type": "rectangle",
			"x": 2010,
			"y": 1705,
			"width": 330,
			"height": 120
		},
		{
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"7de8a4a82a53"
			],
			"frameId": null,
			"roundness": null,
			"seed": 900006,
			"version": 1,
			"versionNonce": 900007,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1796000000000,
			"link": null,
			"locked": false,
			"id": "196b3bd0",
			"type": "text",
			"x": 2097.978,
			"y": 1717,
			"width": 154.044,
			"height": 22.5,
			"text": "Notification Service",
			"originalText": "Notification Service",
			"rawText": "Notification Service",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true
		},
		{
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"7de8a4a82a53"
			],
			"frameId": null,
			"roundness": null,
			"seed": 900008,
			"version": 1,
			"versionNonce": 900009,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1796000000000,
			"link": null,
			"locked": false,
			"id": "51123984",
			"type": "text",
			"x": 2105.632,
			"y": 1742,
			"width": 138.736,
			"height": 16.25,
			"text": "[Container: Spring Boot]",
			"originalText": "[Container: Spring Boot]",
			"rawText": "[Container: Spring Boot]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true
		},
		{
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"7de8a4a82a53"
			],
			"frameId": null,
			"roundness": null,
			"seed": 900010,
			"version": 1,
			"versionNonce": 900011,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1796000000000,
			"link": null,
			"locked": false,
			"id": "17ca3e01",
			"type": "text",
			"x": 2021.0995,
			"y": 1764,
			"width": 307.801,
			"height": 32.5,
			"text": "Sends emails and real-time in-app notifications, and\nkeeps them in an inbox for customers who are offline.",
			"originalText": "Sends emails and real-time in-app notifications, and\nkeeps them in an inbox for customers who are offline.",
			"rawText": "Sends emails and real-time in-app notifications, and\nkeeps them in an inbox for customers who are offline.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true
		},
		{
			"id": "31355a523875",
			"type": "rectangle",
			"x": 2960,
			"y": 1000,
			"width": 290,
			"height": 460,
			"angle": 0,
			"strokeColor": "#8A8A8A",
			"backgroundColor": "#999999",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"a5606675360e"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 561586252,
			"version": 2,
			"versionNonce": 1646512363,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "ddb1adb31402",
					"type": "arrow"
				},
				{
					"id": "dc3d1e71a0a7",
					"type": "arrow"
				},
				{
					"id": "bef24cc4e7ff",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaay",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "tsOgM4gr",
			"type": "text",
			"x": 3045.47607421875,
			"y": 1012,
			"width": 119.0478515625,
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
				"a5606675360e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 223624163,
			"version": 2,
			"versionNonce": 601033902,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaaz",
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
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "ZOMm7R69",
			"type": "text",
			"x": 3057.681396484375,
			"y": 1037,
			"width": 94.63720703125,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"a5606675360e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 159048183,
			"version": 2,
			"versionNonce": 465898547,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaba",
			"text": "[Partner system]",
			"originalText": "[Partner system]",
			"rawText": "[Partner system]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "cjYw08iu",
			"type": "text",
			"x": 3047.1982421875,
			"y": 1059,
			"width": 115.603515625,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"a5606675360e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1613853706,
			"version": 2,
			"versionNonce": 1433770881,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aabb",
			"text": "Team 17 subsystem",
			"originalText": "Team 17 subsystem",
			"rawText": "Team 17 subsystem",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "230357c7a981",
			"type": "rectangle",
			"x": 425,
			"y": 1935,
			"width": 260,
			"height": 110,
			"angle": 0,
			"strokeColor": "#8A8A8A",
			"backgroundColor": "#999999",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6b2fe3a42833"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 299079716,
			"version": 2,
			"versionNonce": 290355634,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "989c4089b8ed",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aabc",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "iJPQ0HIX",
			"type": "text",
			"x": 526.48388671875,
			"y": 1947,
			"width": 57.0322265625,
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
				"6b2fe3a42833"
			],
			"frameId": null,
			"roundness": null,
			"seed": 238976809,
			"version": 2,
			"versionNonce": 104848126,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aabd",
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
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "50hsg4HM",
			"type": "text",
			"x": 502.260498046875,
			"y": 1972,
			"width": 105.47900390625,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6b2fe3a42833"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1728629140,
			"version": 2,
			"versionNonce": 71183704,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aabe",
			"text": "[Software System]",
			"originalText": "[Software System]",
			"rawText": "[Software System]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "o7czcqAN",
			"type": "text",
			"x": 480.2119140625,
			"y": 1994,
			"width": 149.576171875,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6b2fe3a42833"
			],
			"frameId": null,
			"roundness": null,
			"seed": 168695940,
			"version": 2,
			"versionNonce": 927878343,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aabf",
			"text": "Sandbox payment system",
			"originalText": "Sandbox payment system",
			"rawText": "Sandbox payment system",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "a5e1c8aa2af3",
			"type": "ellipse",
			"x": 910,
			"y": 2034,
			"width": 480,
			"height": 26,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"31bc2e63731e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 382982314,
			"version": 2,
			"versionNonce": 815557777,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aabi",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "63800668f090",
			"type": "rectangle",
			"x": 910,
			"y": 1928,
			"width": 480,
			"height": 119,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"31bc2e63731e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1325549266,
			"version": 3,
			"versionNonce": 1175494121,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "1cd5836a3dc5",
					"type": "arrow"
				},
				{
					"id": "300c76f73e74",
					"type": "arrow"
				},
				{
					"id": "98d6b6a0a216",
					"type": "arrow"
				}
			],
			"updated": 1796053730970,
			"link": null,
			"locked": false,
			"index": "aabiG",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "2402fc404fc9",
			"type": "ellipse",
			"x": 910,
			"y": 1915,
			"width": 480,
			"height": 26,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"31bc2e63731e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1594199866,
			"version": 3,
			"versionNonce": 1463767335,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1796053730970,
			"link": null,
			"locked": false,
			"index": "aabiV",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "wxtZdp7l",
			"type": "text",
			"x": 1072.96826171875,
			"y": 1943,
			"width": 154.0634765625,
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
				"31bc2e63731e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1076924478,
			"version": 2,
			"versionNonce": 1366506642,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aabj",
			"text": "Premium Database",
			"originalText": "Premium Database",
			"rawText": "Premium Database",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "PF6kzNc9",
			"type": "text",
			"x": 1049.5546875,
			"y": 1968,
			"width": 200.890625,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"31bc2e63731e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1563177356,
			"version": 2,
			"versionNonce": 798031381,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aabk",
			"text": "[Container: PostgreSQL Database]",
			"originalText": "[Container: PostgreSQL Database]",
			"rawText": "[Container: PostgreSQL Database]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "yKqjV1NU",
			"type": "text",
			"x": 979.11474609375,
			"y": 1990,
			"width": 341.7705078125,
			"height": 48.75,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"31bc2e63731e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1189360980,
			"version": 2,
			"versionNonce": 686403851,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aabl",
			"text": "Stores memberships, purchases, regional events, favorites,\nsuggestions, supported-city copy, outbox_message and\nprocessed_message",
			"originalText": "Stores memberships, purchases, regional events, favorites,\nsuggestions, supported-city copy, outbox_message and\nprocessed_message",
			"rawText": "Stores memberships, purchases, regional events, favorites,\nsuggestions, supported-city copy, outbox_message and\nprocessed_message",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "8c887476cafe",
			"type": "rectangle",
			"x": 1480,
			"y": 1935,
			"width": 300,
			"height": 115,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"412abc156530"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 495066692,
			"version": 2,
			"versionNonce": 1847036919,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "bcfa68d3752e",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aabm",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "xNqMvt1a",
			"type": "text",
			"x": 1565.4794921875,
			"y": 1947,
			"width": 129.041015625,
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
				"412abc156530"
			],
			"frameId": null,
			"roundness": null,
			"seed": 724476182,
			"version": 2,
			"versionNonce": 770948256,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aabn",
			"text": "Premium Cache",
			"originalText": "Premium Cache",
			"rawText": "Premium Cache",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "J658553d",
			"type": "text",
			"x": 1577.974609375,
			"y": 1972,
			"width": 104.05078125,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"412abc156530"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1502896673,
			"version": 2,
			"versionNonce": 1363191067,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aabo",
			"text": "[Container: Redis]",
			"originalText": "[Container: Redis]",
			"rawText": "[Container: Redis]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "yigabLEm",
			"type": "text",
			"x": 1540.396484375,
			"y": 1994,
			"width": 179.20703125,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"412abc156530"
			],
			"frameId": null,
			"roundness": null,
			"seed": 232306672,
			"version": 2,
			"versionNonce": 1596048229,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aabp",
			"text": "Published event list, 5 minutes.",
			"originalText": "Published event list, 5 minutes.",
			"rawText": "Published event list, 5 minutes.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "c8b1abf3224f",
			"type": "rectangle",
			"x": 500,
			"y": 385,
			"width": 300,
			"height": 120,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#85BBF0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"fd24ba1176e4"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 919941798,
			"version": 2,
			"versionNonce": 406567982,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "dc54f5f0f0da",
					"type": "arrow"
				},
				{
					"id": "4df5685fc807",
					"type": "arrow"
				},
				{
					"id": "ef4e4eaaefa9",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aabq",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "4vHyuWp9",
			"type": "text",
			"x": 556.484375,
			"y": 397,
			"width": 187.03125,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"fd24ba1176e4"
			],
			"frameId": null,
			"roundness": null,
			"seed": 669167358,
			"version": 2,
			"versionNonce": 424304989,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aabr",
			"text": "Premium Security Filter",
			"originalText": "Premium Security Filter",
			"rawText": "Premium Security Filter",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "7GX9HnCE",
			"type": "text",
			"x": 565.096923828125,
			"y": 422,
			"width": 169.80615234375,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"fd24ba1176e4"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1459228265,
			"version": 2,
			"versionNonce": 1246025572,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aabs",
			"text": "[Component: Spring Security]",
			"originalText": "[Component: Spring Security]",
			"rawText": "[Component: Spring Security]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "yH98jzwi",
			"type": "text",
			"x": 530.55615234375,
			"y": 444,
			"width": 238.8876953125,
			"height": 65,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"fd24ba1176e4"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1418300879,
			"version": 2,
			"versionNonce": 1750649826,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aabt",
			"text": "Re-checks the JWE and token\nrevocation; reads the account ID and\nrole and enforces CUSTOMER or ADMIN\naccess",
			"originalText": "Re-checks the JWE and token\nrevocation; reads the account ID and\nrole and enforces CUSTOMER or ADMIN\naccess",
			"rawText": "Re-checks the JWE and token\nrevocation; reads the account ID and\nrole and enforces CUSTOMER or ADMIN\naccess",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "1ab8ce0181a8",
			"type": "rectangle",
			"x": 1065,
			"y": 385,
			"width": 280,
			"height": 120,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#85BBF0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"994e1b48b28c"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1074050834,
			"version": 2,
			"versionNonce": 1323148569,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "ef4e4eaaefa9",
					"type": "arrow"
				},
				{
					"id": "0c5c9ab44eeb",
					"type": "arrow"
				},
				{
					"id": "bf2eebfb61cc",
					"type": "arrow"
				},
				{
					"id": "a63c7d6381e3",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aabu",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "dBvv7IR6",
			"type": "text",
			"x": 1123.47705078125,
			"y": 397,
			"width": 163.0458984375,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"994e1b48b28c"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1080784473,
			"version": 2,
			"versionNonce": 881854757,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aabv",
			"text": "Premium Dispatcher",
			"originalText": "Premium Dispatcher",
			"rawText": "Premium Dispatcher",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "pHVjfgMe",
			"type": "text",
			"x": 1130.20556640625,
			"y": 422,
			"width": 149.5888671875,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"994e1b48b28c"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1794737223,
			"version": 2,
			"versionNonce": 839817038,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aabw",
			"text": "[Component: Spring Boot]",
			"originalText": "[Component: Spring Boot]",
			"rawText": "[Component: Spring Boot]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "KCBe6xnT",
			"type": "text",
			"x": 1107.7919921875,
			"y": 444,
			"width": 194.416015625,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"994e1b48b28c"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1615365892,
			"version": 2,
			"versionNonce": 1318764452,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aabx",
			"text": "Routes authenticated paths to the\nrelevant controller",
			"originalText": "Routes authenticated paths to the\nrelevant controller",
			"rawText": "Routes authenticated paths to the\nrelevant controller",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "0171b7f0ee28",
			"type": "rectangle",
			"x": 550,
			"y": 575,
			"width": 280,
			"height": 115,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#85BBF0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"fc9b92ebcc0c"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 191287865,
			"version": 2,
			"versionNonce": 1405915892,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "0c5c9ab44eeb",
					"type": "arrow"
				},
				{
					"id": "62765b2d672f",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaby",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "zS7ktYtn",
			"type": "text",
			"x": 598.96728515625,
			"y": 587,
			"width": 182.0654296875,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"fc9b92ebcc0c"
			],
			"frameId": null,
			"roundness": null,
			"seed": 428413792,
			"version": 2,
			"versionNonce": 1104694049,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aabz",
			"text": "Membership Controller",
			"originalText": "Membership Controller",
			"rawText": "Membership Controller",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "SLk8wIxL",
			"type": "text",
			"x": 615.20556640625,
			"y": 612,
			"width": 149.5888671875,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"fc9b92ebcc0c"
			],
			"frameId": null,
			"roundness": null,
			"seed": 127837042,
			"version": 2,
			"versionNonce": 1260593568,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaca",
			"text": "[Component: Spring Boot]",
			"originalText": "[Component: Spring Boot]",
			"rawText": "[Component: Spring Boot]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "tBD4Ax8q",
			"type": "text",
			"x": 579.820556640625,
			"y": 634,
			"width": 220.35888671875,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"fc9b92ebcc0c"
			],
			"frameId": null,
			"roundness": null,
			"seed": 215261314,
			"version": 2,
			"versionNonce": 1698954685,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aacb",
			"text": "Handles membership status, Premium\npurchase initiation and capture",
			"originalText": "Handles membership status, Premium\npurchase initiation and capture",
			"rawText": "Handles membership status, Premium\npurchase initiation and capture",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "bfdabbf7b34c",
			"type": "rectangle",
			"x": 1065,
			"y": 575,
			"width": 280,
			"height": 115,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#85BBF0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6cce92b0cd4b"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1822943603,
			"version": 2,
			"versionNonce": 1831781412,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "bf2eebfb61cc",
					"type": "arrow"
				},
				{
					"id": "696f610dde81",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aacc",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "g9m7JdN1",
			"type": "text",
			"x": 1140.470703125,
			"y": 587,
			"width": 129.05859375,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6cce92b0cd4b"
			],
			"frameId": null,
			"roundness": null,
			"seed": 82949195,
			"version": 2,
			"versionNonce": 1460813918,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aacd",
			"text": "Event Controller",
			"originalText": "Event Controller",
			"rawText": "Event Controller",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "kT3nHbin",
			"type": "text",
			"x": 1130.20556640625,
			"y": 612,
			"width": 149.5888671875,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6cce92b0cd4b"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1821649062,
			"version": 2,
			"versionNonce": 558263580,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aace",
			"text": "[Component: Spring Boot]",
			"originalText": "[Component: Spring Boot]",
			"rawText": "[Component: Spring Boot]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "690jSZ1O",
			"type": "text",
			"x": 1103.82470703125,
			"y": 634,
			"width": 202.3505859375,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6cce92b0cd4b"
			],
			"frameId": null,
			"roundness": null,
			"seed": 134468358,
			"version": 2,
			"versionNonce": 1410507943,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aacf",
			"text": "Lists and reads events and adds or\nremoves customer favorites",
			"originalText": "Lists and reads events and adds or\nremoves customer favorites",
			"rawText": "Lists and reads events and adds or\nremoves customer favorites",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "92fdff705f85",
			"type": "rectangle",
			"x": 1480,
			"y": 575,
			"width": 280,
			"height": 115,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#85BBF0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"55579b960747"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1029571526,
			"version": 2,
			"versionNonce": 1749456262,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "a63c7d6381e3",
					"type": "arrow"
				},
				{
					"id": "6ccaec54b9fa",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aacg",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "JWz22skr",
			"type": "text",
			"x": 1527.4599609375,
			"y": 587,
			"width": 185.080078125,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"55579b960747"
			],
			"frameId": null,
			"roundness": null,
			"seed": 805041343,
			"version": 2,
			"versionNonce": 1621856248,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aach",
			"text": "Event Admin Controller",
			"originalText": "Event Admin Controller",
			"rawText": "Event Admin Controller",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "qz3syNUO",
			"type": "text",
			"x": 1545.20556640625,
			"y": 612,
			"width": 149.5888671875,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"55579b960747"
			],
			"frameId": null,
			"roundness": null,
			"seed": 183423244,
			"version": 2,
			"versionNonce": 611862371,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaci",
			"text": "[Component: Spring Boot]",
			"originalText": "[Component: Spring Boot]",
			"rawText": "[Component: Spring Boot]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "S6Q64hfJ",
			"type": "text",
			"x": 1523.899658203125,
			"y": 634,
			"width": 192.20068359375,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"55579b960747"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1871006858,
			"version": 2,
			"versionNonce": 70894517,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aacj",
			"text": "Lists, creates, edits, archives and\nrestores regional events",
			"originalText": "Lists, creates, edits, archives and\nrestores regional events",
			"rawText": "Lists, creates, edits, archives and\nrestores regional events",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "9a91c50e469e",
			"type": "rectangle",
			"x": 760,
			"y": 775,
			"width": 280,
			"height": 105,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#85BBF0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"ae7e1717578f"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 852525872,
			"version": 2,
			"versionNonce": 1574555610,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "62765b2d672f",
					"type": "arrow"
				},
				{
					"id": "696f610dde81",
					"type": "arrow"
				},
				{
					"id": "6ccaec54b9fa",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aack",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "LL4ht0vz",
			"type": "text",
			"x": 832.46044921875,
			"y": 787,
			"width": 135.0791015625,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"ae7e1717578f"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1507060830,
			"version": 2,
			"versionNonce": 1148051933,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aacl",
			"text": "Internal Interface",
			"originalText": "Internal Interface",
			"rawText": "Internal Interface",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "9p5F9RKM",
			"type": "text",
			"x": 818.34375,
			"y": 812,
			"width": 163.3125,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"ae7e1717578f"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1923803516,
			"version": 2,
			"versionNonce": 1602890718,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aacm",
			"text": "[Component: Java Interface]",
			"originalText": "[Component: Java Interface]",
			"rawText": "[Component: Java Interface]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "EGR4SLwq",
			"type": "text",
			"x": 807.498779296875,
			"y": 834,
			"width": 185.00244140625,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"ae7e1717578f"
			],
			"frameId": null,
			"roundness": null,
			"seed": 512649012,
			"version": 2,
			"versionNonce": 256266170,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aacn",
			"text": "Defines operations called by the\ncontrollers",
			"originalText": "Defines operations called by the\ncontrollers",
			"rawText": "Defines operations called by the\ncontrollers",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "2c12a361e5c6",
			"type": "rectangle",
			"x": 1260,
			"y": 775,
			"width": 290,
			"height": 105,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#85BBF0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"d49adf7ffc41"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 185070569,
			"version": 2,
			"versionNonce": 1079793363,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaco",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "sO0WFg8m",
			"type": "text",
			"x": 1349.1455078125,
			"y": 787,
			"width": 111.708984375,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"d49adf7ffc41"
			],
			"frameId": null,
			"roundness": null,
			"seed": 834698892,
			"version": 2,
			"versionNonce": 256270862,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aacp",
			"text": "Internal DTOs",
			"originalText": "Internal DTOs",
			"rawText": "Internal DTOs",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "VOeguQjm",
			"type": "text",
			"x": 1327.682373046875,
			"y": 812,
			"width": 154.63525390625,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"d49adf7ffc41"
			],
			"frameId": null,
			"roundness": null,
			"seed": 813348259,
			"version": 2,
			"versionNonce": 1367536280,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aacq",
			"text": "[Component: Java Record]",
			"originalText": "[Component: Java Record]",
			"rawText": "[Component: Java Record]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "dnx9igaC",
			"type": "text",
			"x": 1297.327880859375,
			"y": 834,
			"width": 215.34423828125,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"d49adf7ffc41"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1988008689,
			"version": 2,
			"versionNonce": 1944096496,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aacr",
			"text": "Carries request and response data\nfor membership and event operations",
			"originalText": "Carries request and response data\nfor membership and event operations",
			"rawText": "Carries request and response data\nfor membership and event operations",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "f16859970e1f",
			"type": "rectangle",
			"x": 760,
			"y": 1005,
			"width": 280,
			"height": 110,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#85BBF0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"7a2eccac908d"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1507604772,
			"version": 2,
			"versionNonce": 1544657496,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "56397de3dc71",
					"type": "arrow"
				},
				{
					"id": "9c96897d730f",
					"type": "arrow"
				},
				{
					"id": "b6cc9b97cb96",
					"type": "arrow"
				},
				{
					"id": "c1817b3cd705",
					"type": "arrow"
				},
				{
					"id": "65a6a7685d2b",
					"type": "arrow"
				},
				{
					"id": "1a03c1381d57",
					"type": "arrow"
				},
				{
					"id": "7cd5c3a0b3f3",
					"type": "arrow"
				},
				{
					"id": "77febcf79f35",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aacs",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "9SFqKNA1",
			"type": "text",
			"x": 817.9716796875,
			"y": 1017,
			"width": 164.056640625,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"7a2eccac908d"
			],
			"frameId": null,
			"roundness": null,
			"seed": 697677269,
			"version": 2,
			"versionNonce": 105307617,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aact",
			"text": "Membership Service",
			"originalText": "Membership Service",
			"rawText": "Membership Service",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "7cJMZcxb",
			"type": "text",
			"x": 825.20556640625,
			"y": 1042,
			"width": 149.5888671875,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"7a2eccac908d"
			],
			"frameId": null,
			"roundness": null,
			"seed": 514019103,
			"version": 2,
			"versionNonce": 56240922,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aacu",
			"text": "[Component: Spring Boot]",
			"originalText": "[Component: Spring Boot]",
			"rawText": "[Component: Spring Boot]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "OU3rSbn5",
			"type": "text",
			"x": 817.991455078125,
			"y": 1064,
			"width": 164.01708984375,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"7a2eccac908d"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1428340221,
			"version": 2,
			"versionNonce": 1991777454,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aacv",
			"text": "Handles Premium purchase,\nactivation and expiry",
			"originalText": "Handles Premium purchase,\nactivation and expiry",
			"rawText": "Handles Premium purchase,\nactivation and expiry",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "d40a176652ab",
			"type": "rectangle",
			"x": 1260,
			"y": 1005,
			"width": 290,
			"height": 110,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#85BBF0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"f0f065d507df"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1091914092,
			"version": 2,
			"versionNonce": 102906066,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "3ceab3b8cd76",
					"type": "arrow"
				},
				{
					"id": "81dc5702bf57",
					"type": "arrow"
				},
				{
					"id": "b6cc9b97cb96",
					"type": "arrow"
				},
				{
					"id": "e9c5036467f3",
					"type": "arrow"
				},
				{
					"id": "bcfa68d3752e",
					"type": "arrow"
				},
				{
					"id": "5b28730f4dd8",
					"type": "arrow"
				},
				{
					"id": "ee7272510cb5",
					"type": "arrow"
				},
				{
					"id": "363b6eb06e14",
					"type": "arrow"
				},
				{
					"id": "c4903208de54",
					"type": "arrow"
				},
				{
					"id": "bc5ef9114070",
					"type": "arrow"
				},
				{
					"id": "2979b32836be",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aacw",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "uBbjRIWd",
			"type": "text",
			"x": 1349.47509765625,
			"y": 1017,
			"width": 111.0498046875,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"f0f065d507df"
			],
			"frameId": null,
			"roundness": null,
			"seed": 253420443,
			"version": 2,
			"versionNonce": 508284076,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aacx",
			"text": "Event Service",
			"originalText": "Event Service",
			"rawText": "Event Service",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "zY5anlOw",
			"type": "text",
			"x": 1330.20556640625,
			"y": 1042,
			"width": 149.5888671875,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"f0f065d507df"
			],
			"frameId": null,
			"roundness": null,
			"seed": 704922818,
			"version": 2,
			"versionNonce": 1067378384,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aacy",
			"text": "[Component: Spring Boot]",
			"originalText": "[Component: Spring Boot]",
			"rawText": "[Component: Spring Boot]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "BaKrS7E2",
			"type": "text",
			"x": 1300.571533203125,
			"y": 1064,
			"width": 208.85693359375,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"f0f065d507df"
			],
			"frameId": null,
			"roundness": null,
			"seed": 610328645,
			"version": 2,
			"versionNonce": 308830780,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aacz",
			"text": "Handles regional events, favorites,\nsuggestions and supported-city data",
			"originalText": "Handles regional events, favorites,\nsuggestions and supported-city data",
			"rawText": "Handles regional events, favorites,\nsuggestions and supported-city data",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "e7144e78e509",
			"type": "rectangle",
			"x": 760,
			"y": 1235,
			"width": 280,
			"height": 120,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#85BBF0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"c1131bf57f23"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1481676408,
			"version": 2,
			"versionNonce": 1183040333,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "c1817b3cd705",
					"type": "arrow"
				},
				{
					"id": "7d16b635bdd6",
					"type": "arrow"
				},
				{
					"id": "300c76f73e74",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aada",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "oQwkMNxE",
			"type": "text",
			"x": 804.9638671875,
			"y": 1247,
			"width": 190.072265625,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"c1131bf57f23"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1056696022,
			"version": 2,
			"versionNonce": 496911193,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aadb",
			"text": "Membership Repository",
			"originalText": "Membership Repository",
			"rawText": "Membership Repository",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "qf25n2Nl",
			"type": "text",
			"x": 811.6025390625,
			"y": 1272,
			"width": 176.794921875,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"c1131bf57f23"
			],
			"frameId": null,
			"roundness": null,
			"seed": 395158032,
			"version": 2,
			"versionNonce": 1231844205,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aadc",
			"text": "[Component: Spring Data JPA]",
			"originalText": "[Component: Spring Data JPA]",
			"rawText": "[Component: Spring Data JPA]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "M9lozrjC",
			"type": "text",
			"x": 790.169677734375,
			"y": 1294,
			"width": 219.66064453125,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"c1131bf57f23"
			],
			"frameId": null,
			"roundness": null,
			"seed": 185229038,
			"version": 2,
			"versionNonce": 1677182150,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aadd",
			"text": "Queries and persists membership and\npremium_purchase",
			"originalText": "Queries and persists membership and\npremium_purchase",
			"rawText": "Queries and persists membership and\npremium_purchase",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "32a4b2c21a43",
			"type": "rectangle",
			"x": 1095,
			"y": 1225,
			"width": 315,
			"height": 140,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#85BBF0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"c4d51b5c5f3e"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 949155312,
			"version": 2,
			"versionNonce": 913662684,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "e9c5036467f3",
					"type": "arrow"
				},
				{
					"id": "f1da799b46a6",
					"type": "arrow"
				},
				{
					"id": "1cd5836a3dc5",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aade",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "iKzeU8z7",
			"type": "text",
			"x": 1183.96728515625,
			"y": 1237,
			"width": 137.0654296875,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"c4d51b5c5f3e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 306008003,
			"version": 2,
			"versionNonce": 544139468,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aadf",
			"text": "Event Repository",
			"originalText": "Event Repository",
			"rawText": "Event Repository",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "buenVrz9",
			"type": "text",
			"x": 1164.1025390625,
			"y": 1262,
			"width": 176.794921875,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"c4d51b5c5f3e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 515131669,
			"version": 2,
			"versionNonce": 776833702,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aadg",
			"text": "[Component: Spring Data JPA]",
			"originalText": "[Component: Spring Data JPA]",
			"rawText": "[Component: Spring Data JPA]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "YPHEPqrF",
			"type": "text",
			"x": 1134.335205078125,
			"y": 1284,
			"width": 236.32958984375,
			"height": 65,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"c4d51b5c5f3e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 781867403,
			"version": 2,
			"versionNonce": 1563341486,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aadh",
			"text": "Queries and persists regional_event,\ncity_replica, event_favorite,\nevent_suggestion_replica and consumed\nmessage IDs in processed_message",
			"originalText": "Queries and persists regional_event,\ncity_replica, event_favorite,\nevent_suggestion_replica and consumed\nmessage IDs in processed_message",
			"rawText": "Queries and persists regional_event,\ncity_replica, event_favorite,\nevent_suggestion_replica and consumed\nmessage IDs in processed_message",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "34475972a3f2",
			"type": "rectangle",
			"x": 1450,
			"y": 1235,
			"width": 240,
			"height": 120,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#85BBF0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6986aa9c972a"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 169251861,
			"version": 2,
			"versionNonce": 704094459,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "98d6b6a0a216",
					"type": "arrow"
				},
				{
					"id": "2979b32836be",
					"type": "arrow"
				},
				{
					"id": "1a03c1381d57",
					"type": "arrow"
				},
				{
					"id": "4f4c08fc9463",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aadi",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "c6KR0E4y",
			"type": "text",
			"x": 1495.46435546875,
			"y": 1247,
			"width": 149.0712890625,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6986aa9c972a"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1258807033,
			"version": 2,
			"versionNonce": 187038595,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aadj",
			"text": "Outbox Repository",
			"originalText": "Outbox Repository",
			"rawText": "Outbox Repository",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "j1fYPkW7",
			"type": "text",
			"x": 1481.6025390625,
			"y": 1272,
			"width": 176.794921875,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6986aa9c972a"
			],
			"frameId": null,
			"roundness": null,
			"seed": 376393306,
			"version": 2,
			"versionNonce": 1948677270,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aadk",
			"text": "[Component: Spring Data JPA]",
			"originalText": "[Component: Spring Data JPA]",
			"rawText": "[Component: Spring Data JPA]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "QOgbPRNJ",
			"type": "text",
			"x": 1479.6728515625,
			"y": 1294,
			"width": 180.654296875,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6986aa9c972a"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1285776806,
			"version": 2,
			"versionNonce": 1988716778,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aadl",
			"text": "Persists outbound messages in\noutbox_message",
			"originalText": "Persists outbound messages in\noutbox_message",
			"rawText": "Persists outbound messages in\noutbox_message",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "be4f7de0f0d7",
			"type": "rectangle",
			"x": 920,
			"y": 1470,
			"width": 290,
			"height": 110,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#85BBF0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"495c156de55b"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 800526842,
			"version": 2,
			"versionNonce": 591765955,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "5b28730f4dd8",
					"type": "arrow"
				},
				{
					"id": "65a6a7685d2b",
					"type": "arrow"
				},
				{
					"id": "f1da799b46a6",
					"type": "arrow"
				},
				{
					"id": "7d16b635bdd6",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aadm",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "ZiaNrIZK",
			"type": "text",
			"x": 1001.982421875,
			"y": 1482,
			"width": 126.03515625,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"495c156de55b"
			],
			"frameId": null,
			"roundness": null,
			"seed": 934039812,
			"version": 2,
			"versionNonce": 344044414,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aadn",
			"text": "Premium Model",
			"originalText": "Premium Model",
			"rawText": "Premium Model",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "KbEHXG28",
			"type": "text",
			"x": 990.20556640625,
			"y": 1507,
			"width": 149.5888671875,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"495c156de55b"
			],
			"frameId": null,
			"roundness": null,
			"seed": 982203260,
			"version": 2,
			"versionNonce": 1989213587,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aado",
			"text": "[Component: Spring Boot]",
			"originalText": "[Component: Spring Boot]",
			"rawText": "[Component: Spring Boot]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "uQY6nSDy",
			"type": "text",
			"x": 971.057861328125,
			"y": 1529,
			"width": 187.88427734375,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"495c156de55b"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1150901019,
			"version": 2,
			"versionNonce": 160013112,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aadp",
			"text": "Defines object representation for\nPremium Service domain data",
			"originalText": "Defines object representation for\nPremium Service domain data",
			"rawText": "Defines object representation for\nPremium Service domain data",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "c82f6951ff6c",
			"type": "rectangle",
			"x": 425,
			"y": 1005,
			"width": 230,
			"height": 110,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#85BBF0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5965c11c7332"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1296285907,
			"version": 2,
			"versionNonce": 652026210,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "77febcf79f35",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aadq",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "rkV6EsGS",
			"type": "text",
			"x": 497.98388671875,
			"y": 1017,
			"width": 84.0322265625,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5965c11c7332"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1375230222,
			"version": 2,
			"versionNonce": 292030899,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aadr",
			"text": "Expiry Job",
			"originalText": "Expiry Job",
			"rawText": "Expiry Job",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "2sJHi0iQ",
			"type": "text",
			"x": 446.413330078125,
			"y": 1042,
			"width": 187.17333984375,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5965c11c7332"
			],
			"frameId": null,
			"roundness": null,
			"seed": 531720042,
			"version": 2,
			"versionNonce": 1886169227,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aads",
			"text": "[Component: Spring Scheduling]",
			"originalText": "[Component: Spring Scheduling]",
			"rawText": "[Component: Spring Scheduling]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "zSgELeDt",
			"type": "text",
			"x": 475.936279296875,
			"y": 1064,
			"width": 128.12744140625,
			"height": 48.75,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5965c11c7332"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1148681811,
			"version": 2,
			"versionNonce": 1218894954,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aadt",
			"text": "Triggers processing of\nexpired Premium\nmemberships daily",
			"originalText": "Triggers processing of\nexpired Premium\nmemberships daily",
			"rawText": "Triggers processing of\nexpired Premium\nmemberships daily",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "350543a4a12a",
			"type": "rectangle",
			"x": 425,
			"y": 1235,
			"width": 230,
			"height": 115,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#85BBF0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"c12771bfd487"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 304661435,
			"version": 2,
			"versionNonce": 98224591,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "7cd5c3a0b3f3",
					"type": "arrow"
				},
				{
					"id": "989c4089b8ed",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aadu",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "xy0to2VM",
			"type": "text",
			"x": 485.9736328125,
			"y": 1247,
			"width": 108.052734375,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"c12771bfd487"
			],
			"frameId": null,
			"roundness": null,
			"seed": 229358578,
			"version": 2,
			"versionNonce": 971263169,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aadv",
			"text": "PayPal Client",
			"originalText": "PayPal Client",
			"rawText": "PayPal Client",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "e14iKkbV",
			"type": "text",
			"x": 448.59375,
			"y": 1272,
			"width": 182.8125,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"c12771bfd487"
			],
			"frameId": null,
			"roundness": null,
			"seed": 898834371,
			"version": 2,
			"versionNonce": 1145360507,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aadw",
			"text": "[Component: Spring RestClient]",
			"originalText": "[Component: Spring RestClient]",
			"rawText": "[Component: Spring RestClient]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "UCtM0tEX",
			"type": "text",
			"x": 460.1591796875,
			"y": 1294,
			"width": 159.681640625,
			"height": 48.75,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"c12771bfd487"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1164440946,
			"version": 2,
			"versionNonce": 570618965,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aadx",
			"text": "Creates and captures\nPremium payments through\nPayPal Orders v2",
			"originalText": "Creates and captures\nPremium payments through\nPayPal Orders v2",
			"rawText": "Creates and captures\nPremium payments through\nPayPal Orders v2",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "fd51b2a2db06",
			"type": "rectangle",
			"x": 1465,
			"y": 1470,
			"width": 270,
			"height": 110,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#85BBF0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"9590d502ca88"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 684331082,
			"version": 2,
			"versionNonce": 706827234,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "4f4c08fc9463",
					"type": "arrow"
				},
				{
					"id": "bef24cc4e7ff",
					"type": "arrow"
				},
				{
					"id": "d12b2b439733",
					"type": "arrow"
				},
				{
					"type": "arrow",
					"id": "bfffcf46c04b"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aady",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "lsLm73Nr",
			"type": "text",
			"x": 1545.47265625,
			"y": 1482,
			"width": 109.0546875,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"9590d502ca88"
			],
			"frameId": null,
			"roundness": null,
			"seed": 486935818,
			"version": 2,
			"versionNonce": 755264291,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aadz",
			"text": "Outbox Relay",
			"originalText": "Outbox Relay",
			"rawText": "Outbox Relay",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "f3udWRxf",
			"type": "text",
			"x": 1521.95556640625,
			"y": 1507,
			"width": 156.0888671875,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"9590d502ca88"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1753399896,
			"version": 2,
			"versionNonce": 1135161622,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaea",
			"text": "[Component: Spring Kafka]",
			"originalText": "[Component: Spring Kafka]",
			"rawText": "[Component: Spring Kafka]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "lxNuarie",
			"type": "text",
			"x": 1502.807861328125,
			"y": 1529,
			"width": 194.38427734375,
			"height": 48.75,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"9590d502ca88"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1471891657,
			"version": 2,
			"versionNonce": 166644829,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaeb",
			"text": "Publishes pending\ntransactional-outbox messages to\nKafka",
			"originalText": "Publishes pending\ntransactional-outbox messages to\nKafka",
			"rawText": "Publishes pending\ntransactional-outbox messages to\nKafka",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "63824c36e451",
			"type": "rectangle",
			"x": 1820,
			"y": 1005,
			"width": 265,
			"height": 110,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#85BBF0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"84561cd1dc3a"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 729902773,
			"version": 2,
			"versionNonce": 595827182,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "ee7272510cb5",
					"type": "arrow"
				},
				{
					"id": "e6268d632ea3",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaec",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "JIbuF293",
			"type": "text",
			"x": 1885.4658203125,
			"y": 1017,
			"width": 134.068359375,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"84561cd1dc3a"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1510945202,
			"version": 2,
			"versionNonce": 843661541,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaed",
			"text": "Partner Interface",
			"originalText": "Partner Interface",
			"rawText": "Partner Interface",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "VSYHuEPG",
			"type": "text",
			"x": 1870.84375,
			"y": 1042,
			"width": 163.3125,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"84561cd1dc3a"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1519916745,
			"version": 2,
			"versionNonce": 1184523069,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaee",
			"text": "[Component: Java Interface]",
			"originalText": "[Component: Java Interface]",
			"rawText": "[Component: Java Interface]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "vJRF24ck",
			"type": "text",
			"x": 1866.505126953125,
			"y": 1064,
			"width": 171.98974609375,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"84561cd1dc3a"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1954998134,
			"version": 2,
			"versionNonce": 832888133,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaef",
			"text": "Incoming operations called by\nSuggestion Listener",
			"originalText": "Incoming operations called by\nSuggestion Listener",
			"rawText": "Incoming operations called by\nSuggestion Listener",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "78aaf072ddf4",
			"type": "rectangle",
			"x": 2185,
			"y": 1005,
			"width": 230,
			"height": 110,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#85BBF0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5d7f4b987d64"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 268941494,
			"version": 2,
			"versionNonce": 253981067,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "e6268d632ea3",
					"type": "arrow"
				},
				{
					"id": "ddb1adb31402",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaeg",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "dZM8VbZq",
			"type": "text",
			"x": 2220.44580078125,
			"y": 1017,
			"width": 159.1083984375,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5d7f4b987d64"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1216141270,
			"version": 2,
			"versionNonce": 1067344258,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaeh",
			"text": "Suggestion Listener",
			"originalText": "Suggestion Listener",
			"rawText": "Suggestion Listener",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "cvhW2owS",
			"type": "text",
			"x": 2221.95556640625,
			"y": 1042,
			"width": 156.0888671875,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5d7f4b987d64"
			],
			"frameId": null,
			"roundness": null,
			"seed": 698816909,
			"version": 2,
			"versionNonce": 149424343,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaei",
			"text": "[Component: Spring Kafka]",
			"originalText": "[Component: Spring Kafka]",
			"rawText": "[Component: Spring Kafka]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "8nSXOU0Q",
			"type": "text",
			"x": 2214.728759765625,
			"y": 1064,
			"width": 170.54248046875,
			"height": 48.75,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5d7f4b987d64"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1793413990,
			"version": 2,
			"versionNonce": 662742031,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaej",
			"text": "Consumes event suggestions\nfrom the Provider Portal on\nrs.event.notification",
			"originalText": "Consumes event suggestions\nfrom the Provider Portal on\nrs.event.notification",
			"rawText": "Consumes event suggestions\nfrom the Provider Portal on\nrs.event.notification",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "c5d44400ede2",
			"type": "rectangle",
			"x": 1820,
			"y": 1185,
			"width": 265,
			"height": 110,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#85BBF0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"21680d494e1c"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1408195478,
			"version": 2,
			"versionNonce": 1819038739,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "363b6eb06e14",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaek",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "DTsVlrcs",
			"type": "text",
			"x": 1891.64453125,
			"y": 1197,
			"width": 121.7109375,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"21680d494e1c"
			],
			"frameId": null,
			"roundness": null,
			"seed": 857986968,
			"version": 2,
			"versionNonce": 142947661,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aael",
			"text": "Partner DTO In",
			"originalText": "Partner DTO In",
			"rawText": "Partner DTO In",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "6iqKgWKf",
			"type": "text",
			"x": 1875.182373046875,
			"y": 1222,
			"width": 154.63525390625,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"21680d494e1c"
			],
			"frameId": null,
			"roundness": null,
			"seed": 687214036,
			"version": 2,
			"versionNonce": 1985997218,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaem",
			"text": "[Component: Java Record]",
			"originalText": "[Component: Java Record]",
			"rawText": "[Component: Java Record]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "3XvHr3St",
			"type": "text",
			"x": 1855.656982421875,
			"y": 1244,
			"width": 193.68603515625,
			"height": 48.75,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"21680d494e1c"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1144005295,
			"version": 2,
			"versionNonce": 936511330,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaen",
			"text": "Represents EventSuggestion and\nCityRef received from the\nProvider Portal",
			"originalText": "Represents EventSuggestion and\nCityRef received from the\nProvider Portal",
			"rawText": "Represents EventSuggestion and\nCityRef received from the\nProvider Portal",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "a051f6ae43e7",
			"type": "rectangle",
			"x": 1820,
			"y": 1345,
			"width": 265,
			"height": 110,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#85BBF0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"f72f977b7e0f"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 196067309,
			"version": 2,
			"versionNonce": 1049047366,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "c4903208de54",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaeo",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "lw3X1E6o",
			"type": "text",
			"x": 1884.64404296875,
			"y": 1357,
			"width": 135.7119140625,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"f72f977b7e0f"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1210107251,
			"version": 2,
			"versionNonce": 1916462550,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaep",
			"text": "Partner DTO Out",
			"originalText": "Partner DTO Out",
			"rawText": "Partner DTO Out",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "fMtKD91L",
			"type": "text",
			"x": 1875.182373046875,
			"y": 1382,
			"width": 154.63525390625,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"f72f977b7e0f"
			],
			"frameId": null,
			"roundness": null,
			"seed": 21541335,
			"version": 2,
			"versionNonce": 240140464,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaeq",
			"text": "[Component: Java Record]",
			"originalText": "[Component: Java Record]",
			"rawText": "[Component: Java Record]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "2DWZPvkZ",
			"type": "text",
			"x": 1856.03466796875,
			"y": 1404,
			"width": 192.9306640625,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"f72f977b7e0f"
			],
			"frameId": null,
			"roundness": null,
			"seed": 590606178,
			"version": 2,
			"versionNonce": 1425348271,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaer",
			"text": "Represents EventFavorite sent to\nthe Provider Portal",
			"originalText": "Represents EventFavorite sent to\nthe Provider Portal",
			"rawText": "Represents EventFavorite sent to\nthe Provider Portal",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "a6a4a7fd2a4c",
			"type": "rectangle",
			"x": 2150,
			"y": 1345,
			"width": 265,
			"height": 110,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#85BBF0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"18b24c316ed2"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 754039784,
			"version": 2,
			"versionNonce": 885238054,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "bc5ef9114070",
					"type": "arrow"
				},
				{
					"id": "dc3d1e71a0a7",
					"type": "arrow"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaes",
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "VsBBYEUo",
			"type": "text",
			"x": 2241.490234375,
			"y": 1357,
			"width": 82.01953125,
			"height": 22.5,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"18b24c316ed2"
			],
			"frameId": null,
			"roundness": null,
			"seed": 182610659,
			"version": 2,
			"versionNonce": 1594608707,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaet",
			"text": "City Client",
			"originalText": "City Client",
			"rawText": "City Client",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "siq5A4w6",
			"type": "text",
			"x": 2207.829345703125,
			"y": 1382,
			"width": 149.34130859375,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"18b24c316ed2"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1554548748,
			"version": 2,
			"versionNonce": 1380843416,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaeu",
			"text": "[Component: Spring Web]",
			"originalText": "[Component: Spring Web]",
			"rawText": "[Component: Spring Web]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "hXHdamqK",
			"type": "text",
			"x": 2186.031494140625,
			"y": 1404,
			"width": 192.93701171875,
			"height": 48.75,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"18b24c316ed2"
			],
			"frameId": null,
			"roundness": null,
			"seed": 392131640,
			"version": 2,
			"versionNonce": 1469865094,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaev",
			"text": "Retrieves supported cities from\nthe Provider Portal once every 24\nhours",
			"originalText": "Retrieves supported cities from\nthe Provider Portal once every 24\nhours",
			"rawText": "Retrieves supported cities from\nthe Provider Portal once every 24\nhours",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "dc54f5f0f0da",
			"type": "arrow",
			"x": 1050,
			"y": 235,
			"width": 250,
			"height": 180,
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
			"seed": 393950905,
			"version": 2,
			"versionNonce": 437268118,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "C3LqxnKW",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaew",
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
					-150,
					180
				],
				[
					-250,
					180
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "c1b6f4af9a5d",
				"mode": "orbit",
				"fixedPoint": [
					0.34782608695652145,
					0.6521739130434785
				]
			},
			"endBinding": {
				"elementId": "c8b1abf3224f",
				"mode": "orbit",
				"fixedPoint": [
					0.7500000000000003,
					0.2500000000000005
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "C3LqxnKW",
			"type": "text",
			"x": 838.306640625,
			"y": 310,
			"width": 123.38671875,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1674980418,
			"version": 2,
			"versionNonce": 914560143,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaex",
			"text": "Routes /api/premium/**\n[REST, JSON]",
			"originalText": "Routes /api/premium/**\n[REST, JSON]",
			"rawText": "Routes /api/premium/**\n[REST, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "dc54f5f0f0da",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "4df5685fc807",
			"type": "arrow",
			"x": 550,
			"y": 385,
			"width": 240,
			"height": 168,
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
			"seed": 33143326,
			"version": 2,
			"versionNonce": 674969187,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "O8xswxT7",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaey",
			"points": [
				[
					0,
					0
				],
				[
					0,
					-168
				],
				[
					-240,
					-168
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "c8b1abf3224f",
				"mode": "orbit",
				"fixedPoint": [
					0.16666666666666666,
					0.16666666666666619
				]
			},
			"endBinding": {
				"elementId": "552b72e0d5e6",
				"mode": "orbit",
				"fixedPoint": [
					0.5043478260869567,
					0.4956521739130435
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "O8xswxT7",
			"type": "text",
			"x": 484.298828125,
			"y": 209.5,
			"width": 131.40234375,
			"height": 15,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1951371886,
			"version": 2,
			"versionNonce": 833130537,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaez",
			"text": "Checks token revocation",
			"originalText": "Checks token revocation",
			"rawText": "Checks token revocation",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "4df5685fc807",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "ef4e4eaaefa9",
			"type": "arrow",
			"x": 800,
			"y": 445,
			"width": 265,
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
			"seed": 137433175,
			"version": 2,
			"versionNonce": 727601871,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "BfbAik7H",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafa",
			"points": [
				[
					0,
					0
				],
				[
					265,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "c8b1abf3224f",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"elementId": "1ab8ce0181a8",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "BfbAik7H",
			"type": "text",
			"x": 869.798828125,
			"y": 430,
			"width": 125.40234375,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1816010635,
			"version": 2,
			"versionNonce": 811046432,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafb",
			"text": "Forwards authenticated\nrequests",
			"originalText": "Forwards authenticated\nrequests",
			"rawText": "Forwards authenticated\nrequests",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "ef4e4eaaefa9",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "0c5c9ab44eeb",
			"type": "arrow",
			"x": 1090,
			"y": 505,
			"width": 400,
			"height": 70,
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
			"seed": 849109757,
			"version": 2,
			"versionNonce": 1981547321,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "ymIZozPY",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafc",
			"points": [
				[
					0,
					0
				],
				[
					0,
					30
				],
				[
					-400,
					30
				],
				[
					-400,
					70
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "1ab8ce0181a8",
				"mode": "orbit",
				"fixedPoint": [
					0.08928571428571429,
					0.9107142857142861
				]
			},
			"endBinding": {
				"elementId": "0171b7f0ee28",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "ymIZozPY",
			"type": "text",
			"x": 824.6328125,
			"y": 520,
			"width": 130.734375,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1029507421,
			"version": 2,
			"versionNonce": 1693767998,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafd",
			"text": "Routes membership and\npurchase operations",
			"originalText": "Routes membership and\npurchase operations",
			"rawText": "Routes membership and\npurchase operations",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "0c5c9ab44eeb",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "bf2eebfb61cc",
			"type": "arrow",
			"x": 1205,
			"y": 505,
			"width": 0,
			"height": 70,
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
			"seed": 1581146002,
			"version": 2,
			"versionNonce": 139125804,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "qtkBlL2a",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafe",
			"points": [
				[
					0,
					0
				],
				[
					0,
					70
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "1ab8ce0181a8",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"elementId": "bfdabbf7b34c",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "qtkBlL2a",
			"type": "text",
			"x": 1143.3037109375,
			"y": 525,
			"width": 123.392578125,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 914727806,
			"version": 2,
			"versionNonce": 122068159,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaff",
			"text": "Routes customer event\nand favorite operations",
			"originalText": "Routes customer event\nand favorite operations",
			"rawText": "Routes customer event\nand favorite operations",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "bf2eebfb61cc",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "a63c7d6381e3",
			"type": "arrow",
			"x": 1320,
			"y": 505,
			"width": 300,
			"height": 70,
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
			"seed": 731651729,
			"version": 2,
			"versionNonce": 175377386,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "pCNzxtd1",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafg",
			"points": [
				[
					0,
					0
				],
				[
					0,
					30
				],
				[
					300,
					30
				],
				[
					300,
					70
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "1ab8ce0181a8",
				"mode": "orbit",
				"fixedPoint": [
					0.9107142857142857,
					0.9107142857142861
				]
			},
			"endBinding": {
				"elementId": "92fdff705f85",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "pCNzxtd1",
			"type": "text",
			"x": 1416.6357421875,
			"y": 520,
			"width": 106.728515625,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 579532995,
			"version": 2,
			"versionNonce": 1787776862,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafh",
			"text": "Routes admin event\noperations",
			"originalText": "Routes admin event\noperations",
			"rawText": "Routes admin event\noperations",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a63c7d6381e3",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "62765b2d672f",
			"type": "arrow",
			"x": 690,
			"y": 690,
			"width": 130,
			"height": 85,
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
			"seed": 436557824,
			"version": 2,
			"versionNonce": 1478516706,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "GFi2UDcq",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafi",
			"points": [
				[
					0,
					0
				],
				[
					0,
					35
				],
				[
					130,
					35
				],
				[
					130,
					85
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "0171b7f0ee28",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"elementId": "9a91c50e469e",
				"mode": "orbit",
				"fixedPoint": [
					0.21428571428571427,
					0.2142857142857132
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "GFi2UDcq",
			"type": "text",
			"x": 708.646484375,
			"y": 717.5,
			"width": 92.70703125,
			"height": 15,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1771865119,
			"version": 2,
			"versionNonce": 1959918481,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafj",
			"text": "Calls Internal API",
			"originalText": "Calls Internal API",
			"rawText": "Calls Internal API",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "62765b2d672f",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "696f610dde81",
			"type": "arrow",
			"x": 1205,
			"y": 690,
			"width": 255,
			"height": 85,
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
			"seed": 77114555,
			"version": 2,
			"versionNonce": 1406164536,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "JqRVTaZG",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafk",
			"points": [
				[
					0,
					0
				],
				[
					0,
					35
				],
				[
					-255,
					35
				],
				[
					-255,
					85
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "bfdabbf7b34c",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"elementId": "9a91c50e469e",
				"mode": "orbit",
				"fixedPoint": [
					0.6785714285714282,
					0.3214285714285725
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "JqRVTaZG",
			"type": "text",
			"x": 1031.146484375,
			"y": 717.5,
			"width": 92.70703125,
			"height": 15,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1118208308,
			"version": 2,
			"versionNonce": 1567431366,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafl",
			"text": "Calls Internal API",
			"originalText": "Calls Internal API",
			"rawText": "Calls Internal API",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "696f610dde81",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "6ccaec54b9fa",
			"type": "arrow",
			"x": 1620,
			"y": 690,
			"width": 620,
			"height": 85,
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
			"seed": 1371287957,
			"version": 2,
			"versionNonce": 1085344753,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "pzs9xnBF",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafm",
			"points": [
				[
					0,
					0
				],
				[
					0,
					50
				],
				[
					-620,
					50
				],
				[
					-620,
					85
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "92fdff705f85",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"elementId": "9a91c50e469e",
				"mode": "orbit",
				"fixedPoint": [
					0.8571428571428571,
					0.14285714285714393
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "pzs9xnBF",
			"type": "text",
			"x": 1263.646484375,
			"y": 732.5,
			"width": 92.70703125,
			"height": 15,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1168622593,
			"version": 2,
			"versionNonce": 419601787,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafn",
			"text": "Calls Internal API",
			"originalText": "Calls Internal API",
			"rawText": "Calls Internal API",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "6ccaec54b9fa",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "3ceab3b8cd76",
			"type": "arrow",
			"x": 1300,
			"y": 1005,
			"width": 0,
			"height": 75,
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
			"seed": 1074041145,
			"version": 2,
			"versionNonce": 249413503,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "h9SU3VA7",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafo",
			"points": [
				[
					0,
					0
				],
				[
					0,
					-75
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "d40a176652ab",
				"mode": "orbit",
				"fixedPoint": [
					0.2048055390423409,
					0.20480553904233975
				]
			},
			"endBinding": {
				"elementId": "fdb4bdf073d6",
				"mode": "orbit",
				"fixedPoint": [
					0.5608745436563624,
					0.5608745436563621
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "h9SU3VA7",
			"type": "text",
			"x": 1268.9892578125,
			"y": 960,
			"width": 62.021484375,
			"height": 15,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 288901225,
			"version": 2,
			"versionNonce": 1372618474,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafp",
			"text": "Implements",
			"originalText": "Implements",
			"rawText": "Implements",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "3ceab3b8cd76",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "81dc5702bf57",
			"type": "arrow",
			"x": 1430,
			"y": 1005,
			"width": 0,
			"height": 75,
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
			"seed": 187910698,
			"version": 2,
			"versionNonce": 1178717664,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "tzycB1iM",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafq",
			"points": [
				[
					0,
					0
				],
				[
					0,
					-75
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "d40a176652ab",
				"mode": "orbit",
				"fixedPoint": [
					0.7461404141834245,
					0.2538595858165763
				]
			},
			"endBinding": {
				"elementId": "fdb4bdf073d6",
				"mode": "orbit",
				"fixedPoint": [
					0.718333868561051,
					0.7183338685610514
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "tzycB1iM",
			"type": "text",
			"x": 1399.1064453125,
			"y": 960,
			"width": 61.787109375,
			"height": 15,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1498431982,
			"version": 2,
			"versionNonce": 1725623661,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafr",
			"text": "Uses DTOs",
			"originalText": "Uses DTOs",
			"rawText": "Uses DTOs",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "81dc5702bf57",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "56397de3dc71",
			"type": "arrow",
			"x": 870,
			"y": 1005,
			"width": 0,
			"height": 75,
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
			"seed": 1394657272,
			"version": 2,
			"versionNonce": 1907360027,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "8o7gTOYZ",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafs",
			"points": [
				[
					0,
					0
				],
				[
					0,
					-75
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "f16859970e1f",
				"mode": "orbit",
				"fixedPoint": [
					0.23089089691951017,
					0.23089089691951067
				]
			},
			"endBinding": {
				"elementId": "fdb4bdf073d6",
				"mode": "orbit",
				"fixedPoint": [
					0.2650673988975763,
					0.7349326011024239
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "8o7gTOYZ",
			"type": "text",
			"x": 838.9892578125,
			"y": 960,
			"width": 62.021484375,
			"height": 15,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1382879669,
			"version": 2,
			"versionNonce": 197837300,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaft",
			"text": "Implements",
			"originalText": "Implements",
			"rawText": "Implements",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "56397de3dc71",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "9c96897d730f",
			"type": "arrow",
			"x": 960,
			"y": 1005,
			"width": 0,
			"height": 75,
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
			"seed": 796874318,
			"version": 2,
			"versionNonce": 1077510534,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "Chnc4cut",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafu",
			"points": [
				[
					0,
					0
				],
				[
					0,
					-75
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "f16859970e1f",
				"mode": "orbit",
				"fixedPoint": [
					0.48136416410333344,
					0.48136416410333244
				]
			},
			"endBinding": {
				"elementId": "fdb4bdf073d6",
				"mode": "orbit",
				"fixedPoint": [
					0.3668882390072077,
					0.6331117609927923
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "Chnc4cut",
			"type": "text",
			"x": 929.1064453125,
			"y": 960,
			"width": 61.787109375,
			"height": 15,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 929659535,
			"version": 2,
			"versionNonce": 76276563,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafv",
			"text": "Uses DTOs",
			"originalText": "Uses DTOs",
			"rawText": "Uses DTOs",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "9c96897d730f",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "b6cc9b97cb96",
			"type": "arrow",
			"x": 1260,
			"y": 1060,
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
			"seed": 1391414407,
			"version": 2,
			"versionNonce": 168167584,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "pRrBxPG0",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafw",
			"points": [
				[
					0,
					0
				],
				[
					-220,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "d40a176652ab",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"elementId": "f16859970e1f",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "pRrBxPG0",
			"type": "text",
			"x": 1086.982421875,
			"y": 1052.5,
			"width": 126.03515625,
			"height": 15,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1007242193,
			"version": 2,
			"versionNonce": 861294901,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafx",
			"text": "Checks active Premium",
			"originalText": "Checks active Premium",
			"rawText": "Checks active Premium",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "b6cc9b97cb96",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "e9c5036467f3",
			"type": "arrow",
			"x": 1300,
			"y": 1115,
			"width": 0,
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
			"seed": 1604575548,
			"version": 2,
			"versionNonce": 182346466,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafy",
			"points": [
				[
					0,
					0
				],
				[
					0,
					110
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "d40a176652ab",
				"mode": "orbit",
				"fixedPoint": [
					0.15326038777183118,
					0.8467396122281674
				]
			},
			"endBinding": {
				"elementId": "32a4b2c21a43",
				"mode": "orbit",
				"fixedPoint": [
					0.5130126202539724,
					0.486987379746027
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "uLjCyGCT",
			"type": "text",
			"x": 1190.623046875,
			"y": 1159,
			"width": 218.75390625,
			"height": 45,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 596744521,
			"version": 2,
			"versionNonce": 1009317466,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aafz",
			"text": "Checks/records consumed message IDs;\nloads/saves event, city, favorite\nand suggestion data",
			"originalText": "Checks/records consumed message IDs;\nloads/saves event, city, favorite\nand suggestion data",
			"rawText": "Checks/records consumed message IDs;\nloads/saves event, city, favorite\nand suggestion data",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "c1817b3cd705",
			"type": "arrow",
			"x": 870,
			"y": 1115,
			"width": 0,
			"height": 120,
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
			"seed": 1624437296,
			"version": 2,
			"versionNonce": 727561979,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "irIFI57p",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaga",
			"points": [
				[
					0,
					0
				],
				[
					0,
					120
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "f16859970e1f",
				"mode": "orbit",
				"fixedPoint": [
					0.36869544881394795,
					0.6313045511860496
				]
			},
			"endBinding": {
				"elementId": "e7144e78e509",
				"mode": "orbit",
				"fixedPoint": [
					0.3659446299525387,
					0.36594462995253896
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "irIFI57p",
			"type": "text",
			"x": 820.640625,
			"y": 1152.5,
			"width": 98.71875,
			"height": 45,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 34312610,
			"version": 2,
			"versionNonce": 1388163186,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aagb",
			"text": "Loads and saves\nmemberships and\npurchase attempts",
			"originalText": "Loads and saves\nmemberships and\npurchase attempts",
			"rawText": "Loads and saves\nmemberships and\npurchase attempts",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "c1817b3cd705",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "bcfa68d3752e",
			"type": "arrow",
			"x": 1430,
			"y": 1115,
			"width": 200,
			"height": 820,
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
			"seed": 102374182,
			"version": 2,
			"versionNonce": 1152616803,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "8gAeootN",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aagc",
			"points": [
				[
					0,
					0
				],
				[
					0,
					775
				],
				[
					200,
					775
				],
				[
					200,
					820
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "d40a176652ab",
				"mode": "orbit",
				"fixedPoint": [
					0.5862068965517241,
					0.5862068965517231
				]
			},
			"endBinding": {
				"elementId": "8c887476cafe",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "8gAeootN",
			"type": "text",
			"x": 1478.9677734375,
			"y": 1875,
			"width": 102.064453125,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 646357068,
			"version": 2,
			"versionNonce": 1377835525,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aagd",
			"text": "Reads/Writes the\npublished event list",
			"originalText": "Reads/Writes the\npublished event list",
			"rawText": "Reads/Writes the\npublished event list",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "bcfa68d3752e",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "5b28730f4dd8",
			"type": "arrow",
			"x": 1260,
			"y": 1100,
			"width": 195,
			"height": 370,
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
			"seed": 1207980777,
			"version": 2,
			"versionNonce": 388987177,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "MMSylSeZ",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aage",
			"points": [
				[
					0,
					0
				],
				[
					-195,
					0
				],
				[
					-195,
					200
				],
				[
					-195,
					370
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "d40a176652ab",
				"mode": "orbit",
				"fixedPoint": [
					0.136363636363637,
					0.8636363636363615
				]
			},
			"endBinding": {
				"elementId": "be4f7de0f0d7",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "MMSylSeZ",
			"type": "text",
			"x": 1023.3134765625,
			"y": 1192.5,
			"width": 83.373046875,
			"height": 15,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 73922198,
			"version": 2,
			"versionNonce": 364600338,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aagf",
			"text": "Uses the Model",
			"originalText": "Uses the Model",
			"rawText": "Uses the Model",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "5b28730f4dd8",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "65a6a7685d2b",
			"type": "arrow",
			"x": 1000,
			"y": 1115,
			"width": 80,
			"height": 355,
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
			"seed": 628789930,
			"version": 2,
			"versionNonce": 453236075,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aagg",
			"points": [
				[
					0,
					0
				],
				[
					0,
					85
				],
				[
					50,
					85
				],
				[
					50,
					320
				],
				[
					-30,
					320
				],
				[
					-30,
					355
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "f16859970e1f",
				"mode": "orbit",
				"fixedPoint": [
					0.8571428571428575,
					0.8571428571428565
				]
			},
			"endBinding": {
				"elementId": "be4f7de0f0d7",
				"mode": "orbit",
				"fixedPoint": [
					0.1724137931034483,
					0.17241379310344615
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "JBLjFnhJ",
			"type": "text",
			"x": 943.3134765625,
			"y": 1425,
			"width": 83.373046875,
			"height": 15,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1121595821,
			"version": 2,
			"versionNonce": 1801659515,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aagh",
			"text": "Uses the Model",
			"originalText": "Uses the Model",
			"rawText": "Uses the Model",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "f1da799b46a6",
			"type": "arrow",
			"x": 1160,
			"y": 1365,
			"width": 0,
			"height": 105,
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
			"seed": 649950287,
			"version": 2,
			"versionNonce": 281828477,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "l5ITPZN8",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aagi",
			"points": [
				[
					0,
					0
				],
				[
					0,
					105
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "32a4b2c21a43",
				"mode": "orbit",
				"fixedPoint": [
					0.2802858719356931,
					0.7197141280643109
				]
			},
			"endBinding": {
				"elementId": "be4f7de0f0d7",
				"mode": "orbit",
				"fixedPoint": [
					0.7843272227319842,
					0.2156727772680142
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "l5ITPZN8",
			"type": "text",
			"x": 1130.9931640625,
			"y": 1410,
			"width": 58.013671875,
			"height": 15,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1157289191,
			"version": 2,
			"versionNonce": 1232955127,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aagj",
			"text": "Maps rows",
			"originalText": "Maps rows",
			"rawText": "Maps rows",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "f1da799b46a6",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "7d16b635bdd6",
			"type": "arrow",
			"x": 930,
			"y": 1355,
			"width": 0,
			"height": 115,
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
			"seed": 738540906,
			"version": 2,
			"versionNonce": 910879508,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aagk",
			"points": [
				[
					0,
					0
				],
				[
					0,
					115
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "e7144e78e509",
				"mode": "orbit",
				"fixedPoint": [
					0.452960792746029,
					0.5470392072539709
				]
			},
			"endBinding": {
				"elementId": "be4f7de0f0d7",
				"mode": "orbit",
				"fixedPoint": [
					0.09338413690910635,
					0.9066158630908934
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "rJetjxWv",
			"type": "text",
			"x": 900.9931640625,
			"y": 1405,
			"width": 58.013671875,
			"height": 15,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 993047766,
			"version": 2,
			"versionNonce": 827951720,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aagl",
			"text": "Maps rows",
			"originalText": "Maps rows",
			"rawText": "Maps rows",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "1cd5836a3dc5",
			"type": "arrow",
			"x": 1270,
			"y": 1365,
			"width": 0,
			"height": 550,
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
			"seed": 602194699,
			"version": 2,
			"versionNonce": 1304204589,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aagm",
			"points": [
				[
					0,
					0
				],
				[
					0,
					550
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "32a4b2c21a43",
				"mode": "orbit",
				"fixedPoint": [
					0.6006166914648193,
					0.6006166914648199
				]
			},
			"endBinding": {
				"elementId": "63800668f090",
				"mode": "orbit",
				"fixedPoint": [
					0.7532800619824935,
					0.24671993801750255
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "rnQSqmQ3",
			"type": "text",
			"x": 1192.6240234375,
			"y": 1586,
			"width": 154.751953125,
			"height": 60,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 719716026,
			"version": 2,
			"versionNonce": 633097997,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aagn",
			"text": "Reads/writes regional_event,\ncity_replica, event_favorite,\nevent_suggestion_replica\nand processed_message",
			"originalText": "Reads/writes regional_event,\ncity_replica, event_favorite,\nevent_suggestion_replica\nand processed_message",
			"rawText": "Reads/writes regional_event,\ncity_replica, event_favorite,\nevent_suggestion_replica\nand processed_message",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "300c76f73e74",
			"type": "arrow",
			"x": 850,
			"y": 1355,
			"width": 120,
			"height": 560,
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
			"seed": 335549415,
			"version": 2,
			"versionNonce": 1671495194,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "aFWUiC8x",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aago",
			"points": [
				[
					0,
					0
				],
				[
					0,
					330
				],
				[
					120,
					330
				],
				[
					120,
					560
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "e7144e78e509",
				"mode": "orbit",
				"fixedPoint": [
					0.321428571428571,
					0.6785714285714277
				]
			},
			"endBinding": {
				"elementId": "63800668f090",
				"mode": "orbit",
				"fixedPoint": [
					0.12499999999999976,
					0.12499999999999808
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "aFWUiC8x",
			"type": "text",
			"x": 846.96484375,
			"y": 1662.5,
			"width": 126.0703125,
			"height": 45,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 435816373,
			"version": 2,
			"versionNonce": 1366108480,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aagp",
			"text": "Reads/writes\nmembership\nand premium_purchase",
			"originalText": "Reads/writes membership\nand premium_purchase",
			"rawText": "Reads/writes membership\nand premium_purchase",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "300c76f73e74",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "98d6b6a0a216",
			"type": "arrow",
			"x": 1460,
			"y": 1355,
			"width": 100,
			"height": 560,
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
			"seed": 205502771,
			"version": 2,
			"versionNonce": 1514791943,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "9MCkZTpt",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aagq",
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
					-100,
					90
				],
				[
					-100,
					560
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "34475972a3f2",
				"mode": "orbit",
				"fixedPoint": [
					0.041666666666666664,
					1
				]
			},
			"endBinding": {
				"elementId": "63800668f090",
				"mode": "orbit",
				"fixedPoint": [
					0.9375000000000004,
					0.06250000000000192
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "9MCkZTpt",
			"type": "text",
			"x": 1364.302734375,
			"y": 1430,
			"width": 91.39453125,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 554846649,
			"version": 2,
			"versionNonce": 1312516230,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aagr",
			"text": "Reads/writes\noutbox_message",
			"originalText": "Reads/writes\noutbox_message",
			"rawText": "Reads/writes\noutbox_message",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "98d6b6a0a216",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "ee7272510cb5",
			"type": "arrow",
			"x": 1550,
			"y": 1035,
			"width": 270,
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
			"seed": 284109076,
			"version": 2,
			"versionNonce": 106423333,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "OhKnRFTe",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aags",
			"points": [
				[
					0,
					0
				],
				[
					270,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "d40a176652ab",
				"mode": "orbit",
				"fixedPoint": [
					0.7656600804504486,
					0.2343399195495522
				]
			},
			"endBinding": {
				"elementId": "63824c36e451",
				"mode": "orbit",
				"fixedPoint": [
					0.23814816816345982,
					0.2381481681634589
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "OhKnRFTe",
			"type": "text",
			"x": 1653.9892578125,
			"y": 1027.5,
			"width": 62.021484375,
			"height": 15,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1169177405,
			"version": 2,
			"versionNonce": 601637388,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aagt",
			"text": "Implements",
			"originalText": "Implements",
			"rawText": "Implements",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "ee7272510cb5",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "363b6eb06e14",
			"type": "arrow",
			"x": 1550,
			"y": 1060,
			"width": 270,
			"height": 165,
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
			"seed": 93487425,
			"version": 2,
			"versionNonce": 738565350,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "T19iIJUp",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aagu",
			"points": [
				[
					0,
					0
				],
				[
					185,
					0
				],
				[
					185,
					165
				],
				[
					225,
					165
				],
				[
					250,
					165
				],
				[
					270,
					165
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "d40a176652ab",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"elementId": "c5d44400ede2",
				"mode": "orbit",
				"fixedPoint": [
					0.3636363636363641,
					0.36363636363636365
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "T19iIJUp",
			"type": "text",
			"x": 1724.1064453125,
			"y": 1217.5,
			"width": 61.787109375,
			"height": 15,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 442226533,
			"version": 2,
			"versionNonce": 1539138337,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aagv",
			"text": "Uses DTOs",
			"originalText": "Uses DTOs",
			"rawText": "Uses DTOs",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "363b6eb06e14",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "c4903208de54",
			"type": "arrow",
			"x": 1550,
			"y": 1080,
			"width": 270,
			"height": 305,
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
			"seed": 1543780475,
			"version": 2,
			"versionNonce": 1136160230,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "4vRmZVeE",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aagw",
			"points": [
				[
					0,
					0
				],
				[
					165,
					0
				],
				[
					165,
					305
				],
				[
					230,
					305
				],
				[
					250,
					305
				],
				[
					270,
					305
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "d40a176652ab",
				"mode": "orbit",
				"fixedPoint": [
					0.6818181818181827,
					0.6818181818181818
				]
			},
			"endBinding": {
				"elementId": "a051f6ae43e7",
				"mode": "orbit",
				"fixedPoint": [
					0.3636363636363641,
					0.36363636363636365
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "4vRmZVeE",
			"type": "text",
			"x": 1716.6064453125,
			"y": 1377.5,
			"width": 61.787109375,
			"height": 15,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1997573511,
			"version": 2,
			"versionNonce": 1350047368,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aagx",
			"text": "Uses DTOs",
			"originalText": "Uses DTOs",
			"rawText": "Uses DTOs",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "c4903208de54",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "e6268d632ea3",
			"type": "arrow",
			"x": 2185,
			"y": 1060,
			"width": 100,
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
			"seed": 1683572396,
			"version": 2,
			"versionNonce": 569153697,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "Dg4yj3gN",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aagy",
			"points": [
				[
					0,
					0
				],
				[
					-100,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "78aaf072ddf4",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"elementId": "63824c36e451",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "Dg4yj3gN",
			"type": "text",
			"x": 2111.65625,
			"y": 1045,
			"width": 46.6875,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 319374495,
			"version": 2,
			"versionNonce": 159085153,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aagz",
			"text": "Calls the\ninterface",
			"originalText": "Calls the\ninterface",
			"rawText": "Calls the\ninterface",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "e6268d632ea3",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "ddb1adb31402",
			"type": "arrow",
			"x": 2960,
			"y": 1060,
			"width": 510,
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
			"seed": 144578114,
			"version": 2,
			"versionNonce": 318257946,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "3VVMFSwN",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaha",
			"points": [
				[
					0,
					0
				],
				[
					-510,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "31355a523875",
				"mode": "orbit",
				"fixedPoint": [
					0.13043341206493692,
					0.13043341206493758
				]
			},
			"endBinding": {
				"elementId": "78aaf072ddf4",
				"mode": "orbit",
				"fixedPoint": [
					0.7294533551714721,
					0.27054664482852786
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "3VVMFSwN",
			"type": "text",
			"x": 2600.9462890625,
			"y": 1045,
			"width": 208.107421875,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 568907770,
			"version": 2,
			"versionNonce": 1527359349,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aahb",
			"text": "Publishes event suggestions\n[Kafka over SASL, rs.event.notification]",
			"originalText": "Publishes event suggestions\n[Kafka over SASL, rs.event.notification]",
			"rawText": "Publishes event suggestions\n[Kafka over SASL, rs.event.notification]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "ddb1adb31402",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "bc5ef9114070",
			"type": "arrow",
			"x": 1550,
			"y": 1090,
			"width": 650,
			"height": 255,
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
			"seed": 1361050585,
			"version": 2,
			"versionNonce": 173077252,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "0D6rnYzH",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aahc",
			"points": [
				[
					0,
					0
				],
				[
					150,
					0
				],
				[
					150,
					228
				],
				[
					640,
					228
				],
				[
					650,
					228
				],
				[
					650,
					255
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "d40a176652ab",
				"mode": "orbit",
				"fixedPoint": [
					0.7727272727272756,
					0.7727272727272727
				]
			},
			"endBinding": {
				"elementId": "a6a4a7fd2a4c",
				"mode": "orbit",
				"fixedPoint": [
					0.18867924528301888,
					0.18867924528301913
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "0D6rnYzH",
			"type": "text",
			"x": 1898.3154296875,
			"y": 1303,
			"width": 93.369140625,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1120664898,
			"version": 2,
			"versionNonce": 1244817818,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aahd",
			"text": "Refreshes the\nsupported-city list",
			"originalText": "Refreshes the\nsupported-city list",
			"rawText": "Refreshes the\nsupported-city list",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "bc5ef9114070",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "dc3d1e71a0a7",
			"type": "arrow",
			"x": 2415,
			"y": 1400,
			"width": 545,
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
			"seed": 1163187574,
			"version": 2,
			"versionNonce": 48779095,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "JPG5zCqg",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aahe",
			"points": [
				[
					0,
					0
				],
				[
					545,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "a6a4a7fd2a4c",
				"mode": "orbit",
				"fixedPoint": [
					0.6861974433815017,
					0.6861974433815042
				]
			},
			"endBinding": {
				"elementId": "31355a523875",
				"mode": "orbit",
				"fixedPoint": [
					0.13043611778434908,
					0.8695638822156535
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "JPG5zCqg",
			"type": "text",
			"x": 2614.1552734375,
			"y": 1385,
			"width": 146.689453125,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 537591090,
			"version": 2,
			"versionNonce": 800379299,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aahf",
			"text": "Gets supported cities\n[REST over HTTPS, JSON]",
			"originalText": "Gets supported cities\n[REST over HTTPS, JSON]",
			"rawText": "Gets supported cities\n[REST over HTTPS, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "dc3d1e71a0a7",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "2979b32836be",
			"type": "arrow",
			"x": 1525,
			"y": 1115,
			"width": 0,
			"height": 120,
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
			"seed": 1303885657,
			"version": 2,
			"versionNonce": 1144742078,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "X0fwbukL",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aahg",
			"points": [
				[
					0,
					0
				],
				[
					0,
					120
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "d40a176652ab",
				"mode": "orbit",
				"fixedPoint": [
					0.9047572487600292,
					0.9047572487600292
				]
			},
			"endBinding": {
				"elementId": "34475972a3f2",
				"mode": "orbit",
				"fixedPoint": [
					0.47549911524426325,
					0.4754991152442642
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "X0fwbukL",
			"type": "text",
			"x": 1475.3037109375,
			"y": 1152.5,
			"width": 99.392578125,
			"height": 45,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 55018985,
			"version": 2,
			"versionNonce": 1760199933,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aahh",
			"text": "Saves favorite and\nevent-notification\nrequest messages",
			"originalText": "Saves favorite and\nevent-notification\nrequest messages",
			"rawText": "Saves favorite and\nevent-notification\nrequest messages",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "2979b32836be",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "1a03c1381d57",
			"type": "arrow",
			"x": 1025,
			"y": 1115,
			"width": 450,
			"height": 120,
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
			"seed": 218412418,
			"version": 2,
			"versionNonce": 701946181,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aahi",
			"points": [
				[
					0,
					0
				],
				[
					0,
					25
				],
				[
					450,
					25
				],
				[
					450,
					120
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "f16859970e1f",
				"mode": "orbit",
				"fixedPoint": [
					0.9464285714285714,
					0.9464285714285696
				]
			},
			"endBinding": {
				"elementId": "34475972a3f2",
				"mode": "orbit",
				"fixedPoint": [
					0.10416666666666667,
					0.10416666666666667
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "oYNl2cuK",
			"type": "text",
			"x": 1037.6201171875,
			"y": 1120,
			"width": 194.759765625,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 119051805,
			"version": 2,
			"versionNonce": 1890365526,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aahj",
			"text": "Saves membership-change and\nexpiry-notification request messages",
			"originalText": "Saves membership-change and\nexpiry-notification request messages",
			"rawText": "Saves membership-change and\nexpiry-notification request messages",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "4f4c08fc9463",
			"type": "arrow",
			"x": 1570,
			"y": 1470,
			"width": 0,
			"height": 115,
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
			"seed": 525157707,
			"version": 2,
			"versionNonce": 1687828765,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "tAk6A1QW",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aahk",
			"points": [
				[
					0,
					0
				],
				[
					0,
					-115
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "fd51b2a2db06",
				"mode": "orbit",
				"fixedPoint": [
					0.3888671602179076,
					0.3888671602179081
				]
			},
			"endBinding": {
				"elementId": "34475972a3f2",
				"mode": "orbit",
				"fixedPoint": [
					0.4594283459758079,
					0.5405716540241902
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "tAk6A1QW",
			"type": "text",
			"x": 1530.630859375,
			"y": 1397.5,
			"width": 78.73828125,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1903378402,
			"version": 2,
			"versionNonce": 1613044195,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aahl",
			"text": "Loads pending\nmessages",
			"originalText": "Loads pending messages",
			"rawText": "Loads pending messages",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "4f4c08fc9463",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "bef24cc4e7ff",
			"type": "arrow",
			"x": 1720,
			"y": 1580,
			"width": 1240,
			"height": 160,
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
			"seed": 201612264,
			"version": 2,
			"versionNonce": 1276042382,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aahm",
			"points": [
				[
					0,
					0
				],
				[
					0,
					15
				],
				[
					795,
					15
				],
				[
					795,
					-145
				],
				[
					1240,
					-145
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "fd51b2a2db06",
				"mode": "orbit",
				"fixedPoint": [
					0.9444444444444444,
					1
				]
			},
			"endBinding": {
				"elementId": "31355a523875",
				"mode": "orbit",
				"fixedPoint": [
					0.05434782608695529,
					0.9456521739130435
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "zZ0FFyVa",
			"type": "text",
			"x": 2604.955078125,
			"y": 1427,
			"width": 190.08984375,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1233734430,
			"version": 2,
			"versionNonce": 250187008,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aahn",
			"text": "Sends event favorites\n[Kafka over SASL, rs.event.favorite]",
			"originalText": "Sends event favorites\n[Kafka over SASL, rs.event.favorite]",
			"rawText": "Sends event favorites\n[Kafka over SASL, rs.event.favorite]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "d12b2b439733",
			"type": "arrow",
			"x": 1640,
			"y": 1580,
			"width": 900,
			"height": 50,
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
			"seed": 917881381,
			"version": 2,
			"versionNonce": 195178828,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "rOEmbM8g",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaho",
			"points": [
				[
					0,
					0
				],
				[
					0,
					50
				],
				[
					450,
					50
				],
				[
					900,
					50
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "fd51b2a2db06",
				"mode": "orbit",
				"fixedPoint": [
					0.6481481481481481,
					1
				]
			},
			"endBinding": {
				"elementId": "0d3a27360aa0",
				"mode": "orbit",
				"fixedPoint": [
					0,
					0.6666666666666666
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "rOEmbM8g",
			"type": "text",
			"x": 1746.9365234375,
			"y": 1615,
			"width": 236.126953125,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 608962980,
			"version": 2,
			"versionNonce": 90847828,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aahp",
			"text": "Reports membership changes\n[Kafka over SASL, cp.membership.changed]",
			"originalText": "Reports membership changes\n[Kafka over SASL, cp.membership.changed]",
			"rawText": "Reports membership changes\n[Kafka over SASL, cp.membership.changed]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "d12b2b439733",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "7cd5c3a0b3f3",
			"type": "arrow",
			"x": 760,
			"y": 1105,
			"width": 105,
			"height": 187,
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
			"seed": 1907163828,
			"version": 2,
			"versionNonce": 424183879,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "GA6kOhjR",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aahq",
			"points": [
				[
					0,
					0
				],
				[
					-50,
					0
				],
				[
					-50,
					187
				],
				[
					-105,
					187
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "f16859970e1f",
				"mode": "orbit",
				"fixedPoint": [
					0.09090909090909025,
					0.9090909090909091
				]
			},
			"endBinding": {
				"elementId": "350543a4a12a",
				"mode": "orbit",
				"fixedPoint": [
					0.5043478260869585,
					0.4956521739130435
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "GA6kOhjR",
			"type": "text",
			"x": 652.6337890625,
			"y": 1183.5,
			"width": 114.732421875,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1415268339,
			"version": 2,
			"versionNonce": 647636977,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aahr",
			"text": "Creates and captures\nPremium payments",
			"originalText": "Creates and captures\nPremium payments",
			"rawText": "Creates and captures\nPremium payments",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "7cd5c3a0b3f3",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "989c4089b8ed",
			"type": "arrow",
			"x": 540,
			"y": 1350,
			"width": 0,
			"height": 585,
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
			"seed": 1846387588,
			"version": 2,
			"versionNonce": 1212010582,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "ntU3W6BX",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aahs",
			"points": [
				[
					0,
					0
				],
				[
					0,
					218
				],
				[
					0,
					585
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "350543a4a12a",
				"mode": "orbit",
				"fixedPoint": [
					0.4924496104710393,
					0.5075503895289587
				]
			},
			"endBinding": {
				"elementId": "230357c7a981",
				"mode": "orbit",
				"fixedPoint": [
					0.4422989532020184,
					0.44229895320202106
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "ntU3W6BX",
			"type": "text",
			"x": 482.6337890625,
			"y": 1538,
			"width": 114.732421875,
			"height": 60,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1827962693,
			"version": 2,
			"versionNonce": 1957361525,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aaht",
			"text": "Creates and captures\nPremium payments\n[REST over HTTPS,\nJSON]",
			"originalText": "Creates and captures\nPremium payments\n[REST over HTTPS, JSON]",
			"rawText": "Creates and captures\nPremium payments\n[REST over HTTPS, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "989c4089b8ed",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "77febcf79f35",
			"type": "arrow",
			"x": 655,
			"y": 1060,
			"width": 105,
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
			"seed": 104085451,
			"version": 2,
			"versionNonce": 1175681369,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "f1Lcm7Np",
					"type": "text"
				}
			],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aahu",
			"points": [
				[
					0,
					0
				],
				[
					105,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "c82f6951ff6c",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"elementId": "f16859970e1f",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "f1Lcm7Np",
			"type": "text",
			"x": 672.478515625,
			"y": 1045,
			"width": 70.04296875,
			"height": 30,
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1419509390,
			"version": 2,
			"versionNonce": 857820998,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aahv",
			"text": "Ends expired\nplans",
			"originalText": "Ends expired\nplans",
			"rawText": "Ends expired\nplans",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "77febcf79f35",
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "65c04b6f9fa4",
			"type": "rectangle",
			"x": 20,
			"y": 2100,
			"width": 1420,
			"height": 206.75,
			"angle": 0,
			"strokeColor": "#666666",
			"backgroundColor": "#ffffff",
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
			"seed": 945220081,
			"version": 2,
			"versionNonce": 865095486,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aahw",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "vLG5YTeL",
			"type": "text",
			"x": 36,
			"y": 2114,
			"width": 1062.048,
			"height": 178.75,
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
			"seed": 925593983,
			"version": 2,
			"versionNonce": 792953232,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795720000000,
			"link": null,
			"locked": false,
			"index": "aahx",
			"text": "Legend\nElement types: Software System boundary, Container boundary, Container, Partner system, Software System, Component and Component Group.\nThin solid frames show boundaries; dashed frames show named groups such as service/, partner/ and Internal API.\nBlue box: neighbouring Container (#438DD5); light blue box: Component (#85BBF0); grey box: Partner / external Software System (#999999).\nIn-process arrows omit protocols; database and cache arrows state purpose only; REST and Kafka arrows show their protocol and topic or data format.\nNeighboring containers, partner systems and external systems are abstract; no internals are shown.\nA Partner system is the subsystem of the other team in the squad.\nThe Kafka broker is not drawn. An arrow labelled [Kafka over SASL, <topic>] is a message on that topic; every subsystem connects to the broker with its own SASL/SCRAM user.\nWhen we draw an arrow connects to a group, the 'from' container has a relationship to ALL inner group elements.\nWhen we draw an arrow connects a group to an element, ALL elements in the group has a relationship the connected element.\nScope: every container and system that talks to Premium Service directly on the backend container diagram (T27). Service Discovery is not drawn; every service registers with it on T27.",
			"originalText": "Legend\nElement types: Software System boundary, Container boundary, Container, Partner system, Software System, Component and Component Group.\nThin solid frames show boundaries; dashed frames show named groups such as service/, partner/ and Internal API.\nBlue box: neighbouring Container (#438DD5); light blue box: Component (#85BBF0); grey box: Partner / external Software System (#999999).\nIn-process arrows omit protocols; database and cache arrows state purpose only; REST and Kafka arrows show their protocol and topic or data format.\nNeighboring containers, partner systems and external systems are abstract; no internals are shown.\nA Partner system is the subsystem of the other team in the squad.\nThe Kafka broker is not drawn. An arrow labelled [Kafka over SASL, <topic>] is a message on that topic; every subsystem connects to the broker with its own SASL/SCRAM user.\nWhen we draw an arrow connects to a group, the 'from' container has a relationship to ALL inner group elements.\nWhen we draw an arrow connects a group to an element, ALL elements in the group has a relationship the connected element.\nScope: every container and system that talks to Premium Service directly on the backend container diagram (T27). Service Discovery is not drawn; every service registers with it on T27.",
			"rawText": "Legend\nElement types: Software System boundary, Container boundary, Container, Partner system, Software System, Component and Component Group.\nThin solid frames show boundaries; dashed frames show named groups such as service/, partner/ and Internal API.\nBlue box: neighbouring Container (#438DD5); light blue box: Component (#85BBF0); grey box: Partner / external Software System (#999999).\nIn-process arrows omit protocols; database and cache arrows state purpose only; REST and Kafka arrows show their protocol and topic or data format.\nNeighboring containers, partner systems and external systems are abstract; no internals are shown.\nA Partner system is the subsystem of the other team in the squad.\nThe Kafka broker is not drawn. An arrow labelled [Kafka over SASL, <topic>] is a message on that topic; every subsystem connects to the broker with its own SASL/SCRAM user.\nWhen we draw an arrow connects to a group, the 'from' container has a relationship to ALL inner group elements.\nWhen we draw an arrow connects a group to an element, ALL elements in the group has a relationship the connected element.\nScope: every container and system that talks to Premium Service directly on the backend container diagram (T27). Service Discovery is not drawn; every service registers with it on T27.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"created": null,
			"hasTextLink": false,
			"labelPosition": null,
			"baseFontSize": null
		},
		{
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
			"seed": 900012,
			"version": 1,
			"versionNonce": 900013,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "cc402df5"
				}
			],
			"updated": 1796000000000,
			"link": null,
			"locked": false,
			"id": "bfffcf46c04b",
			"type": "arrow",
			"lastCommittedPoint": null,
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"startBinding": {
				"elementId": "fd51b2a2db06",
				"mode": "orbit",
				"fixedPoint": [
					0.35185185185185186,
					1
				]
			},
			"endBinding": {
				"elementId": "5244719b41e2",
				"mode": "orbit",
				"fixedPoint": [
					0,
					0.5166666666666667
				]
			},
			"x": 1560,
			"y": 1580,
			"points": [
				[
					0,
					0
				],
				[
					0,
					187
				],
				[
					160,
					187
				],
				[
					320,
					187
				],
				[
					450,
					187
				]
			],
			"width": 450,
			"height": 187
		},
		{
			"angle": 0,
			"strokeColor": "#1a1a1a",
			"backgroundColor": "#ffffff",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 900014,
			"version": 1,
			"versionNonce": 900015,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1796000000000,
			"link": null,
			"locked": false,
			"id": "cc402df5",
			"type": "text",
			"x": 1602.604,
			"y": 1752,
			"width": 234.792,
			"height": 30,
			"text": "Requests event and expiry notifications\n[Kafka over SASL, cp.notification.requested]",
			"originalText": "Requests event and expiry notifications\n[Kafka over SASL, cp.notification.requested]",
			"rawText": "Requests event and expiry notifications\n[Kafka over SASL, cp.notification.requested]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "bfffcf46c04b",
			"lineHeight": 1.25,
			"autoResize": true
		}
	],
	"appState": {
		"theme": "light",
		"viewBackgroundColor": "#ffffff",
		"currentItemStrokeColor": "#1a1a1a",
		"currentItemBackgroundColor": "transparent",
		"currentItemFillStyle": "solid",
		"currentItemStickynoteStrokeColor": "#1e1e1e",
		"currentItemStrokeWidthKey": "medium",
		"currentItemStrokeVariability": "constant",
		"currentItemStrokeStyle": "solid",
		"currentItemRoughness": 0,
		"currentItemOpacity": 100,
		"currentItemFontFamily": 2,
		"currentItemFontSize": 20,
		"currentItemTextAlign": "left",
		"currentItemStartArrowhead": null,
		"currentItemEndArrowhead": "arrow",
		"currentItemArrowType": "round",
		"currentItemFrameRole": null,
		"scrollX": 64.99940246066683,
		"scrollY": 67.61852491440256,
		"zoom": {
			"value": 0.334706
		},
		"currentItemRoundness": "round",
		"gridSize": 20,
		"gridStep": 5,
		"gridModeEnabled": false,
		"gridColor": {
			"Bold": "rgba(179, 179, 179, 0.5)",
			"Regular": "rgba(204, 204, 204, 0.5)"
		},
		"colorTopPicks": {
			"elementStroke": null,
			"elementBackground": null,
			"bucketFill": null,
			"stickyNoteStroke": null,
			"stickyNoteBackground": null
		},
		"fontTopPicks": null,
		"currentStrokeOptions": null,
		"frameRendering": {
			"enabled": true,
			"clip": true,
			"name": true,
			"outline": true,
			"markerName": true,
			"markerEnabled": true
		},
		"objectsSnapModeEnabled": false,
		"activeTool": {
			"type": "selection",
			"customType": null,
			"locked": false,
			"fromSelection": false,
			"lastActiveTool": null
		},
		"disableContextMenu": false,
		"bindingPreference": "enabled",
		"isMidpointSnappingEnabled": true,
		"boxSelectionMode": "contain",
		"inputDevice": "auto",
		"showHints": true
	},
	"files": {}
}
```
%%