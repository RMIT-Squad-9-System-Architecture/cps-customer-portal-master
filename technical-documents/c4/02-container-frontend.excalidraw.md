---

excalidraw-plugin: parsed
tags: [excalidraw]

---
==⚠  Switch to EXCALIDRAW VIEW in the MORE OPTIONS menu of this document. ⚠== You can decompress Drawing data with the command palette: 'Decompress current Excalidraw file'. For more info check in plugin's readme or on discord.


# Excalidraw Data

## Text Elements
Container Diagram: Frontend (Headless) ^lmBUAn1U

Customer ^EoNrVjFA

[Person] ^UGmTAm0h

Searches, books and pays for
rooms, writes reviews, buys
Premium ^UYey3EOf

Admin ^jIb5INiy

[Person] ^zhUCYcqT

Admin staff who create and manage
regional events ^bF0DyJyL

Frontend
[Software System] ^JiJ3ycLk

Main ^N0B9lrQb

[Container: React] ^xkv8hOMN

Root component of the app ^EEpfQ5bj

Browser Router ^Mrrnlyy4

[Container: React Router] ^8uCS7MES

Routes and authorizes page
access ^CyrG6toU

Page ^d3YnRr3s

[Container: React] ^eqoxHlMv

Pages that compose feature
components ^DO6nX5V6

Security ^vLBA0c8z

[Container: React] ^eDwtClx6

Guards pages by sign-in and
role; tells who is signed in ^5ACGn0Hh

State Management ^8f9TVget

[Container: Redux] ^KMSFKcpK

Holds the signed-in session:
customer ID, role and display name ^e45Ieo8o

Layout ^liJLrYTs

[Container: React] ^E7tTpXiF

Page templates, navbar and footer ^JQBUt0wn

Components
[Container Group] ^nSEV70cc

Review Components ^SXD3YenC

[Container: React] ^mPAaVyG6

Provider reviews, review form and
my reviews; its two review lists
share headless logic ^zF5jSNCs

Auth Components ^peO4hDhu

[Container: React] ^FdtkI8PX

Sign-up, activation, local and
Google sign-in, password reset;
restores the session ^AtHn2sgp

Profile Components ^C58m3Bir

[Container: React] ^BMKyKP4R

Own profile, avatar, account menu
and sign-out ^LGaNUhoi

Notification Components ^JamNkerl

[Container: React] ^u2p7kPAQ

Notification bell and inbox; shows
real-time pushes and reconnects ^aXeVDOCg

Booking Components ^m5qyhxYB

[Container: React] ^4nYdcsIc

Checkout, payment approval,
booking list and cancellation ^WIT2lRAX

Premium Components ^NixjhDXB

[Container: React] ^JBusc0Ae

Premium purchase, events and
favorites; event management for
admins ^s7sa2vxP

Search Components ^Z7DM2VzA

[Container: React] ^zEDPIU3k

Room search, filters, results and
room details ^6PwTMdkT

Headless Components ^yv1QCycF

[Container: React] ^eZf1wRn1

Shared logic and templates with no business
concepts. Headless List serves Provider Review List
and My Review List; Star Rating and Option Picker
serve Review Form; Status View shows loading and
errors ^3hjP6vyk

HttpUtil ^O0n6yBRX

[Container: Axios] ^OOdMK5xn

Send REST requests and store
responses from the backend, with the
HttpOnly session cookie and the CSRF
header; gets the CSRF cookie at
start-up; refreshes an expired session
once; turns HTTP errors into one error
shape ^wQYMga8p

URL Config ^CDzx5DIJ

[Container: React] ^ABVNOalM

Global Configuration of Backend
URL ^jDYZXKux

Assets ^69c9DqlS

[Container: Static Files] ^6CUneS7F

Images, icons, fonts ^lCHfDJzK

Reusable ^JMIFcS2v

[Container: React] ^ltyDxHeo

Atomic UI elements used by
components of pages ^uNaCcWtF

Backend ^aRA7PGk6

[Software System] ^DtUPv3W3

Customer Portal microservices behind the API
Gateway ^qxpIjPnA

PayPal ^ljZJqNu4

[Software System] ^XmHzbdGk

Sandbox page where the customer approves a
payment ^hi1wVZJP

Provider Portal ^6ggHgErU

[Partner system] ^TanWw90d

Team 17 subsystem; its object storage
serves the public room images ^xqc2APGl

Searches, books, pays
and reviews [HTTPS] ^Yq5hii2D

Creates and manages
regional events [HTTPS] ^rjZ2m2ce

Sets up routing ^QvFnAn20

Renders the current page ^NSP420CW

Checks page access ^sAj162fy

Wraps pages in the layout ^NzFDWGmx

Reads the
signed-in session ^kLPbqtv8

Checks that the
customer is signed in ^BtI718gO

Restores the session
at start-up ^xsRranPq

Saves the
signed-in session ^a8Q5DFJX

Updates and
clears the session ^lqiaruFZ

Renders the
account menu ^BCLCDcEs

Renders the
notification bell ^A2HSDZo7

Renders feature components ^BTLlkMUY

Passes loaders,
templates
and options ^7UjxrGZj

Renders each item
with the passed
template ^1yx8gOrA

Uses atomic UI elements ^1lvGWic7

Uses atomic
UI elements ^Xc45CGLE

Loads images
and icons ^gCh6ETAc

Starts Google
sign-in [HTTPS] ^aavRxUov

Sends REST
requests ^1tXKzyRV

Reads backend URL ^HXhIsELA

Opens the notification
channel
[WebSocket, JSON] ^3CaUdqdG

Make API Calls
[REST over
HTTPS, JSON] ^nlLWRQeK

Redirects the
browser to
approve payments
[HTTPS] ^J2bfwLE9

Redirects the
browser to
approve payments
[HTTPS] ^5YUjUmKE

Loads room
images [HTTPS] ^R7ndAkzN

Legend
Dark blue figure: Person.
Blue box: Container, a part of the React frontend; its technology is in brackets.
Dark blue box: Software System. Grey box: Partner system.
A Partner system is the subsystem of the other team in the squad.
Solid frame: Software System boundary. Dashed frame: group.
Arrows without a protocol are in-process: React rendering, props and function calls.
When we draw an arrow connects to a group, the 'from' container has a relationship to
ALL inner group elements.
When we draw an arrow connects a group to an element, ALL elements in the group has
a relationship the connected element. ^xQF7XKVG

Squad 10 Provider Portal ^APJXUOj8

[Software System] ^4UChvRCz

Partner squad's subsystem; its storage
serves the public images of its rooms ^PBm7Ofqp

Loads room
images [HTTPS] ^4rwM4GI1

