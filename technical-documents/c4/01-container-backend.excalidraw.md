---

excalidraw-plugin: parsed
excalidraw-autoexport: svg
tags: [c4, excalidraw, container, backend, pps]
aliases: [Backend Container Diagram, T27]

---
==⚠  Switch to EXCALIDRAW VIEW in the MORE OPTIONS menu of this document. ⚠== You can decompress Drawing data with the command palette: 'Decompress current Excalidraw file'. For more info check in plugin settings under 'Saving'


# Excalidraw Data

## Text Elements
Container Diagram: Backend (Microservices) ^276d9b54

Customer Portal, Team 18. Draft for the Milestone 1 Progress Meeting on 2026-11-27 (T27). Review Service follows the merged T34 and T35; the other services, the gateway and the stores follow
c4-rules/02 section 2.1 and the bounded-context proposal until T03, T10, T16 and T26 are merged. Topic names with the PMS are provisional until the PMS contract (T65, T66) is merged. ^00590300

Customer Portal ^7f186400

[Software System] ^45570400

Backend ^1523a200

[Software System] ^19e4d900

Microservices ^3ecc3d00

[Container Group] ^57db7100

Frontend ^544aa700




[Software System]

React web app for customers and admins. Calls the
backend only through the API Gateway. ^22146300

Rate Limit Store ^06e0d700




[Container: Redis]

Request counters of the gateway's rate
limits. ^58975200

Service Discovery x 2 ^555d9910




[Container: Eureka]

Where each microservice instance runs.
Registration needs credentials.
Runs 2 instances, shared with the Provider Portal. ^7e8a3c00

API Gateway ^3cd7bc40




[Container: Spring Cloud Gateway]

Single entry: routes requests to healthy instances and
answers 503 when none is available, rate limits, first token
check, circuit breaker for login. ^27573c40

Token Revocation Store ^5e361f00




[Container: Redis]

Dedicated store of revoked tokens,
checked on every signed-in request. ^1b43d600

Identity Cache ^66448340




[Container: Redis]

Email and phone to account shard;
failed-login counters. ^38158200

Identity Service x 2 ^0b7f2800




[Container: Spring Boot]

Registers customers, handles local and Google SSO
login, issues and revokes JWE tokens, manages profiles
and avatars. Runs 2 instances registered with Service
Discovery. ^5029cd80

Notification Service ^29c45e00




[Container: Spring Boot]

Sends emails and real-time in-app notifications, and
keeps them in an inbox for customers who are offline. ^4e86c600

Premium Service ^24d685c0




[Container: Spring Boot]

Sells the annual Premium plan, manages regional events
and favorites, and forwards event suggestions from the
Provider Portal. ^38f47b00

Order Service ^05dd3800




[Container: Spring Boot]

Quotes and books rooms through the Provider Portal or
the PMS, pays them into escrow and tracks booking
outcomes. ^5543e740

Review Service x 2 ^0ba8a240




[Container: Spring Boot]

Stores customer reviews and calculates rating statistics.
Runs 2 instances registered with Service Discovery. ^14843d00

Search Service ^06ec6700




[Container: Spring Boot]

Forwards room searches to the Provider Portal, or to the
PMS for cities of the partner squad, and caches cities
and result pages. ^2e842200

Identity Directory
Database ^2f7c9c00





[Container: PostgreSQL
Database]

Every email and phone with its
account shard; keeps emails
unique. ^6d529c00

Account Shard 1
Database ^446cc300





[Container: PostgreSQL
Database]

Accounts whose country of
residence maps to shard 1. ^1455ca80

Account Shard 2
Database ^4051da00





[Container: PostgreSQL
Database]

Accounts whose country of
residence maps to shard 2. ^339f7200

Avatar Storage ^687df800




[Container: MinIO]

Resized avatar images, stored
by object key. ^26d8a800

Notification Database ^034b6600




[Container: PostgreSQL
Database]

Notifications, the inbox of
offline customers and email
deliveries. ^076d7600

Premium Cache ^3746e300




[Container: Redis]

Published event list, 5
minutes. ^267acf00

Premium Database ^5250b900




[Container: PostgreSQL
Database]

Memberships, Premium
purchases, regional events,
favorites, suggestions. ^7b971d40

Order Database ^33bf8340




[Container: PostgreSQL
Database]

Orders, payments, the outbox
and copies of membership and
reviews. ^540c8200

Review Cache ^74bfe100




[Container: Redis]

Shard lookups, rating
statistics and answers
already sent. ^7d8e6500

Review Routing
Database ^63385840





[Container: PostgreSQL
Database]

Shard directory, customer
index, preset options. ^21e71b00

Review Shard 1
Database ^57db8d00





[Container: PostgreSQL
Database]

Reviews, archive and outbox
of shard 1. Shard key
providerId. ^5e6f0140

Review Shard 2
Database ^4fde5ec0





[Container: PostgreSQL
Database]

Reviews, archive and outbox
of shard 2. Shard key
providerId. ^5ddce840

Review Shard 3
Database ^4b5aee00





[Container: PostgreSQL
Database]

Reviews, archive and outbox
of shard 3. Shard key
providerId. ^6fba9600

Search Cache ^35924e00




[Container: Redis]

Cities for 24 hours, result
pages for 60 seconds. ^13617640

Google Identity ^618f4700




[Software System]

Google sign-in (OpenID Connect) for SSO
registration and login. ^7aad1e00

Email Provider ^49db3640




[Software System]

SMTP relay that delivers emails. ^34161100

PayPal ^1c332e00




[Software System]

Sandbox payments: Premium purchases and escrow booking
payments. ^5eb2d540

Property Management System (PMS) ^18f20100



[Software System]

Shared by Squad 9 and Squad 10 on Machine 5. Holds the rooms both squads
share, relays bookings to the Provider Portal that owns the room, and asks for
ratings. ^3b920440

Provider Portal ^04317600



[Partner system]

Team 17 subsystem: providers, rooms, availability, bookings, escrow release and
refund, event suggestions. ^2d82f400

Make API Calls
[REST over HTTPS, JSON] ^43c2eb00

Opens the notification channel
[WebSocket, JSON] ^09426300

Looks up healthy
instances [REST, JSON] ^6a66cf00

Registers on start-up
and sends heartbeats
[REST, JSON] ^49069b40

Reads/Writes request counters ^751bf500

Checks token revocation ^144d25c0

Checks token revocation ^1341d540

Writes revoked tokens ^3c628000

Reads/Writes shard routing
and failed-login counters ^3c8e4600