%%
## Drawing
```json
{
	"type": "excalidraw",
	"version": 2,
	"source": "https://github.com/zsviczian/obsidian-excalidraw-plugin/releases/tag/2.29.4",
	"elements": [
		{
			"id": "lmBUAn1U",
			"type": "text",
			"x": 0,
			"y": 0,
			"width": 506,
			"height": 35,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 77569389,
			"version": 1,
			"versionNonce": 846705241,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Container Diagram: Frontend (Headless)",
			"originalText": "Container Diagram: Frontend (Headless)",
			"rawText": "Container Diagram: Frontend (Headless)",
			"fontSize": 28,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "a0"
		},
		{
			"id": "sm9vtvViWQkt41Sz",
			"type": "ellipse",
			"x": 310,
			"y": 50,
			"width": 70,
			"height": 70,
			"angle": 0,
			"strokeColor": "#073b6f",
			"backgroundColor": "#08427b",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"vpxnmbwXX9FmDxuU"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1930118647,
			"version": 1,
			"versionNonce": 13991127,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "a1"
		},
		{
			"id": "TeMmEJWQ7fUWFpnr",
			"type": "rectangle",
			"x": 220,
			"y": 118,
			"width": 250,
			"height": 124.5,
			"angle": 0,
			"strokeColor": "#073b6f",
			"backgroundColor": "#08427b",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"vpxnmbwXX9FmDxuU"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 955834045,
			"version": 1,
			"versionNonce": 1343147592,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "GHpDwesTtlHgV81w"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "a2"
		},
		{
			"id": "EoNrVjFA",
			"type": "text",
			"x": 301.5,
			"y": 128,
			"width": 87,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"vpxnmbwXX9FmDxuU"
			],
			"frameId": null,
			"roundness": null,
			"seed": 203190464,
			"version": 1,
			"versionNonce": 1579445925,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Customer",
			"originalText": "Customer",
			"rawText": "Customer",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "a3"
		},
		{
			"id": "UGmTAm0h",
			"type": "text",
			"x": 318.5,
			"y": 155,
			"width": 53,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"vpxnmbwXX9FmDxuU"
			],
			"frameId": null,
			"roundness": null,
			"seed": 975421867,
			"version": 1,
			"versionNonce": 1435735114,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Person]",
			"originalText": "[Person]",
			"rawText": "[Person]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "a4"
		},
		{
			"id": "UYey3EOf",
			"type": "text",
			"x": 252,
			"y": 180,
			"width": 186,
			"height": 52.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"vpxnmbwXX9FmDxuU"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1659401382,
			"version": 1,
			"versionNonce": 1378326718,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Searches, books and pays for\nrooms, writes reviews, buys\nPremium",
			"originalText": "Searches, books and pays for\nrooms, writes reviews, buys\nPremium",
			"rawText": "Searches, books and pays for\nrooms, writes reviews, buys\nPremium",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "a5"
		},
		{
			"id": "PMXQxxkaU9ErJW9k",
			"type": "ellipse",
			"x": 820,
			"y": 50,
			"width": 70,
			"height": 70,
			"angle": 0,
			"strokeColor": "#073b6f",
			"backgroundColor": "#08427b",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"ggEhOK76EUg1xghu"
			],
			"frameId": null,
			"roundness": null,
			"seed": 620904369,
			"version": 1,
			"versionNonce": 1143568541,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "a6"
		},
		{
			"id": "XAtFJne4eqn54gQa",
			"type": "rectangle",
			"x": 730,
			"y": 118,
			"width": 250,
			"height": 107,
			"angle": 0,
			"strokeColor": "#073b6f",
			"backgroundColor": "#08427b",
			"fillStyle": "solid",
			"strokeWidth": 1.5,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"ggEhOK76EUg1xghu"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 831334235,
			"version": 1,
			"versionNonce": 1998456087,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "ertDot8P0OoDpL9V"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "a7"
		},
		{
			"id": "jIb5INiy",
			"type": "text",
			"x": 826.5,
			"y": 128,
			"width": 57,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"ggEhOK76EUg1xghu"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1346691168,
			"version": 1,
			"versionNonce": 789297560,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Admin",
			"originalText": "Admin",
			"rawText": "Admin",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "a8"
		},
		{
			"id": "zhUCYcqT",
			"type": "text",
			"x": 828.5,
			"y": 155,
			"width": 53,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"ggEhOK76EUg1xghu"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1620997546,
			"version": 1,
			"versionNonce": 224679233,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Person]",
			"originalText": "[Person]",
			"rawText": "[Person]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "a9"
		},
		{
			"id": "bF0DyJyL",
			"type": "text",
			"x": 742.5,
			"y": 180,
			"width": 225,
			"height": 35,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"ggEhOK76EUg1xghu"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1912033219,
			"version": 1,
			"versionNonce": 390389290,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Admin staff who create and manage\nregional events",
			"originalText": "Admin staff who create and manage\nregional events",
			"rawText": "Admin staff who create and manage\nregional events",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aA"
		},
		{
			"id": "dbnZXWdulkFud49B",
			"type": "rectangle",
			"x": 0,
			"y": 380,
			"width": 2240,
			"height": 1450,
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
			"seed": 1795820088,
			"version": 1,
			"versionNonce": 479203427,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "aB"
		},
		{
			"id": "JiJ3ycLk",
			"type": "text",
			"x": 12,
			"y": 1785,
			"width": 114,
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
			"seed": 643860482,
			"version": 1,
			"versionNonce": 13555067,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Frontend\n[Software System]",
			"originalText": "Frontend\n[Software System]",
			"rawText": "Frontend\n[Software System]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aC"
		},
		{
			"id": "xVDUSQoWOtj2oQ6T",
			"type": "rectangle",
			"x": 480,
			"y": 470,
			"width": 240,
			"height": 110,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"eGHmgkNuqk3VnOQQ"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1876240081,
			"version": 1,
			"versionNonce": 2034363409,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "GHpDwesTtlHgV81w"
				},
				{
					"type": "arrow",
					"id": "ertDot8P0OoDpL9V"
				},
				{
					"type": "arrow",
					"id": "iht9ZXT7R9yQTM5P"
				},
				{
					"type": "arrow",
					"id": "u59phHfi7jtxznw3"
				},
				{
					"type": "arrow",
					"id": "C7FZ3lhJ22kwWsaR"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "aD"
		},
		{
			"id": "N0B9lrQb",
			"type": "text",
			"x": 578,
			"y": 480,
			"width": 44,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"eGHmgkNuqk3VnOQQ"
			],
			"frameId": null,
			"roundness": null,
			"seed": 716988341,
			"version": 1,
			"versionNonce": 839572580,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Main",
			"originalText": "Main",
			"rawText": "Main",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aE"
		},
		{
			"id": "xkv8hOMN",
			"type": "text",
			"x": 543.5,
			"y": 507,
			"width": 113,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"eGHmgkNuqk3VnOQQ"
			],
			"frameId": null,
			"roundness": null,
			"seed": 725397591,
			"version": 1,
			"versionNonce": 412661785,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Container: React]",
			"originalText": "[Container: React]",
			"rawText": "[Container: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aF"
		},
		{
			"id": "EEpfQ5bj",
			"type": "text",
			"x": 515.5,
			"y": 532,
			"width": 169,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"eGHmgkNuqk3VnOQQ"
			],
			"frameId": null,
			"roundness": null,
			"seed": 345523759,
			"version": 1,
			"versionNonce": 1591920442,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Root component of the app",
			"originalText": "Root component of the app",
			"rawText": "Root component of the app",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aG"
		},
		{
			"id": "7OUSjpxeXW2soxfS",
			"type": "rectangle",
			"x": 940,
			"y": 470,
			"width": 240,
			"height": 110,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"qxpEjoA10BzqfKH1"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1674304372,
			"version": 1,
			"versionNonce": 1494449690,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "iht9ZXT7R9yQTM5P"
				},
				{
					"type": "arrow",
					"id": "G2a7ZYlr3eh95T3R"
				},
				{
					"type": "arrow",
					"id": "rcs5TIpa8xU6hjZF"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "aH"
		},
		{
			"id": "Mrrnlyy4",
			"type": "text",
			"x": 990.5,
			"y": 480,
			"width": 139,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"qxpEjoA10BzqfKH1"
			],
			"frameId": null,
			"roundness": null,
			"seed": 689495915,
			"version": 1,
			"versionNonce": 1224497887,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Browser Router",
			"originalText": "Browser Router",
			"rawText": "Browser Router",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aI"
		},
		{
			"id": "8uCS7MES",
			"type": "text",
			"x": 980.5,
			"y": 507,
			"width": 159,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"qxpEjoA10BzqfKH1"
			],
			"frameId": null,
			"roundness": null,
			"seed": 862553507,
			"version": 1,
			"versionNonce": 1393689771,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Container: React Router]",
			"originalText": "[Container: React Router]",
			"rawText": "[Container: React Router]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aJ"
		},
		{
			"id": "CyrG6toU",
			"type": "text",
			"x": 972,
			"y": 532,
			"width": 176,
			"height": 35,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"qxpEjoA10BzqfKH1"
			],
			"frameId": null,
			"roundness": null,
			"seed": 466770758,
			"version": 1,
			"versionNonce": 1955075749,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Routes and authorizes page\naccess",
			"originalText": "Routes and authorizes page\naccess",
			"rawText": "Routes and authorizes page\naccess",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aK"
		},
		{
			"id": "1e0oK7wpj39kxMMR",
			"type": "rectangle",
			"x": 1620,
			"y": 470,
			"width": 260,
			"height": 110,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"sQlsP8bLoA6ohAcZ"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 176561710,
			"version": 1,
			"versionNonce": 882577939,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "u59phHfi7jtxznw3"
				},
				{
					"type": "arrow",
					"id": "KQ6JtANJNI8Z5OsR"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "aL"
		},
		{
			"id": "d3YnRr3s",
			"type": "text",
			"x": 1726.5,
			"y": 480,
			"width": 47,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"sQlsP8bLoA6ohAcZ"
			],
			"frameId": null,
			"roundness": null,
			"seed": 21840093,
			"version": 1,
			"versionNonce": 1401322050,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Page",
			"originalText": "Page",
			"rawText": "Page",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aM"
		},
		{
			"id": "eqoxHlMv",
			"type": "text",
			"x": 1693.5,
			"y": 507,
			"width": 113,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"sQlsP8bLoA6ohAcZ"
			],
			"frameId": null,
			"roundness": null,
			"seed": 63195177,
			"version": 1,
			"versionNonce": 2005255639,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Container: React]",
			"originalText": "[Container: React]",
			"rawText": "[Container: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aN"
		},
		{
			"id": "DO6nX5V6",
			"type": "text",
			"x": 1662,
			"y": 532,
			"width": 176,
			"height": 35,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"sQlsP8bLoA6ohAcZ"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1992887794,
			"version": 1,
			"versionNonce": 952253573,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Pages that compose feature\ncomponents",
			"originalText": "Pages that compose feature\ncomponents",
			"rawText": "Pages that compose feature\ncomponents",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aO"
		},
		{
			"id": "jse7SX0bg5q9YlSt",
			"type": "rectangle",
			"x": 80,
			"y": 710,
			"width": 230,
			"height": 130,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"zDurfeq5HJ5xoiUI"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1919404657,
			"version": 1,
			"versionNonce": 1951842158,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "G2a7ZYlr3eh95T3R"
				},
				{
					"type": "arrow",
					"id": "F9lCllbUi7KhPyJD"
				},
				{
					"type": "arrow",
					"id": "doEGyXrKF4TnwhUJ"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "aP"
		},
		{
			"id": "vLBA0c8z",
			"type": "text",
			"x": 158.5,
			"y": 720,
			"width": 73,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"zDurfeq5HJ5xoiUI"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1801749724,
			"version": 1,
			"versionNonce": 1492859208,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Security",
			"originalText": "Security",
			"rawText": "Security",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aQ"
		},
		{
			"id": "eDwtClx6",
			"type": "text",
			"x": 138.5,
			"y": 747,
			"width": 113,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"zDurfeq5HJ5xoiUI"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2024739777,
			"version": 1,
			"versionNonce": 1308032883,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Container: React]",
			"originalText": "[Container: React]",
			"rawText": "[Container: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aR"
		},
		{
			"id": "5ACGn0Hh",
			"type": "text",
			"x": 105.5,
			"y": 772,
			"width": 179,
			"height": 35,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"zDurfeq5HJ5xoiUI"
			],
			"frameId": null,
			"roundness": null,
			"seed": 229421281,
			"version": 1,
			"versionNonce": 1877480879,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Guards pages by sign-in and\nrole; tells who is signed in",
			"originalText": "Guards pages by sign-in and\nrole; tells who is signed in",
			"rawText": "Guards pages by sign-in and\nrole; tells who is signed in",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aS"
		},
		{
			"id": "QNGehpjmKvt6MqZV",
			"type": "rectangle",
			"x": 500,
			"y": 710,
			"width": 260,
			"height": 130,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"btvdS2ZGkGTVwi2L"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 719766586,
			"version": 1,
			"versionNonce": 317334553,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "F9lCllbUi7KhPyJD"
				},
				{
					"type": "arrow",
					"id": "FXZrRwyY1OVGLnPk"
				},
				{
					"type": "arrow",
					"id": "MQ4K44EUSO1F8G7o"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "aT"
		},
		{
			"id": "8f9TVget",
			"type": "text",
			"x": 545.5,
			"y": 720,
			"width": 169,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"btvdS2ZGkGTVwi2L"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1472713990,
			"version": 1,
			"versionNonce": 1023425698,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "State Management",
			"originalText": "State Management",
			"rawText": "State Management",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aU"
		},
		{
			"id": "KMSFKcpK",
			"type": "text",
			"x": 571.5,
			"y": 747,
			"width": 117,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"btvdS2ZGkGTVwi2L"
			],
			"frameId": null,
			"roundness": null,
			"seed": 96134001,
			"version": 1,
			"versionNonce": 98935487,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Container: Redux]",
			"originalText": "[Container: Redux]",
			"rawText": "[Container: Redux]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aV"
		},
		{
			"id": "e45Ieo8o",
			"type": "text",
			"x": 519.5,
			"y": 772,
			"width": 221,
			"height": 35,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"btvdS2ZGkGTVwi2L"
			],
			"frameId": null,
			"roundness": null,
			"seed": 775303276,
			"version": 1,
			"versionNonce": 411719450,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Holds the signed-in session:\ncustomer ID, role and display name",
			"originalText": "Holds the signed-in session:\ncustomer ID, role and display name",
			"rawText": "Holds the signed-in session:\ncustomer ID, role and display name",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aW"
		},
		{
			"id": "hvSOdjI40QtzbgQP",
			"type": "rectangle",
			"x": 920,
			"y": 710,
			"width": 270,
			"height": 130,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"yU2F82lQe9FGITg0"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 692355641,
			"version": 1,
			"versionNonce": 1913872331,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "rcs5TIpa8xU6hjZF"
				},
				{
					"type": "arrow",
					"id": "6igqtlhKoUL2f1H9"
				},
				{
					"type": "arrow",
					"id": "HbhXJSP5vGiIRwu7"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "aX"
		},
		{
			"id": "liJLrYTs",
			"type": "text",
			"x": 1024.5,
			"y": 720,
			"width": 61,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"yU2F82lQe9FGITg0"
			],
			"frameId": null,
			"roundness": null,
			"seed": 320187450,
			"version": 1,
			"versionNonce": 620797255,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Layout",
			"originalText": "Layout",
			"rawText": "Layout",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aY"
		},
		{
			"id": "E7tTpXiF",
			"type": "text",
			"x": 998.5,
			"y": 747,
			"width": 113,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"yU2F82lQe9FGITg0"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1571874665,
			"version": 1,
			"versionNonce": 524516091,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Container: React]",
			"originalText": "[Container: React]",
			"rawText": "[Container: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aZ"
		},
		{
			"id": "JQBUt0wn",
			"type": "text",
			"x": 947.5,
			"y": 772,
			"width": 215,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"yU2F82lQe9FGITg0"
			],
			"frameId": null,
			"roundness": null,
			"seed": 203895235,
			"version": 1,
			"versionNonce": 1525750528,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Page templates, navbar and footer",
			"originalText": "Page templates, navbar and footer",
			"rawText": "Page templates, navbar and footer",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aa"
		},
		{
			"id": "izP2foxdXXOs2KAE",
			"type": "rectangle",
			"x": 40,
			"y": 960,
			"width": 2160,
			"height": 320,
			"angle": 0,
			"strokeColor": "#666666",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "dashed",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 402592380,
			"version": 1,
			"versionNonce": 346280682,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "KQ6JtANJNI8Z5OsR"
				},
				{
					"type": "arrow",
					"id": "aYexFTNIziSlBRaJ"
				},
				{
					"type": "arrow",
					"id": "oPeH1sbyjOwKll6x"
				},
				{
					"type": "arrow",
					"id": "4dU1Im19UZDov3V0"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "ab"
		},
		{
			"id": "nSEV70cc",
			"type": "text",
			"x": 52,
			"y": 1235,
			"width": 112,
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
			"seed": 1657533443,
			"version": 1,
			"versionNonce": 1502445755,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Components\n[Container Group]",
			"originalText": "Components\n[Container Group]",
			"rawText": "Components\n[Container Group]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ac"
		},
		{
			"id": "wMT9WzIoj8229E1S",
			"type": "rectangle",
			"x": 120,
			"y": 1000,
			"width": 240,
			"height": 175,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"coD9StJdGCPjbHTB"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1288216305,
			"version": 1,
			"versionNonce": 2054905338,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "doEGyXrKF4TnwhUJ"
				},
				{
					"type": "arrow",
					"id": "y4pW50tnh2YqKE4H"
				},
				{
					"type": "arrow",
					"id": "Mk4KtfWPo6Ge6Bgz"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "ad"
		},
		{
			"id": "SXD3YenC",
			"type": "text",
			"x": 147.5,
			"y": 1010,
			"width": 185,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"coD9StJdGCPjbHTB"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1510410222,
			"version": 1,
			"versionNonce": 2053775754,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Review Components",
			"originalText": "Review Components",
			"rawText": "Review Components",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ae"
		},
		{
			"id": "mPAaVyG6",
			"type": "text",
			"x": 183.5,
			"y": 1037,
			"width": 113,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"coD9StJdGCPjbHTB"
			],
			"frameId": null,
			"roundness": null,
			"seed": 391685895,
			"version": 1,
			"versionNonce": 1720832653,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Container: React]",
			"originalText": "[Container: React]",
			"rawText": "[Container: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "af"
		},
		{
			"id": "zF5jSNCs",
			"type": "text",
			"x": 134.5,
			"y": 1062,
			"width": 211,
			"height": 52.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"coD9StJdGCPjbHTB"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1369986997,
			"version": 1,
			"versionNonce": 1135372294,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Provider reviews, review form and\nmy reviews; its two review lists\nshare headless logic",
			"originalText": "Provider reviews, review form and\nmy reviews; its two review lists\nshare headless logic",
			"rawText": "Provider reviews, review form and\nmy reviews; its two review lists\nshare headless logic",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ag"
		},
		{
			"id": "26VVY90FJIexYGDV",
			"type": "rectangle",
			"x": 420,
			"y": 1000,
			"width": 240,
			"height": 175,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"BV2zBOlBtYutvzDB"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 360505772,
			"version": 1,
			"versionNonce": 861721792,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "C7FZ3lhJ22kwWsaR"
				},
				{
					"type": "arrow",
					"id": "FXZrRwyY1OVGLnPk"
				},
				{
					"type": "arrow",
					"id": "iJf8tLCrCAtXc5nV"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "ah"
		},
		{
			"id": "peO4hDhu",
			"type": "text",
			"x": 459.5,
			"y": 1010,
			"width": 161,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"BV2zBOlBtYutvzDB"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1071292912,
			"version": 1,
			"versionNonce": 847835989,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Auth Components",
			"originalText": "Auth Components",
			"rawText": "Auth Components",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ai"
		},
		{
			"id": "FdtkI8PX",
			"type": "text",
			"x": 483.5,
			"y": 1037,
			"width": 113,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"BV2zBOlBtYutvzDB"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1920828653,
			"version": 1,
			"versionNonce": 1392904938,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Container: React]",
			"originalText": "[Container: React]",
			"rawText": "[Container: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aj"
		},
		{
			"id": "AtHn2sgp",
			"type": "text",
			"x": 441.5,
			"y": 1062,
			"width": 197,
			"height": 52.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"BV2zBOlBtYutvzDB"
			],
			"frameId": null,
			"roundness": null,
			"seed": 879692975,
			"version": 1,
			"versionNonce": 1648594259,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Sign-up, activation, local and\nGoogle sign-in, password reset;\nrestores the session",
			"originalText": "Sign-up, activation, local and\nGoogle sign-in, password reset;\nrestores the session",
			"rawText": "Sign-up, activation, local and\nGoogle sign-in, password reset;\nrestores the session",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ak"
		},
		{
			"id": "4It678nnNDZWd93V",
			"type": "rectangle",
			"x": 720,
			"y": 1000,
			"width": 240,
			"height": 175,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"D37omlIu41I5YxDS"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1526715239,
			"version": 1,
			"versionNonce": 1304828481,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "MQ4K44EUSO1F8G7o"
				},
				{
					"type": "arrow",
					"id": "6igqtlhKoUL2f1H9"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "al"
		},
		{
			"id": "C58m3Bir",
			"type": "text",
			"x": 752,
			"y": 1010,
			"width": 176,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"D37omlIu41I5YxDS"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1295411299,
			"version": 1,
			"versionNonce": 676957632,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Profile Components",
			"originalText": "Profile Components",
			"rawText": "Profile Components",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "am"
		},
		{
			"id": "BMKyKP4R",
			"type": "text",
			"x": 783.5,
			"y": 1037,
			"width": 113,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"D37omlIu41I5YxDS"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1842330067,
			"version": 1,
			"versionNonce": 544786785,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Container: React]",
			"originalText": "[Container: React]",
			"rawText": "[Container: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "an"
		},
		{
			"id": "LGaNUhoi",
			"type": "text",
			"x": 733,
			"y": 1062,
			"width": 214,
			"height": 35,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"D37omlIu41I5YxDS"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1275834441,
			"version": 1,
			"versionNonce": 613351374,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Own profile, avatar, account menu\nand sign-out",
			"originalText": "Own profile, avatar, account menu\nand sign-out",
			"rawText": "Own profile, avatar, account menu\nand sign-out",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ao"
		},
		{
			"id": "QdPzdfbhjotohXLV",
			"type": "rectangle",
			"x": 1020,
			"y": 1000,
			"width": 260,
			"height": 175,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"JFo9JeoKIc1N3N0E"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 158597466,
			"version": 1,
			"versionNonce": 1212803464,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "HbhXJSP5vGiIRwu7"
				},
				{
					"type": "arrow",
					"id": "x9kSveBxhh2rbMMo"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "ap"
		},
		{
			"id": "JamNkerl",
			"type": "text",
			"x": 1041,
			"y": 1010,
			"width": 218,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"JFo9JeoKIc1N3N0E"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1391130629,
			"version": 1,
			"versionNonce": 1610746151,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Notification Components",
			"originalText": "Notification Components",
			"rawText": "Notification Components",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aq"
		},
		{
			"id": "u2p7kPAQ",
			"type": "text",
			"x": 1093.5,
			"y": 1037,
			"width": 113,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"JFo9JeoKIc1N3N0E"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1068476146,
			"version": 1,
			"versionNonce": 1232969264,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Container: React]",
			"originalText": "[Container: React]",
			"rawText": "[Container: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ar"
		},
		{
			"id": "aXeVDOCg",
			"type": "text",
			"x": 1046.5,
			"y": 1062,
			"width": 207,
			"height": 35,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"JFo9JeoKIc1N3N0E"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2129773231,
			"version": 1,
			"versionNonce": 127771693,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Notification bell and inbox; shows\nreal-time pushes and reconnects",
			"originalText": "Notification bell and inbox; shows\nreal-time pushes and reconnects",
			"rawText": "Notification bell and inbox; shows\nreal-time pushes and reconnects",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "as"
		},
		{
			"id": "nbbMx9WE8oG31mW9",
			"type": "rectangle",
			"x": 1340,
			"y": 1000,
			"width": 240,
			"height": 175,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"FOSyRB46gLw5Gzh7"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 411503230,
			"version": 1,
			"versionNonce": 1075846391,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "3kCifjiUlVz5QGdU"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "at"
		},
		{
			"id": "m5qyhxYB",
			"type": "text",
			"x": 1364,
			"y": 1010,
			"width": 192,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"FOSyRB46gLw5Gzh7"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1927157532,
			"version": 1,
			"versionNonce": 1391161669,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Booking Components",
			"originalText": "Booking Components",
			"rawText": "Booking Components",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "au"
		},
		{
			"id": "4nYdcsIc",
			"type": "text",
			"x": 1403.5,
			"y": 1037,
			"width": 113,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"FOSyRB46gLw5Gzh7"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1639737470,
			"version": 1,
			"versionNonce": 1209722626,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Container: React]",
			"originalText": "[Container: React]",
			"rawText": "[Container: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "av"
		},
		{
			"id": "WIT2lRAX",
			"type": "text",
			"x": 1368.5,
			"y": 1062,
			"width": 183,
			"height": 35,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"FOSyRB46gLw5Gzh7"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2090755047,
			"version": 1,
			"versionNonce": 836255258,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Checkout, payment approval,\nbooking list and cancellation",
			"originalText": "Checkout, payment approval,\nbooking list and cancellation",
			"rawText": "Checkout, payment approval,\nbooking list and cancellation",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "aw"
		},
		{
			"id": "r9mk8920RvM3o1M9",
			"type": "rectangle",
			"x": 1640,
			"y": 1000,
			"width": 240,
			"height": 175,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"E96w28ujCbGqpZKn"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1173473144,
			"version": 1,
			"versionNonce": 526090990,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "nr0mrbqWnxqHyipf"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "ax"
		},
		{
			"id": "NixjhDXB",
			"type": "text",
			"x": 1660.5,
			"y": 1010,
			"width": 199,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"E96w28ujCbGqpZKn"
			],
			"frameId": null,
			"roundness": null,
			"seed": 338895577,
			"version": 1,
			"versionNonce": 512087546,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Premium Components",
			"originalText": "Premium Components",
			"rawText": "Premium Components",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "ay"
		},
		{
			"id": "JBusc0Ae",
			"type": "text",
			"x": 1703.5,
			"y": 1037,
			"width": 113,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"E96w28ujCbGqpZKn"
			],
			"frameId": null,
			"roundness": null,
			"seed": 483041075,
			"version": 1,
			"versionNonce": 1975649334,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Container: React]",
			"originalText": "[Container: React]",
			"rawText": "[Container: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "az"
		},
		{
			"id": "s7sa2vxP",
			"type": "text",
			"x": 1659.5,
			"y": 1062,
			"width": 201,
			"height": 52.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"E96w28ujCbGqpZKn"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1275787543,
			"version": 1,
			"versionNonce": 1990776852,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Premium purchase, events and\nfavorites; event management for\nadmins",
			"originalText": "Premium purchase, events and\nfavorites; event management for\nadmins",
			"rawText": "Premium purchase, events and\nfavorites; event management for\nadmins",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b00"
		},
		{
			"id": "uM5J6YiAYSJRpvBK",
			"type": "rectangle",
			"x": 1920,
			"y": 1000,
			"width": 240,
			"height": 175,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5l7wWyXigkboEgaS"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 2017988906,
			"version": 1,
			"versionNonce": 400396260,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "feTebUU3526ht1Tg"
				},
				{
					"type": "arrow",
					"id": "u2xrLxsLre8xhwWS"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "b01"
		},
		{
			"id": "Z7DM2VzA",
			"type": "text",
			"x": 1948.5,
			"y": 1010,
			"width": 183,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5l7wWyXigkboEgaS"
			],
			"frameId": null,
			"roundness": null,
			"seed": 610697362,
			"version": 1,
			"versionNonce": 191009108,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Search Components",
			"originalText": "Search Components",
			"rawText": "Search Components",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b02"
		},
		{
			"id": "zEDPIU3k",
			"type": "text",
			"x": 1983.5,
			"y": 1037,
			"width": 113,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5l7wWyXigkboEgaS"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1633150442,
			"version": 1,
			"versionNonce": 2147480341,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Container: React]",
			"originalText": "[Container: React]",
			"rawText": "[Container: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b03"
		},
		{
			"id": "6PwTMdkT",
			"type": "text",
			"x": 1939.5,
			"y": 1062,
			"width": 201,
			"height": 35,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"5l7wWyXigkboEgaS"
			],
			"frameId": null,
			"roundness": null,
			"seed": 585603183,
			"version": 1,
			"versionNonce": 1629005016,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Room search, filters, results and\nroom details",
			"originalText": "Room search, filters, results and\nroom details",
			"rawText": "Room search, filters, results and\nroom details",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b04"
		},
		{
			"id": "sKFWYCyWFPul1mCb",
			"type": "rectangle",
			"x": 80,
			"y": 1430,
			"width": 360,
			"height": 175,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"MtHpjDf7btbgCjw5"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 937132168,
			"version": 1,
			"versionNonce": 2002635090,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "y4pW50tnh2YqKE4H"
				},
				{
					"type": "arrow",
					"id": "Mk4KtfWPo6Ge6Bgz"
				},
				{
					"type": "arrow",
					"id": "j4B30fn9ng4qhhLb"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "b05"
		},
		{
			"id": "yv1QCycF",
			"type": "text",
			"x": 158.5,
			"y": 1440,
			"width": 203,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"MtHpjDf7btbgCjw5"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1741366743,
			"version": 1,
			"versionNonce": 336734364,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Headless Components",
			"originalText": "Headless Components",
			"rawText": "Headless Components",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b06"
		},
		{
			"id": "eZf1wRn1",
			"type": "text",
			"x": 203.5,
			"y": 1467,
			"width": 113,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"MtHpjDf7btbgCjw5"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1438070374,
			"version": 1,
			"versionNonce": 369847657,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Container: React]",
			"originalText": "[Container: React]",
			"rawText": "[Container: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b07"
		},
		{
			"id": "3hjP6vyk",
			"type": "text",
			"x": 97.5,
			"y": 1492,
			"width": 325,
			"height": 87.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"MtHpjDf7btbgCjw5"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1429246564,
			"version": 1,
			"versionNonce": 1772671211,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Shared logic and templates with no business\nconcepts. Headless List serves Provider Review List\nand My Review List; Star Rating and Option Picker\nserve Review Form; Status View shows loading and\nerrors",
			"originalText": "Shared logic and templates with no business\nconcepts. Headless List serves Provider Review List\nand My Review List; Star Rating and Option Picker\nserve Review Form; Status View shows loading and\nerrors",
			"rawText": "Shared logic and templates with no business\nconcepts. Headless List serves Provider Review List\nand My Review List; Star Rating and Option Picker\nserve Review Form; Status View shows loading and\nerrors",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b08"
		},
		{
			"id": "0ha2kLRVe7GDwgNO",
			"type": "rectangle",
			"x": 1100,
			"y": 1430,
			"width": 280,
			"height": 220,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0k9ei89UPaKDZPgp"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 848310990,
			"version": 1,
			"versionNonce": 706974821,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "oPeH1sbyjOwKll6x"
				},
				{
					"type": "arrow",
					"id": "HyKCEoClvKRUHSaR"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "b09"
		},
		{
			"id": "O0n6yBRX",
			"type": "text",
			"x": 1207,
			"y": 1440,
			"width": 66,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0k9ei89UPaKDZPgp"
			],
			"frameId": null,
			"roundness": null,
			"seed": 785192680,
			"version": 1,
			"versionNonce": 552553601,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "HttpUtil",
			"originalText": "HttpUtil",
			"rawText": "HttpUtil",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0A"
		},
		{
			"id": "OOdMK5xn",
			"type": "text",
			"x": 1184.5,
			"y": 1467,
			"width": 111,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0k9ei89UPaKDZPgp"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1803032647,
			"version": 1,
			"versionNonce": 1137881743,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Container: Axios]",
			"originalText": "[Container: Axios]",
			"rawText": "[Container: Axios]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0B"
		},
		{
			"id": "wQYMga8p",
			"type": "text",
			"x": 1118.5,
			"y": 1492,
			"width": 243,
			"height": 122.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0k9ei89UPaKDZPgp"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2104751914,
			"version": 1,
			"versionNonce": 1250331594,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Send REST requests and store\nresponses from the backend, with the\nHttpOnly session cookie and the CSRF\nheader; gets the CSRF cookie at\nstart-up; refreshes an expired session\nonce; turns HTTP errors into one error\nshape",
			"originalText": "Send REST requests and store\nresponses from the backend, with the\nHttpOnly session cookie and the CSRF\nheader; gets the CSRF cookie at\nstart-up; refreshes an expired session\nonce; turns HTTP errors into one error\nshape",
			"rawText": "Send REST requests and store\nresponses from the backend, with the\nHttpOnly session cookie and the CSRF\nheader; gets the CSRF cookie at\nstart-up; refreshes an expired session\nonce; turns HTTP errors into one error\nshape",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0C"
		},
		{
			"id": "LEb462tJsOe1D67O",
			"type": "rectangle",
			"x": 1760,
			"y": 1430,
			"width": 240,
			"height": 120,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"k8pMt1wWMTBShmMZ"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1557705858,
			"version": 1,
			"versionNonce": 1158663430,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "4dU1Im19UZDov3V0"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "b0D"
		},
		{
			"id": "CDzx5DIJ",
			"type": "text",
			"x": 1828,
			"y": 1440,
			"width": 104,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"k8pMt1wWMTBShmMZ"
			],
			"frameId": null,
			"roundness": null,
			"seed": 18003106,
			"version": 1,
			"versionNonce": 72432350,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "URL Config",
			"originalText": "URL Config",
			"rawText": "URL Config",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0E"
		},
		{
			"id": "ABVNOalM",
			"type": "text",
			"x": 1823.5,
			"y": 1467,
			"width": 113,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"k8pMt1wWMTBShmMZ"
			],
			"frameId": null,
			"roundness": null,
			"seed": 936033786,
			"version": 1,
			"versionNonce": 993915250,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Container: React]",
			"originalText": "[Container: React]",
			"rawText": "[Container: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0F"
		},
		{
			"id": "jDYZXKux",
			"type": "text",
			"x": 1779,
			"y": 1492,
			"width": 202,
			"height": 35,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"k8pMt1wWMTBShmMZ"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1148180522,
			"version": 1,
			"versionNonce": 605549311,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Global Configuration of Backend\nURL",
			"originalText": "Global Configuration of Backend\nURL",
			"rawText": "Global Configuration of Backend\nURL",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0G"
		},
		{
			"id": "2WhxueHPwLkd4OlM",
			"type": "rectangle",
			"x": 30,
			"y": 1660,
			"width": 190,
			"height": 90,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6MWTBkrlb99dYEts"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 924786365,
			"version": 1,
			"versionNonce": 1310161360,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "gqLCxWsiNAjYVPJf"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "b0H"
		},
		{
			"id": "69c9DqlS",
			"type": "text",
			"x": 94.5,
			"y": 1670,
			"width": 61,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6MWTBkrlb99dYEts"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1960263968,
			"version": 1,
			"versionNonce": 694739398,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Assets",
			"originalText": "Assets",
			"rawText": "Assets",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0I"
		},
		{
			"id": "6CUneS7F",
			"type": "text",
			"x": 52.5,
			"y": 1697,
			"width": 145,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6MWTBkrlb99dYEts"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1433181035,
			"version": 1,
			"versionNonce": 966640551,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Container: Static Files]",
			"originalText": "[Container: Static Files]",
			"rawText": "[Container: Static Files]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0J"
		},
		{
			"id": "lCHfDJzK",
			"type": "text",
			"x": 62.5,
			"y": 1722,
			"width": 125,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"6MWTBkrlb99dYEts"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1196901594,
			"version": 1,
			"versionNonce": 1881410414,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Images, icons, fonts",
			"originalText": "Images, icons, fonts",
			"rawText": "Images, icons, fonts",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0K"
		},
		{
			"id": "V86NnxvjBomCxUso",
			"type": "rectangle",
			"x": 360,
			"y": 1660,
			"width": 240,
			"height": 110,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"Duftf6HixlDcztsq"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1421392534,
			"version": 1,
			"versionNonce": 1174714850,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "j4B30fn9ng4qhhLb"
				},
				{
					"type": "arrow",
					"id": "aYexFTNIziSlBRaJ"
				},
				{
					"type": "arrow",
					"id": "gqLCxWsiNAjYVPJf"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "b0L"
		},
		{
			"id": "JMIFcS2v",
			"type": "text",
			"x": 437.5,
			"y": 1670,
			"width": 85,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"Duftf6HixlDcztsq"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1484238120,
			"version": 1,
			"versionNonce": 1266438698,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Reusable",
			"originalText": "Reusable",
			"rawText": "Reusable",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0M"
		},
		{
			"id": "ltyDxHeo",
			"type": "text",
			"x": 423.5,
			"y": 1697,
			"width": 113,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"Duftf6HixlDcztsq"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1036407359,
			"version": 1,
			"versionNonce": 215064323,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Container: React]",
			"originalText": "[Container: React]",
			"rawText": "[Container: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0N"
		},
		{
			"id": "uNaCcWtF",
			"type": "text",
			"x": 392.5,
			"y": 1722,
			"width": 175,
			"height": 35,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"Duftf6HixlDcztsq"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1141903164,
			"version": 1,
			"versionNonce": 938587545,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Atomic UI elements used by\ncomponents of pages",
			"originalText": "Atomic UI elements used by\ncomponents of pages",
			"rawText": "Atomic UI elements used by\ncomponents of pages",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0O"
		},
		{
			"id": "e7aTU0cmAScNbBm0",
			"type": "rectangle",
			"x": 960,
			"y": 1900,
			"width": 340,
			"height": 120,
			"angle": 0,
			"strokeColor": "#0b4884",
			"backgroundColor": "#1168bd",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"KgniQge9z7fh6IVQ"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1951540816,
			"version": 1,
			"versionNonce": 139815708,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "iJf8tLCrCAtXc5nV"
				},
				{
					"type": "arrow",
					"id": "x9kSveBxhh2rbMMo"
				},
				{
					"type": "arrow",
					"id": "HyKCEoClvKRUHSaR"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "b0P"
		},
		{
			"id": "aRA7PGk6",
			"type": "text",
			"x": 1091,
			"y": 1910,
			"width": 78,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"KgniQge9z7fh6IVQ"
			],
			"frameId": null,
			"roundness": null,
			"seed": 15489760,
			"version": 1,
			"versionNonce": 1025254843,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Backend",
			"originalText": "Backend",
			"rawText": "Backend",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0Q"
		},
		{
			"id": "DtUPv3W3",
			"type": "text",
			"x": 1073,
			"y": 1937,
			"width": 114,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"KgniQge9z7fh6IVQ"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1336066292,
			"version": 1,
			"versionNonce": 9809591,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Software System]",
			"originalText": "[Software System]",
			"rawText": "[Software System]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0R"
		},
		{
			"id": "qxpIjPnA",
			"type": "text",
			"x": 986.5,
			"y": 1962,
			"width": 287,
			"height": 35,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"KgniQge9z7fh6IVQ"
			],
			"frameId": null,
			"roundness": null,
			"seed": 307999903,
			"version": 1,
			"versionNonce": 1144715054,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Customer Portal microservices behind the API\nGateway",
			"originalText": "Customer Portal microservices behind the API\nGateway",
			"rawText": "Customer Portal microservices behind the API\nGateway",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0S"
		},
		{
			"id": "cCXrRQRuz9ZmIW4p",
			"type": "rectangle",
			"x": 1420,
			"y": 1900,
			"width": 320,
			"height": 120,
			"angle": 0,
			"strokeColor": "#0b4884",
			"backgroundColor": "#1168bd",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"JHWDkUH7gsvKBCc3"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 494009803,
			"version": 1,
			"versionNonce": 1891816060,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "3kCifjiUlVz5QGdU"
				},
				{
					"type": "arrow",
					"id": "nr0mrbqWnxqHyipf"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "b0T"
		},
		{
			"id": "ljZJqNu4",
			"type": "text",
			"x": 1548,
			"y": 1910,
			"width": 64,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"JHWDkUH7gsvKBCc3"
			],
			"frameId": null,
			"roundness": null,
			"seed": 877003905,
			"version": 1,
			"versionNonce": 1000290403,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "PayPal",
			"originalText": "PayPal",
			"rawText": "PayPal",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0U"
		},
		{
			"id": "XmHzbdGk",
			"type": "text",
			"x": 1523,
			"y": 1937,
			"width": 114,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"JHWDkUH7gsvKBCc3"
			],
			"frameId": null,
			"roundness": null,
			"seed": 466300331,
			"version": 1,
			"versionNonce": 1927842356,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Software System]",
			"originalText": "[Software System]",
			"rawText": "[Software System]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0V"
		},
		{
			"id": "hi1wVZJP",
			"type": "text",
			"x": 1434.5,
			"y": 1962,
			"width": 291,
			"height": 35,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"JHWDkUH7gsvKBCc3"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1014856936,
			"version": 1,
			"versionNonce": 1757208452,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Sandbox page where the customer approves a\npayment",
			"originalText": "Sandbox page where the customer approves a\npayment",
			"rawText": "Sandbox page where the customer approves a\npayment",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0W"
		},
		{
			"id": "mczlsD99Sab3h5Rq",
			"type": "rectangle",
			"x": 1890,
			"y": 1900,
			"width": 300,
			"height": 120,
			"angle": 0,
			"strokeColor": "#8a8a8a",
			"backgroundColor": "#999999",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"FHY9W9u6J12dS9eR"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 2004611877,
			"version": 1,
			"versionNonce": 482855835,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "feTebUU3526ht1Tg"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "b0X"
		},
		{
			"id": "6ggHgErU",
			"type": "text",
			"x": 1973.5,
			"y": 1910,
			"width": 133,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"FHY9W9u6J12dS9eR"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1134914261,
			"version": 1,
			"versionNonce": 906842342,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Provider Portal",
			"originalText": "Provider Portal",
			"rawText": "Provider Portal",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0Y"
		},
		{
			"id": "TanWw90d",
			"type": "text",
			"x": 1989,
			"y": 1937,
			"width": 102,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"FHY9W9u6J12dS9eR"
			],
			"frameId": null,
			"roundness": null,
			"seed": 96336687,
			"version": 1,
			"versionNonce": 1317723800,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Partner system]",
			"originalText": "[Partner system]",
			"rawText": "[Partner system]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0Z"
		},
		{
			"id": "xqc2APGl",
			"type": "text",
			"x": 1920,
			"y": 1962,
			"width": 240,
			"height": 35,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"FHY9W9u6J12dS9eR"
			],
			"frameId": null,
			"roundness": null,
			"seed": 670624883,
			"version": 1,
			"versionNonce": 492681855,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Team 17 subsystem; its object storage\nserves the public room images",
			"originalText": "Team 17 subsystem; its object storage\nserves the public room images",
			"rawText": "Team 17 subsystem; its object storage\nserves the public room images",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0a"
		},
		{
			"id": "GHpDwesTtlHgV81w",
			"type": "arrow",
			"x": 430,
			"y": 242.5,
			"width": 110,
			"height": 227.5,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 127609126,
			"version": 1,
			"versionNonce": 613399278,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "Yq5hii2D"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					21.25
				],
				[
					0,
					31.875
				],
				[
					0,
					42.5
				],
				[
					0,
					87.5
				],
				[
					110,
					87.5
				],
				[
					110,
					227.5
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "TeMmEJWQ7fUWFpnr",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "xVDUSQoWOtj2oQ6T",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0b"
		},
		{
			"id": "Yq5hii2D",
			"type": "text",
			"x": 364,
			"y": 268.75,
			"width": 132,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1598545540,
			"version": 1,
			"versionNonce": 1880136022,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Searches, books, pays\nand reviews [HTTPS]",
			"originalText": "Searches, books, pays\nand reviews [HTTPS]",
			"rawText": "Searches, books, pays\nand reviews [HTTPS]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "GHpDwesTtlHgV81w",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0c"
		},
		{
			"id": "ertDot8P0OoDpL9V",
			"type": "arrow",
			"x": 780,
			"y": 225,
			"width": 120,
			"height": 245,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1269672609,
			"version": 1,
			"versionNonce": 1999358544,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "rjZ2m2ce"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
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
					0,
					45
				],
				[
					0,
					60
				],
				[
					0,
					105
				],
				[
					-120,
					105
				],
				[
					-120,
					245
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "XAtFJne4eqn54gQa",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "xVDUSQoWOtj2oQ6T",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0d"
		},
		{
			"id": "rjZ2m2ce",
			"type": "text",
			"x": 709,
			"y": 268.75,
			"width": 142,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1166295869,
			"version": 1,
			"versionNonce": 1549534697,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Creates and manages\nregional events [HTTPS]",
			"originalText": "Creates and manages\nregional events [HTTPS]",
			"rawText": "Creates and manages\nregional events [HTTPS]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "ertDot8P0OoDpL9V",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0e"
		},
		{
			"id": "iht9ZXT7R9yQTM5P",
			"type": "arrow",
			"x": 720,
			"y": 525,
			"width": 220,
			"height": 0,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1055600485,
			"version": 1,
			"versionNonce": 971730947,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "QvFnAn20"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					110,
					0
				],
				[
					220,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "xVDUSQoWOtj2oQ6T",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "7OUSjpxeXW2soxfS",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0f"
		},
		{
			"id": "QvFnAn20",
			"type": "text",
			"x": 786,
			"y": 516.875,
			"width": 88,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 387965352,
			"version": 1,
			"versionNonce": 691251069,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Sets up routing",
			"originalText": "Sets up routing",
			"rawText": "Sets up routing",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "iht9ZXT7R9yQTM5P",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0g"
		},
		{
			"id": "u59phHfi7jtxznw3",
			"type": "arrow",
			"x": 690,
			"y": 470,
			"width": 1060,
			"height": 45,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 2010280685,
			"version": 1,
			"versionNonce": 899789153,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "NSP420CW"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					-45
				],
				[
					750,
					-45
				],
				[
					1060,
					-45
				],
				[
					1060,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "xVDUSQoWOtj2oQ6T",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "1e0oK7wpj39kxMMR",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0h"
		},
		{
			"id": "NSP420CW",
			"type": "text",
			"x": 1366,
			"y": 416.875,
			"width": 148,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 716514253,
			"version": 1,
			"versionNonce": 1630466797,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Renders the current page",
			"originalText": "Renders the current page",
			"rawText": "Renders the current page",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "u59phHfi7jtxznw3",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0i"
		},
		{
			"id": "G2a7ZYlr3eh95T3R",
			"type": "arrow",
			"x": 990,
			"y": 580,
			"width": 795,
			"height": 130,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 437954340,
			"version": 1,
			"versionNonce": 357257675,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "sAj162fy"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					70
				],
				[
					-650,
					70
				],
				[
					-795,
					70
				],
				[
					-795,
					130
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "7OUSjpxeXW2soxfS",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "jse7SX0bg5q9YlSt",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0j"
		},
		{
			"id": "sAj162fy",
			"type": "text",
			"x": 280,
			"y": 641.875,
			"width": 120,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 978232548,
			"version": 1,
			"versionNonce": 1661063902,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Checks page access",
			"originalText": "Checks page access",
			"rawText": "Checks page access",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "G2a7ZYlr3eh95T3R",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0k"
		},
		{
			"id": "rcs5TIpa8xU6hjZF",
			"type": "arrow",
			"x": 1100,
			"y": 580,
			"width": 0,
			"height": 130,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1060633930,
			"version": 1,
			"versionNonce": 1154578023,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "NzFDWGmx"
				}
			],
			"updated": 1795900000000,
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
				"elementId": "7OUSjpxeXW2soxfS",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "hvSOdjI40QtzbgQP",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0l"
		},
		{
			"id": "NzFDWGmx",
			"type": "text",
			"x": 1024.5,
			"y": 636.875,
			"width": 151,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 101976273,
			"version": 1,
			"versionNonce": 594170274,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Wraps pages in the layout",
			"originalText": "Wraps pages in the layout",
			"rawText": "Wraps pages in the layout",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "rcs5TIpa8xU6hjZF",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0m"
		},
		{
			"id": "F9lCllbUi7KhPyJD",
			"type": "arrow",
			"x": 310,
			"y": 775,
			"width": 190,
			"height": 0,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 957106325,
			"version": 1,
			"versionNonce": 260020698,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "kLPbqtv8"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					95,
					0
				],
				[
					190,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "jse7SX0bg5q9YlSt",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "QNGehpjmKvt6MqZV",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0n"
		},
		{
			"id": "kLPbqtv8",
			"type": "text",
			"x": 354.5,
			"y": 758.75,
			"width": 101,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1694956249,
			"version": 1,
			"versionNonce": 1053191873,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Reads the\nsigned-in session",
			"originalText": "Reads the\nsigned-in session",
			"rawText": "Reads the\nsigned-in session",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "F9lCllbUi7KhPyJD",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0o"
		},
		{
			"id": "doEGyXrKF4TnwhUJ",
			"type": "arrow",
			"x": 200,
			"y": 1000,
			"width": 0,
			"height": 160,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 535185712,
			"version": 1,
			"versionNonce": 931690880,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "BtI718gO"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					-122
				],
				[
					0,
					-160
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "wMT9WzIoj8229E1S",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "jse7SX0bg5q9YlSt",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0p"
		},
		{
			"id": "BtI718gO",
			"type": "text",
			"x": 138.5,
			"y": 861.75,
			"width": 123,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1089114168,
			"version": 1,
			"versionNonce": 687001109,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Checks that the\ncustomer is signed in",
			"originalText": "Checks that the\ncustomer is signed in",
			"rawText": "Checks that the\ncustomer is signed in",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "doEGyXrKF4TnwhUJ",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0q"
		},
		{
			"id": "C7FZ3lhJ22kwWsaR",
			"type": "arrow",
			"x": 480,
			"y": 525,
			"width": 445,
			"height": 475,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1048885930,
			"version": 1,
			"versionNonce": 977997688,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "xsRranPq"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					-25,
					0
				],
				[
					-25,
					115
				],
				[
					-445,
					115
				],
				[
					-445,
					400
				],
				[
					-150,
					400
				],
				[
					-135,
					400
				],
				[
					-120,
					400
				],
				[
					-90,
					400
				],
				[
					-30,
					400
				],
				[
					-30,
					475
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "xVDUSQoWOtj2oQ6T",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "26VVY90FJIexYGDV",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0r"
		},
		{
			"id": "xsRranPq",
			"type": "text",
			"x": 269,
			"y": 908.75,
			"width": 122,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 42538379,
			"version": 1,
			"versionNonce": 1476026442,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Restores the session\nat start-up",
			"originalText": "Restores the session\nat start-up",
			"rawText": "Restores the session\nat start-up",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "C7FZ3lhJ22kwWsaR",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0s"
		},
		{
			"id": "FXZrRwyY1OVGLnPk",
			"type": "arrow",
			"x": 585,
			"y": 1000,
			"width": 0,
			"height": 160,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 50895070,
			"version": 1,
			"versionNonce": 627499223,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "a8Q5DFJX"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					-120
				],
				[
					0,
					-160
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "26VVY90FJIexYGDV",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "QNGehpjmKvt6MqZV",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0t"
		},
		{
			"id": "a8Q5DFJX",
			"type": "text",
			"x": 534.5,
			"y": 863.75,
			"width": 101,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 259411574,
			"version": 1,
			"versionNonce": 1593102990,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Saves the\nsigned-in session",
			"originalText": "Saves the\nsigned-in session",
			"rawText": "Saves the\nsigned-in session",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "FXZrRwyY1OVGLnPk",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0u"
		},
		{
			"id": "MQ4K44EUSO1F8G7o",
			"type": "arrow",
			"x": 740,
			"y": 1000,
			"width": 0,
			"height": 160,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 966195747,
			"version": 1,
			"versionNonce": 1167179068,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "lqiaruFZ"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					-80
				],
				[
					0,
					-160
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "4It678nnNDZWd93V",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "QNGehpjmKvt6MqZV",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0v"
		},
		{
			"id": "lqiaruFZ",
			"type": "text",
			"x": 687.5,
			"y": 903.75,
			"width": 105,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1078716893,
			"version": 1,
			"versionNonce": 383020470,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Updates and\nclears the session",
			"originalText": "Updates and\nclears the session",
			"rawText": "Updates and\nclears the session",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "MQ4K44EUSO1F8G7o",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0w"
		},
		{
			"id": "6igqtlhKoUL2f1H9",
			"type": "arrow",
			"x": 935,
			"y": 840,
			"width": 0,
			"height": 160,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1302453501,
			"version": 1,
			"versionNonce": 27320700,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "BCLCDcEs"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					45
				],
				[
					0,
					160
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "hvSOdjI40QtzbgQP",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "4It678nnNDZWd93V",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0x"
		},
		{
			"id": "BCLCDcEs",
			"type": "text",
			"x": 894,
			"y": 868.75,
			"width": 82,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1597263512,
			"version": 1,
			"versionNonce": 1219973929,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Renders the\naccount menu",
			"originalText": "Renders the\naccount menu",
			"rawText": "Renders the\naccount menu",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "6igqtlhKoUL2f1H9",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b0y"
		},
		{
			"id": "HbhXJSP5vGiIRwu7",
			"type": "arrow",
			"x": 1150,
			"y": 840,
			"width": 0,
			"height": 160,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 785949721,
			"version": 1,
			"versionNonce": 1160808031,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "A2HSDZo7"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					45
				],
				[
					0,
					160
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "hvSOdjI40QtzbgQP",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "QdPzdfbhjotohXLV",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b0z"
		},
		{
			"id": "A2HSDZo7",
			"type": "text",
			"x": 1107,
			"y": 868.75,
			"width": 86,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1476126424,
			"version": 1,
			"versionNonce": 178921755,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Renders the\nnotification bell",
			"originalText": "Renders the\nnotification bell",
			"rawText": "Renders the\nnotification bell",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "HbhXJSP5vGiIRwu7",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b10"
		},
		{
			"id": "KQ6JtANJNI8Z5OsR",
			"type": "arrow",
			"x": 1750,
			"y": 580,
			"width": 0,
			"height": 380,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1151626626,
			"version": 1,
			"versionNonce": 1678100464,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "BTLlkMUY"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					200
				],
				[
					0,
					380
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "1e0oK7wpj39kxMMR",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "izP2foxdXXOs2KAE",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b11"
		},
		{
			"id": "BTLlkMUY",
			"type": "text",
			"x": 1666,
			"y": 771.875,
			"width": 168,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1926937216,
			"version": 1,
			"versionNonce": 329640901,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Renders feature components",
			"originalText": "Renders feature components",
			"rawText": "Renders feature components",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "KQ6JtANJNI8Z5OsR",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b12"
		},
		{
			"id": "y4pW50tnh2YqKE4H",
			"type": "arrow",
			"x": 185,
			"y": 1175,
			"width": 0,
			"height": 255,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1369124811,
			"version": 1,
			"versionNonce": 1930208412,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "7UjxrGZj"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					150
				],
				[
					0,
					255
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "wMT9WzIoj8229E1S",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "sKFWYCyWFPul1mCb",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b13"
		},
		{
			"id": "7UjxrGZj",
			"type": "text",
			"x": 138.5,
			"y": 1300.625,
			"width": 93,
			"height": 48.75,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1295594744,
			"version": 1,
			"versionNonce": 528848169,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Passes loaders,\ntemplates\nand options",
			"originalText": "Passes loaders,\ntemplates\nand options",
			"rawText": "Passes loaders,\ntemplates\nand options",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "y4pW50tnh2YqKE4H",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b14"
		},
		{
			"id": "Mk4KtfWPo6Ge6Bgz",
			"type": "arrow",
			"x": 310,
			"y": 1430,
			"width": 0,
			"height": 255,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 682066184,
			"version": 1,
			"versionNonce": 291247318,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "1yx8gOrA"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					-45
				],
				[
					0,
					-255
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "sKFWYCyWFPul1mCb",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "wMT9WzIoj8229E1S",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b15"
		},
		{
			"id": "1yx8gOrA",
			"type": "text",
			"x": 255,
			"y": 1360.625,
			"width": 110,
			"height": 48.75,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 489820395,
			"version": 1,
			"versionNonce": 1573561476,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Renders each item\nwith the passed\ntemplate",
			"originalText": "Renders each item\nwith the passed\ntemplate",
			"rawText": "Renders each item\nwith the passed\ntemplate",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "Mk4KtfWPo6Ge6Bgz",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b16"
		},
		{
			"id": "j4B30fn9ng4qhhLb",
			"type": "arrow",
			"x": 400,
			"y": 1605,
			"width": 0,
			"height": 55,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 398740625,
			"version": 1,
			"versionNonce": 1005169570,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "1lvGWic7"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					27
				],
				[
					0,
					55
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "sKFWYCyWFPul1mCb",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "V86NnxvjBomCxUso",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b17"
		},
		{
			"id": "1lvGWic7",
			"type": "text",
			"x": 327.5,
			"y": 1623.875,
			"width": 145,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 719953153,
			"version": 1,
			"versionNonce": 1655080834,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Uses atomic UI elements",
			"originalText": "Uses atomic UI elements",
			"rawText": "Uses atomic UI elements",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "j4B30fn9ng4qhhLb",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b18"
		},
		{
			"id": "aYexFTNIziSlBRaJ",
			"type": "arrow",
			"x": 540,
			"y": 1280,
			"width": 0,
			"height": 380,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 858492583,
			"version": 1,
			"versionNonce": 1471265978,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "Xc45CGLE"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					100
				],
				[
					0,
					380
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "izP2foxdXXOs2KAE",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "V86NnxvjBomCxUso",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b19"
		},
		{
			"id": "Xc45CGLE",
			"type": "text",
			"x": 504,
			"y": 1363.75,
			"width": 72,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 579651049,
			"version": 1,
			"versionNonce": 1169047516,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Uses atomic\nUI elements",
			"originalText": "Uses atomic\nUI elements",
			"rawText": "Uses atomic\nUI elements",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "aYexFTNIziSlBRaJ",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1A"
		},
		{
			"id": "gqLCxWsiNAjYVPJf",
			"type": "arrow",
			"x": 360,
			"y": 1710,
			"width": 140,
			"height": 0,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 455370782,
			"version": 1,
			"versionNonce": 2140545685,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "gCh6ETAc"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					-70,
					0
				],
				[
					-140,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "V86NnxvjBomCxUso",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "2WhxueHPwLkd4OlM",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1B"
		},
		{
			"id": "gCh6ETAc",
			"type": "text",
			"x": 249.5,
			"y": 1693.75,
			"width": 81,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 803755558,
			"version": 1,
			"versionNonce": 1310947611,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Loads images\nand icons",
			"originalText": "Loads images\nand icons",
			"rawText": "Loads images\nand icons",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "gqLCxWsiNAjYVPJf",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1C"
		},
		{
			"id": "iJf8tLCrCAtXc5nV",
			"type": "arrow",
			"x": 640,
			"y": 1175,
			"width": 320,
			"height": 785,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1620220438,
			"version": 1,
			"versionNonce": 513260725,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "aavRxUov"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					172.5
				],
				[
					0,
					345
				],
				[
					0,
					785
				],
				[
					320,
					785
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "26VVY90FJIexYGDV",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "e7aTU0cmAScNbBm0",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1D"
		},
		{
			"id": "aavRxUov",
			"type": "text",
			"x": 594,
			"y": 1503.75,
			"width": 92,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 172735878,
			"version": 1,
			"versionNonce": 1172568508,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Starts Google\nsign-in [HTTPS]",
			"originalText": "Starts Google\nsign-in [HTTPS]",
			"rawText": "Starts Google\nsign-in [HTTPS]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "iJf8tLCrCAtXc5nV",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1E"
		},
		{
			"id": "oPeH1sbyjOwKll6x",
			"type": "arrow",
			"x": 1280,
			"y": 1280,
			"width": 0,
			"height": 150,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 736370043,
			"version": 1,
			"versionNonce": 1971279346,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "1tXKzyRV"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					75
				],
				[
					0,
					150
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "izP2foxdXXOs2KAE",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "0ha2kLRVe7GDwgNO",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1F"
		},
		{
			"id": "1tXKzyRV",
			"type": "text",
			"x": 1242,
			"y": 1338.75,
			"width": 76,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 717705938,
			"version": 1,
			"versionNonce": 494405259,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Sends REST\nrequests",
			"originalText": "Sends REST\nrequests",
			"rawText": "Sends REST\nrequests",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "oPeH1sbyjOwKll6x",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1G"
		},
		{
			"id": "4dU1Im19UZDov3V0",
			"type": "arrow",
			"x": 1880,
			"y": 1280,
			"width": 0,
			"height": 150,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1512718651,
			"version": 1,
			"versionNonce": 665282192,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "HXhIsELA"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					75
				],
				[
					0,
					150
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "izP2foxdXXOs2KAE",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "LEb462tJsOe1D67O",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1H"
		},
		{
			"id": "HXhIsELA",
			"type": "text",
			"x": 1820,
			"y": 1346.875,
			"width": 120,
			"height": 16.25,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1125544257,
			"version": 1,
			"versionNonce": 356139887,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Reads backend URL",
			"originalText": "Reads backend URL",
			"rawText": "Reads backend URL",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "4dU1Im19UZDov3V0",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1I"
		},
		{
			"id": "x9kSveBxhh2rbMMo",
			"type": "arrow",
			"x": 1060,
			"y": 1175,
			"width": 0,
			"height": 725,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1579306871,
			"version": 1,
			"versionNonce": 1293625380,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "3CaUdqdG"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					585
				],
				[
					0,
					725
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "QdPzdfbhjotohXLV",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "e7aTU0cmAScNbBm0",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1J"
		},
		{
			"id": "3CaUdqdG",
			"type": "text",
			"x": 997,
			"y": 1735.625,
			"width": 126,
			"height": 48.75,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 560768515,
			"version": 1,
			"versionNonce": 1860494894,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Opens the notification\nchannel\n[WebSocket, JSON]",
			"originalText": "Opens the notification\nchannel\n[WebSocket, JSON]",
			"rawText": "Opens the notification\nchannel\n[WebSocket, JSON]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "x9kSveBxhh2rbMMo",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1K"
		},
		{
			"id": "HyKCEoClvKRUHSaR",
			"type": "arrow",
			"x": 1230,
			"y": 1650,
			"width": 0,
			"height": 250,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 494904567,
			"version": 1,
			"versionNonce": 1239725466,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "nlLWRQeK"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					80
				],
				[
					0,
					250
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "0ha2kLRVe7GDwgNO",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "e7aTU0cmAScNbBm0",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1L"
		},
		{
			"id": "nlLWRQeK",
			"type": "text",
			"x": 1185.5,
			"y": 1705.625,
			"width": 89,
			"height": 48.75,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1872157222,
			"version": 1,
			"versionNonce": 2139306921,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Make API Calls\n[REST over\nHTTPS, JSON]",
			"originalText": "Make API Calls\n[REST over\nHTTPS, JSON]",
			"rawText": "Make API Calls\n[REST over\nHTTPS, JSON]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "HyKCEoClvKRUHSaR",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1M"
		},
		{
			"id": "3kCifjiUlVz5QGdU",
			"type": "arrow",
			"x": 1475,
			"y": 1175,
			"width": 0,
			"height": 725,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 195556558,
			"version": 1,
			"versionNonce": 257023507,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "J2bfwLE9"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					405
				],
				[
					0,
					725
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "nbbMx9WE8oG31mW9",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "cCXrRQRuz9ZmIW4p",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1N"
		},
		{
			"id": "J2bfwLE9",
			"type": "text",
			"x": 1421.5,
			"y": 1547.5,
			"width": 107,
			"height": 65,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 574352678,
			"version": 1,
			"versionNonce": 43542675,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Redirects the\nbrowser to\napprove payments\n[HTTPS]",
			"originalText": "Redirects the\nbrowser to\napprove payments\n[HTTPS]",
			"rawText": "Redirects the\nbrowser to\napprove payments\n[HTTPS]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "3kCifjiUlVz5QGdU",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1O"
		},
		{
			"id": "nr0mrbqWnxqHyipf",
			"type": "arrow",
			"x": 1660,
			"y": 1175,
			"width": 0,
			"height": 725,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 416014242,
			"version": 1,
			"versionNonce": 1451755971,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "5YUjUmKE"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					505
				],
				[
					0,
					725
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "r9mk8920RvM3o1M9",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "cCXrRQRuz9ZmIW4p",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1P"
		},
		{
			"id": "5YUjUmKE",
			"type": "text",
			"x": 1606.5,
			"y": 1647.5,
			"width": 107,
			"height": 65,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 514841686,
			"version": 1,
			"versionNonce": 792821942,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Redirects the\nbrowser to\napprove payments\n[HTTPS]",
			"originalText": "Redirects the\nbrowser to\napprove payments\n[HTTPS]",
			"rawText": "Redirects the\nbrowser to\napprove payments\n[HTTPS]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "nr0mrbqWnxqHyipf",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1Q"
		},
		{
			"id": "feTebUU3526ht1Tg",
			"type": "arrow",
			"x": 2080,
			"y": 1175,
			"width": 0,
			"height": 725,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 225028057,
			"version": 1,
			"versionNonce": 934162227,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "R7ndAkzN"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					535
				],
				[
					0,
					725
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "uM5J6YiAYSJRpvBK",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "mczlsD99Sab3h5Rq",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1R"
		},
		{
			"id": "R7ndAkzN",
			"type": "text",
			"x": 2032,
			"y": 1693.75,
			"width": 96,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 633844940,
			"version": 1,
			"versionNonce": 748528696,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Loads room\nimages [HTTPS]",
			"originalText": "Loads room\nimages [HTTPS]",
			"rawText": "Loads room\nimages [HTTPS]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "feTebUU3526ht1Tg",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1S"
		},
		{
			"id": "azgQM4lkDlLnspAg",
			"type": "rectangle",
			"x": 0,
			"y": 1870,
			"width": 600,
			"height": 220.5,
			"angle": 0,
			"strokeColor": "#999999",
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
			"seed": 1681214327,
			"version": 1,
			"versionNonce": 24496631,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "b1T"
		},
		{
			"id": "xQF7XKVG",
			"type": "text",
			"x": 16,
			"y": 1884,
			"width": 549,
			"height": 192.5,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1787854860,
			"version": 1,
			"versionNonce": 1097613886,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Legend\nDark blue figure: Person.\nBlue box: Container, a part of the React frontend; its technology is in brackets.\nDark blue box: Software System. Grey box: Partner system.\nA Partner system is the subsystem of the other team in the squad.\nSolid frame: Software System boundary. Dashed frame: group.\nArrows without a protocol are in-process: React rendering, props and function calls.\nWhen we draw an arrow connects to a group, the 'from' container has a relationship to\nALL inner group elements.\nWhen we draw an arrow connects a group to an element, ALL elements in the group has\na relationship the connected element.",
			"originalText": "Legend\nDark blue figure: Person.\nBlue box: Container, a part of the React frontend; its technology is in brackets.\nDark blue box: Software System. Grey box: Partner system.\nA Partner system is the subsystem of the other team in the squad.\nSolid frame: Software System boundary. Dashed frame: group.\nArrows without a protocol are in-process: React rendering, props and function calls.\nWhen we draw an arrow connects to a group, the 'from' container has a relationship to\nALL inner group elements.\nWhen we draw an arrow connects a group to an element, ALL elements in the group has\na relationship the connected element.",
			"rawText": "Legend\nDark blue figure: Person.\nBlue box: Container, a part of the React frontend; its technology is in brackets.\nDark blue box: Software System. Grey box: Partner system.\nA Partner system is the subsystem of the other team in the squad.\nSolid frame: Software System boundary. Dashed frame: group.\nArrows without a protocol are in-process: React rendering, props and function calls.\nWhen we draw an arrow connects to a group, the 'from' container has a relationship to\nALL inner group elements.\nWhen we draw an arrow connects a group to an element, ALL elements in the group has\na relationship the connected element.",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1U"
		},
		{
			"id": "niKb9TMRzYAJ3313",
			"type": "rectangle",
			"x": 2280,
			"y": 1900,
			"width": 300,
			"height": 120,
			"angle": 0,
			"strokeColor": "#0b4884",
			"backgroundColor": "#1168bd",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"hvCPedHrIfSdTBVX"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1374605070,
			"version": 1,
			"versionNonce": 1131510465,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "arrow",
					"id": "u2xrLxsLre8xhwWS"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"index": "b1UV"
		},
		{
			"id": "APJXUOj8",
			"type": "text",
			"x": 2318,
			"y": 1910,
			"width": 224,
			"height": 25,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"hvCPedHrIfSdTBVX"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1901801728,
			"version": 1,
			"versionNonce": 1470316132,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Squad 10 Provider Portal",
			"originalText": "Squad 10 Provider Portal",
			"rawText": "Squad 10 Provider Portal",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1UW"
		},
		{
			"id": "4UChvRCz",
			"type": "text",
			"x": 2373,
			"y": 1937,
			"width": 114,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"hvCPedHrIfSdTBVX"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1357923531,
			"version": 1,
			"versionNonce": 1679062694,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "[Software System]",
			"originalText": "[Software System]",
			"rawText": "[Software System]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1UX"
		},
		{
			"id": "PBm7Ofqp",
			"type": "text",
			"x": 2309.5,
			"y": 1962,
			"width": 241,
			"height": 35,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"hvCPedHrIfSdTBVX"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2135665175,
			"version": 1,
			"versionNonce": 2120181818,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Partner squad's subsystem; its storage\nserves the public images of its rooms",
			"originalText": "Partner squad's subsystem; its storage\nserves the public images of its rooms",
			"rawText": "Partner squad's subsystem; its storage\nserves the public images of its rooms",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1UY"
		},
		{
			"id": "u2xrLxsLre8xhwWS",
			"type": "arrow",
			"x": 2160,
			"y": 1130,
			"width": 270,
			"height": 770,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 152773619,
			"version": 1,
			"versionNonce": 597967025,
			"isDeleted": false,
			"boundElements": [
				{
					"type": "text",
					"id": "4rwM4GI1"
				}
			],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					270,
					0
				],
				[
					270,
					580
				],
				[
					270,
					650
				],
				[
					270,
					770
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "uM5J6YiAYSJRpvBK",
				"focus": 0,
				"gap": 1
			},
			"endBinding": {
				"elementId": "niKb9TMRzYAJ3313",
				"focus": 0,
				"gap": 1
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"index": "b1UZ"
		},
		{
			"id": "4rwM4GI1",
			"type": "text",
			"x": 2382,
			"y": 1693.75,
			"width": 96,
			"height": 32.5,
			"angle": 0,
			"strokeColor": "#1e1e1e",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [],
			"frameId": null,
			"roundness": null,
			"seed": 1751250523,
			"version": 1,
			"versionNonce": 1558351407,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795900000000,
			"link": null,
			"locked": false,
			"text": "Loads room\nimages [HTTPS]",
			"originalText": "Loads room\nimages [HTTPS]",
			"rawText": "Loads room\nimages [HTTPS]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "u2xrLxsLre8xhwWS",
			"lineHeight": 1.25,
			"autoResize": true,
			"index": "b1Ua"
		}
	],
	"appState": {
		"theme": "light",
		"viewBackgroundColor": "#ffffff",
		"currentItemFontFamily": 2,
		"currentItemRoughness": 0,
		"gridSize": null
	},
	"files": {}
}
```
%%