Routes /api/identity/**
[REST, JSON] ^5260ee40

Routes
/api/notification/**
[REST, JSON] ^0c659000

Opens the
notification channel
[WebSocket, JSON] ^633af600

Routes /api/premium/**
[REST, JSON] ^54949000

Routes /api/order/**
[REST, JSON] ^267e6000

Routes /api/review/**
[REST, JSON] ^5b967000

Routes /api/search/**
[REST, JSON] ^0070e700

Requests activation
and unlock emails
[Kafka over SASL,
cp.account.registered,
cp.account.locked] ^00c8c800

Requests event and
expiry notifications
[Kafka over SASL,
cp.notification.requested] ^4d4c3600

Reports membership
changes
[Kafka over SASL,
cp.membership.changed] ^6ae69e00

Reports reviewed and
archived reviews
[Kafka over SASL,
cp.review.created,
cp.review.archived] ^16a2a600

Reports booking results
[Kafka over SASL, cp.order.confirmed,
cp.order.cancelled] ^728e6400

Reads/Writes the email
and phone directory ^5c672c40

Reads/Writes
accounts of shard 1 ^2a01ca78

Reads/Writes
accounts of shard 2 ^3a265300

Reads/Writes
avatar images ^1cb3b500

Reads/Writes
notifications and
email deliveries ^52392e00

Reads/Writes the
published event list ^46c92600

Reads/Writes
memberships,
purchases, events,
favorites, suggestions,
the city copy
and the outbox ^7c274e40

Reads/Writes
quotes, orders,
payments, outcomes,
replicas and
messaging tables ^047abf00

Reads/Writes shard
lookups and rating
statistics ^12c3fe38

Reads/Writes
shard directory,
customer index,
preset options ^46adca00

Reads/Writes
reviews, archive
and outbox ^72fb1940

Reads/Writes
reviews, archive
and outbox ^1884fe00

Reads/Writes
reviews, archive
and outbox ^429e7500

Reads/Writes cities
and result pages ^2201d800

Authenticates SSO users
[OpenID Connect over HTTPS] ^66ab1300

Sends emails
[SMTP] ^7e573840

Creates and captures
Premium payments
[REST over HTTPS, JSON] ^456d6400

Authorizes, captures and
refunds booking payments
[REST over HTTPS, JSON] ^0b768400

Requests partner quotes, bookings and cancellations
[Kafka over SASL, pms.booking.quote.request,
pms.booking.create.request, pms.booking.cancel.request] ^0ede2700

Returns partner quotes, booking results and outcomes
[Kafka over SASL, pms.booking.quote.response, pms.booking.create.response,
pms.booking.cancel.response, pms.booking.outcome] ^0f2ade00

Requests rating summaries and reviews of shared providers
[Kafka over SASL, pms.rating.summaries.request,
pms.rating.reviews.request] ^1dac6c00

Returns rating summaries and reviews
[Kafka over SASL, pms.rating.summaries.response,
pms.rating.reviews.response] ^6b0d9b00

Searches the partner squad's providers and rooms
[Kafka over SASL, pms.search.cities.request,
pms.search.providers.request, pms.search.rooms.request] ^031ee240

Returns partner-squad search results
[Kafka over SASL, pms.search.cities.response,
pms.search.providers.response, pms.search.rooms.response] ^5261cb40

Searches providers and rooms
[Kafka over SASL, rs.search.providers.request,
rs.search.rooms.request] ^32e04a40

Returns search results
[Kafka over SASL, rs.search.providers.response,
rs.search.rooms.response] ^45b65c40

Gets supported cities
[REST over HTTPS, JSON] ^638a1f40

Requests rating statistics, summaries and reviews
[Kafka over SASL, rs.rating.statistics.request,
rs.rating.summaries.request, rs.rating.reviews.request] ^1948ea00

Returns rating statistics, summaries and reviews
[Kafka over SASL, rs.rating.statistics.response,
rs.rating.summaries.response, rs.rating.reviews.response] ^0ce4a200

Asks for review eligibility
[Kafka over SASL, rs.booking.eligibility.request] ^3d43a400

Returns review eligibility
[Kafka over SASL, rs.booking.eligibility.response] ^00180f40

Requests quotes, bookings and cancellations
[Kafka over SASL, rs.booking.quote.request,
rs.booking.create.request, rs.booking.cancel.request] ^1d1ee800

Returns quotes and booking results, sends outcomes
[Kafka over SASL, rs.booking.quote.response, rs.booking.create.response,
rs.booking.cancel.response, rs.booking.outcome] ^327e0700

Reads booking status when an outcome is missing
[REST over HTTPS, JSON] ^50a2b300

Sends event favorites
[Kafka over SASL, rs.event.favorite] ^6f87a900

Publishes event suggestions
[Kafka over SASL, rs.event.notification] ^08d3bb40

Gets supported cities
[REST over HTTPS, JSON] ^60360800

Legend ^6ad39e00

Container ^2456a500

Container that runs N instances: N stacked boxes, the name ends with x N ^74468c00

Container that stores data: PostgreSQL database or object storage ^0fbe8f40

Software System that belongs to the Customer Portal ^2ac3fc40

Software System outside the Customer Portal, or the Partner system ^1ec13e00

Boundary of a software system (name and type in the lower left corner) ^44c5ea00

Group of containers ^59864f00

Relationship from the caller or sender to the receiver ^2b241b00

A Partner system is the subsystem of the other team in the squad.

The Kafka broker is not drawn. An arrow labelled [Kafka over SASL, <topic>] is a message on that topic; every subsystem connects
to the broker with its own SASL/SCRAM user.

Text in [brackets] gives the protocol and the format or topic. Arrows to databases and caches give the purpose only.

When we draw an arrow connects to a group, the 'from' container has a relationship to ALL inner group elements.

When we draw an arrow connects a group to an element, ALL elements in the group has a relationship the connected element.

Each shard is its own cylinder; its description names the shard key. A container that runs several instances is drawn as that many
stacked boxes; its description gives the same count. ^5f036700

%%
## Drawing
```json
{
	"type": "excalidraw",
	"version": 2,
	"source": "https://github.com/zsviczian/obsidian-excalidraw-plugin",
	"elements": [
		{
			"id": "276d9b54",
			"type": "text",
			"x": 0,
			"y": 0,
			"width": 636.576,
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
			"seed": 636939008,
			"version": 1,
			"versionNonce": 666648320,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Container Diagram: Backend (Microservices)",
			"originalText": "Container Diagram: Backend (Microservices)",
			"rawText": "Container Diagram: Backend (Microservices)",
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
			"id": "00590300",
			"type": "text",
			"x": 0,
			"y": 50,
			"width": 1296.375,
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
			"seed": 382760761,
			"version": 1,
			"versionNonce": 1781289344,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Customer Portal, Team 18. Draft for the Milestone 1 Progress Meeting on 2026-11-27 (T27). Review Service follows the merged T34 and T35; the other services, the gateway and the stores follow\nc4-rules/02 section 2.1 and the bounded-context proposal until T03, T10, T16 and T26 are merged. Topic names with the PMS are provisional until the PMS contract (T65, T66) is merged.",
			"originalText": "Customer Portal, Team 18. Draft for the Milestone 1 Progress Meeting on 2026-11-27 (T27). Review Service follows the merged T34 and T35; the other services, the gateway and the stores follow\nc4-rules/02 section 2.1 and the bounded-context proposal until T03, T10, T16 and T26 are merged. Topic names with the PMS are provisional until the PMS contract (T65, T66) is merged.",
			"rawText": "Customer Portal, Team 18. Draft for the Milestone 1 Progress Meeting on 2026-11-27 (T27). Review Service follows the merged T34 and T35; the other services, the gateway and the stores follow\nc4-rules/02 section 2.1 and the bounded-context proposal until T03, T10, T16 and T26 are merged. Topic names with the PMS are provisional until the PMS contract (T65, T66) is merged.",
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
			"id": "r3eb3e4005a1",
			"type": "rectangle",
			"x": 0,
			"y": 150,
			"width": 4450,
			"height": 1630,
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
			"seed": 1705321472,
			"version": 1,
			"versionNonce": 1883800576,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "a2",
			"_name": "Customer Portal"
		},
		{
			"id": "7f186400",
			"type": "text",
			"x": 16,
			"y": 1729.75,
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
			"seed": 1675281408,
			"version": 1,
			"versionNonce": 1138598912,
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
			"id": "45570400",
			"type": "text",
			"x": 16,
			"y": 1749.75,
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
			"seed": 558162944,
			"version": 1,
			"versionNonce": 2144158720,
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
			"id": "r0d1e24001cc",
			"type": "rectangle",
			"x": 320,
			"y": 380,
			"width": 4090,
			"height": 850,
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
			"seed": 1800208256,
			"version": 1,
			"versionNonce": 1117911552,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "a5",
			"_name": "Backend"
		},
		{
			"id": "1523a200",
			"type": "text",
			"x": 336,
			"y": 1179.75,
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
			"seed": 663235136,
			"version": 1,
			"versionNonce": 1062841600,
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
			"id": "19e4d900",
			"type": "text",
			"x": 336,
			"y": 1199.75,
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
			"seed": 378443072,
			"version": 1,
			"versionNonce": 1001340032,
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
			"id": "r190bf2805cf",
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
			"seed": 185577984,
			"version": 1,
			"versionNonce": 703265344,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "a795cab002a8"
				},
				{
					"type": "arrow",
					"id": "a36e7360016e"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "a8",
			"_name": "Microservices"
		},
		{
			"id": "3ecc3d00",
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
			"seed": 629942528,
			"version": 1,
			"versionNonce": 1730913536,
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
			"id": "57db7100",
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
			"seed": 719146240,
			"version": 1,
			"versionNonce": 1001388288,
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
			"id": "r2082f880727",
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
				"1dcb350017ab"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 250186752,
			"version": 1,
			"versionNonce": 1243139136,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "22146300"
				},
				{
					"type": "arrow",
					"id": "a286ed440655"
				},
				{
					"type": "arrow",
					"id": "a3e5ae400162"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "aB",
			"_name": "Frontend"
		},
		{
			"id": "544aa700",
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
				"1dcb350017ab"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1286294272,
			"version": 1,
			"versionNonce": 1472798464,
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
			"id": "22146300",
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
				"1dcb350017ab"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1255692032,
			"version": 1,
			"versionNonce": 312425216,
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
			"containerId": "r2082f880727",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aD"
		},
		{
			"id": "r2ecb3c0040d",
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
				"13c64f406315"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 438844416,
			"version": 1,
			"versionNonce": 1298775104,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "58975200"
				},
				{
					"type": "arrow",
					"id": "a4cf07a00639"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "aE",
			"_name": "Rate Limit Store"
		},
		{
			"id": "06e0d700",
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
				"13c64f406315"
			],
			"frameId": null,
			"roundness": null,
			"seed": 960346944,
			"version": 1,
			"versionNonce": 1104570880,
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
			"id": "58975200",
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
				"13c64f406315"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1063918080,
			"version": 1,
			"versionNonce": 1880703488,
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
			"containerId": "r2ecb3c0040d",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aG"
		},
		{
			"id": "r1ec3bd701e0",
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
				"78dd4a001ec4"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 131807560,
			"version": 1,
			"versionNonce": 246449386,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"_back": true,
			"index": "aGV"
		},
		{
			"id": "r33fbfa40360",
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
				"78dd4a001ec4"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 8726784,
			"version": 1,
			"versionNonce": 19965240,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "7e8a3c00"
				},
				{
					"type": "arrow",
					"id": "a065f4e3877b"
				},
				{
					"type": "arrow",
					"id": "a795cab002a8"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "aH",
			"_name": "Service Discovery"
		},
		{
			"id": "555d9910",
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
				"78dd4a001ec4"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1339898880,
			"version": 2,
			"versionNonce": 1843479638,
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
			"id": "7e8a3c00",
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
				"78dd4a001ec4"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1730395136,
			"version": 2,
			"versionNonce": 1058910435,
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
			"containerId": "r33fbfa40360",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aJ"
		},
		{
			"id": "r3aadbc00534",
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
				"7374bc0021fc"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 990821376,
			"version": 1,
			"versionNonce": 177093632,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "27573c40"
				},
				{
					"type": "arrow",
					"id": "a286ed440655"
				},
				{
					"type": "arrow",
					"id": "a3e5ae400162"
				},
				{
					"type": "arrow",
					"id": "a065f4e3877b"
				},
				{
					"type": "arrow",
					"id": "a4cf07a00639"
				},
				{
					"type": "arrow",
					"id": "a21588940140"
				},
				{
					"type": "arrow",
					"id": "a25a7ce007d3"
				},
				{
					"type": "arrow",
					"id": "a45c12940355"
				},
				{
					"type": "arrow",
					"id": "a6f7156007f7"
				},
				{
					"type": "arrow",
					"id": "a3f003e404b9"
				},
				{
					"type": "arrow",
					"id": "a62722000705"
				},
				{
					"type": "arrow",
					"id": "a118230003f0"
				},
				{
					"type": "arrow",
					"id": "a17458040072"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "aK",
			"_name": "API Gateway"
		},
		{
			"id": "3cd7bc40",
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
				"7374bc0021fc"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2092357376,
			"version": 1,
			"versionNonce": 425442304,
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
			"id": "27573c40",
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
				"7374bc0021fc"
			],
			"frameId": null,
			"roundness": null,
			"seed": 771774208,
			"version": 1,
			"versionNonce": 2057779968,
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
			"containerId": "r3aadbc00534",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aM"
		},
		{
			"id": "r023907003c6",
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
				"4f2e4f006cc9"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 934258432,
			"version": 1,
			"versionNonce": 1689012992,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "1b43d600"
				},
				{
					"type": "arrow",
					"id": "a21588940140"
				},
				{
					"type": "arrow",
					"id": "a36e7360016e"
				},
				{
					"type": "arrow",
					"id": "a078e7a406e6"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "aN",
			"_name": "Token Revocation Store"
		},
		{
			"id": "5e361f00",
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
				"4f2e4f006cc9"
			],
			"frameId": null,
			"roundness": null,
			"seed": 343761664,
			"version": 1,
			"versionNonce": 2139969344,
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
			"id": "1b43d600",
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
				"4f2e4f006cc9"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1259753024,
			"version": 2,
			"versionNonce": 609448062,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795945412019,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Container: Redis]\n\nDedicated store of revoked tokens,\nchecked on every signed-in request.",
			"originalText": "\n\n\n[Container: Redis]\n\nDedicated store of revoked tokens,\nchecked on every signed-in request.",
			"rawText": "\n\n\n[Container: Redis]\n\nDedicated store of revoked tokens,\nchecked on every signed-in request.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r023907003c6",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aP"
		},
		{
			"id": "r397b04000c9",
			"type": "rectangle",
			"x": 40,
			"y": 990,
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
				"78d99d402211"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1251034176,
			"version": 1,
			"versionNonce": 203800320,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "38158200"
				},
				{
					"type": "arrow",
					"id": "a334cd0001f1"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "aQ",
			"_name": "Identity Cache"
		},
		{
			"id": "66448340",
			"type": "text",
			"x": 112.47200000000001,
			"y": 1002,
			"width": 115.056,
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
				"78d99d402211"
			],
			"frameId": null,
			"roundness": null,
			"seed": 782864896,
			"version": 1,
			"versionNonce": 1957648896,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Identity Cache",
			"originalText": "Identity Cache",
			"rawText": "Identity Cache",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aR"
		},
		{
			"id": "38158200",
			"type": "text",
			"x": 69.5555,
			"y": 995,
			"width": 200.889,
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
				"78d99d402211"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2059700736,
			"version": 1,
			"versionNonce": 1673196032,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Container: Redis]\n\nEmail and phone to account shard;\nfailed-login counters.",
			"originalText": "\n\n\n[Container: Redis]\n\nEmail and phone to account shard;\nfailed-login counters.",
			"rawText": "\n\n\n[Container: Redis]\n\nEmail and phone to account shard;\nfailed-login counters.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r397b04000c9",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aS"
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
				"18553a002ff5"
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
			"index": "aT"
		},
		{
			"id": "r142105007f9",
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
				"18553a002ff5"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1758808064,
			"version": 1,
			"versionNonce": 1321195520,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5029cd80"
				},
				{
					"type": "arrow",
					"id": "a078e7a406e6"
				},
				{
					"type": "arrow",
					"id": "a334cd0001f1"
				},
				{
					"type": "arrow",
					"id": "a25a7ce007d3"
				},
				{
					"type": "arrow",
					"id": "a4be0e1404ae"
				},
				{
					"type": "arrow",
					"id": "a73262c0030a"
				},
				{
					"type": "arrow",
					"id": "a37b2ff007ae"
				},
				{
					"type": "arrow",
					"id": "a06a7b0000d0"
				},
				{
					"type": "arrow",
					"id": "a74b4ff40025"
				},
				{
					"type": "arrow",
					"id": "a7b29a300326"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "aU",
			"_name": "Identity Service x 2"
		},
		{
			"id": "0b7f2800",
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
				"18553a002ff5"
			],
			"frameId": null,
			"roundness": null,
			"seed": 324286528,
			"version": 1,
			"versionNonce": 629121920,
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
			"index": "aV"
		},
		{
			"id": "5029cd80",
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
				"18553a002ff5"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1332326400,
			"version": 1,
			"versionNonce": 597696512,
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
			"containerId": "r142105007f9",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aW"
		},
		{
			"id": "r135ef0004c8",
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
				"34edd0005ea1"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 244886272,
			"version": 1,
			"versionNonce": 2098921280,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "4e86c600"
				},
				{
					"type": "arrow",
					"id": "a45c12940355"
				},
				{
					"type": "arrow",
					"id": "a6f7156007f7"
				},
				{
					"type": "arrow",
					"id": "a4be0e1404ae"
				},
				{
					"type": "arrow",
					"id": "a2f0bc0001c8"
				},
				{
					"type": "arrow",
					"id": "a46c9e4007f6"
				},
				{
					"type": "arrow",
					"id": "a07b64840742"
				},
				{
					"type": "arrow",
					"id": "a1d245a0017e"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "aX",
			"_name": "Notification Service"
		},
		{
			"id": "29c45e00",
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
				"34edd0005ea1"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1363162624,
			"version": 1,
			"versionNonce": 1825254912,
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
			"index": "aY"
		},
		{
			"id": "4e86c600",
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
				"34edd0005ea1"
			],
			"frameId": null,
			"roundness": null,
			"seed": 599162368,
			"version": 1,
			"versionNonce": 1125635584,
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
			"containerId": "r135ef0004c8",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aZ"
		},
		{
			"id": "r1aaa9e000ac",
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
				"585a4e007637"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 793708928,
			"version": 1,
			"versionNonce": 311180160,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "38f47b00"
				},
				{
					"type": "arrow",
					"id": "a3f003e404b9"
				},
				{
					"type": "arrow",
					"id": "a2f0bc0001c8"
				},
				{
					"type": "arrow",
					"id": "a28327e0073e"
				},
				{
					"type": "arrow",
					"id": "a253efe00013"
				},
				{
					"type": "arrow",
					"id": "a7dc82e00203"
				},
				{
					"type": "arrow",
					"id": "a7dd5e400178"
				},
				{
					"type": "arrow",
					"id": "a1124df0002a"
				},
				{
					"type": "arrow",
					"id": "a1d42680020f"
				},
				{
					"type": "arrow",
					"id": "a1a9e1840023"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "aa",
			"_name": "Premium Service"
		},
		{
			"id": "24d685c0",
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
				"585a4e007637"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1050125056,
			"version": 1,
			"versionNonce": 1815779072,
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
			"index": "ab"
		},
		{
			"id": "38f47b00",
			"type": "text",
			"x": 1935.6215,
			"y": 865,
			"width": 328.757,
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
				"585a4e007637"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1603440384,
			"version": 1,
			"versionNonce": 1928925952,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Container: Spring Boot]\n\nSells the annual Premium plan, manages regional events\nand favorites, and forwards event suggestions from the\nProvider Portal.",
			"originalText": "\n\n\n[Container: Spring Boot]\n\nSells the annual Premium plan, manages regional events\nand favorites, and forwards event suggestions from the\nProvider Portal.",
			"rawText": "\n\n\n[Container: Spring Boot]\n\nSells the annual Premium plan, manages regional events\nand favorites, and forwards event suggestions from the\nProvider Portal.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r1aaa9e000ac",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ac"
		},
		{
			"id": "r184a5a001b1",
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
				"09d74700324b"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1156261248,
			"version": 1,
			"versionNonce": 2123114496,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5543e740"
				},
				{
					"type": "arrow",
					"id": "a62722000705"
				},
				{
					"type": "arrow",
					"id": "a28327e0073e"
				},
				{
					"type": "arrow",
					"id": "a42be060074b"
				},
				{
					"type": "arrow",
					"id": "a46c9e4007f6"
				},
				{
					"type": "arrow",
					"id": "a4f16a4006a9"
				},
				{
					"type": "arrow",
					"id": "a6b70040077e"
				},
				{
					"type": "arrow",
					"id": "a5d9dd9802d7"
				},
				{
					"type": "arrow",
					"id": "a1570e240438"
				},
				{
					"type": "arrow",
					"id": "a4a9a28002bd"
				},
				{
					"type": "arrow",
					"id": "a73f5570069f"
				},
				{
					"type": "arrow",
					"id": "a56e7430048e"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "ad",
			"_name": "Order Service"
		},
		{
			"id": "05dd3800",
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
				"09d74700324b"
			],
			"frameId": null,
			"roundness": null,
			"seed": 910231616,
			"version": 1,
			"versionNonce": 196358912,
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
			"index": "ae"
		},
		{
			"id": "5543e740",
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
				"09d74700324b"
			],
			"frameId": null,
			"roundness": null,
			"seed": 434054656,
			"version": 1,
			"versionNonce": 1704418880,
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
			"containerId": "r184a5a001b1",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "af"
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
				"05aad1001b69"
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
			"index": "ag"
		},
		{
			"id": "r7711f480462",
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
				"05aad1001b69"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 671068672,
			"version": 1,
			"versionNonce": 471529984,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "14843d00"
				},
				{
					"type": "arrow",
					"id": "a118230003f0"
				},
				{
					"type": "arrow",
					"id": "a42be060074b"
				},
				{
					"type": "arrow",
					"id": "a57ef9080320"
				},
				{
					"type": "arrow",
					"id": "a5b3fe900093"
				},
				{
					"type": "arrow",
					"id": "a66e02240555"
				},
				{
					"type": "arrow",
					"id": "a095590006b4"
				},
				{
					"type": "arrow",
					"id": "a694ae50044a"
				},
				{
					"type": "arrow",
					"id": "a7d124540216"
				},
				{
					"type": "arrow",
					"id": "a38f3ab003fd"
				},
				{
					"type": "arrow",
					"id": "a14dcce007cc"
				},
				{
					"type": "arrow",
					"id": "a1120c1000bc"
				},
				{
					"type": "arrow",
					"id": "a0159d900495"
				},
				{
					"type": "arrow",
					"id": "a2e7edf006df"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "ah",
			"_name": "Review Service x 2"
		},
		{
			"id": "0ba8a240",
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
				"05aad1001b69"
			],
			"frameId": null,
			"roundness": null,
			"seed": 364692864,
			"version": 1,
			"versionNonce": 109922240,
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
			"index": "ai"
		},
		{
			"id": "14843d00",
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
				"05aad1001b69"
			],
			"frameId": null,
			"roundness": null,
			"seed": 887368000,
			"version": 1,
			"versionNonce": 825704448,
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
			"containerId": "r7711f480462",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aj"
		},
		{
			"id": "r4ab890405e0",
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
				"4a0670001add"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 840609536,
			"version": 1,
			"versionNonce": 1353626368,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "2e842200"
				},
				{
					"type": "arrow",
					"id": "a17458040072"
				},
				{
					"type": "arrow",
					"id": "a449d0900059"
				},
				{
					"type": "arrow",
					"id": "a7aae820073e"
				},
				{
					"type": "arrow",
					"id": "a70dfb44061a"
				},
				{
					"type": "arrow",
					"id": "a51a96a005f6"
				},
				{
					"type": "arrow",
					"id": "a735d3540746"
				},
				{
					"type": "arrow",
					"id": "a43efef0061f"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "ak",
			"_name": "Search Service"
		},
		{
			"id": "06ec6700",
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
				"4a0670001add"
			],
			"frameId": null,
			"roundness": null,
			"seed": 604638016,
			"version": 1,
			"versionNonce": 1530165760,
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
			"index": "al"
		},
		{
			"id": "2e842200",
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
				"4a0670001add"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1553902080,
			"version": 1,
			"versionNonce": 1130009088,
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
			"containerId": "r4ab890405e0",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "am"
		},
		{
			"id": "e17e98a00127",
			"type": "ellipse",
			"x": 370,
			"y": 1706,
			"width": 190,
			"height": 24,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"320c5a002eae"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1075172736,
			"version": 1,
			"versionNonce": 291051520,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "an"
		},
		{
			"id": "r183f6840064",
			"type": "rectangle",
			"x": 370,
			"y": 1512,
			"width": 190,
			"height": 206,
			"angle": 0,
			"strokeColor": "transparent",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"320c5a002eae"
			],
			"frameId": null,
			"roundness": null,
			"seed": 796949952,
			"version": 1,
			"versionNonce": 1652964096,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "6d529c00"
				},
				{
					"type": "arrow",
					"id": "a73262c0030a"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "ao",
			"_name": "Identity Directory Database"
		},
		{
			"id": "l7b214f002d4",
			"type": "line",
			"x": 370,
			"y": 1512,
			"width": 0,
			"height": 206,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"320c5a002eae"
			],
			"frameId": null,
			"roundness": null,
			"seed": 920913664,
			"version": 1,
			"versionNonce": 1127820032,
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
					206
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "ap"
		},
		{
			"id": "l4c717f005b0",
			"type": "line",
			"x": 560,
			"y": 1512,
			"width": 0,
			"height": 206,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"320c5a002eae"
			],
			"frameId": null,
			"roundness": null,
			"seed": 765966080,
			"version": 1,
			"versionNonce": 338369280,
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
					206
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "aq"
		},
		{
			"id": "e1a94af406a3",
			"type": "ellipse",
			"x": 370,
			"y": 1500,
			"width": 190,
			"height": 24,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#5A9FE0",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"320c5a002eae"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1597021184,
			"version": 1,
			"versionNonce": 2134547456,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "ar"
		},
		{
			"id": "2f7c9c00",
			"type": "text",
			"x": 408.735,
			"y": 1528,
			"width": 112.53,
			"height": 37.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"320c5a002eae"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1469488128,
			"version": 1,
			"versionNonce": 1453890560,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Identity Directory\nDatabase",
			"originalText": "Identity Directory\nDatabase",
			"rawText": "Identity Directory\nDatabase",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "as"
		},
		{
			"id": "6d529c00",
			"type": "text",
			"x": 383.634,
			"y": 1517,
			"width": 162.732,
			"height": 150,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"320c5a002eae"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1605671936,
			"version": 1,
			"versionNonce": 1869519872,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n\n[Container: PostgreSQL\nDatabase]\n\nEvery email and phone with its\naccount shard; keeps emails\nunique.",
			"originalText": "\n\n\n\n[Container: PostgreSQL\nDatabase]\n\nEvery email and phone with its\naccount shard; keeps emails\nunique.",
			"rawText": "\n\n\n\n[Container: PostgreSQL\nDatabase]\n\nEvery email and phone with its\naccount shard; keeps emails\nunique.",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r183f6840064",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "at"
		},
		{
			"id": "e5b6c9c002cc",
			"type": "ellipse",
			"x": 575,
			"y": 1706,
			"width": 190,
			"height": 24,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"4da09c0024ea"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1008245760,
			"version": 1,
			"versionNonce": 1040358400,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "au"
		},
		{
			"id": "r5aa49c00679",
			"type": "rectangle",
			"x": 575,
			"y": 1512,
			"width": 190,
			"height": 206,
			"angle": 0,
			"strokeColor": "transparent",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"4da09c0024ea"
			],
			"frameId": null,
			"roundness": null,
			"seed": 437296128,
			"version": 1,
			"versionNonce": 1352309824,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "1455ca80"
				},
				{
					"type": "arrow",
					"id": "a37b2ff007ae"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "av",
			"_name": "Account Shard 1 Database"
		},
		{
			"id": "l06f037002f0",
			"type": "line",
			"x": 575,
			"y": 1512,
			"width": 0,
			"height": 206,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"4da09c0024ea"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1206176256,
			"version": 1,
			"versionNonce": 234238464,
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
					206
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "aw"
		},
		{
			"id": "l210f7a40185",
			"type": "line",
			"x": 765,
			"y": 1512,
			"width": 0,
			"height": 206,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"4da09c0024ea"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2021960000,
			"version": 1,
			"versionNonce": 1670234112,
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
					206
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "ax"
		},
		{
			"id": "e13daf000495",
			"type": "ellipse",
			"x": 575,
			"y": 1500,
			"width": 190,
			"height": 24,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#5A9FE0",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"4da09c0024ea"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1500818176,
			"version": 1,
			"versionNonce": 1690763008,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "ay"
		},
		{
			"id": "446cc300",
			"type": "text",
			"x": 614.5525,
			"y": 1528,
			"width": 110.895,
			"height": 37.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"4da09c0024ea"
			],
			"frameId": null,
			"roundness": null,
			"seed": 398014208,
			"version": 1,
			"versionNonce": 312384320,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Account Shard 1\nDatabase",
			"originalText": "Account Shard 1\nDatabase",
			"rawText": "Account Shard 1\nDatabase",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "az"
		},
		{
			"id": "1455ca80",
			"type": "text",
			"x": 597.634,
			"y": 1517,
			"width": 144.732,
			"height": 135,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"4da09c0024ea"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1798990016,
			"version": 1,
			"versionNonce": 944327168,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n\n[Container: PostgreSQL\nDatabase]\n\nAccounts whose country of\nresidence maps to shard 1.",
			"originalText": "\n\n\n\n[Container: PostgreSQL\nDatabase]\n\nAccounts whose country of\nresidence maps to shard 1.",
			"rawText": "\n\n\n\n[Container: PostgreSQL\nDatabase]\n\nAccounts whose country of\nresidence maps to shard 1.",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r5aa49c00679",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b00"
		},
		{
			"id": "e5d653d004ab",
			"type": "ellipse",
			"x": 780,
			"y": 1706,
			"width": 190,
			"height": 24,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"07c0b2002f47"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2112660736,
			"version": 1,
			"versionNonce": 1443393536,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b01"
		},
		{
			"id": "r53b7e0006b8",
			"type": "rectangle",
			"x": 780,
			"y": 1512,
			"width": 190,
			"height": 206,
			"angle": 0,
			"strokeColor": "transparent",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"07c0b2002f47"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1642037248,
			"version": 1,
			"versionNonce": 1160359936,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "339f7200"
				},
				{
					"type": "arrow",
					"id": "a06a7b0000d0"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b02",
			"_name": "Account Shard 2 Database"
		},
		{
			"id": "l4660200000a",
			"type": "line",
			"x": 780,
			"y": 1512,
			"width": 0,
			"height": 206,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"07c0b2002f47"
			],
			"frameId": null,
			"roundness": null,
			"seed": 526499896,
			"version": 1,
			"versionNonce": 142612480,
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
					206
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "b03"
		},
		{
			"id": "l35da68405b4",
			"type": "line",
			"x": 970,
			"y": 1512,
			"width": 0,
			"height": 206,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"07c0b2002f47"
			],
			"frameId": null,
			"roundness": null,
			"seed": 787236608,
			"version": 1,
			"versionNonce": 1648126720,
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
					206
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "b04"
		},
		{
			"id": "e7e53bf0007d",
			"type": "ellipse",
			"x": 780,
			"y": 1500,
			"width": 190,
			"height": 24,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#5A9FE0",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"07c0b2002f47"
			],
			"frameId": null,
			"roundness": null,
			"seed": 71459904,
			"version": 1,
			"versionNonce": 1414553472,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b05"
		},
		{
			"id": "4051da00",
			"type": "text",
			"x": 819.5525,
			"y": 1528,
			"width": 110.895,
			"height": 37.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"07c0b2002f47"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1866859008,
			"version": 1,
			"versionNonce": 1097533952,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Account Shard 2\nDatabase",
			"originalText": "Account Shard 2\nDatabase",
			"rawText": "Account Shard 2\nDatabase",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b06"
		},
		{
			"id": "339f7200",
			"type": "text",
			"x": 802.634,
			"y": 1517,
			"width": 144.732,
			"height": 135,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"07c0b2002f47"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1000323584,
			"version": 1,
			"versionNonce": 1773036032,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n\n[Container: PostgreSQL\nDatabase]\n\nAccounts whose country of\nresidence maps to shard 2.",
			"originalText": "\n\n\n\n[Container: PostgreSQL\nDatabase]\n\nAccounts whose country of\nresidence maps to shard 2.",
			"rawText": "\n\n\n\n[Container: PostgreSQL\nDatabase]\n\nAccounts whose country of\nresidence maps to shard 2.",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r53b7e0006b8",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b07"
		},
		{
			"id": "e4deb9a00123",
			"type": "ellipse",
			"x": 1040,
			"y": 1706,
			"width": 190,
			"height": 24,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6d1bea00722e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1392167488,
			"version": 1,
			"versionNonce": 1810353408,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b08"
		},
		{
			"id": "r202879001c1",
			"type": "rectangle",
			"x": 1040,
			"y": 1512,
			"width": 190,
			"height": 206,
			"angle": 0,
			"strokeColor": "transparent",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6d1bea00722e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1243103552,
			"version": 1,
			"versionNonce": 666204160,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "26d8a800"
				},
				{
					"type": "arrow",
					"id": "a74b4ff40025"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b09",
			"_name": "Avatar Storage"
		},
		{
			"id": "l02d44800125",
			"type": "line",
			"x": 1040,
			"y": 1512,
			"width": 0,
			"height": 206,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6d1bea00722e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2121748480,
			"version": 1,
			"versionNonce": 321732608,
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
					206
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "b0A"
		},
		{
			"id": "l73c47040365",
			"type": "line",
			"x": 1230,
			"y": 1512,
			"width": 0,
			"height": 206,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6d1bea00722e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1824100096,
			"version": 1,
			"versionNonce": 1855197952,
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
					206
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "b0B"
		},
		{
			"id": "e64d6470022d",
			"type": "ellipse",
			"x": 1040,
			"y": 1500,
			"width": 190,
			"height": 24,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#5A9FE0",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6d1bea00722e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1598930688,
			"version": 1,
			"versionNonce": 2118943488,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0C"
		},
		{
			"id": "687df800",
			"type": "text",
			"x": 1084.975,
			"y": 1528,
			"width": 100.05,
			"height": 18.75,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6d1bea00722e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 791857152,
			"version": 1,
			"versionNonce": 1099913216,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Avatar Storage",
			"originalText": "Avatar Storage",
			"rawText": "Avatar Storage",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0D"
		},
		{
			"id": "26d8a800",
			"type": "text",
			"x": 1053.97,
			"y": 1517,
			"width": 162.06,
			"height": 105,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6d1bea00722e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2104473600,
			"version": 1,
			"versionNonce": 1117882368,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Container: MinIO]\n\nResized avatar images, stored\nby object key.",
			"originalText": "\n\n\n[Container: MinIO]\n\nResized avatar images, stored\nby object key.",
			"rawText": "\n\n\n[Container: MinIO]\n\nResized avatar images, stored\nby object key.",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r202879001c1",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0E"
		},
		{
			"id": "e4fbd78007e3",
			"type": "ellipse",
			"x": 1325,
			"y": 1706,
			"width": 190,
			"height": 24,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"463718003ec5"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1301993472,
			"version": 1,
			"versionNonce": 1220421632,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0F"
		},
		{
			"id": "r5927380038c",
			"type": "rectangle",
			"x": 1325,
			"y": 1512,
			"width": 190,
			"height": 206,
			"angle": 0,
			"strokeColor": "transparent",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"463718003ec5"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1199216640,
			"version": 1,
			"versionNonce": 1501751296,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "076d7600"
				},
				{
					"type": "arrow",
					"id": "a07b64840742"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0G",
			"_name": "Notification Database"
		},
		{
			"id": "l6f6cf80074f",
			"type": "line",
			"x": 1325,
			"y": 1512,
			"width": 0,
			"height": 206,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"463718003ec5"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1603688448,
			"version": 1,
			"versionNonce": 299083776,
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
					206
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "b0H"
		},
		{
			"id": "l044eb840132",
			"type": "line",
			"x": 1515,
			"y": 1512,
			"width": 0,
			"height": 206,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"463718003ec5"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1474842048,
			"version": 1,
			"versionNonce": 404343552,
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
					206
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "b0I"
		},
		{
			"id": "e20d59f407cf",
			"type": "ellipse",
			"x": 1325,
			"y": 1500,
			"width": 190,
			"height": 24,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#5A9FE0",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"463718003ec5"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2097927680,
			"version": 1,
			"versionNonce": 1564364288,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0J"
		},
		{
			"id": "034b6600",
			"type": "text",
			"x": 1348.72,
			"y": 1528,
			"width": 142.56,
			"height": 18.75,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"463718003ec5"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1143905848,
			"version": 1,
			"versionNonce": 1398709760,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Notification Database",
			"originalText": "Notification Database",
			"rawText": "Notification Database",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0K"
		},
		{
			"id": "076d7600",
			"type": "text",
			"x": 1346.974,
			"y": 1517,
			"width": 146.052,
			"height": 135,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"463718003ec5"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1200582208,
			"version": 1,
			"versionNonce": 824811776,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Container: PostgreSQL\nDatabase]\n\nNotifications, the inbox of\noffline customers and email\ndeliveries.",
			"originalText": "\n\n\n[Container: PostgreSQL\nDatabase]\n\nNotifications, the inbox of\noffline customers and email\ndeliveries.",
			"rawText": "\n\n\n[Container: PostgreSQL\nDatabase]\n\nNotifications, the inbox of\noffline customers and email\ndeliveries.",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r5927380038c",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0L"
		},
		{
			"id": "r1d5325006fa",
			"type": "rectangle",
			"x": 1700,
			"y": 1520,
			"width": 190,
			"height": 150,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"23c7bd0045a1"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 363096064,
			"version": 1,
			"versionNonce": 1051752512,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "267acf00"
				},
				{
					"type": "arrow",
					"id": "a253efe00013"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0M",
			"_name": "Premium Cache"
		},
		{
			"id": "3746e300",
			"type": "text",
			"x": 1741.24,
			"y": 1532,
			"width": 107.52,
			"height": 18.75,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"23c7bd0045a1"
			],
			"frameId": null,
			"roundness": null,
			"seed": 878237440,
			"version": 1,
			"versionNonce": 626375424,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Premium Cache",
			"originalText": "Premium Cache",
			"rawText": "Premium Cache",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0N"
		},
		{
			"id": "267acf00",
			"type": "text",
			"x": 1736.638,
			"y": 1525,
			"width": 116.724,
			"height": 105,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"23c7bd0045a1"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1734103808,
			"version": 1,
			"versionNonce": 1436124928,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Container: Redis]\n\nPublished event list, 5\nminutes.",
			"originalText": "\n\n\n[Container: Redis]\n\nPublished event list, 5\nminutes.",
			"rawText": "\n\n\n[Container: Redis]\n\nPublished event list, 5\nminutes.",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r1d5325006fa",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0O"
		},
		{
			"id": "e5b58c34033c",
			"type": "ellipse",
			"x": 2010,
			"y": 1706,
			"width": 190,
			"height": 24,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"2380ab0013e2"
			],
			"frameId": null,
			"roundness": null,
			"seed": 679320064,
			"version": 1,
			"versionNonce": 510050816,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0P"
		},
		{
			"id": "r4cdcca402d2",
			"type": "rectangle",
			"x": 2010,
			"y": 1512,
			"width": 190,
			"height": 206,
			"angle": 0,
			"strokeColor": "transparent",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"2380ab0013e2"
			],
			"frameId": null,
			"roundness": null,
			"seed": 299530496,
			"version": 1,
			"versionNonce": 1088664896,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "7b971d40"
				},
				{
					"type": "arrow",
					"id": "a7dc82e00203"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0Q",
			"_name": "Premium Database"
		},
		{
			"id": "l71addc00080",
			"type": "line",
			"x": 2010,
			"y": 1512,
			"width": 0,
			"height": 206,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"2380ab0013e2"
			],
			"frameId": null,
			"roundness": null,
			"seed": 492559424,
			"version": 1,
			"versionNonce": 381187968,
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
					206
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "b0R"
		},
		{
			"id": "l4df411c008d",
			"type": "line",
			"x": 2200,
			"y": 1512,
			"width": 0,
			"height": 206,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"2380ab0013e2"
			],
			"frameId": null,
			"roundness": null,
			"seed": 663814976,
			"version": 1,
			"versionNonce": 1262227968,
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
					206
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "b0S"
		},
		{
			"id": "e420fda00112",
			"type": "ellipse",
			"x": 2010,
			"y": 1500,
			"width": 190,
			"height": 24,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#5A9FE0",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"2380ab0013e2"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1146686016,
			"version": 1,
			"versionNonce": 1753812224,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0T"
		},
		{
			"id": "5250b900",
			"type": "text",
			"x": 2040.815,
			"y": 1528,
			"width": 128.37,
			"height": 18.75,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"2380ab0013e2"
			],
			"frameId": null,
			"roundness": null,
			"seed": 985462016,
			"version": 1,
			"versionNonce": 320504064,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Premium Database",
			"originalText": "Premium Database",
			"rawText": "Premium Database",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0U"
		},
		{
			"id": "7b971d40",
			"type": "text",
			"x": 2031.632,
			"y": 1517,
			"width": 146.736,
			"height": 135,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"2380ab0013e2"
			],
			"frameId": null,
			"roundness": null,
			"seed": 163652608,
			"version": 1,
			"versionNonce": 1479836736,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Container: PostgreSQL\nDatabase]\n\nMemberships, Premium\npurchases, regional events,\nfavorites, suggestions.",
			"originalText": "\n\n\n[Container: PostgreSQL\nDatabase]\n\nMemberships, Premium\npurchases, regional events,\nfavorites, suggestions.",
			"rawText": "\n\n\n[Container: PostgreSQL\nDatabase]\n\nMemberships, Premium\npurchases, regional events,\nfavorites, suggestions.",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r4cdcca402d2",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0V"
		},
		{
			"id": "e7615d200594",
			"type": "ellipse",
			"x": 2620,
			"y": 1706,
			"width": 190,
			"height": 24,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"1827ff0032b9"
			],
			"frameId": null,
			"roundness": null,
			"seed": 570147328,
			"version": 1,
			"versionNonce": 961399296,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0W"
		},
		{
			"id": "r55ab32004f2",
			"type": "rectangle",
			"x": 2620,
			"y": 1512,
			"width": 190,
			"height": 206,
			"angle": 0,
			"strokeColor": "transparent",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"1827ff0032b9"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1912611328,
			"version": 1,
			"versionNonce": 1617603072,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "540c8200"
				},
				{
					"type": "arrow",
					"id": "a4f16a4006a9"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0X",
			"_name": "Order Database"
		},
		{
			"id": "l0936920078b",
			"type": "line",
			"x": 2620,
			"y": 1512,
			"width": 0,
			"height": 206,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"1827ff0032b9"
			],
			"frameId": null,
			"roundness": null,
			"seed": 528358656,
			"version": 1,
			"versionNonce": 1133021440,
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
					206
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "b0Y"
		},
		{
			"id": "l50e08500361",
			"type": "line",
			"x": 2810,
			"y": 1512,
			"width": 0,
			"height": 206,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"1827ff0032b9"
			],
			"frameId": null,
			"roundness": null,
			"seed": 348990720,
			"version": 1,
			"versionNonce": 756177216,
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
					206
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "b0Z"
		},
		{
			"id": "e0f81b0003dd",
			"type": "ellipse",
			"x": 2620,
			"y": 1500,
			"width": 190,
			"height": 24,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#5A9FE0",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"1827ff0032b9"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1616472832,
			"version": 1,
			"versionNonce": 111984384,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0a"
		},
		{
			"id": "33bf8340",
			"type": "text",
			"x": 2661.645,
			"y": 1528,
			"width": 106.71,
			"height": 18.75,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"1827ff0032b9"
			],
			"frameId": null,
			"roundness": null,
			"seed": 638095872,
			"version": 1,
			"versionNonce": 975329792,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Order Database",
			"originalText": "Order Database",
			"rawText": "Order Database",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0b"
		},
		{
			"id": "540c8200",
			"type": "text",
			"x": 2632.962,
			"y": 1517,
			"width": 164.076,
			"height": 135,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"1827ff0032b9"
			],
			"frameId": null,
			"roundness": null,
			"seed": 619678208,
			"version": 1,
			"versionNonce": 1913254400,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Container: PostgreSQL\nDatabase]\n\nOrders, payments, the outbox\nand copies of membership and\nreviews.",
			"originalText": "\n\n\n[Container: PostgreSQL\nDatabase]\n\nOrders, payments, the outbox\nand copies of membership and\nreviews.",
			"rawText": "\n\n\n[Container: PostgreSQL\nDatabase]\n\nOrders, payments, the outbox\nand copies of membership and\nreviews.",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r55ab32004f2",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0c"
		},
		{
			"id": "r44686a405e5",
			"type": "rectangle",
			"x": 2940,
			"y": 1520,
			"width": 190,
			"height": 150,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"41f83a00145c"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1482627328,
			"version": 1,
			"versionNonce": 1880872192,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "7d8e6500"
				},
				{
					"type": "arrow",
					"id": "a57ef9080320"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0d",
			"_name": "Review Cache"
		},
		{
			"id": "74bfe100",
			"type": "text",
			"x": 2986.655,
			"y": 1532,
			"width": 96.69,
			"height": 18.75,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"41f83a00145c"
			],
			"frameId": null,
			"roundness": null,
			"seed": 843119872,
			"version": 1,
			"versionNonce": 1623320832,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Review Cache",
			"originalText": "Review Cache",
			"rawText": "Review Cache",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0e"
		},
		{
			"id": "7d8e6500",
			"type": "text",
			"x": 2976.314,
			"y": 1525,
			"width": 117.372,
			"height": 120,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"41f83a00145c"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1986473984,
			"version": 1,
			"versionNonce": 2056232960,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Container: Redis]\n\nShard lookups, rating\nstatistics and answers\nalready sent.",
			"originalText": "\n\n\n[Container: Redis]\n\nShard lookups, rating\nstatistics and answers\nalready sent.",
			"rawText": "\n\n\n[Container: Redis]\n\nShard lookups, rating\nstatistics and answers\nalready sent.",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r44686a405e5",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0f"
		},
		{
			"id": "e6cb47040548",
			"type": "ellipse",
			"x": 3145,
			"y": 1706,
			"width": 190,
			"height": 24,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"31e7500019dd"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1730776832,
			"version": 1,
			"versionNonce": 809767680,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0g"
		},
		{
			"id": "r7cc64700740",
			"type": "rectangle",
			"x": 3145,
			"y": 1512,
			"width": 190,
			"height": 206,
			"angle": 0,
			"strokeColor": "transparent",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"31e7500019dd"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1460415488,
			"version": 1,
			"versionNonce": 1301736448,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "21e71b00"
				},
				{
					"type": "arrow",
					"id": "a5b3fe900093"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0h",
			"_name": "Review Routing Database"
		},
		{
			"id": "l0d2aac00239",
			"type": "line",
			"x": 3145,
			"y": 1512,
			"width": 0,
			"height": 206,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"31e7500019dd"
			],
			"frameId": null,
			"roundness": null,
			"seed": 172017408,
			"version": 1,
			"versionNonce": 70708032,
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
					206
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "b0i"
		},
		{
			"id": "l3a8fda8042d",
			"type": "line",
			"x": 3335,
			"y": 1512,
			"width": 0,
			"height": 206,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"31e7500019dd"
			],
			"frameId": null,
			"roundness": null,
			"seed": 36060672,
			"version": 1,
			"versionNonce": 86808120,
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
					206
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "b0j"
		},
		{
			"id": "e311136201f9",
			"type": "ellipse",
			"x": 3145,
			"y": 1500,
			"width": 190,
			"height": 24,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#5A9FE0",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"31e7500019dd"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1892238720,
			"version": 1,
			"versionNonce": 434096128,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0k"
		},
		{
			"id": "63385840",
			"type": "text",
			"x": 3187.485,
			"y": 1528,
			"width": 105.03,
			"height": 37.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"31e7500019dd"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1801536256,
			"version": 1,
			"versionNonce": 752072448,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Review Routing\nDatabase",
			"originalText": "Review Routing\nDatabase",
			"rawText": "Review Routing\nDatabase",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0l"
		},
		{
			"id": "21e71b00",
			"type": "text",
			"x": 3171.312,
			"y": 1517,
			"width": 137.376,
			"height": 135,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"31e7500019dd"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1000386304,
			"version": 1,
			"versionNonce": 851227392,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n\n[Container: PostgreSQL\nDatabase]\n\nShard directory, customer\nindex, preset options.",
			"originalText": "\n\n\n\n[Container: PostgreSQL\nDatabase]\n\nShard directory, customer\nindex, preset options.",
			"rawText": "\n\n\n\n[Container: PostgreSQL\nDatabase]\n\nShard directory, customer\nindex, preset options.",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r7cc64700740",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0m"
		},
		{
			"id": "e771a7a00237",
			"type": "ellipse",
			"x": 3410,
			"y": 1706,
			"width": 190,
			"height": 24,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0ae2670047c8"
			],
			"frameId": null,
			"roundness": null,
			"seed": 703900160,
			"version": 1,
			"versionNonce": 1694011904,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0n"
		},
		{
			"id": "r26525a00047",
			"type": "rectangle",
			"x": 3410,
			"y": 1512,
			"width": 190,
			"height": 206,
			"angle": 0,
			"strokeColor": "transparent",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0ae2670047c8"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1688177216,
			"version": 1,
			"versionNonce": 562924800,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5e6f0140"
				},
				{
					"type": "arrow",
					"id": "a66e02240555"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0o",
			"_name": "Review Shard 1 Database"
		},
		{
			"id": "l783b3900529",
			"type": "line",
			"x": 3410,
			"y": 1512,
			"width": 0,
			"height": 206,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0ae2670047c8"
			],
			"frameId": null,
			"roundness": null,
			"seed": 826867968,
			"version": 1,
			"versionNonce": 6528256,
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
					206
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "b0p"
		},
		{
			"id": "l72400939432",
			"type": "line",
			"x": 3600,
			"y": 1512,
			"width": 0,
			"height": 206,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0ae2670047c8"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1579388672,
			"version": 1,
			"versionNonce": 79041280,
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
					206
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "b0q"
		},
		{
			"id": "e2d5047401c6",
			"type": "ellipse",
			"x": 3410,
			"y": 1500,
			"width": 190,
			"height": 24,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#5A9FE0",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0ae2670047c8"
			],
			"frameId": null,
			"roundness": null,
			"seed": 879410752,
			"version": 1,
			"versionNonce": 1022013696,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0r"
		},
		{
			"id": "57db8d00",
			"type": "text",
			"x": 3452.065,
			"y": 1528,
			"width": 105.87,
			"height": 37.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0ae2670047c8"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1534146816,
			"version": 1,
			"versionNonce": 76772608,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Review Shard 1\nDatabase",
			"originalText": "Review Shard 1\nDatabase",
			"rawText": "Review Shard 1\nDatabase",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0s"
		},
		{
			"id": "5e6f0140",
			"type": "text",
			"x": 3428.302,
			"y": 1517,
			"width": 153.396,
			"height": 150,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0ae2670047c8"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1059403776,
			"version": 1,
			"versionNonce": 166266880,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n\n[Container: PostgreSQL\nDatabase]\n\nReviews, archive and outbox\nof shard 1. Shard key\nproviderId.",
			"originalText": "\n\n\n\n[Container: PostgreSQL\nDatabase]\n\nReviews, archive and outbox\nof shard 1. Shard key\nproviderId.",
			"rawText": "\n\n\n\n[Container: PostgreSQL\nDatabase]\n\nReviews, archive and outbox\nof shard 1. Shard key\nproviderId.",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r26525a00047",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0t"
		},
		{
			"id": "e6e5df700294",
			"type": "ellipse",
			"x": 3615,
			"y": 1706,
			"width": 190,
			"height": 24,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"68a898406fac"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1205137152,
			"version": 1,
			"versionNonce": 1350300416,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0u"
		},
		{
			"id": "r7ad0a70007b",
			"type": "rectangle",
			"x": 3615,
			"y": 1512,
			"width": 190,
			"height": 206,
			"angle": 0,
			"strokeColor": "transparent",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"68a898406fac"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1086267200,
			"version": 1,
			"versionNonce": 946208256,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5ddce840"
				},
				{
					"type": "arrow",
					"id": "a095590006b4"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0v",
			"_name": "Review Shard 2 Database"
		},
		{
			"id": "l0ad15600675",
			"type": "line",
			"x": 3615,
			"y": 1512,
			"width": 0,
			"height": 206,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"68a898406fac"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1776320768,
			"version": 1,
			"versionNonce": 1105534208,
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
					206
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "b0w"
		},
		{
			"id": "l4b638900631",
			"type": "line",
			"x": 3805,
			"y": 1512,
			"width": 0,
			"height": 206,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"68a898406fac"
			],
			"frameId": null,
			"roundness": null,
			"seed": 754045184,
			"version": 1,
			"versionNonce": 1990470912,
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
					206
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "b0x"
		},
		{
			"id": "e579d5900151",
			"type": "ellipse",
			"x": 3615,
			"y": 1500,
			"width": 190,
			"height": 24,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#5A9FE0",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"68a898406fac"
			],
			"frameId": null,
			"roundness": null,
			"seed": 398991680,
			"version": 1,
			"versionNonce": 299358336,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b0y"
		},
		{
			"id": "4fde5ec0",
			"type": "text",
			"x": 3657.065,
			"y": 1528,
			"width": 105.87,
			"height": 37.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"68a898406fac"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1259145216,
			"version": 1,
			"versionNonce": 486316032,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Review Shard 2\nDatabase",
			"originalText": "Review Shard 2\nDatabase",
			"rawText": "Review Shard 2\nDatabase",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0z"
		},
		{
			"id": "5ddce840",
			"type": "text",
			"x": 3633.302,
			"y": 1517,
			"width": 153.396,
			"height": 150,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"68a898406fac"
			],
			"frameId": null,
			"roundness": null,
			"seed": 659723008,
			"version": 1,
			"versionNonce": 418563840,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n\n[Container: PostgreSQL\nDatabase]\n\nReviews, archive and outbox\nof shard 2. Shard key\nproviderId.",
			"originalText": "\n\n\n\n[Container: PostgreSQL\nDatabase]\n\nReviews, archive and outbox\nof shard 2. Shard key\nproviderId.",
			"rawText": "\n\n\n\n[Container: PostgreSQL\nDatabase]\n\nReviews, archive and outbox\nof shard 2. Shard key\nproviderId.",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r7ad0a70007b",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b10"
		},
		{
			"id": "e507ac5000a4",
			"type": "ellipse",
			"x": 3820,
			"y": 1706,
			"width": 190,
			"height": 24,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0200eb405591"
			],
			"frameId": null,
			"roundness": null,
			"seed": 898723136,
			"version": 1,
			"versionNonce": 1572156416,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b11"
		},
		{
			"id": "r53ff5400074",
			"type": "rectangle",
			"x": 3820,
			"y": 1512,
			"width": 190,
			"height": 206,
			"angle": 0,
			"strokeColor": "transparent",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0200eb405591"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1660294208,
			"version": 1,
			"versionNonce": 108154624,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "6fba9600"
				},
				{
					"type": "arrow",
					"id": "a694ae50044a"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b12",
			"_name": "Review Shard 3 Database"
		},
		{
			"id": "l2cbdd34006b",
			"type": "line",
			"x": 3820,
			"y": 1512,
			"width": 0,
			"height": 206,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0200eb405591"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1989225024,
			"version": 1,
			"versionNonce": 607038720,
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
					206
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "b13"
		},
		{
			"id": "l6e95d90013e",
			"type": "line",
			"x": 4010,
			"y": 1512,
			"width": 0,
			"height": 206,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0200eb405591"
			],
			"frameId": null,
			"roundness": null,
			"seed": 11837760,
			"version": 1,
			"versionNonce": 1300912248,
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
					206
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "b14"
		},
		{
			"id": "e0fac6b00770",
			"type": "ellipse",
			"x": 3820,
			"y": 1500,
			"width": 190,
			"height": 24,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#5A9FE0",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0200eb405591"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2086542848,
			"version": 1,
			"versionNonce": 1429665280,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b15"
		},
		{
			"id": "4b5aee00",
			"type": "text",
			"x": 3862.065,
			"y": 1528,
			"width": 105.87,
			"height": 37.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0200eb405591"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1580959232,
			"version": 1,
			"versionNonce": 1714175488,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Review Shard 3\nDatabase",
			"originalText": "Review Shard 3\nDatabase",
			"rawText": "Review Shard 3\nDatabase",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b16"
		},
		{
			"id": "6fba9600",
			"type": "text",
			"x": 3838.302,
			"y": 1517,
			"width": 153.396,
			"height": 150,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0200eb405591"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1881542144,
			"version": 1,
			"versionNonce": 746071552,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n\n[Container: PostgreSQL\nDatabase]\n\nReviews, archive and outbox\nof shard 3. Shard key\nproviderId.",
			"originalText": "\n\n\n\n[Container: PostgreSQL\nDatabase]\n\nReviews, archive and outbox\nof shard 3. Shard key\nproviderId.",
			"rawText": "\n\n\n\n[Container: PostgreSQL\nDatabase]\n\nReviews, archive and outbox\nof shard 3. Shard key\nproviderId.",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r53ff5400074",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b17"
		},
		{
			"id": "r66832e0031d",
			"type": "rectangle",
			"x": 4040,
			"y": 1520,
			"width": 190,
			"height": 150,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6ebc5e003ed8"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1076788736,
			"version": 1,
			"versionNonce": 1915737600,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "13617640"
				},
				{
					"type": "arrow",
					"id": "a449d0900059"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b18",
			"_name": "Search Cache"
		},
		{
			"id": "35924e00",
			"type": "text",
			"x": 4087.48,
			"y": 1532,
			"width": 95.04,
			"height": 18.75,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6ebc5e003ed8"
			],
			"frameId": null,
			"roundness": null,
			"seed": 923756032,
			"version": 1,
			"versionNonce": 111320576,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Search Cache",
			"originalText": "Search Cache",
			"rawText": "Search Cache",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b19"
		},
		{
			"id": "13617640",
			"type": "text",
			"x": 4068.31,
			"y": 1525,
			"width": 133.38,
			"height": 105,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6ebc5e003ed8"
			],
			"frameId": null,
			"roundness": null,
			"seed": 671549824,
			"version": 1,
			"versionNonce": 149175168,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n\n[Container: Redis]\n\nCities for 24 hours, result\npages for 60 seconds.",
			"originalText": "\n\n\n[Container: Redis]\n\nCities for 24 hours, result\npages for 60 seconds.",
			"rawText": "\n\n\n[Container: Redis]\n\nCities for 24 hours, result\npages for 60 seconds.",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": "r66832e0031d",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1A"
		},
		{
			"id": "r387297003cc",
			"type": "rectangle",
			"x": 840,
			"y": 1960,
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
				"584e85c038af"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1384812288,
			"version": 1,
			"versionNonce": 1989219072,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "7aad1e00"
				},
				{
					"type": "arrow",
					"id": "a7b29a300326"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b1B",
			"_name": "Google Identity"
		},
		{
			"id": "618f4700",
			"type": "text",
			"x": 944.466,
			"y": 1972,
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
				"584e85c038af"
			],
			"frameId": null,
			"roundness": null,
			"seed": 463694592,
			"version": 1,
			"versionNonce": 1362018112,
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
			"index": "b1C"
		},
		{
			"id": "7aad1e00",
			"type": "text",
			"x": 883.619,
			"y": 1965,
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
				"584e85c038af"
			],
			"frameId": null,
			"roundness": null,
			"seed": 786036224,
			"version": 1,
			"versionNonce": 532803072,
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
			"containerId": "r387297003cc",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1D"
		},
		{
			"id": "r408d960023f",
			"type": "rectangle",
			"x": 1450,
			"y": 1960,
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
				"301686007a6b"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1090725376,
			"version": 1,
			"versionNonce": 132865536,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "34161100"
				},
				{
					"type": "arrow",
					"id": "a1d245a0017e"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b1E",
			"_name": "Email Provider"
		},
		{
			"id": "49db3640",
			"type": "text",
			"x": 1556.491,
			"y": 1972,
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
				"301686007a6b"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1918748928,
			"version": 1,
			"versionNonce": 992789760,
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
			"index": "b1F"
		},
		{
			"id": "34161100",
			"type": "text",
			"x": 1521.8095,
			"y": 1965,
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
				"301686007a6b"
			],
			"frameId": null,
			"roundness": null,
			"seed": 210988288,
			"version": 1,
			"versionNonce": 335255872,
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
			"containerId": "r408d960023f",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1G"
		},
		{
			"id": "r2ad60e00496",
			"type": "rectangle",
			"x": 2235,
			"y": 1960,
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
				"7251f080272a"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1626103296,
			"version": 1,
			"versionNonce": 2101884416,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5eb2d540"
				},
				{
					"type": "arrow",
					"id": "a7dd5e400178"
				},
				{
					"type": "arrow",
					"id": "a6b70040077e"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b1H",
			"_name": "PayPal"
		},
		{
			"id": "1c332e00",
			"type": "text",
			"x": 2416.488,
			"y": 1972,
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
				"7251f080272a"
			],
			"frameId": null,
			"roundness": null,
			"seed": 768525888,
			"version": 1,
			"versionNonce": 384964864,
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
			"index": "b1I"
		},
		{
			"id": "5eb2d540",
			"type": "text",
			"x": 2268.343,
			"y": 1965,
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
				"7251f080272a"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2124315648,
			"version": 1,
			"versionNonce": 457374720,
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
			"containerId": "r2ad60e00496",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1J"
		},
		{
			"id": "r66277b4019d",
			"type": "rectangle",
			"x": 5000,
			"y": 160,
			"width": 520,
			"height": 360,
			"angle": 0,
			"strokeColor": "#8A8A8A",
			"backgroundColor": "#999999",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6c4d7c401259"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1643582016,
			"version": 1,
			"versionNonce": 1531081984,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "3b920440"
				},
				{
					"type": "arrow",
					"id": "a5d9dd9802d7"
				},
				{
					"type": "arrow",
					"id": "a1570e240438"
				},
				{
					"type": "arrow",
					"id": "a7d124540216"
				},
				{
					"type": "arrow",
					"id": "a38f3ab003fd"
				},
				{
					"type": "arrow",
					"id": "a7aae820073e"
				},
				{
					"type": "arrow",
					"id": "a70dfb44061a"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b1K",
			"_name": "Property Management System (PMS)"
		},
		{
			"id": "18f20100",
			"type": "text",
			"x": 5110.456,
			"y": 287.125,
			"width": 299.088,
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
				"6c4d7c401259"
			],
			"frameId": null,
			"roundness": null,
			"seed": 559455552,
			"version": 1,
			"versionNonce": 304391168,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Property Management System (PMS)",
			"originalText": "Property Management System (PMS)",
			"rawText": "Property Management System (PMS)",
			"fontSize": 18,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1L"
		},
		{
			"id": "3b920440",
			"type": "text",
			"x": 5033.0915,
			"y": 283.125,
			"width": 453.817,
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
				"6c4d7c401259"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1677164288,
			"version": 1,
			"versionNonce": 856900352,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n[Software System]\n\nShared by Squad 9 and Squad 10 on Machine 5. Holds the rooms both squads\nshare, relays bookings to the Provider Portal that owns the room, and asks for\nratings.",
			"originalText": "\n\n[Software System]\n\nShared by Squad 9 and Squad 10 on Machine 5. Holds the rooms both squads\nshare, relays bookings to the Provider Portal that owns the room, and asks for\nratings.",
			"rawText": "\n\n[Software System]\n\nShared by Squad 9 and Squad 10 on Machine 5. Holds the rooms both squads\nshare, relays bookings to the Provider Portal that owns the room, and asks for\nratings.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "r66277b4019d",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1M"
		},
		{
			"id": "r247aaf40352",
			"type": "rectangle",
			"x": 5000,
			"y": 600,
			"width": 520,
			"height": 850,
			"angle": 0,
			"strokeColor": "#8A8A8A",
			"backgroundColor": "#999999",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6f9db7001de9"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1734305280,
			"version": 1,
			"versionNonce": 2024971776,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "2d82f400"
				},
				{
					"type": "arrow",
					"id": "a51a96a005f6"
				},
				{
					"type": "arrow",
					"id": "a735d3540746"
				},
				{
					"type": "arrow",
					"id": "a43efef0061f"
				},
				{
					"type": "arrow",
					"id": "a14dcce007cc"
				},
				{
					"type": "arrow",
					"id": "a1120c1000bc"
				},
				{
					"type": "arrow",
					"id": "a0159d900495"
				},
				{
					"type": "arrow",
					"id": "a2e7edf006df"
				},
				{
					"type": "arrow",
					"id": "a4a9a28002bd"
				},
				{
					"type": "arrow",
					"id": "a73f5570069f"
				},
				{
					"type": "arrow",
					"id": "a56e7430048e"
				},
				{
					"type": "arrow",
					"id": "a1124df0002a"
				},
				{
					"type": "arrow",
					"id": "a1d42680020f"
				},
				{
					"type": "arrow",
					"id": "a1a9e1840023"
				}
			],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b1N",
			"_name": "Provider Portal"
		},
		{
			"id": "04317600",
			"type": "text",
			"x": 5200.483,
			"y": 980.25,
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
				"6f9db7001de9"
			],
			"frameId": null,
			"roundness": null,
			"seed": 520318528,
			"version": 1,
			"versionNonce": 1166909824,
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
			"index": "b1O"
		},
		{
			"id": "2d82f400",
			"type": "text",
			"x": 5026.2795,
			"y": 976.25,
			"width": 467.441,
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
				"6f9db7001de9"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2132415488,
			"version": 1,
			"versionNonce": 137540608,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "\n\n[Partner system]\n\nTeam 17 subsystem: providers, rooms, availability, bookings, escrow release and\nrefund, event suggestions.",
			"originalText": "\n\n[Partner system]\n\nTeam 17 subsystem: providers, rooms, availability, bookings, escrow release and\nrefund, event suggestions.",
			"rawText": "\n\n[Partner system]\n\nTeam 17 subsystem: providers, rooms, availability, bookings, escrow release and\nrefund, event suggestions.",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "r247aaf40352",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1P"
		},
		{
			"id": "a286ed440655",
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
			"seed": 1321505536,
			"version": 1,
			"versionNonce": 545048320,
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
				"elementId": "r2082f880727",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r3aadbc00534",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1Q",
			"_free": {
				"id": "43c2eb00",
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
				"seed": 2140684032,
				"version": 1,
				"versionNonce": 1896154112,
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
				"index": "b1R",
				"_freeLabel": "a286ed440655"
			}
		},
		{
			"id": "43c2eb00",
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
			"seed": 2140684032,
			"version": 1,
			"versionNonce": 1896154112,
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
			"index": "b1R",
			"_freeLabel": "a286ed440655"
		},
		{
			"id": "a3e5ae400162",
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
			"seed": 925115456,
			"version": 1,
			"versionNonce": 1190076160,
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
				"elementId": "r2082f880727",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r3aadbc00534",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1S",
			"_free": {
				"id": "09426300",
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
				"seed": 1030641472,
				"version": 1,
				"versionNonce": 34657792,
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
				"index": "b1T",
				"_freeLabel": "a3e5ae400162"
			}
		},
		{
			"id": "09426300",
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
			"seed": 1030641472,
			"version": 1,
			"versionNonce": 34657792,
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
			"index": "b1T",
			"_freeLabel": "a3e5ae400162"
		},
		{
			"id": "a065f4e3877b",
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
			"seed": 269448192,
			"version": 1,
			"versionNonce": 1139577920,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "6a66cf00"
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
				"elementId": "r3aadbc00534",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r33fbfa40360",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1U"
		},
		{
			"id": "6a66cf00",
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
			"seed": 987255552,
			"version": 1,
			"versionNonce": 694519552,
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
			"containerId": "a065f4e3877b",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1V"
		},
		{
			"id": "a795cab002a8",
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
			"seed": 1788134144,
			"version": 1,
			"versionNonce": 113325824,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "49069b40"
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
				"elementId": "r190bf2805cf",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r33fbfa40360",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1W"
		},
		{
			"id": "49069b40",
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
			"seed": 1855834624,
			"version": 1,
			"versionNonce": 1757098496,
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
			"containerId": "a795cab002a8",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1X"
		},
		{
			"id": "a4cf07a00639",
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
			"seed": 448440832,
			"version": 1,
			"versionNonce": 1028035136,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "751bf500"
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
				"elementId": "r3aadbc00534",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r2ecb3c0040d",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1Y"
		},
		{
			"id": "751bf500",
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
			"seed": 1603109120,
			"version": 1,
			"versionNonce": 311303424,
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
			"containerId": "a4cf07a00639",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1Z"
		},
		{
			"id": "a21588940140",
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
			"seed": 125947968,
			"version": 1,
			"versionNonce": 288971648,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "144d25c0"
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
				"elementId": "r3aadbc00534",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r023907003c6",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1a"
		},
		{
			"id": "144d25c0",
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
			"seed": 416924416,
			"version": 1,
			"versionNonce": 1075984192,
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
			"containerId": "a21588940140",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1b"
		},
		{
			"id": "a36e7360016e",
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
			"seed": 1980089920,
			"version": 1,
			"versionNonce": 408754432,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "1341d540"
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
				"elementId": "r190bf2805cf",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r023907003c6",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1c"
		},
		{
			"id": "1341d540",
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
			"seed": 1904311424,
			"version": 1,
			"versionNonce": 319894016,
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
			"containerId": "a36e7360016e",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1d"
		},
		{
			"id": "a078e7a406e6",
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
			"seed": 1271062528,
			"version": 1,
			"versionNonce": 1647939584,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "3c628000"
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
				"elementId": "r142105007f9",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r023907003c6",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1e"
		},
		{
			"id": "3c628000",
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
			"seed": 955297792,
			"version": 1,
			"versionNonce": 874192896,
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
			"containerId": "a078e7a406e6",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1f"
		},
		{
			"id": "a334cd0001f1",
			"type": "arrow",
			"x": 660,
			"y": 1050,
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
			"seed": 240513088,
			"version": 1,
			"versionNonce": 1531640704,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "3c8e4600"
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
				"elementId": "r142105007f9",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r397b04000c9",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1g"
		},
		{
			"id": "3c8e4600",
			"type": "text",
			"x": 407.31,
			"y": 1035,
			"width": 145.38,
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
			"seed": 1172831744,
			"version": 1,
			"versionNonce": 1730893312,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Reads/Writes shard routing\nand failed-login counters",
			"originalText": "Reads/Writes shard routing\nand failed-login counters",
			"rawText": "Reads/Writes shard routing\nand failed-login counters",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a334cd0001f1",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1h"
		},
		{
			"id": "a25a7ce007d3",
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
			"seed": 1853103616,
			"version": 1,
			"versionNonce": 479524352,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5260ee40"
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
				"elementId": "r3aadbc00534",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r142105007f9",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1i"
		},
		{
			"id": "5260ee40",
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
			"seed": 559751424,
			"version": 1,
			"versionNonce": 448085248,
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
			"containerId": "a25a7ce007d3",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1j"
		},
		{
			"id": "a45c12940355",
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
			"seed": 648769536,
			"version": 1,
			"versionNonce": 1394532352,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "0c659000"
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
				"elementId": "r3aadbc00534",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r135ef0004c8",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1k"
		},
		{
			"id": "0c659000",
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
			"seed": 421429312,
			"version": 1,
			"versionNonce": 1854950272,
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
			"containerId": "a45c12940355",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1l"
		},
		{
			"id": "a6f7156007f7",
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
			"seed": 2112677376,
			"version": 1,
			"versionNonce": 804396544,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "633af600"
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
				"elementId": "r3aadbc00534",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r135ef0004c8",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1m"
		},
		{
			"id": "633af600",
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
			"seed": 2064576000,
			"version": 1,
			"versionNonce": 98534912,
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
			"containerId": "a6f7156007f7",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1n"
		},
		{
			"id": "a3f003e404b9",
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
			"seed": 506268928,
			"version": 1,
			"versionNonce": 556054848,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "54949000"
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
				"elementId": "r3aadbc00534",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r1aaa9e000ac",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1o"
		},
		{
			"id": "54949000",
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
			"seed": 656506880,
			"version": 1,
			"versionNonce": 1581494272,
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
			"containerId": "a3f003e404b9",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1p"
		},
		{
			"id": "a62722000705",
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
			"seed": 1992540160,
			"version": 1,
			"versionNonce": 903409664,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "267e6000"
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
				"elementId": "r3aadbc00534",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r184a5a001b1",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1q"
		},
		{
			"id": "267e6000",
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
			"seed": 621744128,
			"version": 1,
			"versionNonce": 1045037056,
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
			"containerId": "a62722000705",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1r"
		},
		{
			"id": "a118230003f0",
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
			"seed": 2140007168,
			"version": 1,
			"versionNonce": 1325875200,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5b967000"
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
				"elementId": "r3aadbc00534",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r7711f480462",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1s"
		},
		{
			"id": "5b967000",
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
			"seed": 1965940736,
			"version": 1,
			"versionNonce": 516460544,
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
			"containerId": "a118230003f0",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1t"
		},
		{
			"id": "a17458040072",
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
			"seed": 594564544,
			"version": 1,
			"versionNonce": 1668625152,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "0070e700"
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
				"elementId": "r3aadbc00534",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r4ab890405e0",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1u"
		},
		{
			"id": "0070e700",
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
			"seed": 1081379641,
			"version": 1,
			"versionNonce": 455136512,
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
			"containerId": "a17458040072",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1v"
		},
		{
			"id": "a4be0e1404ae",
			"type": "arrow",
			"x": 1020,
			"y": 940,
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
			"seed": 777906176,
			"version": 1,
			"versionNonce": 1252784128,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "00c8c800"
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
					135,
					0
				],
				[
					270,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r142105007f9",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r135ef0004c8",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1w"
		},
		{
			"id": "00c8c800",
			"type": "text",
			"x": 1095.972,
			"y": 902.5,
			"width": 118.056,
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
			"seed": 846026808,
			"version": 1,
			"versionNonce": 1019203584,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Requests activation\nand unlock emails\n[Kafka over SASL,\ncp.account.registered,\ncp.account.locked]",
			"originalText": "Requests activation\nand unlock emails\n[Kafka over SASL,\ncp.account.registered,\ncp.account.locked]",
			"rawText": "Requests activation\nand unlock emails\n[Kafka over SASL,\ncp.account.registered,\ncp.account.locked]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a4be0e1404ae",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1x"
		},
		{
			"id": "a2f0bc0001c8",
			"type": "arrow",
			"x": 1920,
			"y": 990,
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
			"seed": 201744448,
			"version": 1,
			"versionNonce": 1099606912,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "4d4c3600"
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
					-135,
					0
				],
				[
					-270,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r1aaa9e000ac",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r135ef0004c8",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1y"
		},
		{
			"id": "4d4c3600",
			"type": "text",
			"x": 1718.298,
			"y": 960,
			"width": 133.404,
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
			"seed": 1709649408,
			"version": 1,
			"versionNonce": 1735575040,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Requests event and\nexpiry notifications\n[Kafka over SASL,\ncp.notification.requested]",
			"originalText": "Requests event and\nexpiry notifications\n[Kafka over SASL,\ncp.notification.requested]",
			"rawText": "Requests event and\nexpiry notifications\n[Kafka over SASL,\ncp.notification.requested]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a2f0bc0001c8",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1z"
		},
		{
			"id": "a28327e0073e",
			"type": "arrow",
			"x": 2280,
			"y": 940,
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
			"seed": 1194741248,
			"version": 1,
			"versionNonce": 836986368,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "6ae69e00"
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
					135,
					0
				],
				[
					270,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r1aaa9e000ac",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r184a5a001b1",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b20"
		},
		{
			"id": "6ae69e00",
			"type": "text",
			"x": 2347.638,
			"y": 910,
			"width": 134.724,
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
			"seed": 2085975552,
			"version": 1,
			"versionNonce": 1045917184,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Reports membership\nchanges\n[Kafka over SASL,\ncp.membership.changed]",
			"originalText": "Reports membership\nchanges\n[Kafka over SASL,\ncp.membership.changed]",
			"rawText": "Reports membership\nchanges\n[Kafka over SASL,\ncp.membership.changed]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a28327e0073e",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b21"
		},
		{
			"id": "a42be060074b",
			"type": "arrow",
			"x": 3190,
			"y": 990,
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
			"seed": 708908544,
			"version": 1,
			"versionNonce": 1449823744,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "16a2a600"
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
					-140,
					0
				],
				[
					-280,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r7711f480462",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r184a5a001b1",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b22"
		},
		{
			"id": "16a2a600",
			"type": "text",
			"x": 2991.644,
			"y": 952.5,
			"width": 116.712,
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
			"seed": 366272064,
			"version": 1,
			"versionNonce": 1289376128,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Reports reviewed and\narchived reviews\n[Kafka over SASL,\ncp.review.created,\ncp.review.archived]",
			"originalText": "Reports reviewed and\narchived reviews\n[Kafka over SASL,\ncp.review.created,\ncp.review.archived]",
			"rawText": "Reports reviewed and\narchived reviews\n[Kafka over SASL,\ncp.review.created,\ncp.review.archived]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a42be060074b",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b23"
		},
		{
			"id": "a46c9e4007f6",
			"type": "arrow",
			"x": 2590,
			"y": 860,
			"width": 970,
			"height": 30,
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
			"seed": 1923818496,
			"version": 1,
			"versionNonce": 1339458560,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "728e6400"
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
					-30
				],
				[
					-175,
					-30
				],
				[
					-970,
					-30
				],
				[
					-970,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r184a5a001b1",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r135ef0004c8",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b24"
		},
		{
			"id": "728e6400",
			"type": "text",
			"x": 2312.622,
			"y": 807.5,
			"width": 204.756,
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
			"seed": 18400256,
			"version": 1,
			"versionNonce": 457417784,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Reports booking results\n[Kafka over SASL, cp.order.confirmed,\ncp.order.cancelled]",
			"originalText": "Reports booking results\n[Kafka over SASL, cp.order.confirmed,\ncp.order.cancelled]",
			"rawText": "Reports booking results\n[Kafka over SASL, cp.order.confirmed,\ncp.order.cancelled]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a46c9e4007f6",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b25"
		},
		{
			"id": "a73262c0030a",
			"type": "arrow",
			"x": 740,
			"y": 1090,
			"width": 275,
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
			"seed": 936684544,
			"version": 1,
			"versionNonce": 435514368,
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
					210
				],
				[
					-275,
					210
				],
				[
					-275,
					410
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r142105007f9",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r183f6840064",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b26",
			"_free": {
				"id": "5c672c40",
				"type": "text",
				"x": 475,
				"y": 1405,
				"width": 124.032,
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
				"seed": 1089046272,
				"version": 1,
				"versionNonce": 881896192,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Reads/Writes the email\nand phone directory",
				"originalText": "Reads/Writes the email\nand phone directory",
				"rawText": "Reads/Writes the email\nand phone directory",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "left",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "b27",
				"_freeLabel": "a73262c0030a"
			}
		},
		{
			"id": "5c672c40",
			"type": "text",
			"x": 475,
			"y": 1405,
			"width": 124.032,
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
			"seed": 1089046272,
			"version": 1,
			"versionNonce": 881896192,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Reads/Writes the email\nand phone directory",
			"originalText": "Reads/Writes the email\nand phone directory",
			"rawText": "Reads/Writes the email\nand phone directory",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b27",
			"_freeLabel": "a73262c0030a"
		},
		{
			"id": "a37b2ff007ae",
			"type": "arrow",
			"x": 780,
			"y": 1090,
			"width": 110,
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
			"seed": 310720256,
			"version": 1,
			"versionNonce": 58366784,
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
					270
				],
				[
					-110,
					270
				],
				[
					-110,
					410
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r142105007f9",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r5aa49c00679",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b28",
			"_free": {
				"id": "2a01ca78",
				"type": "text",
				"x": 680,
				"y": 1425,
				"width": 104.724,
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
				"seed": 2135160064,
				"version": 1,
				"versionNonce": 1653964800,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Reads/Writes\naccounts of shard 1",
				"originalText": "Reads/Writes\naccounts of shard 1",
				"rawText": "Reads/Writes\naccounts of shard 1",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "left",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "b29",
				"_freeLabel": "a37b2ff007ae"
			}
		},
		{
			"id": "2a01ca78",
			"type": "text",
			"x": 680,
			"y": 1425,
			"width": 104.724,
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
			"seed": 2135160064,
			"version": 1,
			"versionNonce": 1653964800,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Reads/Writes\naccounts of shard 1",
			"originalText": "Reads/Writes\naccounts of shard 1",
			"rawText": "Reads/Writes\naccounts of shard 1",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b29",
			"_freeLabel": "a37b2ff007ae"
		},
		{
			"id": "a06a7b0000d0",
			"type": "arrow",
			"x": 875,
			"y": 1090,
			"width": 0,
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
			"seed": 451898240,
			"version": 1,
			"versionNonce": 263321024,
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
					205
				],
				[
					0,
					410
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r142105007f9",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r53b7e0006b8",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2A",
			"_free": {
				"id": "3a265300",
				"type": "text",
				"x": 885,
				"y": 1255,
				"width": 104.724,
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
				"seed": 563840768,
				"version": 1,
				"versionNonce": 475704064,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Reads/Writes\naccounts of shard 2",
				"originalText": "Reads/Writes\naccounts of shard 2",
				"rawText": "Reads/Writes\naccounts of shard 2",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "left",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "b2B",
				"_freeLabel": "a06a7b0000d0"
			}
		},
		{
			"id": "3a265300",
			"type": "text",
			"x": 885,
			"y": 1255,
			"width": 104.724,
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
			"seed": 563840768,
			"version": 1,
			"versionNonce": 475704064,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Reads/Writes\naccounts of shard 2",
			"originalText": "Reads/Writes\naccounts of shard 2",
			"rawText": "Reads/Writes\naccounts of shard 2",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2B",
			"_freeLabel": "a06a7b0000d0"
		},
		{
			"id": "a74b4ff40025",
			"type": "arrow",
			"x": 1020,
			"y": 1060,
			"width": 115,
			"height": 440,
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
			"seed": 57292344,
			"version": 1,
			"versionNonce": 2014205456,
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
					115,
					0
				],
				[
					115,
					440
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r142105007f9",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r202879001c1",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2C",
			"_free": {
				"id": "1cb3b500",
				"type": "text",
				"x": 1145,
				"y": 1285,
				"width": 75.36,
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
				"seed": 2007646528,
				"version": 1,
				"versionNonce": 182417408,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Reads/Writes\navatar images",
				"originalText": "Reads/Writes\navatar images",
				"rawText": "Reads/Writes\navatar images",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "left",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "b2D",
				"_freeLabel": "a74b4ff40025"
			}
		},
		{
			"id": "1cb3b500",
			"type": "text",
			"x": 1145,
			"y": 1285,
			"width": 75.36,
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
			"seed": 2007646528,
			"version": 1,
			"versionNonce": 182417408,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Reads/Writes\navatar images",
			"originalText": "Reads/Writes\navatar images",
			"rawText": "Reads/Writes\navatar images",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2D",
			"_freeLabel": "a74b4ff40025"
		},
		{
			"id": "a07b64840742",
			"type": "arrow",
			"x": 1420,
			"y": 1090,
			"width": 0,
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
			"seed": 704798208,
			"version": 1,
			"versionNonce": 1336292864,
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
					205
				],
				[
					0,
					410
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r135ef0004c8",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r5927380038c",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2E",
			"_free": {
				"id": "52392e00",
				"type": "text",
				"x": 1430,
				"y": 1277.5,
				"width": 86.712,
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
				"seed": 39634432,
				"version": 1,
				"versionNonce": 1775533624,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Reads/Writes\nnotifications and\nemail deliveries",
				"originalText": "Reads/Writes\nnotifications and\nemail deliveries",
				"rawText": "Reads/Writes\nnotifications and\nemail deliveries",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "left",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "b2F",
				"_freeLabel": "a07b64840742"
			}
		},
		{
			"id": "52392e00",
			"type": "text",
			"x": 1430,
			"y": 1277.5,
			"width": 86.712,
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
			"seed": 39634432,
			"version": 1,
			"versionNonce": 1775533624,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Reads/Writes\nnotifications and\nemail deliveries",
			"originalText": "Reads/Writes\nnotifications and\nemail deliveries",
			"rawText": "Reads/Writes\nnotifications and\nemail deliveries",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2F",
			"_freeLabel": "a07b64840742"
		},
		{
			"id": "a253efe00013",
			"type": "arrow",
			"x": 1920,
			"y": 1060,
			"width": 125,
			"height": 460,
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
			"seed": 374787640,
			"version": 1,
			"versionNonce": 756747776,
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
					-125,
					0
				],
				[
					-125,
					460
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r1aaa9e000ac",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r1d5325006fa",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2G",
			"_free": {
				"id": "46c92600",
				"type": "text",
				"x": 1805,
				"y": 1285,
				"width": 102.048,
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
				"seed": 1362714112,
				"version": 1,
				"versionNonce": 1141978624,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Reads/Writes the\npublished event list",
				"originalText": "Reads/Writes the\npublished event list",
				"rawText": "Reads/Writes the\npublished event list",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "left",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "b2H",
				"_freeLabel": "a253efe00013"
			}
		},
		{
			"id": "46c92600",
			"type": "text",
			"x": 1805,
			"y": 1285,
			"width": 102.048,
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
			"seed": 1362714112,
			"version": 1,
			"versionNonce": 1141978624,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Reads/Writes the\npublished event list",
			"originalText": "Reads/Writes the\npublished event list",
			"rawText": "Reads/Writes the\npublished event list",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2H",
			"_freeLabel": "a253efe00013"
		},
		{
			"id": "a7dc82e00203",
			"type": "arrow",
			"x": 2105,
			"y": 1090,
			"width": 0,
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
			"seed": 1299938816,
			"version": 1,
			"versionNonce": 301520384,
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
					205
				],
				[
					0,
					410
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r1aaa9e000ac",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r4cdcca402d2",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2I",
			"_free": {
				"id": "7c274e40",
				"type": "text",
				"x": 2115,
				"y": 1255,
				"width": 119.388,
				"height": 90,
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
				"seed": 471073024,
				"version": 1,
				"versionNonce": 1389534528,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Reads/Writes\nmemberships,\npurchases, events,\nfavorites, suggestions,\nthe city copy\nand the outbox",
				"originalText": "Reads/Writes\nmemberships,\npurchases, events,\nfavorites, suggestions,\nthe city copy\nand the outbox",
				"rawText": "Reads/Writes\nmemberships,\npurchases, events,\nfavorites, suggestions,\nthe city copy\nand the outbox",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "left",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "b2J",
				"_freeLabel": "a7dc82e00203"
			}
		},
		{
			"id": "7c274e40",
			"type": "text",
			"x": 2115,
			"y": 1255,
			"width": 119.388,
			"height": 90,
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
			"seed": 471073024,
			"version": 1,
			"versionNonce": 1389534528,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Reads/Writes\nmemberships,\npurchases, events,\nfavorites, suggestions,\nthe city copy\nand the outbox",
			"originalText": "Reads/Writes\nmemberships,\npurchases, events,\nfavorites, suggestions,\nthe city copy\nand the outbox",
			"rawText": "Reads/Writes\nmemberships,\npurchases, events,\nfavorites, suggestions,\nthe city copy\nand the outbox",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2J",
			"_freeLabel": "a7dc82e00203"
		},
		{
			"id": "a4f16a4006a9",
			"type": "arrow",
			"x": 2715,
			"y": 1090,
			"width": 0,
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
			"seed": 94757888,
			"version": 1,
			"versionNonce": 1260012608,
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
					205
				],
				[
					0,
					410
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r184a5a001b1",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r55ab32004f2",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2K",
			"_free": {
				"id": "047abf00",
				"type": "text",
				"x": 2725,
				"y": 1262.5,
				"width": 114.048,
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
				"seed": 141919040,
				"version": 1,
				"versionNonce": 730239616,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Reads/Writes\nquotes, orders,\npayments, outcomes,\nreplicas and\nmessaging tables",
				"originalText": "Reads/Writes\nquotes, orders,\npayments, outcomes,\nreplicas and\nmessaging tables",
				"rawText": "Reads/Writes\nquotes, orders,\npayments, outcomes,\nreplicas and\nmessaging tables",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "left",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "b2L",
				"_freeLabel": "a4f16a4006a9"
			}
		},
		{
			"id": "047abf00",
			"type": "text",
			"x": 2725,
			"y": 1262.5,
			"width": 114.048,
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
			"seed": 141919040,
			"version": 1,
			"versionNonce": 730239616,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Reads/Writes\nquotes, orders,\npayments, outcomes,\nreplicas and\nmessaging tables",
			"originalText": "Reads/Writes\nquotes, orders,\npayments, outcomes,\nreplicas and\nmessaging tables",
			"rawText": "Reads/Writes\nquotes, orders,\npayments, outcomes,\nreplicas and\nmessaging tables",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2L",
			"_freeLabel": "a4f16a4006a9"
		},
		{
			"id": "a57ef9080320",
			"type": "arrow",
			"x": 3200,
			"y": 1090,
			"width": 165,
			"height": 430,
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
			"seed": 1790750208,
			"version": 1,
			"versionNonce": 56247808,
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
					210
				],
				[
					-165,
					210
				],
				[
					-165,
					430
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r7711f480462",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r44686a405e5",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2M",
			"_free": {
				"id": "12c3fe38",
				"type": "text",
				"x": 3045,
				"y": 1397.5,
				"width": 105.36,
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
				"seed": 205028864,
				"version": 1,
				"versionNonce": 1584518720,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Reads/Writes shard\nlookups and rating\nstatistics",
				"originalText": "Reads/Writes shard\nlookups and rating\nstatistics",
				"rawText": "Reads/Writes shard\nlookups and rating\nstatistics",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "left",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "b2N",
				"_freeLabel": "a57ef9080320"
			}
		},
		{
			"id": "12c3fe38",
			"type": "text",
			"x": 3045,
			"y": 1397.5,
			"width": 105.36,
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
			"seed": 205028864,
			"version": 1,
			"versionNonce": 1584518720,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Reads/Writes shard\nlookups and rating\nstatistics",
			"originalText": "Reads/Writes shard\nlookups and rating\nstatistics",
			"rawText": "Reads/Writes shard\nlookups and rating\nstatistics",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2N",
			"_freeLabel": "a57ef9080320"
		},
		{
			"id": "a5b3fe900093",
			"type": "arrow",
			"x": 3240,
			"y": 1090,
			"width": 0,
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
			"seed": 1388864,
			"version": 1,
			"versionNonce": 1434953849,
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
					205
				],
				[
					0,
					410
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r7711f480462",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r7cc64700740",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2O",
			"_free": {
				"id": "46adca00",
				"type": "text",
				"x": 3250,
				"y": 1370,
				"width": 84.696,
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
				"seed": 1200304640,
				"version": 1,
				"versionNonce": 192969216,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Reads/Writes\nshard directory,\ncustomer index,\npreset options",
				"originalText": "Reads/Writes\nshard directory,\ncustomer index,\npreset options",
				"rawText": "Reads/Writes\nshard directory,\ncustomer index,\npreset options",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "left",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "b2P",
				"_freeLabel": "a5b3fe900093"
			}
		},
		{
			"id": "46adca00",
			"type": "text",
			"x": 3250,
			"y": 1370,
			"width": 84.696,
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
			"seed": 1200304640,
			"version": 1,
			"versionNonce": 192969216,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Reads/Writes\nshard directory,\ncustomer index,\npreset options",
			"originalText": "Reads/Writes\nshard directory,\ncustomer index,\npreset options",
			"rawText": "Reads/Writes\nshard directory,\ncustomer index,\npreset options",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2P",
			"_freeLabel": "a5b3fe900093"
		},
		{
			"id": "a66e02240555",
			"type": "arrow",
			"x": 3505,
			"y": 1090,
			"width": 0,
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
			"seed": 1881772288,
			"version": 1,
			"versionNonce": 299953408,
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
					205
				],
				[
					0,
					410
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r7711f480462",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r26525a00047",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2Q",
			"_free": {
				"id": "72fb1940",
				"type": "text",
				"x": 3408.984,
				"y": 1397.5,
				"width": 86.016,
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
				"seed": 1041985536,
				"version": 1,
				"versionNonce": 1842274304,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Reads/Writes\nreviews, archive\nand outbox",
				"originalText": "Reads/Writes\nreviews, archive\nand outbox",
				"rawText": "Reads/Writes\nreviews, archive\nand outbox",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "right",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "b2R",
				"_freeLabel": "a66e02240555"
			}
		},
		{
			"id": "72fb1940",
			"type": "text",
			"x": 3408.984,
			"y": 1397.5,
			"width": 86.016,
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
			"seed": 1041985536,
			"version": 1,
			"versionNonce": 1842274304,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Reads/Writes\nreviews, archive\nand outbox",
			"originalText": "Reads/Writes\nreviews, archive\nand outbox",
			"rawText": "Reads/Writes\nreviews, archive\nand outbox",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "right",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2R",
			"_freeLabel": "a66e02240555"
		},
		{
			"id": "a095590006b4",
			"type": "arrow",
			"x": 3525,
			"y": 1090,
			"width": 185,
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
			"seed": 218123008,
			"version": 1,
			"versionNonce": 570040128,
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
					250
				],
				[
					185,
					250
				],
				[
					185,
					410
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r7711f480462",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r7ad0a70007b",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2S",
			"_free": {
				"id": "1884fe00",
				"type": "text",
				"x": 3720,
				"y": 1397.5,
				"width": 86.016,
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
				"seed": 1778669120,
				"version": 1,
				"versionNonce": 1805674752,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Reads/Writes\nreviews, archive\nand outbox",
				"originalText": "Reads/Writes\nreviews, archive\nand outbox",
				"rawText": "Reads/Writes\nreviews, archive\nand outbox",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "left",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "b2T",
				"_freeLabel": "a095590006b4"
			}
		},
		{
			"id": "1884fe00",
			"type": "text",
			"x": 3720,
			"y": 1397.5,
			"width": 86.016,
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
			"seed": 1778669120,
			"version": 1,
			"versionNonce": 1805674752,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Reads/Writes\nreviews, archive\nand outbox",
			"originalText": "Reads/Writes\nreviews, archive\nand outbox",
			"rawText": "Reads/Writes\nreviews, archive\nand outbox",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2T",
			"_freeLabel": "a095590006b4"
		},
		{
			"id": "a694ae50044a",
			"type": "arrow",
			"x": 3545,
			"y": 1090,
			"width": 370,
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
			"seed": 1445891328,
			"version": 1,
			"versionNonce": 1858615552,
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
					180
				],
				[
					370,
					180
				],
				[
					370,
					410
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r7711f480462",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r53ff5400074",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2U",
			"_free": {
				"id": "429e7500",
				"type": "text",
				"x": 3925,
				"y": 1397.5,
				"width": 86.016,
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
				"seed": 589168896,
				"version": 1,
				"versionNonce": 1578409216,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Reads/Writes\nreviews, archive\nand outbox",
				"originalText": "Reads/Writes\nreviews, archive\nand outbox",
				"rawText": "Reads/Writes\nreviews, archive\nand outbox",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "left",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "b2V",
				"_freeLabel": "a694ae50044a"
			}
		},
		{
			"id": "429e7500",
			"type": "text",
			"x": 3925,
			"y": 1397.5,
			"width": 86.016,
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
			"seed": 589168896,
			"version": 1,
			"versionNonce": 1578409216,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Reads/Writes\nreviews, archive\nand outbox",
			"originalText": "Reads/Writes\nreviews, archive\nand outbox",
			"rawText": "Reads/Writes\nreviews, archive\nand outbox",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2V",
			"_freeLabel": "a694ae50044a"
		},
		{
			"id": "a449d0900059",
			"type": "arrow",
			"x": 4135,
			"y": 1090,
			"width": 0,
			"height": 430,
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
			"seed": 2089242944,
			"version": 1,
			"versionNonce": 1474250752,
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
					215
				],
				[
					0,
					430
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r4ab890405e0",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r66832e0031d",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2W",
			"_free": {
				"id": "2201d800",
				"type": "text",
				"x": 4145,
				"y": 1285,
				"width": 102.684,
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
				"seed": 446244864,
				"version": 1,
				"versionNonce": 1835415616,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Reads/Writes cities\nand result pages",
				"originalText": "Reads/Writes cities\nand result pages",
				"rawText": "Reads/Writes cities\nand result pages",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "left",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "b2X",
				"_freeLabel": "a449d0900059"
			}
		},
		{
			"id": "2201d800",
			"type": "text",
			"x": 4145,
			"y": 1285,
			"width": 102.684,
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
			"seed": 446244864,
			"version": 1,
			"versionNonce": 1835415616,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Reads/Writes cities\nand result pages",
			"originalText": "Reads/Writes cities\nand result pages",
			"rawText": "Reads/Writes cities\nand result pages",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2X",
			"_freeLabel": "a449d0900059"
		},
		{
			"id": "a7b29a300326",
			"type": "arrow",
			"x": 1005,
			"y": 1090,
			"width": 0,
			"height": 870,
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
			"seed": 1691777792,
			"version": 1,
			"versionNonce": 1791790848,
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
					435
				],
				[
					0,
					870
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r142105007f9",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r387297003cc",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2Y",
			"_free": {
				"id": "66ab1300",
				"type": "text",
				"x": 1015,
				"y": 1855,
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
				"seed": 144787200,
				"version": 1,
				"versionNonce": 978152256,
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
				"index": "b2Z",
				"_freeLabel": "a7b29a300326"
			}
		},
		{
			"id": "66ab1300",
			"type": "text",
			"x": 1015,
			"y": 1855,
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
			"seed": 144787200,
			"version": 1,
			"versionNonce": 978152256,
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
			"index": "b2Z",
			"_freeLabel": "a7b29a300326"
		},
		{
			"id": "a1d245a0017e",
			"type": "arrow",
			"x": 1610,
			"y": 1090,
			"width": 0,
			"height": 870,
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
			"seed": 1716856192,
			"version": 1,
			"versionNonce": 78522368,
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
					435
				],
				[
					0,
					870
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r135ef0004c8",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r408d960023f",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2a",
			"_free": {
				"id": "7e573840",
				"type": "text",
				"x": 1620,
				"y": 1855,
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
				"seed": 533111808,
				"version": 1,
				"versionNonce": 1703674880,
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
				"index": "b2b",
				"_freeLabel": "a1d245a0017e"
			}
		},
		{
			"id": "7e573840",
			"type": "text",
			"x": 1620,
			"y": 1855,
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
			"seed": 533111808,
			"version": 1,
			"versionNonce": 1703674880,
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
			"index": "b2b",
			"_freeLabel": "a1d245a0017e"
		},
		{
			"id": "a7dd5e400178",
			"type": "arrow",
			"x": 2255,
			"y": 1090,
			"width": 0,
			"height": 870,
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
			"seed": 1050092608,
			"version": 1,
			"versionNonce": 2095456000,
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
					435
				],
				[
					0,
					870
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r1aaa9e000ac",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r2ad60e00496",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2c",
			"_free": {
				"id": "456d6400",
				"type": "text",
				"x": 2265,
				"y": 1847.5,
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
				"seed": 1007404032,
				"version": 1,
				"versionNonce": 1052419072,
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
				"index": "b2d",
				"_freeLabel": "a7dd5e400178"
			}
		},
		{
			"id": "456d6400",
			"type": "text",
			"x": 2265,
			"y": 1847.5,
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
			"seed": 1007404032,
			"version": 1,
			"versionNonce": 1052419072,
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
			"index": "b2d",
			"_freeLabel": "a7dd5e400178"
		},
		{
			"id": "a6b70040077e",
			"type": "arrow",
			"x": 2575,
			"y": 1090,
			"width": 0,
			"height": 870,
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
			"seed": 705577984,
			"version": 1,
			"versionNonce": 1489708032,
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
					435
				],
				[
					0,
					870
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r184a5a001b1",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r2ad60e00496",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2e",
			"_free": {
				"id": "0b768400",
				"type": "text",
				"x": 2585,
				"y": 1848,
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
				"seed": 363750464,
				"version": 1,
				"versionNonce": 659316608,
				"isDeleted": false,
				"boundElements": [],
				"updated": 1795600000000,
				"link": null,
				"locked": false,
				"text": "Authorizes, captures and\nrefunds booking payments\n[REST over HTTPS, JSON]",
				"originalText": "Authorizes, captures and\nrefunds booking payments\n[REST over HTTPS, JSON]",
				"rawText": "Authorizes, captures and\nrefunds booking payments\n[REST over HTTPS, JSON]",
				"fontSize": 12,
				"fontFamily": 2,
				"textAlign": "left",
				"verticalAlign": "top",
				"containerId": null,
				"lineHeight": 1.25,
				"autoResize": true,
				"index": "b2f",
				"_freeLabel": "a6b70040077e"
			}
		},
		{
			"id": "0b768400",
			"type": "text",
			"x": 2585,
			"y": 1848,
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
			"seed": 363750464,
			"version": 1,
			"versionNonce": 659316608,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Authorizes, captures and\nrefunds booking payments\n[REST over HTTPS, JSON]",
			"originalText": "Authorizes, captures and\nrefunds booking payments\n[REST over HTTPS, JSON]",
			"rawText": "Authorizes, captures and\nrefunds booking payments\n[REST over HTTPS, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2f",
			"_freeLabel": "a6b70040077e"
		},
		{
			"id": "a5d9dd9802d7",
			"type": "arrow",
			"x": 2830,
			"y": 860,
			"width": 2170,
			"height": 675,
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
			"seed": 259066880,
			"version": 1,
			"versionNonce": 1288326208,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "0ede2700"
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
					-675
				],
				[
					320,
					-675
				],
				[
					1245,
					-675
				],
				[
					2170,
					-675
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r184a5a001b1",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r66277b4019d",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2g"
		},
		{
			"id": "0ede2700",
			"type": "text",
			"x": 2996.262,
			"y": 162.5,
			"width": 307.476,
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
			"seed": 779668288,
			"version": 1,
			"versionNonce": 182204928,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Requests partner quotes, bookings and cancellations\n[Kafka over SASL, pms.booking.quote.request,\npms.booking.create.request, pms.booking.cancel.request]",
			"originalText": "Requests partner quotes, bookings and cancellations\n[Kafka over SASL, pms.booking.quote.request,\npms.booking.create.request, pms.booking.cancel.request]",
			"rawText": "Requests partner quotes, bookings and cancellations\n[Kafka over SASL, pms.booking.quote.request,\npms.booking.create.request, pms.booking.cancel.request]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a5d9dd9802d7",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2h"
		},
		{
			"id": "a1570e240438",
			"type": "arrow",
			"x": 5000,
			"y": 240,
			"width": 2130,
			"height": 620,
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
			"seed": 3115008,
			"version": 1,
			"versionNonce": 1068308537,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "0f2ade00"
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
					-925,
					0
				],
				[
					-1850,
					0
				],
				[
					-2130,
					0
				],
				[
					-2130,
					620
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r66277b4019d",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r184a5a001b1",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2i"
		},
		{
			"id": "0f2ade00",
			"type": "text",
			"x": 2938.56,
			"y": 217.5,
			"width": 422.88,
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
			"seed": 954512960,
			"version": 1,
			"versionNonce": 510216448,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Returns partner quotes, booking results and outcomes\n[Kafka over SASL, pms.booking.quote.response, pms.booking.create.response,\npms.booking.cancel.response, pms.booking.outcome]",
			"originalText": "Returns partner quotes, booking results and outcomes\n[Kafka over SASL, pms.booking.quote.response, pms.booking.create.response,\npms.booking.cancel.response, pms.booking.outcome]",
			"rawText": "Returns partner quotes, booking results and outcomes\n[Kafka over SASL, pms.booking.quote.response, pms.booking.create.response,\npms.booking.cancel.response, pms.booking.outcome]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a1570e240438",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2j"
		},
		{
			"id": "a7d124540216",
			"type": "arrow",
			"x": 5000,
			"y": 300,
			"width": 1520,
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
			"seed": 1506274304,
			"version": 1,
			"versionNonce": 738700288,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "1dac6c00"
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
					-565,
					0
				],
				[
					-1130,
					0
				],
				[
					-1520,
					0
				],
				[
					-1520,
					560
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r66277b4019d",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r7711f480462",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2k"
		},
		{
			"id": "1dac6c00",
			"type": "text",
			"x": 3710.28,
			"y": 277.5,
			"width": 319.44,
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
			"seed": 861023296,
			"version": 1,
			"versionNonce": 1559791360,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Requests rating summaries and reviews of shared providers\n[Kafka over SASL, pms.rating.summaries.request,\npms.rating.reviews.request]",
			"originalText": "Requests rating summaries and reviews of shared providers\n[Kafka over SASL, pms.rating.summaries.request,\npms.rating.reviews.request]",
			"rawText": "Requests rating summaries and reviews of shared providers\n[Kafka over SASL, pms.rating.summaries.request,\npms.rating.reviews.request]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a7d124540216",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2l"
		},
		{
			"id": "a38f3ab003fd",
			"type": "arrow",
			"x": 3520,
			"y": 860,
			"width": 1480,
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
			"seed": 1434698496,
			"version": 1,
			"versionNonce": 1619277568,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "6b0d9b00"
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
					-510
				],
				[
					350,
					-510
				],
				[
					915,
					-510
				],
				[
					1480,
					-510
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r7711f480462",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r66277b4019d",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2m"
		},
		{
			"id": "6b0d9b00",
			"type": "text",
			"x": 3732.282,
			"y": 327.5,
			"width": 275.436,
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
			"seed": 470101760,
			"version": 1,
			"versionNonce": 1552364352,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Returns rating summaries and reviews\n[Kafka over SASL, pms.rating.summaries.response,\npms.rating.reviews.response]",
			"originalText": "Returns rating summaries and reviews\n[Kafka over SASL, pms.rating.summaries.response,\npms.rating.reviews.response]",
			"rawText": "Returns rating summaries and reviews\n[Kafka over SASL, pms.rating.summaries.response,\npms.rating.reviews.response]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a38f3ab003fd",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2n"
		},
		{
			"id": "a7aae820073e",
			"type": "arrow",
			"x": 4230,
			"y": 860,
			"width": 770,
			"height": 440,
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
			"seed": 1048310272,
			"version": 1,
			"versionNonce": 176306688,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "031ee240"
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
					-440
				],
				[
					495,
					-440
				],
				[
					632.5,
					-440
				],
				[
					770,
					-440
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r4ab890405e0",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r66277b4019d",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2o"
		},
		{
			"id": "031ee240",
			"type": "text",
			"x": 4569.948,
			"y": 397.5,
			"width": 310.104,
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
			"seed": 2056652152,
			"version": 2,
			"versionNonce": 297906587,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795945412019,
			"link": null,
			"locked": false,
			"text": "Searches the partner squad's providers and rooms\n[Kafka over SASL, pms.search.cities.request,\npms.search.providers.request, pms.search.rooms.request]",
			"originalText": "Searches the partner squad's providers and rooms\n[Kafka over SASL, pms.search.cities.request,\npms.search.providers.request, pms.search.rooms.request]",
			"rawText": "Searches the partner squad's providers and rooms\n[Kafka over SASL, pms.search.cities.request,\npms.search.providers.request, pms.search.rooms.request]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a7aae820073e",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2p"
		},
		{
			"id": "a70dfb44061a",
			"type": "arrow",
			"x": 5000,
			"y": 480,
			"width": 730,
			"height": 380,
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
			"seed": 735081216,
			"version": 1,
			"versionNonce": 483075840,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5261cb40"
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
					-137.5,
					0
				],
				[
					-275,
					0
				],
				[
					-730,
					0
				],
				[
					-730,
					380
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r66277b4019d",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r4ab890405e0",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2q"
		},
		{
			"id": "5261cb40",
			"type": "text",
			"x": 4560.612,
			"y": 457.5,
			"width": 328.776,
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
			"seed": 1393637888,
			"version": 2,
			"versionNonce": 430573352,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795945412019,
			"link": null,
			"locked": false,
			"text": "Returns partner-squad search results\n[Kafka over SASL, pms.search.cities.response,\npms.search.providers.response, pms.search.rooms.response]",
			"originalText": "Returns partner-squad search results\n[Kafka over SASL, pms.search.cities.response,\npms.search.providers.response, pms.search.rooms.response]",
			"rawText": "Returns partner-squad search results\n[Kafka over SASL, pms.search.cities.response,\npms.search.providers.response, pms.search.rooms.response]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a70dfb44061a",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2r"
		},
		{
			"id": "a51a96a005f6",
			"type": "arrow",
			"x": 4310,
			"y": 900,
			"width": 690,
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
			"seed": 720706048,
			"version": 1,
			"versionNonce": 340279808,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "32e04a40"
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
					415,
					0
				],
				[
					690,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r4ab890405e0",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r247aaf40352",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2s"
		},
		{
			"id": "32e04a40",
			"type": "text",
			"x": 4599.948,
			"y": 877.5,
			"width": 250.104,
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
			"seed": 765414656,
			"version": 1,
			"versionNonce": 71956736,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Searches providers and rooms\n[Kafka over SASL, rs.search.providers.request,\nrs.search.rooms.request]",
			"originalText": "Searches providers and rooms\n[Kafka over SASL, rs.search.providers.request,\nrs.search.rooms.request]",
			"rawText": "Searches providers and rooms\n[Kafka over SASL, rs.search.providers.request,\nrs.search.rooms.request]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a51a96a005f6",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2t"
		},
		{
			"id": "a735d3540746",
			"type": "arrow",
			"x": 5000,
			"y": 965,
			"width": 690,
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
			"seed": 1390697472,
			"version": 1,
			"versionNonce": 121854976,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "45b65c40"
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
					-275,
					0
				],
				[
					-690,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r247aaf40352",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r4ab890405e0",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2u"
		},
		{
			"id": "45b65c40",
			"type": "text",
			"x": 4595.28,
			"y": 942.5,
			"width": 259.44,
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
			"seed": 1480652544,
			"version": 1,
			"versionNonce": 1760254720,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Returns search results\n[Kafka over SASL, rs.search.providers.response,\nrs.search.rooms.response]",
			"originalText": "Returns search results\n[Kafka over SASL, rs.search.providers.response,\nrs.search.rooms.response]",
			"rawText": "Returns search results\n[Kafka over SASL, rs.search.providers.response,\nrs.search.rooms.response]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a735d3540746",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2v"
		},
		{
			"id": "a43efef0061f",
			"type": "arrow",
			"x": 4310,
			"y": 1030,
			"width": 690,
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
			"seed": 535013120,
			"version": 1,
			"versionNonce": 449858304,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "638a1f40"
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
					415,
					0
				],
				[
					690,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r4ab890405e0",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r247aaf40352",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2w"
		},
		{
			"id": "638a1f40",
			"type": "text",
			"x": 4651.65,
			"y": 1015,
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
			"seed": 1658125824,
			"version": 1,
			"versionNonce": 1846826496,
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
			"containerId": "a43efef0061f",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2x"
		},
		{
			"id": "a14dcce007cc",
			"type": "arrow",
			"x": 5030,
			"y": 1450,
			"width": 1635,
			"height": 750,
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
			"seed": 1589950976,
			"version": 1,
			"versionNonce": 644833792,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "1948ea00"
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
					390
				],
				[
					-730,
					390
				],
				[
					-1635,
					390
				],
				[
					-1635,
					-360
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r247aaf40352",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r7711f480462",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b2y"
		},
		{
			"id": "1948ea00",
			"type": "text",
			"x": 4155.292,
			"y": 1817.5,
			"width": 289.416,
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
			"seed": 2002244160,
			"version": 1,
			"versionNonce": 1878275328,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Requests rating statistics, summaries and reviews\n[Kafka over SASL, rs.rating.statistics.request,\nrs.rating.summaries.request, rs.rating.reviews.request]",
			"originalText": "Requests rating statistics, summaries and reviews\n[Kafka over SASL, rs.rating.statistics.request,\nrs.rating.summaries.request, rs.rating.reviews.request]",
			"rawText": "Requests rating statistics, summaries and reviews\n[Kafka over SASL, rs.rating.statistics.request,\nrs.rating.summaries.request, rs.rating.reviews.request]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a14dcce007cc",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b2z"
		},
		{
			"id": "a1120c1000bc",
			"type": "arrow",
			"x": 3380,
			"y": 1090,
			"width": 1675,
			"height": 805,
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
			"seed": 2094097536,
			"version": 1,
			"versionNonce": 751237632,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "0ce4a200"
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
					805
				],
				[
					920,
					805
				],
				[
					1675,
					805
				],
				[
					1675,
					360
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r7711f480462",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r247aaf40352",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b30"
		},
		{
			"id": "0ce4a200",
			"type": "text",
			"x": 4145.956,
			"y": 1872.5,
			"width": 308.088,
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
			"seed": 1924475456,
			"version": 1,
			"versionNonce": 2005052672,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Returns rating statistics, summaries and reviews\n[Kafka over SASL, rs.rating.statistics.response,\nrs.rating.summaries.response, rs.rating.reviews.response]",
			"originalText": "Returns rating statistics, summaries and reviews\n[Kafka over SASL, rs.rating.statistics.response,\nrs.rating.summaries.response, rs.rating.reviews.response]",
			"rawText": "Returns rating statistics, summaries and reviews\n[Kafka over SASL, rs.rating.statistics.response,\nrs.rating.summaries.response, rs.rating.reviews.response]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a1120c1000bc",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b31"
		},
		{
			"id": "a0159d900495",
			"type": "arrow",
			"x": 3365,
			"y": 1090,
			"width": 1715,
			"height": 860,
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
			"seed": 2121910528,
			"version": 1,
			"versionNonce": 1796785152,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "3d43a400"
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
					860
				],
				[
					935,
					860
				],
				[
					1715,
					860
				],
				[
					1715,
					360
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r7711f480462",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r247aaf40352",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b32"
		},
		{
			"id": "3d43a400",
			"type": "text",
			"x": 4173.946,
			"y": 1935,
			"width": 252.108,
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
			"seed": 163906560,
			"version": 1,
			"versionNonce": 1209721920,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Asks for review eligibility\n[Kafka over SASL, rs.booking.eligibility.request]",
			"originalText": "Asks for review eligibility\n[Kafka over SASL, rs.booking.eligibility.request]",
			"rawText": "Asks for review eligibility\n[Kafka over SASL, rs.booking.eligibility.request]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a0159d900495",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b33"
		},
		{
			"id": "a2e7edf006df",
			"type": "arrow",
			"x": 5105,
			"y": 1450,
			"width": 1755,
			"height": 915,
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
			"seed": 820254464,
			"version": 1,
			"versionNonce": 438303488,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "00180f40"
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
					555
				],
				[
					-805,
					555
				],
				[
					-1755,
					555
				],
				[
					-1755,
					-360
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r247aaf40352",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r7711f480462",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b34"
		},
		{
			"id": "00180f40",
			"type": "text",
			"x": 4169.278,
			"y": 1990,
			"width": 261.444,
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
			"seed": 1784950393,
			"version": 1,
			"versionNonce": 2103891968,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Returns review eligibility\n[Kafka over SASL, rs.booking.eligibility.response]",
			"originalText": "Returns review eligibility\n[Kafka over SASL, rs.booking.eligibility.response]",
			"rawText": "Returns review eligibility\n[Kafka over SASL, rs.booking.eligibility.response]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a2e7edf006df",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b35"
		},
		{
			"id": "a4a9a28002bd",
			"type": "arrow",
			"x": 2890,
			"y": 1090,
			"width": 2240,
			"height": 970,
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
			"seed": 1409222656,
			"version": 1,
			"versionNonce": 671520768,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "1d1ee800"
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
					970
				],
				[
					810,
					970
				],
				[
					2240,
					970
				],
				[
					2240,
					360
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r184a5a001b1",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r247aaf40352",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b36"
		},
		{
			"id": "1d1ee800",
			"type": "text",
			"x": 3558.934,
			"y": 2037.5,
			"width": 282.132,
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
			"seed": 1087961152,
			"version": 1,
			"versionNonce": 2038784768,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Requests quotes, bookings and cancellations\n[Kafka over SASL, rs.booking.quote.request,\nrs.booking.create.request, rs.booking.cancel.request]",
			"originalText": "Requests quotes, bookings and cancellations\n[Kafka over SASL, rs.booking.quote.request,\nrs.booking.create.request, rs.booking.cancel.request]",
			"rawText": "Requests quotes, bookings and cancellations\n[Kafka over SASL, rs.booking.quote.request,\nrs.booking.create.request, rs.booking.cancel.request]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a4a9a28002bd",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b37"
		},
		{
			"id": "a73f5570069f",
			"type": "arrow",
			"x": 5155,
			"y": 1450,
			"width": 2285,
			"height": 1025,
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
			"seed": 1655394048,
			"version": 1,
			"versionNonce": 1325585152,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "327e0700"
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
					665
				],
				[
					-1455,
					665
				],
				[
					-2285,
					665
				],
				[
					-2285,
					-360
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r247aaf40352",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r184a5a001b1",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b38"
		},
		{
			"id": "327e0700",
			"type": "text",
			"x": 3501.232,
			"y": 2092.5,
			"width": 397.536,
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
			"seed": 1338714880,
			"version": 1,
			"versionNonce": 580615936,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Returns quotes and booking results, sends outcomes\n[Kafka over SASL, rs.booking.quote.response, rs.booking.create.response,\nrs.booking.cancel.response, rs.booking.outcome]",
			"originalText": "Returns quotes and booking results, sends outcomes\n[Kafka over SASL, rs.booking.quote.response, rs.booking.create.response,\nrs.booking.cancel.response, rs.booking.outcome]",
			"rawText": "Returns quotes and booking results, sends outcomes\n[Kafka over SASL, rs.booking.quote.response, rs.booking.create.response,\nrs.booking.cancel.response, rs.booking.outcome]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a73f5570069f",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b39"
		},
		{
			"id": "a56e7430048e",
			"type": "arrow",
			"x": 2850,
			"y": 1090,
			"width": 2330,
			"height": 1080,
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
			"seed": 1474108160,
			"version": 1,
			"versionNonce": 694071040,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "50a2b300"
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
					1080
				],
				[
					850,
					1080
				],
				[
					2330,
					1080
				],
				[
					2330,
					360
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r184a5a001b1",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r247aaf40352",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b3A"
		},
		{
			"id": "50a2b300",
			"type": "text",
			"x": 3565.276,
			"y": 2155,
			"width": 269.448,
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
			"seed": 1506830080,
			"version": 1,
			"versionNonce": 1730022144,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Reads booking status when an outcome is missing\n[REST over HTTPS, JSON]",
			"originalText": "Reads booking status when an outcome is missing\n[REST over HTTPS, JSON]",
			"rawText": "Reads booking status when an outcome is missing\n[REST over HTTPS, JSON]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a56e7430048e",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b3B"
		},
		{
			"id": "a1124df0002a",
			"type": "arrow",
			"x": 1965,
			"y": 1090,
			"width": 3240,
			"height": 1140,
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
			"seed": 1955443320,
			"version": 1,
			"versionNonce": 1300610304,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "6f87a900"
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
					1140
				],
				[
					1335,
					1140
				],
				[
					3240,
					1140
				],
				[
					3240,
					360
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r1aaa9e000ac",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r247aaf40352",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b3C"
		},
		{
			"id": "6f87a900",
			"type": "text",
			"x": 3204.954,
			"y": 2215,
			"width": 190.092,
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
			"seed": 138487040,
			"version": 1,
			"versionNonce": 2063790400,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Sends event favorites\n[Kafka over SASL, rs.event.favorite]",
			"originalText": "Sends event favorites\n[Kafka over SASL, rs.event.favorite]",
			"rawText": "Sends event favorites\n[Kafka over SASL, rs.event.favorite]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a1124df0002a",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b3D"
		},
		{
			"id": "a1d42680020f",
			"type": "arrow",
			"x": 5230,
			"y": 1450,
			"width": 3280,
			"height": 1195,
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
			"seed": 1662313216,
			"version": 1,
			"versionNonce": 521066240,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "08d3bb40"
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
					835
				],
				[
					-1930,
					835
				],
				[
					-3280,
					835
				],
				[
					-3280,
					-360
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r247aaf40352",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r1aaa9e000ac",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b3E"
		},
		{
			"id": "08d3bb40",
			"type": "text",
			"x": 3195.948,
			"y": 2270,
			"width": 208.104,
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
			"seed": 1488218752,
			"version": 1,
			"versionNonce": 474253312,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Publishes event suggestions\n[Kafka over SASL, rs.event.notification]",
			"originalText": "Publishes event suggestions\n[Kafka over SASL, rs.event.notification]",
			"rawText": "Publishes event suggestions\n[Kafka over SASL, rs.event.notification]",
			"fontSize": 12,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "a1d42680020f",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b3F"
		},
		{
			"id": "a1a9e1840023",
			"type": "arrow",
			"x": 1935,
			"y": 1090,
			"width": 3320,
			"height": 1250,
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
			"seed": 2117512632,
			"version": 1,
			"versionNonce": 2055616512,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "60360800"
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
					1250
				],
				[
					1365,
					1250
				],
				[
					3320,
					1250
				],
				[
					3320,
					360
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r1aaa9e000ac",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "r247aaf40352",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b3G"
		},
		{
			"id": "60360800",
			"type": "text",
			"x": 3226.65,
			"y": 2325,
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
			"seed": 493983744,
			"version": 1,
			"versionNonce": 900589632,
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
			"containerId": "a1a9e1840023",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b3H"
		},
		{
			"id": "r394f930057a",
			"type": "rectangle",
			"x": 0,
			"y": 2180,
			"width": 1880,
			"height": 444,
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
			"seed": 348515072,
			"version": 1,
			"versionNonce": 1742683968,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b3I"
		},
		{
			"id": "6ad39e00",
			"type": "text",
			"x": 24,
			"y": 2198,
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
			"seed": 708736512,
			"version": 1,
			"versionNonce": 1217162752,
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
			"index": "b3J"
		},
		{
			"id": "r414f0600067",
			"type": "rectangle",
			"x": 24,
			"y": 2244,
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
			"seed": 1304041024,
			"version": 1,
			"versionNonce": 1082337536,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b3K"
		},
		{
			"id": "2456a500",
			"type": "text",
			"x": 100,
			"y": 2252,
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
			"seed": 2099933440,
			"version": 1,
			"versionNonce": 528501760,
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
			"index": "b3L"
		},
		{
			"id": "r48c88c00600",
			"type": "rectangle",
			"x": 34,
			"y": 2296,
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
			"seed": 1160645632,
			"version": 1,
			"versionNonce": 1145261056,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b3M"
		},
		{
			"id": "r59cf8c00420",
			"type": "rectangle",
			"x": 24,
			"y": 2288,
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
			"seed": 1997343744,
			"version": 1,
			"versionNonce": 1916161024,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b3N"
		},
		{
			"id": "74468c00",
			"type": "text",
			"x": 100,
			"y": 2296,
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
			"seed": 1219611648,
			"version": 1,
			"versionNonce": 1742474240,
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
			"index": "b3O"
		},
		{
			"id": "e0c594c003f2",
			"type": "ellipse",
			"x": 24,
			"y": 2354,
			"width": 60,
			"height": 14,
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
			"roundness": null,
			"seed": 10512128,
			"version": 1,
			"versionNonce": 1303251768,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b3P"
		},
		{
			"id": "r7fd607000e4",
			"type": "rectangle",
			"x": 24,
			"y": 2339,
			"width": 60,
			"height": 22,
			"angle": 0,
			"strokeColor": "transparent",
			"backgroundColor": "#438DD5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 302115904,
			"version": 1,
			"versionNonce": 978143104,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b3Q"
		},
		{
			"id": "l2bb0a180546",
			"type": "line",
			"x": 24,
			"y": 2339,
			"width": 0,
			"height": 22,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.2,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 239984128,
			"version": 1,
			"versionNonce": 80459328,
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
					22
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "b3R"
		},
		{
			"id": "l51c4498077f",
			"type": "line",
			"x": 84,
			"y": 2339,
			"width": 0,
			"height": 22,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1.2,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 848624640,
			"version": 1,
			"versionNonce": 1446476800,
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
					22
				]
			],
			"lastCommittedPoint": null,
			"startBinding": null,
			"endBinding": null,
			"startArrowhead": null,
			"endArrowhead": null,
			"polygon": false,
			"index": "b3S"
		},
		{
			"id": "e0567fc00640",
			"type": "ellipse",
			"x": 24,
			"y": 2332,
			"width": 60,
			"height": 14,
			"angle": 0,
			"strokeColor": "#3C7FC0",
			"backgroundColor": "#5A9FE0",
			"fillStyle": "solid",
			"strokeWidth": 1.2,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1569101568,
			"version": 1,
			"versionNonce": 508590848,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b3T"
		},
		{
			"id": "0fbe8f40",
			"type": "text",
			"x": 100,
			"y": 2340,
			"width": 444.405,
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
			"seed": 1330163328,
			"version": 1,
			"versionNonce": 1578990592,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "Container that stores data: PostgreSQL database or object storage",
			"originalText": "Container that stores data: PostgreSQL database or object storage",
			"rawText": "Container that stores data: PostgreSQL database or object storage",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b3U"
		},
		{
			"id": "r7655fc007d6",
			"type": "rectangle",
			"x": 24,
			"y": 2376,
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
			"seed": 1771109376,
			"version": 1,
			"versionNonce": 126057472,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b3V"
		},
		{
			"id": "2ac3fc40",
			"type": "text",
			"x": 100,
			"y": 2384,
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
			"seed": 1171134208,
			"version": 1,
			"versionNonce": 1304558336,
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
			"index": "b3W"
		},
		{
			"id": "r58120f001a4",
			"type": "rectangle",
			"x": 24,
			"y": 2420,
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
			"seed": 690145088,
			"version": 1,
			"versionNonce": 2013562368,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b3X"
		},
		{
			"id": "1ec13e00",
			"type": "text",
			"x": 100,
			"y": 2428,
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
			"seed": 1831573056,
			"version": 1,
			"versionNonce": 953592064,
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
			"index": "b3Y"
		},
		{
			"id": "r50e42500126",
			"type": "rectangle",
			"x": 24,
			"y": 2464,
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
			"seed": 76139840,
			"version": 1,
			"versionNonce": 1790317696,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b3Z"
		},
		{
			"id": "44c5ea00",
			"type": "text",
			"x": 100,
			"y": 2472,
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
			"seed": 294703616,
			"version": 1,
			"versionNonce": 111516224,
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
			"index": "b3a"
		},
		{
			"id": "r57025d80157",
			"type": "rectangle",
			"x": 24,
			"y": 2508,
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
			"seed": 1494429760,
			"version": 1,
			"versionNonce": 1465858816,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"index": "b3b"
		},
		{
			"id": "59864f00",
			"type": "text",
			"x": 100,
			"y": 2516,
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
			"seed": 608293632,
			"version": 1,
			"versionNonce": 810616576,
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
			"index": "b3c"
		},
		{
			"id": "a2ca22b002c2",
			"type": "arrow",
			"x": 24,
			"y": 2569,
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
			"seed": 1091977984,
			"version": 1,
			"versionNonce": 1357166336,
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
			"index": "b3d"
		},
		{
			"id": "2b241b00",
			"type": "text",
			"x": 100,
			"y": 2560,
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
			"seed": 1083813632,
			"version": 1,
			"versionNonce": 784446208,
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
			"index": "b3e"
		},
		{
			"id": "5f036700",
			"type": "text",
			"x": 960,
			"y": 2244,
			"width": 872.07,
			"height": 243.75,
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
			"seed": 668273408,
			"version": 1,
			"versionNonce": 1628430080,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795600000000,
			"link": null,
			"locked": false,
			"text": "A Partner system is the subsystem of the other team in the squad.\n\nThe Kafka broker is not drawn. An arrow labelled [Kafka over SASL, <topic>] is a message on that topic; every subsystem connects\nto the broker with its own SASL/SCRAM user.\n\nText in [brackets] gives the protocol and the format or topic. Arrows to databases and caches give the purpose only.\n\nWhen we draw an arrow connects to a group, the 'from' container has a relationship to ALL inner group elements.\n\nWhen we draw an arrow connects a group to an element, ALL elements in the group has a relationship the connected element.\n\nEach shard is its own cylinder; its description names the shard key. A container that runs several instances is drawn as that many\nstacked boxes; its description gives the same count.",
			"originalText": "A Partner system is the subsystem of the other team in the squad.\n\nThe Kafka broker is not drawn. An arrow labelled [Kafka over SASL, <topic>] is a message on that topic; every subsystem connects\nto the broker with its own SASL/SCRAM user.\n\nText in [brackets] gives the protocol and the format or topic. Arrows to databases and caches give the purpose only.\n\nWhen we draw an arrow connects to a group, the 'from' container has a relationship to ALL inner group elements.\n\nWhen we draw an arrow connects a group to an element, ALL elements in the group has a relationship the connected element.\n\nEach shard is its own cylinder; its description names the shard key. A container that runs several instances is drawn as that many\nstacked boxes; its description gives the same count.",
			"rawText": "A Partner system is the subsystem of the other team in the squad.\n\nThe Kafka broker is not drawn. An arrow labelled [Kafka over SASL, <topic>] is a message on that topic; every subsystem connects\nto the broker with its own SASL/SCRAM user.\n\nText in [brackets] gives the protocol and the format or topic. Arrows to databases and caches give the purpose only.\n\nWhen we draw an arrow connects to a group, the 'from' container has a relationship to ALL inner group elements.\n\nWhen we draw an arrow connects a group to an element, ALL elements in the group has a relationship the connected element.\n\nEach shard is its own cylinder; its description names the shard key. A container that runs several instances is drawn as that many\nstacked boxes; its description gives the same count.",
			"fontSize": 15,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b3f"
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