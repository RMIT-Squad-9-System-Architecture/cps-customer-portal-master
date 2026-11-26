---

excalidraw-plugin: parsed
tags: [excalidraw]

---
==⚠  Switch to EXCALIDRAW VIEW in the MORE OPTIONS menu of this document. ⚠== You can decompress Drawing data with the command palette: 'Decompress current Excalidraw file'. For more info check in plugin's readme or on discord.

# Excalidraw Data

## Text Elements
Page ^Hw3qjZtF

[Container: React] ^cdu7pYzR

Pages of the application: provider page, review form page and My Reviews page ^PSrJUR44

Rating Statistics ^49RvHphM

[Component: React] ^cAaQfrvv

Shows Overall and subcategory
averages, rating counts and
preset option percentages ^e8ZTI0yU

Provider Review List ^hjKTh9Nw

[Component: React] ^sB4vebVY

Shows the provider's reviews,
newest first ^ziL7uqsY

useProviderReviews ^FfKEvztg

[Component: React] ^kWvskgmN

Loads the statistics and
reviews of one provider ^4hfqn9zd

Provider Review API ^S8GUwjl7

[Component: React] ^D1zCrE18

Calls the rating-statistics and
provider reviews endpoints ^GiJrEAbf

My Review List ^iOgvYPoB

[Component: React] ^VVSFYwXI

Lists the customer's reviews
with Edit and Delete ^FUD73NSi

useMyReviews ^lr2Yd2Tq

[Component: React] ^N1XiNo2g

Loads and deletes the
customer's reviews ^ukl5qqqT

My Review API ^r3E5mxCT

[Component: React] ^uQOIqire

Calls the my reviews and delete
endpoints ^6SpMgQMu

Review Form ^m5eLqGIV

[Component: React] ^3MwOI7Dz

Stars for Overall, Service,
Friendliness and Room, preset
options and comment; creates or
edits a review ^iMMLhLjJ

useReviewEligibility ^Ddmd8Eib

[Component: React] ^J0GYT7ll

Checks that the customer is
signed in and may review this
provider ^v8w1A5Zd

useReviewForm ^6s1aPBLC

[Component: React] ^CgBtwFSr

Holds and validates the form,
saves the review ^5SsQVLpv

Review Submission API ^elLJ3552

[Component: React] ^iIBEzlmO

Calls the eligibility, preset
options, create and edit
endpoints ^Zpfbmjxy

Provider Reviews
[Component Group] ^k0yiQ7IF

My Reviews
[Component Group] ^XtXK0zCe

Write Review
[Component Group] ^YaHTJO4N

Review Module
[Component Group] ^fbst42eI

Review Components
[Container] ^B8h2P5tH

Headless Components ^sopMEJ3l

[Container: React] ^WLMMbp9U

Shared logic and templates with
no business concepts: Star
Rating, Option Picker, Remote
Data with loading and error views ^nKakWaSl

Reusable ^ePGu3AYw

[Container: React] ^7AqLiSsw

Atomic UI elements used by
components of pages ^ZqUNlTcy

URL Config ^LcYPwuSw

[Container: React] ^Pv1aiExm

Global Configuration of Backend
URL ^ZRo4RE0S

HttpUtil ^6HFwrpv9

[Container: Axios] ^6u1UCJ5L

Send REST requests and store responses from the backend; turns HTTP errors into one error shape; the browser adds the HttpOnly session cookie ^RmLGxStO

Security ^avKoH1Yi

[Container: React] ^G9363FtR

Tells whether a customer is
signed in and guards the review
form and My Reviews pages ^f7xkVCQZ

Session Storage ^4SH0wQem

[Container: Session Storage] ^spBYNcb3

Keeps the signed-in customer's
id, role and display name for the
tab; holds no token ^eDyakHAz

State Management ^Jrcy2SDo

[Container: Redux] ^YHfBfRfp

Holds the signed-in session for
the whole frontend; holds no
review data ^cEkdxUpg

Frontend
[Software System] ^odH7VBDF

Backend ^YgtAFr91

[Software System] ^7CjsLrWq

Customer Portal microservices behind
the API Gateway ^az5qN5Ih

Renders Provider Review List ^82JMn7mk

Renders My Review List ^pVSqBkPK

Renders Review Form for a provider
or a review to edit ^XKWQKSw0

Loads the statistics and reviews ^vhlLve45

Deletes a review ^JqaSA5ZC

Gets the provider's
statistics and reviews ^hYe3QVZl

Lists and deletes the
customer's reviews ^JaAb04hp

Uses atomic UI elements ^GaAppawz

Uses atomic UI elements ^xp05X9Cu

Uses atomic UI elements ^CtuwBoAZ

Uses atomic UI elements ^k2VmESyt

Passes the star and
option templates ^VHNqWRPH

Passes fetch functions ^h4DJ0OYx

Passes fetch functions ^DzVmChte

Sends REST requests ^vs2cZLqT

Sends REST requests ^IwUnBQvL

Sends REST requests ^OTbnwVTU

Reads backend URL ^NMIBW5aV

Reads backend URL ^wWOvqgYS

Reads backend URL ^hAexTj2c

Make API Calls
[REST over HTTPS, JSON] ^BX7BhFwv

Checks that the
customer is signed in ^B9kEjhNy

Includes Rating Statistics and
passes the provider's statistics ^a1SnHQJn

Reads the signed-in session ^ZqjpzoNp

Persists the signed-in session ^3u6P3wHi

Asks whether to show the form ^tSOYmu28

Submits the review ^Qe3Jz1si

Checks eligibility ^023MR8gN

Gets preset options, saves the review ^25CJXQiz

Passes fetch functions ^tBOfsD2G

Passes fetch functions ^ihvLUZmd

Checks that the customer is signed in ^Nogy9BV7

Component Diagram: Review Components (Headless) ^4hd3OR3T

Legend
Light blue box: Component, a React function component or
custom hook inside Review Components.
Blue box: neighbouring Container, shown without internals.
Dark blue box: Software System.
Solid frame: boundary (Software System or Container). Dashed
frame: group.
Each group is one sub-feature with its own UI, hook and API
component.
Arrows without a protocol are in-process: React props
between UI components and to Headless Components, function
calls elsewhere. ^uu8NqSrv

%%
## Drawing
```json
{
	"type": "excalidraw",
	"version": 2,
	"source": "https://github.com/zsviczian/obsidian-excalidraw-plugin/releases/tag/2.29.4",
	"elements": [
		{
			"id": "b_fe",
			"type": "rectangle",
			"x": -560,
			"y": 85,
			"width": 3140,
			"height": 2120,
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
			"seed": 688257887,
			"version": 2,
			"versionNonce": 1899898848,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"index": "a0",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "b_rc",
			"type": "rectangle",
			"x": -50,
			"y": 435,
			"width": 2080,
			"height": 1100,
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
			"seed": 453930536,
			"version": 2,
			"versionNonce": 1728103968,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"index": "a1",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "g_mod",
			"type": "rectangle",
			"x": -20,
			"y": 480,
			"width": 2020,
			"height": 980,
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
			"seed": 629353091,
			"version": 2,
			"versionNonce": 451816416,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"index": "a2",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "g_write",
			"type": "rectangle",
			"x": 1330,
			"y": 510,
			"width": 640,
			"height": 875,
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
			"seed": 1588372077,
			"version": 2,
			"versionNonce": 1933771296,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"index": "a3",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "g_my",
			"type": "rectangle",
			"x": 910,
			"y": 510,
			"width": 320,
			"height": 875,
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
			"seed": 1958847900,
			"version": 2,
			"versionNonce": 402501600,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"index": "a4",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "g_prov",
			"type": "rectangle",
			"x": 10,
			"y": 510,
			"width": 800,
			"height": 875,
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
			"seed": 1316348563,
			"version": 2,
			"versionNonce": 870170144,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"index": "a5",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "page",
			"type": "rectangle",
			"x": 100,
			"y": 160,
			"width": 1520,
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
				"f6cx27g3sy12jdf0"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 161389046,
			"version": 2,
			"versionNonce": 1350349792,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "8m1kgmtypyoee08j",
					"type": "arrow"
				},
				{
					"id": "yc5qw4dtlrjs9mpi",
					"type": "arrow"
				},
				{
					"id": "w7kf6wo6fjwhcz48",
					"type": "arrow"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "a6",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "Hw3qjZtF",
			"type": "text",
			"x": 836.6455078125,
			"y": 170,
			"width": 46.708984375,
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
				"f6cx27g3sy12jdf0"
			],
			"frameId": null,
			"roundness": null,
			"seed": 50425196,
			"version": 2,
			"versionNonce": 163641888,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Page",
			"originalText": "Page",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "a7",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "cdu7pYzR",
			"type": "text",
			"x": 803.5830078125,
			"y": 197,
			"width": 112.833984375,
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
				"f6cx27g3sy12jdf0"
			],
			"frameId": null,
			"roundness": null,
			"seed": 457483868,
			"version": 2,
			"versionNonce": 712718304,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "[Container: React]",
			"originalText": "[Container: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "a8",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "PSrJUR44",
			"type": "text",
			"x": 610.19091796875,
			"y": 222,
			"width": 499.6181640625,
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
				"f6cx27g3sy12jdf0"
			],
			"frameId": null,
			"roundness": null,
			"seed": 137808695,
			"version": 2,
			"versionNonce": 937211424,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Pages of the application: provider page, review form page and My Reviews page",
			"originalText": "Pages of the application: provider page, review form page and My Reviews page",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "a9",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "stats",
			"type": "rectangle",
			"x": 40,
			"y": 540,
			"width": 260,
			"height": 130,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#85bbf0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"k6p7s4bl8sinhk17"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1160947197,
			"version": 2,
			"versionNonce": 1242119136,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "kq731juh8p6biuyh",
					"type": "arrow"
				},
				{
					"id": "ee3jxp6irtkhyh3h",
					"type": "arrow"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "aA",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "49RvHphM",
			"type": "text",
			"x": 98.3056640625,
			"y": 550,
			"width": 143.388671875,
			"height": 25,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"k6p7s4bl8sinhk17"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1764047673,
			"version": 2,
			"versionNonce": 589361696,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Rating Statistics",
			"originalText": "Rating Statistics",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aB",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "cAaQfrvv",
			"type": "text",
			"x": 107.7451171875,
			"y": 577,
			"width": 124.509765625,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"k6p7s4bl8sinhk17"
			],
			"frameId": null,
			"roundness": null,
			"seed": 714566503,
			"version": 2,
			"versionNonce": 1362542560,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "[Component: React]",
			"originalText": "[Component: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aC",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "e8ZTI0yU",
			"type": "text",
			"x": 71.16943359375,
			"y": 602,
			"width": 197.6611328125,
			"height": 52.5,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"k6p7s4bl8sinhk17"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1880773891,
			"version": 2,
			"versionNonce": 310226464,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Shows Overall and subcategory\naverages, rating counts and\npreset option percentages",
			"originalText": "Shows Overall and subcategory\naverages, rating counts and\npreset option percentages",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aD",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "plist",
			"type": "rectangle",
			"x": 520,
			"y": 540,
			"width": 260,
			"height": 130,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#85bbf0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"u3f5ljxmkkouekgr"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1026415545,
			"version": 2,
			"versionNonce": 538166240,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "8m1kgmtypyoee08j",
					"type": "arrow"
				},
				{
					"id": "tk4h8ybx1a090z6h",
					"type": "arrow"
				},
				{
					"id": "0uf66rqq7wgl6p3i",
					"type": "arrow"
				},
				{
					"id": "ee3jxp6irtkhyh3h",
					"type": "arrow"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "aE",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "hjKTh9Nw",
			"type": "text",
			"x": 558.857421875,
			"y": 550,
			"width": 182.28515625,
			"height": 25,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"u3f5ljxmkkouekgr"
			],
			"frameId": null,
			"roundness": null,
			"seed": 535563625,
			"version": 2,
			"versionNonce": 1860364832,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Provider Review List",
			"originalText": "Provider Review List",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aF",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "sB4vebVY",
			"type": "text",
			"x": 587.7451171875,
			"y": 577,
			"width": 124.509765625,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"u3f5ljxmkkouekgr"
			],
			"frameId": null,
			"roundness": null,
			"seed": 795941488,
			"version": 2,
			"versionNonce": 347097056,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "[Component: React]",
			"originalText": "[Component: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aG",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "ziL7uqsY",
			"type": "text",
			"x": 557.6259765625,
			"y": 602,
			"width": 184.748046875,
			"height": 35,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"u3f5ljxmkkouekgr"
			],
			"frameId": null,
			"roundness": null,
			"seed": 98455199,
			"version": 2,
			"versionNonce": 54568480,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Shows the provider's reviews,\nnewest first",
			"originalText": "Shows the provider's reviews,\nnewest first",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aH",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "useprov",
			"type": "rectangle",
			"x": 400,
			"y": 880,
			"width": 260,
			"height": 130,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#85bbf0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"pqq9po5swz55z66e"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1209425184,
			"version": 2,
			"versionNonce": 1260145632,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "tk4h8ybx1a090z6h",
					"type": "arrow"
				},
				{
					"id": "ze7hg3bjcz5vj89v",
					"type": "arrow"
				},
				{
					"id": "btcio776gactsjnj",
					"type": "arrow"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "aI",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "FfKEvztg",
			"type": "text",
			"x": 438.8525390625,
			"y": 890,
			"width": 182.294921875,
			"height": 25,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"pqq9po5swz55z66e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 309415385,
			"version": 2,
			"versionNonce": 1015472672,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "useProviderReviews",
			"originalText": "useProviderReviews",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aJ",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "kWvskgmN",
			"type": "text",
			"x": 467.7451171875,
			"y": 917,
			"width": 124.509765625,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"pqq9po5swz55z66e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1247558321,
			"version": 2,
			"versionNonce": 1567084512,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "[Component: React]",
			"originalText": "[Component: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aK",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "4hfqn9zd",
			"type": "text",
			"x": 456.84521484375,
			"y": 942,
			"width": 146.3095703125,
			"height": 35,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"pqq9po5swz55z66e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 978686386,
			"version": 2,
			"versionNonce": 1772461600,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Loads the statistics and\nreviews of one provider",
			"originalText": "Loads the statistics and\nreviews of one provider",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aL",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "provapi",
			"type": "rectangle",
			"x": 400,
			"y": 1180,
			"width": 260,
			"height": 130,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#85bbf0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"w7qm840w7wejz875"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1721629940,
			"version": 2,
			"versionNonce": 597873632,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "ze7hg3bjcz5vj89v",
					"type": "arrow"
				},
				{
					"id": "qogclzwmh0hpxfxp",
					"type": "arrow"
				},
				{
					"id": "9bx3jlihplt9nlhj",
					"type": "arrow"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "aM",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "S8GUwjl7",
			"type": "text",
			"x": 438.30078125,
			"y": 1190,
			"width": 183.3984375,
			"height": 25,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"w7qm840w7wejz875"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1063079690,
			"version": 2,
			"versionNonce": 2072828448,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Provider Review API",
			"originalText": "Provider Review API",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aN",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "D1zCrE18",
			"type": "text",
			"x": 467.7451171875,
			"y": 1217,
			"width": 124.509765625,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"w7qm840w7wejz875"
			],
			"frameId": null,
			"roundness": null,
			"seed": 811331687,
			"version": 2,
			"versionNonce": 1943885792,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "[Component: React]",
			"originalText": "[Component: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aO",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "GiJrEAbf",
			"type": "text",
			"x": 440.517578125,
			"y": 1242,
			"width": 178.96484375,
			"height": 35,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"w7qm840w7wejz875"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2084564059,
			"version": 2,
			"versionNonce": 1160549920,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Calls the rating-statistics and\nprovider reviews endpoints",
			"originalText": "Calls the rating-statistics and\nprovider reviews endpoints",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aP",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "mylist",
			"type": "rectangle",
			"x": 940,
			"y": 540,
			"width": 260,
			"height": 130,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#85bbf0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"k7k3fepde1sr6cxs"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1216476634,
			"version": 2,
			"versionNonce": 1646746592,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "yc5qw4dtlrjs9mpi",
					"type": "arrow"
				},
				{
					"id": "ojm1rr1bwexml4q6",
					"type": "arrow"
				},
				{
					"id": "hfzprxk0vorie224",
					"type": "arrow"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "aQ",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "iOgvYPoB",
			"type": "text",
			"x": 1002.763671875,
			"y": 550,
			"width": 134.47265625,
			"height": 25,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"k7k3fepde1sr6cxs"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1003232300,
			"version": 2,
			"versionNonce": 997511712,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "My Review List",
			"originalText": "My Review List",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aR",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "VVSFYwXI",
			"type": "text",
			"x": 1007.7451171875,
			"y": 577,
			"width": 124.509765625,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"k7k3fepde1sr6cxs"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1332559209,
			"version": 2,
			"versionNonce": 9494496,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "[Component: React]",
			"originalText": "[Component: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aS",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "FUD73NSi",
			"type": "text",
			"x": 982.69140625,
			"y": 602,
			"width": 174.6171875,
			"height": 35,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"k7k3fepde1sr6cxs"
			],
			"frameId": null,
			"roundness": null,
			"seed": 313133819,
			"version": 2,
			"versionNonce": 894799392,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Lists the customer's reviews\nwith Edit and Delete",
			"originalText": "Lists the customer's reviews\nwith Edit and Delete",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aT",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "usemy",
			"type": "rectangle",
			"x": 940,
			"y": 880,
			"width": 260,
			"height": 130,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#85bbf0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0smssvu03cih3p63"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1234117044,
			"version": 2,
			"versionNonce": 522839008,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "ojm1rr1bwexml4q6",
					"type": "arrow"
				},
				{
					"id": "xqqsuufb7pqz0sn6",
					"type": "arrow"
				},
				{
					"id": "5afzkvkmmphfubxb",
					"type": "arrow"
				},
				{
					"id": "vu5w64pma5f8lavo",
					"type": "arrow"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "aU",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "lr2Yd2Tq",
			"type": "text",
			"x": 1002.7587890625,
			"y": 890,
			"width": 134.482421875,
			"height": 25,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0smssvu03cih3p63"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1205098761,
			"version": 2,
			"versionNonce": 733923872,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "useMyReviews",
			"originalText": "useMyReviews",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aV",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "N1XiNo2g",
			"type": "text",
			"x": 1007.7451171875,
			"y": 917,
			"width": 124.509765625,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0smssvu03cih3p63"
			],
			"frameId": null,
			"roundness": null,
			"seed": 692956198,
			"version": 2,
			"versionNonce": 201484256,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "[Component: React]",
			"originalText": "[Component: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aW",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "ukl5qqqT",
			"type": "text",
			"x": 1001.11083984375,
			"y": 942,
			"width": 137.7783203125,
			"height": 35,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"0smssvu03cih3p63"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1559728541,
			"version": 2,
			"versionNonce": 2040563232,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Loads and deletes the\ncustomer's reviews",
			"originalText": "Loads and deletes the\ncustomer's reviews",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aX",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "myapi",
			"type": "rectangle",
			"x": 940,
			"y": 1180,
			"width": 260,
			"height": 130,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#85bbf0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"mehrxq65iaav5fyy"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 764297792,
			"version": 2,
			"versionNonce": 1395289056,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "xqqsuufb7pqz0sn6",
					"type": "arrow"
				},
				{
					"id": "b1g2kx9nvuogsfst",
					"type": "arrow"
				},
				{
					"id": "0wwyqywifbljpkgz",
					"type": "arrow"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "aY",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "r3E5mxCT",
			"type": "text",
			"x": 1002.20703125,
			"y": 1190,
			"width": 135.5859375,
			"height": 25,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"mehrxq65iaav5fyy"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1423138572,
			"version": 2,
			"versionNonce": 468369952,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "My Review API",
			"originalText": "My Review API",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aZ",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "uQOIqire",
			"type": "text",
			"x": 1007.7451171875,
			"y": 1217,
			"width": 124.509765625,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"mehrxq65iaav5fyy"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1723567476,
			"version": 2,
			"versionNonce": 2125590496,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "[Component: React]",
			"originalText": "[Component: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aa",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "6SpMgQMu",
			"type": "text",
			"x": 971.17626953125,
			"y": 1242,
			"width": 197.6474609375,
			"height": 35,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"mehrxq65iaav5fyy"
			],
			"frameId": null,
			"roundness": null,
			"seed": 246237217,
			"version": 2,
			"versionNonce": 1905098272,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Calls the my reviews and delete\nendpoints",
			"originalText": "Calls the my reviews and delete\nendpoints",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "ab",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "form",
			"type": "rectangle",
			"x": 1360,
			"y": 540,
			"width": 260,
			"height": 130,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#85bbf0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"114mwrr06g2krhto"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1167030367,
			"version": 2,
			"versionNonce": 1453913056,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "w7kf6wo6fjwhcz48",
					"type": "arrow"
				},
				{
					"id": "s7zhtuprf8z9cloj",
					"type": "arrow"
				},
				{
					"id": "pv6c4xh4xqeohrok",
					"type": "arrow"
				},
				{
					"id": "4q36auzl839nadnr",
					"type": "arrow"
				},
				{
					"id": "qfd3c3ytnxm53y2a",
					"type": "arrow"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "ac",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "m5eLqGIV",
			"type": "text",
			"x": 1431.103515625,
			"y": 550,
			"width": 117.79296875,
			"height": 25,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"114mwrr06g2krhto"
			],
			"frameId": null,
			"roundness": null,
			"seed": 436861963,
			"version": 2,
			"versionNonce": 2071509536,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Review Form",
			"originalText": "Review Form",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "ad",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "3MwOI7Dz",
			"type": "text",
			"x": 1427.7451171875,
			"y": 577,
			"width": 124.509765625,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"114mwrr06g2krhto"
			],
			"frameId": null,
			"roundness": null,
			"seed": 749672418,
			"version": 2,
			"versionNonce": 555710432,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "[Component: React]",
			"originalText": "[Component: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "ae",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "iMMLhLjJ",
			"type": "text",
			"x": 1388.05908203125,
			"y": 602,
			"width": 203.8818359375,
			"height": 70,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"114mwrr06g2krhto"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1154753661,
			"version": 2,
			"versionNonce": 480015904,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Stars for Overall, Service,\nFriendliness and Room, preset\noptions and comment; creates or\nedits a review",
			"originalText": "Stars for Overall, Service,\nFriendliness and Room, preset\noptions and comment; creates or\nedits a review",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "af",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "useelig",
			"type": "rectangle",
			"x": 1360,
			"y": 880,
			"width": 260,
			"height": 130,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#85bbf0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"xv70clpmigs9lvhf"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 2134834648,
			"version": 2,
			"versionNonce": 1646623712,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "4q36auzl839nadnr",
					"type": "arrow"
				},
				{
					"id": "83pijhqb2la89v5x",
					"type": "arrow"
				},
				{
					"id": "nri0apjogztp545b",
					"type": "arrow"
				},
				{
					"id": "6o342fl1ex2l9a5n",
					"type": "arrow"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "ag",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "Ddmd8Eib",
			"type": "text",
			"x": 1402.1875,
			"y": 890,
			"width": 175.625,
			"height": 25,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"xv70clpmigs9lvhf"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1179025019,
			"version": 2,
			"versionNonce": 1508422176,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "useReviewEligibility",
			"originalText": "useReviewEligibility",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "ah",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "J0GYT7ll",
			"type": "text",
			"x": 1427.7451171875,
			"y": 917,
			"width": 124.509765625,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"xv70clpmigs9lvhf"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1697085308,
			"version": 2,
			"versionNonce": 466288608,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "[Component: React]",
			"originalText": "[Component: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "ai",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "v8w1A5Zd",
			"type": "text",
			"x": 1398.17626953125,
			"y": 942,
			"width": 183.6474609375,
			"height": 52.5,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"xv70clpmigs9lvhf"
			],
			"frameId": null,
			"roundness": null,
			"seed": 461466,
			"version": 2,
			"versionNonce": 441282080,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Checks that the customer is\nsigned in and may review this\nprovider",
			"originalText": "Checks that the customer is\nsigned in and may review this\nprovider",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aj",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "useform",
			"type": "rectangle",
			"x": 1680,
			"y": 880,
			"width": 260,
			"height": 130,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#85bbf0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"cvq0g21ua7sg0dkt"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 270402201,
			"version": 2,
			"versionNonce": 236979168,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "qfd3c3ytnxm53y2a",
					"type": "arrow"
				},
				{
					"id": "2scmw0korfi7p0e9",
					"type": "arrow"
				},
				{
					"id": "t70wr3ahsbxsvcbh",
					"type": "arrow"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "ak",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "6s1aPBLC",
			"type": "text",
			"x": 1737.7587890625,
			"y": 890,
			"width": 144.482421875,
			"height": 25,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"cvq0g21ua7sg0dkt"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2016962946,
			"version": 2,
			"versionNonce": 1723509280,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "useReviewForm",
			"originalText": "useReviewForm",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "al",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "CgBtwFSr",
			"type": "text",
			"x": 1747.7451171875,
			"y": 917,
			"width": 124.509765625,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"cvq0g21ua7sg0dkt"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1385339438,
			"version": 2,
			"versionNonce": 1999931360,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "[Component: React]",
			"originalText": "[Component: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "am",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "5SsQVLpv",
			"type": "text",
			"x": 1719.341796875,
			"y": 942,
			"width": 181.31640625,
			"height": 35,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"cvq0g21ua7sg0dkt"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1269426387,
			"version": 2,
			"versionNonce": 706766368,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Holds and validates the form,\nsaves the review",
			"originalText": "Holds and validates the form,\nsaves the review",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "an",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "subapi",
			"type": "rectangle",
			"x": 1360,
			"y": 1180,
			"width": 260,
			"height": 130,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#85bbf0",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"etvurq831f34ssqu"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1447870862,
			"version": 2,
			"versionNonce": 1394117600,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "v5t5u7v8k5dzejeu",
					"type": "arrow"
				},
				{
					"id": "66n2y2dqmyyzq3os",
					"type": "arrow"
				},
				{
					"id": "83pijhqb2la89v5x",
					"type": "arrow"
				},
				{
					"id": "2scmw0korfi7p0e9",
					"type": "arrow"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "ao",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "elLJ3552",
			"type": "text",
			"x": 1383.84765625,
			"y": 1190,
			"width": 212.3046875,
			"height": 25,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"etvurq831f34ssqu"
			],
			"frameId": null,
			"roundness": null,
			"seed": 664571566,
			"version": 2,
			"versionNonce": 1903075872,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Review Submission API",
			"originalText": "Review Submission API",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "ap",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "iIBEzlmO",
			"type": "text",
			"x": 1427.7451171875,
			"y": 1217,
			"width": 124.509765625,
			"height": 17.5,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"etvurq831f34ssqu"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1856922713,
			"version": 2,
			"versionNonce": 467406816,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "[Component: React]",
			"originalText": "[Component: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aq",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "Zpfbmjxy",
			"type": "text",
			"x": 1411.54052734375,
			"y": 1242,
			"width": 156.9189453125,
			"height": 52.5,
			"angle": 0,
			"strokeColor": "#000000",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"etvurq831f34ssqu"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1283913357,
			"version": 2,
			"versionNonce": 731209248,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Calls the eligibility, preset\noptions, create and edit\nendpoints",
			"originalText": "Calls the eligibility, preset\noptions, create and edit\nendpoints",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "ar",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "k0yiQ7IF",
			"type": "text",
			"x": 22,
			"y": 1340,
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
			"seed": 1691059797,
			"version": 2,
			"versionNonce": 160371680,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Provider Reviews\n[Component Group]",
			"originalText": "Provider Reviews\n[Component Group]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "as",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "XtXK0zCe",
			"type": "text",
			"x": 922,
			"y": 1340,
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
			"seed": 439649509,
			"version": 2,
			"versionNonce": 1770297888,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "My Reviews\n[Component Group]",
			"originalText": "My Reviews\n[Component Group]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "at",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "YaHTJO4N",
			"type": "text",
			"x": 1342,
			"y": 1340,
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
			"seed": 358906442,
			"version": 2,
			"versionNonce": 1380030432,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Write Review\n[Component Group]",
			"originalText": "Write Review\n[Component Group]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "au",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "fbst42eI",
			"type": "text",
			"x": -8,
			"y": 1415,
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
			"seed": 1252473567,
			"version": 2,
			"versionNonce": 506222112,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Review Module\n[Component Group]",
			"originalText": "Review Module\n[Component Group]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "av",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "B8h2P5tH",
			"type": "text",
			"x": -38,
			"y": 1490,
			"width": 129.171875,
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
			"seed": 1206564235,
			"version": 2,
			"versionNonce": 1778621408,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Review Components\n[Container]",
			"originalText": "Review Components\n[Container]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aw",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "headless",
			"type": "rectangle",
			"x": 2240,
			"y": 540,
			"width": 280,
			"height": 420,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"ljpo672b5vnxl71c"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1860296332,
			"version": 2,
			"versionNonce": 1585222176,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "pv6c4xh4xqeohrok",
					"type": "arrow"
				},
				{
					"id": "5afzkvkmmphfubxb",
					"type": "arrow"
				},
				{
					"id": "btcio776gactsjnj",
					"type": "arrow"
				},
				{
					"id": "t70wr3ahsbxsvcbh",
					"type": "arrow"
				},
				{
					"id": "nri0apjogztp545b",
					"type": "arrow"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "ax",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "sopMEJ3l",
			"type": "text",
			"x": 2278.8330078125,
			"y": 550,
			"width": 202.333984375,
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
				"ljpo672b5vnxl71c"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1382722661,
			"version": 2,
			"versionNonce": 1122312160,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Headless Components",
			"originalText": "Headless Components",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "ay",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "WLMMbp9U",
			"type": "text",
			"x": 2323.5830078125,
			"y": 577,
			"width": 112.833984375,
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
				"ljpo672b5vnxl71c"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1436037820,
			"version": 2,
			"versionNonce": 560287264,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "[Container: React]",
			"originalText": "[Container: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "az",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "nKakWaSl",
			"type": "text",
			"x": 2276.50390625,
			"y": 602,
			"width": 206.9921875,
			"height": 70,
			"angle": 0,
			"strokeColor": "#ffffff",
			"backgroundColor": "transparent",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"ljpo672b5vnxl71c"
			],
			"frameId": null,
			"roundness": null,
			"seed": 969758125,
			"version": 2,
			"versionNonce": 217457632,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Shared logic and templates with\nno business concepts: Star\nRating, Option Picker, Remote\nData with loading and error views",
			"originalText": "Shared logic and templates with\nno business concepts: Star\nRating, Option Picker, Remote\nData with loading and error views",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b00",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "reusable",
			"type": "rectangle",
			"x": -500,
			"y": 680,
			"width": 280,
			"height": 140,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"tw4dtnirlsjpb169"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1610818952,
			"version": 2,
			"versionNonce": 2144766496,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "kq731juh8p6biuyh",
					"type": "arrow"
				},
				{
					"id": "0uf66rqq7wgl6p3i",
					"type": "arrow"
				},
				{
					"id": "hfzprxk0vorie224",
					"type": "arrow"
				},
				{
					"id": "s7zhtuprf8z9cloj",
					"type": "arrow"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b01",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "ePGu3AYw",
			"type": "text",
			"x": -402.2509765625,
			"y": 690,
			"width": 84.501953125,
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
				"tw4dtnirlsjpb169"
			],
			"frameId": null,
			"roundness": null,
			"seed": 389102670,
			"version": 2,
			"versionNonce": 1984341984,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Reusable",
			"originalText": "Reusable",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b02",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "7AqLiSsw",
			"type": "text",
			"x": -416.4169921875,
			"y": 717,
			"width": 112.833984375,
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
				"tw4dtnirlsjpb169"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1944414946,
			"version": 2,
			"versionNonce": 1958757920,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "[Container: React]",
			"originalText": "[Container: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b03",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "ZqUNlTcy",
			"type": "text",
			"x": -447.14794921875,
			"y": 742,
			"width": 174.2958984375,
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
				"tw4dtnirlsjpb169"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1876947405,
			"version": 2,
			"versionNonce": 1793502176,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Atomic UI elements used by\ncomponents of pages",
			"originalText": "Atomic UI elements used by\ncomponents of pages",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b04",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "urlcfg",
			"type": "rectangle",
			"x": 2240,
			"y": 1770,
			"width": 260,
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
				"zdw09b9qjuq0sjk0"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1036514597,
			"version": 2,
			"versionNonce": 487752224,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "9bx3jlihplt9nlhj",
					"type": "arrow"
				},
				{
					"id": "0wwyqywifbljpkgz",
					"type": "arrow"
				},
				{
					"id": "66n2y2dqmyyzq3os",
					"type": "arrow"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b05",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "LcYPwuSw",
			"type": "text",
			"x": 2318.310546875,
			"y": 1780,
			"width": 103.37890625,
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
				"zdw09b9qjuq0sjk0"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1786570876,
			"version": 2,
			"versionNonce": 1424371680,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "URL Config",
			"originalText": "URL Config",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b06",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "Pv1aiExm",
			"type": "text",
			"x": 2313.5830078125,
			"y": 1807,
			"width": 112.833984375,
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
				"zdw09b9qjuq0sjk0"
			],
			"frameId": null,
			"roundness": null,
			"seed": 161801744,
			"version": 2,
			"versionNonce": 2008890912,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "[Container: React]",
			"originalText": "[Container: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b07",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "ZRo4RE0S",
			"type": "text",
			"x": 2269.21435546875,
			"y": 1832,
			"width": 201.5712890625,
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
				"zdw09b9qjuq0sjk0"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1460653094,
			"version": 2,
			"versionNonce": 1549087712,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Global Configuration of Backend\nURL",
			"originalText": "Global Configuration of Backend\nURL",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b08",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "http",
			"type": "rectangle",
			"x": 200,
			"y": 1770,
			"width": 1300,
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
				"3jk2171i60pq3rzb"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1845871499,
			"version": 2,
			"versionNonce": 632322592,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "qogclzwmh0hpxfxp",
					"type": "arrow"
				},
				{
					"id": "b1g2kx9nvuogsfst",
					"type": "arrow"
				},
				{
					"id": "v5t5u7v8k5dzejeu",
					"type": "arrow"
				},
				{
					"id": "3uac647ex3wf4nru",
					"type": "arrow"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b09",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "6HFwrpv9",
			"type": "text",
			"x": 817.216796875,
			"y": 1780,
			"width": 65.56640625,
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
				"3jk2171i60pq3rzb"
			],
			"frameId": null,
			"roundness": null,
			"seed": 746860024,
			"version": 2,
			"versionNonce": 658749408,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "HttpUtil",
			"originalText": "HttpUtil",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0A",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "6u1UCJ5L",
			"type": "text",
			"x": 794.751953125,
			"y": 1807,
			"width": 110.49609375,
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
				"3jk2171i60pq3rzb"
			],
			"frameId": null,
			"roundness": null,
			"seed": 666651693,
			"version": 2,
			"versionNonce": 702297632,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "[Container: Axios]",
			"originalText": "[Container: Axios]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0B",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "RmLGxStO",
			"type": "text",
			"x": 392.0537109375,
			"y": 1832,
			"width": 915.892578125,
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
				"3jk2171i60pq3rzb"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1415537412,
			"version": 2,
			"versionNonce": 432126944,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Send REST requests and store responses from the backend; turns HTTP errors into one error shape; the browser adds the HttpOnly session cookie",
			"originalText": "Send REST requests and store responses from the backend; turns HTTP errors into one error shape; the browser adds the HttpOnly session cookie",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0C",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "security",
			"type": "rectangle",
			"x": 2240,
			"y": 1150,
			"width": 280,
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
				"u0tcw8uimc0ke5sk"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1290768856,
			"version": 2,
			"versionNonce": 691040800,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "vu5w64pma5f8lavo",
					"type": "arrow"
				},
				{
					"id": "hmrjiijaojnab5a2",
					"type": "arrow"
				},
				{
					"id": "6o342fl1ex2l9a5n",
					"type": "arrow"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b0D",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "avKoH1Yi",
			"type": "text",
			"x": 2343.876953125,
			"y": 1160,
			"width": 72.24609375,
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
				"u0tcw8uimc0ke5sk"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1894163316,
			"version": 2,
			"versionNonce": 366952416,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Security",
			"originalText": "Security",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0E",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "G9363FtR",
			"type": "text",
			"x": 2323.5830078125,
			"y": 1187,
			"width": 112.833984375,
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
				"u0tcw8uimc0ke5sk"
			],
			"frameId": null,
			"roundness": null,
			"seed": 146053282,
			"version": 2,
			"versionNonce": 714944032,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "[Container: React]",
			"originalText": "[Container: React]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0F",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "f7xkVCQZ",
			"type": "text",
			"x": 2281.1591796875,
			"y": 1212,
			"width": 197.681640625,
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
				"u0tcw8uimc0ke5sk"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1271986833,
			"version": 2,
			"versionNonce": 1001145312,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Tells whether a customer is\nsigned in and guards the review\nform and My Reviews pages",
			"originalText": "Tells whether a customer is\nsigned in and guards the review\nform and My Reviews pages",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0G",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "session",
			"type": "rectangle",
			"x": 2240,
			"y": 1960,
			"width": 280,
			"height": 140,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"fulhnaiinnma08df"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1783563887,
			"version": 2,
			"versionNonce": 1460824608,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "mysw7e7nafre6nxc",
					"type": "arrow"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b0H",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "4SH0wQem",
			"type": "text",
			"x": 2306.62109375,
			"y": 1970,
			"width": 146.7578125,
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
				"fulhnaiinnma08df"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2058214020,
			"version": 2,
			"versionNonce": 691587040,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Session Storage",
			"originalText": "Session Storage",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0I",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "spBYNcb3",
			"type": "text",
			"x": 2290.50390625,
			"y": 1997,
			"width": 178.9921875,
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
				"fulhnaiinnma08df"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1751427844,
			"version": 2,
			"versionNonce": 964699680,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "[Container: Session Storage]",
			"originalText": "[Container: Session Storage]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0J",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "eDyakHAz",
			"type": "text",
			"x": 2280.38671875,
			"y": 2022,
			"width": 199.2265625,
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
				"fulhnaiinnma08df"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1582437799,
			"version": 2,
			"versionNonce": 982830048,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Keeps the signed-in customer's\nid, role and display name for the\ntab; holds no token",
			"originalText": "Keeps the signed-in customer's\nid, role and display name for the\ntab; holds no token",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0K",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "state",
			"type": "rectangle",
			"x": 2240,
			"y": 1360,
			"width": 280,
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
				"3mnptj53rhzim7mk"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 131974327,
			"version": 2,
			"versionNonce": 2127979040,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "hmrjiijaojnab5a2",
					"type": "arrow"
				},
				{
					"id": "mysw7e7nafre6nxc",
					"type": "arrow"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b0L",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "Jrcy2SDo",
			"type": "text",
			"x": 2295.5029296875,
			"y": 1370,
			"width": 168.994140625,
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
				"3mnptj53rhzim7mk"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1689811881,
			"version": 2,
			"versionNonce": 1238388704,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "State Management",
			"originalText": "State Management",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0M",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "YHfBfRfp",
			"type": "text",
			"x": 2321.634765625,
			"y": 1397,
			"width": 116.73046875,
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
				"3mnptj53rhzim7mk"
			],
			"frameId": null,
			"roundness": null,
			"seed": 743788617,
			"version": 2,
			"versionNonce": 906305056,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "[Container: Redux]",
			"originalText": "[Container: Redux]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0N",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "cEkdxUpg",
			"type": "text",
			"x": 2284.283203125,
			"y": 1422,
			"width": 191.43359375,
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
				"3mnptj53rhzim7mk"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1367921544,
			"version": 2,
			"versionNonce": 1861964768,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Holds the signed-in session for\nthe whole frontend; holds no\nreview data",
			"originalText": "Holds the signed-in session for\nthe whole frontend; holds no\nreview data",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0O",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "odH7VBDF",
			"type": "text",
			"x": -548,
			"y": 2160,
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
			"seed": 1318375596,
			"version": 2,
			"versionNonce": 268196384,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Frontend\n[Software System]",
			"originalText": "Frontend\n[Software System]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0P",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "backend",
			"type": "rectangle",
			"x": 700,
			"y": 2300,
			"width": 300,
			"height": 120,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#1168bd",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"g5y7u5pt5314s4si"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1357017062,
			"version": 2,
			"versionNonce": 1076221920,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "3uac647ex3wf4nru",
					"type": "arrow"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b0Q",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "YgtAFr91",
			"type": "text",
			"x": 811.083984375,
			"y": 2310,
			"width": 77.83203125,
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
				"g5y7u5pt5314s4si"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1455698024,
			"version": 2,
			"versionNonce": 531371552,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Backend",
			"originalText": "Backend",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0R",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "7CjsLrWq",
			"type": "text",
			"x": 793.20361328125,
			"y": 2337,
			"width": 113.5927734375,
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
				"g5y7u5pt5314s4si"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1445240669,
			"version": 2,
			"versionNonce": 291494880,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "[Software System]",
			"originalText": "[Software System]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0S",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "az5qN5Ih",
			"type": "text",
			"x": 731.73486328125,
			"y": 2362,
			"width": 236.5302734375,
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
				"g5y7u5pt5314s4si"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1901483798,
			"version": 2,
			"versionNonce": 436490784,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Customer Portal microservices behind\nthe API Gateway",
			"originalText": "Customer Portal microservices behind\nthe API Gateway",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0T",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "8m1kgmtypyoee08j",
			"type": "arrow",
			"x": 650,
			"y": 270,
			"width": 0,
			"height": 270,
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
			"seed": 1100238132,
			"version": 2,
			"versionNonce": 884563936,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "82JMn7mk",
					"type": "text"
				}
			],
			"updated": 1795668460907,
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
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "page",
				"fixedPoint": [
					0.3618400730116819,
					0.6381599269883184
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "plist",
				"fixedPoint": [
					0.3778370711403183,
					0.3778370711403183
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b0U",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "82JMn7mk",
			"type": "text",
			"x": 599.421875,
			"y": 388.75,
			"width": 101.15625,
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
			"seed": 918067663,
			"version": 2,
			"versionNonce": 368381472,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Renders Provider\nReview List",
			"originalText": "Renders Provider Review List",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "8m1kgmtypyoee08j",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0V",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "yc5qw4dtlrjs9mpi",
			"type": "arrow",
			"x": 1070,
			"y": 270,
			"width": 0,
			"height": 270,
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
			"seed": 653012500,
			"version": 2,
			"versionNonce": 977429472,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "pVSqBkPK",
					"type": "text"
				}
			],
			"updated": 1795668460907,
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
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "page",
				"fixedPoint": [
					0.6381558624625379,
					0.6381558624625383
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "mylist",
				"fixedPoint": [
					0.6220293408201568,
					0.37797065917984407
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b0W",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "pVSqBkPK",
			"type": "text",
			"x": 999.9218750000001,
			"y": 396.875,
			"width": 140.15625,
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
			"seed": 418474019,
			"version": 2,
			"versionNonce": 1282296352,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Renders My Review List",
			"originalText": "Renders My Review List",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "yc5qw4dtlrjs9mpi",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0X",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "w7kf6wo6fjwhcz48",
			"type": "arrow",
			"x": 1490,
			"y": 270,
			"width": 0,
			"height": 270,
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
			"seed": 1718076513,
			"version": 2,
			"versionNonce": 806021088,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "XKWQKSw0",
					"type": "text"
				}
			],
			"updated": 1795668460907,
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
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "page",
				"fixedPoint": [
					0.9144732038547816,
					0.9144732038547819
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "form",
				"fixedPoint": [
					0.7460678248450396,
					0.2539321751549612
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b0Y",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "XKWQKSw0",
			"type": "text",
			"x": 1425.3427734375,
			"y": 380.625,
			"width": 129.314453125,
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
			"seed": 1152765147,
			"version": 2,
			"versionNonce": 1482688032,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Renders Review Form\nfor a provider\nor a review to edit",
			"originalText": "Renders Review Form for a provider\nor a review to edit",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "w7kf6wo6fjwhcz48",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0Z",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "tk4h8ybx1a090z6h",
			"type": "arrow",
			"x": 600,
			"y": 670,
			"width": 0,
			"height": 210,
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
			"seed": 1310127565,
			"version": 2,
			"versionNonce": 1646455776,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "vhlLve45",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					165
				],
				[
					0,
					210
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "plist",
				"fixedPoint": [
					0.30769230769230815,
					0.6923076923076923
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "useprov",
				"fixedPoint": [
					0.7692307692307697,
					0.23076923076923253
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b0a",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "vhlLve45",
			"type": "text",
			"x": 532.070556640625,
			"y": 818.75,
			"width": 135.85888671875,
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
			"seed": 1091460003,
			"version": 2,
			"versionNonce": 1991918112,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Loads the statistics and\nreviews",
			"originalText": "Loads the statistics and reviews",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "tk4h8ybx1a090z6h",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0b",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "ojm1rr1bwexml4q6",
			"type": "arrow",
			"x": 1070,
			"y": 670,
			"width": 0,
			"height": 210,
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
			"seed": 992593081,
			"version": 2,
			"versionNonce": 446328800,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "JqaSA5ZC",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					165
				],
				[
					0,
					210
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "mylist",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "usemy",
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
			"index": "b0c",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "JqaSA5ZC",
			"type": "text",
			"x": 1021.951416015625,
			"y": 826.875,
			"width": 96.09716796875,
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
			"seed": 1634177848,
			"version": 2,
			"versionNonce": 1181548064,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Deletes a review",
			"originalText": "Deletes a review",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "ojm1rr1bwexml4q6",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0d",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "ze7hg3bjcz5vj89v",
			"type": "arrow",
			"x": 530,
			"y": 1010,
			"width": 0,
			"height": 170,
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
			"seed": 733197889,
			"version": 2,
			"versionNonce": 1635873760,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "hYe3QVZl",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					140
				],
				[
					0,
					170
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "useprov",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "provapi",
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
			"index": "b0e",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "hYe3QVZl",
			"type": "text",
			"x": 468.58959960937506,
			"y": 1133.75,
			"width": 122.82080078125,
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
			"seed": 307030876,
			"version": 2,
			"versionNonce": 141048352,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Gets the provider's\nstatistics and reviews",
			"originalText": "Gets the provider's\nstatistics and reviews",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "ze7hg3bjcz5vj89v",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0f",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "xqqsuufb7pqz0sn6",
			"type": "arrow",
			"x": 1070,
			"y": 1010,
			"width": 0,
			"height": 170,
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
			"seed": 2040900253,
			"version": 2,
			"versionNonce": 1021835232,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "JaAb04hp",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					140
				],
				[
					0,
					170
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "usemy",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "myapi",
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
			"index": "b0g",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "JaAb04hp",
			"type": "text",
			"x": 1010.37646484375,
			"y": 1133.75,
			"width": 119.2470703125,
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
			"seed": 748465918,
			"version": 2,
			"versionNonce": 1604056608,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Lists and deletes the\ncustomer's reviews",
			"originalText": "Lists and deletes the\ncustomer's reviews",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "xqqsuufb7pqz0sn6",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0h",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "kq731juh8p6biuyh",
			"type": "arrow",
			"x": 70,
			"y": 670,
			"width": 290,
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
			"seed": 430060398,
			"version": 2,
			"versionNonce": 1893596128,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "GaAppawz",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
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
					-210,
					35
				],
				[
					-270,
					35
				],
				[
					-290,
					35
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "stats",
				"fixedPoint": [
					0.11538461538461534,
					0.8846153846153846
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "reusable",
				"fixedPoint": [
					0.8214285714285714,
					0.17857142857142858
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b0i",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "GaAppawz",
			"type": "text",
			"x": -212.245849609375,
			"y": 696.875,
			"width": 144.49169921875,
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
			"seed": 79490492,
			"version": 2,
			"versionNonce": 284701216,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Uses atomic UI elements",
			"originalText": "Uses atomic UI elements",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "kq731juh8p6biuyh",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0j",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "0uf66rqq7wgl6p3i",
			"type": "arrow",
			"x": 540,
			"y": 670,
			"width": 760,
			"height": 60,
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
			"seed": 1843882197,
			"version": 2,
			"versionNonce": 1064533984,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "xp05X9Cu",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					60
				],
				[
					-680,
					60
				],
				[
					-740,
					60
				],
				[
					-760,
					60
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "plist",
				"fixedPoint": [
					0.07692307692307736,
					0.9230769230769231
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "reusable",
				"fixedPoint": [
					0.6428571428571429,
					0.35714285714285715
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b0k",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "xp05X9Cu",
			"type": "text",
			"x": -212.245849609375,
			"y": 721.875,
			"width": 144.49169921875,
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
			"seed": 178947901,
			"version": 2,
			"versionNonce": 1131212320,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Uses atomic UI elements",
			"originalText": "Uses atomic UI elements",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "0uf66rqq7wgl6p3i",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0l",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "hfzprxk0vorie224",
			"type": "arrow",
			"x": 960,
			"y": 670,
			"width": 1180,
			"height": 85,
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
			"seed": 635256553,
			"version": 2,
			"versionNonce": 683181024,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "CtuwBoAZ",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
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
					-1100,
					85
				],
				[
					-1160,
					85
				],
				[
					-1180,
					85
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "mylist",
				"fixedPoint": [
					0.07692307692307648,
					0.9230769230769239
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "reusable",
				"fixedPoint": [
					0.5357142857142859,
					0.5357142857142857
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b0m",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "CtuwBoAZ",
			"type": "text",
			"x": -212.245849609375,
			"y": 746.875,
			"width": 144.49169921875,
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
			"seed": 1856170584,
			"version": 2,
			"versionNonce": 1072310816,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Uses atomic UI elements",
			"originalText": "Uses atomic UI elements",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "hfzprxk0vorie224",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0n",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "s7zhtuprf8z9cloj",
			"type": "arrow",
			"x": 1380,
			"y": 670,
			"width": 1600,
			"height": 110,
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
			"seed": 619460828,
			"version": 2,
			"versionNonce": 717031392,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "k2VmESyt",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					110
				],
				[
					-1520,
					110
				],
				[
					-1580,
					110
				],
				[
					-1600,
					110
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "form",
				"fixedPoint": [
					0.07692307692307693,
					0.9230769230769231
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "reusable",
				"fixedPoint": [
					0.7142857142857135,
					0.7142857142857135
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b0o",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "k2VmESyt",
			"type": "text",
			"x": -212.245849609375,
			"y": 771.875,
			"width": 144.49169921875,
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
			"seed": 1155485268,
			"version": 2,
			"versionNonce": 828368416,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Uses atomic UI elements",
			"originalText": "Uses atomic UI elements",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "s7zhtuprf8z9cloj",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0p",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "pv6c4xh4xqeohrok",
			"type": "arrow",
			"x": 1620,
			"y": 605,
			"width": 620,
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
			"seed": 1852074913,
			"version": 2,
			"versionNonce": 26282976,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "VHNqWRPH",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					420,
					0
				],
				[
					500,
					0
				],
				[
					570,
					0
				],
				[
					620,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "form",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "headless",
				"fixedPoint": [
					0.1547619047619053,
					0.15476190476190477
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b0q",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "VHNqWRPH",
			"type": "text",
			"x": 2062.550537109375,
			"y": 588.75,
			"width": 114.89892578125,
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
			"seed": 1018676650,
			"version": 2,
			"versionNonce": 1690182176,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Passes the star and\noption templates",
			"originalText": "Passes the star and\noption templates",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "pv6c4xh4xqeohrok",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0r",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "5afzkvkmmphfubxb",
			"type": "arrow",
			"x": 1180,
			"y": 1010,
			"width": 1110,
			"height": 80,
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
			"seed": 1048812086,
			"version": 2,
			"versionNonce": 1732546528,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "h4DJ0OYx",
					"type": "text"
				}
			],
			"updated": 1795668460907,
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
					960,
					30
				],
				[
					1110,
					30
				],
				[
					1110,
					-50
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "usemy",
				"fixedPoint": [
					0.9230769230769239,
					0.9230769230769239
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "headless",
				"fixedPoint": [
					0.17857142857142858,
					0.8214285714285706
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b0s",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "h4DJ0OYx",
			"type": "text",
			"x": 2074.965087890625,
			"y": 1031.875,
			"width": 130.06982421875,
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
			"seed": 179947452,
			"version": 2,
			"versionNonce": 150265376,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Passes fetch functions",
			"originalText": "Passes fetch functions",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "5afzkvkmmphfubxb",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0t",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "btcio776gactsjnj",
			"type": "arrow",
			"x": 640,
			"y": 1010,
			"width": 1750,
			"height": 102,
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
			"seed": 1378536323,
			"version": 2,
			"versionNonce": 1407685600,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "DzVmChte",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					52
				],
				[
					1500,
					52
				],
				[
					1750,
					52
				],
				[
					1750,
					-50
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "useprov",
				"fixedPoint": [
					0.9230769230769235,
					0.9230769230769231
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "headless",
				"fixedPoint": [
					0.5357142857142857,
					0.535714285714286
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b0u",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "DzVmChte",
			"type": "text",
			"x": 2074.965087890625,
			"y": 1053.875,
			"width": 130.06982421875,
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
			"seed": 893918869,
			"version": 2,
			"versionNonce": 1861491232,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Passes fetch functions",
			"originalText": "Passes fetch functions",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "btcio776gactsjnj",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0v",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "qogclzwmh0hpxfxp",
			"type": "arrow",
			"x": 480,
			"y": 1310,
			"width": 0,
			"height": 460,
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
			"seed": 2134211335,
			"version": 2,
			"versionNonce": 1032460256,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "vs2cZLqT",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					415
				],
				[
					0,
					460
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "provapi",
				"fixedPoint": [
					0.30769230769230793,
					0.6923076923076923
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "http",
				"fixedPoint": [
					0.21538461538461529,
					0.2153846153846151
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b0w",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "vs2cZLqT",
			"type": "text",
			"x": 415.69189453124994,
			"y": 1716.875,
			"width": 128.6162109375,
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
			"seed": 1117954132,
			"version": 2,
			"versionNonce": 1235998240,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Sends REST requests",
			"originalText": "Sends REST requests",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "qogclzwmh0hpxfxp",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0x",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "b1g2kx9nvuogsfst",
			"type": "arrow",
			"x": 1020,
			"y": 1310,
			"width": 0,
			"height": 460,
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
			"seed": 1561126374,
			"version": 2,
			"versionNonce": 1480334304,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "IwUnBQvL",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					415
				],
				[
					0,
					460
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "myapi",
				"fixedPoint": [
					0.30769230769230815,
					0.6923076923076923
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "http",
				"fixedPoint": [
					0.6307692307692307,
					0.3692307692307679
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b0y",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "IwUnBQvL",
			"type": "text",
			"x": 955.6918945312501,
			"y": 1716.875,
			"width": 128.6162109375,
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
			"seed": 1090831254,
			"version": 2,
			"versionNonce": 1846284832,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Sends REST requests",
			"originalText": "Sends REST requests",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "b1g2kx9nvuogsfst",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0z",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "v5t5u7v8k5dzejeu",
			"type": "arrow",
			"x": 1440,
			"y": 1310,
			"width": 0,
			"height": 460,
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
			"seed": 2100372634,
			"version": 2,
			"versionNonce": 1443733472,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "OTbnwVTU",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					415
				],
				[
					0,
					460
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "subapi",
				"fixedPoint": [
					0.3076923076923077,
					0.6923076923076905
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "http",
				"fixedPoint": [
					0.9538461538461537,
					0.046153846153847176
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b10",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "OTbnwVTU",
			"type": "text",
			"x": 1375.69189453125,
			"y": 1716.875,
			"width": 128.6162109375,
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
			"seed": 355143255,
			"version": 2,
			"versionNonce": 319082016,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Sends REST requests",
			"originalText": "Sends REST requests",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "v5t5u7v8k5dzejeu",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b11",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "9bx3jlihplt9nlhj",
			"type": "arrow",
			"x": 580,
			"y": 1310,
			"width": 1690,
			"height": 460,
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
			"seed": 268291634,
			"version": 2,
			"versionNonce": 655270880,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "NMIBW5aV",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					360
				],
				[
					1690,
					360
				],
				[
					1690,
					460
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "provapi",
				"fixedPoint": [
					0.6923076923076927,
					0.6923076923076923
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "urlcfg",
				"fixedPoint": [
					0.11538461538461714,
					0.1153846153846151
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b12",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "NMIBW5aV",
			"type": "text",
			"x": 1365.02099609375,
			"y": 1661.875,
			"width": 119.9580078125,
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
			"seed": 867273804,
			"version": 2,
			"versionNonce": 293997088,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Reads backend URL",
			"originalText": "Reads backend URL",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "9bx3jlihplt9nlhj",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b13",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "0wwyqywifbljpkgz",
			"type": "arrow",
			"x": 1120,
			"y": 1310,
			"width": 1220,
			"height": 460,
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
			"seed": 582414467,
			"version": 2,
			"versionNonce": 961488864,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "wWOvqgYS",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					310
				],
				[
					1220,
					310
				],
				[
					1220,
					460
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "myapi",
				"fixedPoint": [
					0.6923076923076932,
					0.6923076923076923
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "urlcfg",
				"fixedPoint": [
					0.38461538461538464,
					0.384615384615383
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b14",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "wWOvqgYS",
			"type": "text",
			"x": 1670.02099609375,
			"y": 1611.875,
			"width": 119.9580078125,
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
			"seed": 442640984,
			"version": 2,
			"versionNonce": 612353568,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Reads backend URL",
			"originalText": "Reads backend URL",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "0wwyqywifbljpkgz",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b15",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "66n2y2dqmyyzq3os",
			"type": "arrow",
			"x": 1540,
			"y": 1310,
			"width": 870,
			"height": 460,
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
			"seed": 404963652,
			"version": 2,
			"versionNonce": 954149856,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "hAexTj2c",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					260
				],
				[
					870,
					260
				],
				[
					870,
					460
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "subapi",
				"fixedPoint": [
					0.6923076923076923,
					0.6923076923076923
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "urlcfg",
				"fixedPoint": [
					0.6538461538461539,
					0.34615384615384526
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b16",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "hAexTj2c",
			"type": "text",
			"x": 1915.02099609375,
			"y": 1561.875,
			"width": 119.9580078125,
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
			"seed": 884431369,
			"version": 2,
			"versionNonce": 685900320,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Reads backend URL",
			"originalText": "Reads backend URL",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "66n2y2dqmyyzq3os",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b17",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "3uac647ex3wf4nru",
			"type": "arrow",
			"x": 970,
			"y": 1890,
			"width": 0,
			"height": 410,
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
			"seed": 577582820,
			"version": 2,
			"versionNonce": 1338945504,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "BX7BhFwv",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					360
				],
				[
					0,
					410
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "http",
				"fixedPoint": [
					0.5923076923076924,
					0.5923076923076962
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "backend",
				"fixedPoint": [
					0.9,
					0.09999999999999622
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b18",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "BX7BhFwv",
			"type": "text",
			"x": 911.490478515625,
			"y": 2225.625,
			"width": 117.01904296875,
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
			"seed": 1029312287,
			"version": 2,
			"versionNonce": 1570553376,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Make API Calls\n[REST over HTTPS,\nJSON]",
			"originalText": "Make API Calls\n[REST over HTTPS, JSON]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "3uac647ex3wf4nru",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b19",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "vu5w64pma5f8lavo",
			"type": "arrow",
			"x": 1150,
			"y": 1010,
			"width": 1140,
			"height": 140,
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
			"seed": 1024941657,
			"version": 2,
			"versionNonce": 1714271200,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "B9kEjhNy",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					118
				],
				[
					990,
					118
				],
				[
					1140,
					118
				],
				[
					1140,
					140
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "usemy",
				"fixedPoint": [
					0.8076923076923086,
					0.8076923076923086
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "security",
				"fixedPoint": [
					0.17857142857142858,
					0.17857142857142907
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b1A",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "B9kEjhNy",
			"type": "text",
			"x": 2078.945068359375,
			"y": 1111.75,
			"width": 122.10986328125,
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
			"seed": 907755018,
			"version": 2,
			"versionNonce": 597686816,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Checks that the\ncustomer is signed in",
			"originalText": "Checks that the\ncustomer is signed in",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "vu5w64pma5f8lavo",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1B",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "ee3jxp6irtkhyh3h",
			"type": "arrow",
			"x": 520,
			"y": 605,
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
			"seed": 595791422,
			"version": 2,
			"versionNonce": 1644967904,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "a1SnHQJn",
					"type": "text"
				}
			],
			"updated": 1795668460907,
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
				"mode": "orbit",
				"elementId": "plist",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "stats",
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
			"index": "b1C",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "a1SnHQJn",
			"type": "text",
			"x": 337.38281250000006,
			"y": 572.5,
			"width": 145.234375,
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
			"seed": 819382096,
			"version": 2,
			"versionNonce": 1037809184,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Includes Rating Statistics\nand\npasses the provider's\nstatistics",
			"originalText": "Includes Rating Statistics and\npasses the provider's statistics",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "ee3jxp6irtkhyh3h",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1D",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "hmrjiijaojnab5a2",
			"type": "arrow",
			"x": 2380,
			"y": 1280,
			"width": 0,
			"height": 80,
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
			"seed": 4327968,
			"version": 2,
			"versionNonce": 1736063968,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "ZqjpzoNp",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					40
				],
				[
					0,
					80
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "security",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "state",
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
			"index": "b1E",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "ZqjpzoNp",
			"type": "text",
			"x": 2322.185546875,
			"y": 1303.75,
			"width": 115.62890625,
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
			"seed": 2094535869,
			"version": 2,
			"versionNonce": 289403424,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Reads the signed-in\nsession",
			"originalText": "Reads the signed-in session",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "hmrjiijaojnab5a2",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1F",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "mysw7e7nafre6nxc",
			"type": "arrow",
			"x": 2520,
			"y": 1425,
			"width": 30,
			"height": 605,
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
			"seed": 697398479,
			"version": 2,
			"versionNonce": 411549664,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "3u6P3wHi",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					30,
					0
				],
				[
					30,
					605
				],
				[
					0,
					605
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "state",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "session",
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
			"index": "b1G",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "3u6P3wHi",
			"type": "text",
			"x": 2487.859619140625,
			"y": 1711.25,
			"width": 124.28076171875,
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
			"seed": 1297792125,
			"version": 2,
			"versionNonce": 1690086944,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Persists the signed-in\nsession",
			"originalText": "Persists the signed-in session",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "mysw7e7nafre6nxc",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1H",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "4q36auzl839nadnr",
			"type": "arrow",
			"x": 1440,
			"y": 670,
			"width": 0,
			"height": 210,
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
			"seed": 732488567,
			"version": 2,
			"versionNonce": 1430569952,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "tSOYmu28",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					165
				],
				[
					0,
					210
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "form",
				"fixedPoint": [
					0.3076923076923077,
					0.6923076923076932
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "useelig",
				"fixedPoint": [
					0.3076923076923077,
					0.3076923076923077
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b1I",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "tSOYmu28",
			"type": "text",
			"x": 1376.77734375,
			"y": 818.75,
			"width": 126.4453125,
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
			"seed": 1649954573,
			"version": 2,
			"versionNonce": 557967904,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Asks whether to show\nthe form",
			"originalText": "Asks whether to show the form",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "4q36auzl839nadnr",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1J",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "qfd3c3ytnxm53y2a",
			"type": "arrow",
			"x": 1580,
			"y": 670,
			"width": 230,
			"height": 210,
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
			"seed": 1861038502,
			"version": 2,
			"versionNonce": 2076264416,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "Qe3Jz1si",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					130
				],
				[
					230,
					130
				],
				[
					230,
					210
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "form",
				"fixedPoint": [
					0.846153846153847,
					0.8461538461538461
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "useform",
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
			"index": "b1K",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "Qe3Jz1si",
			"type": "text",
			"x": 1640.089599609375,
			"y": 791.875,
			"width": 109.82080078125,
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
			"seed": 1265029540,
			"version": 2,
			"versionNonce": 297772576,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Submits the review",
			"originalText": "Submits the review",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "qfd3c3ytnxm53y2a",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1L",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "83pijhqb2la89v5x",
			"type": "arrow",
			"x": 1440,
			"y": 1010,
			"width": 0,
			"height": 170,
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
			"seed": 551722198,
			"version": 2,
			"versionNonce": 671960032,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "023MR8gN",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					140
				],
				[
					0,
					170
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "useelig",
				"fixedPoint": [
					0.3076923076923077,
					0.6923076923076914
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "subapi",
				"fixedPoint": [
					0.3076923076923077,
					0.3076923076923077
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b1M",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "023MR8gN",
			"type": "text",
			"x": 1391.95458984375,
			"y": 1141.875,
			"width": 96.0908203125,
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
			"seed": 461061087,
			"version": 2,
			"versionNonce": 589685280,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Checks eligibility",
			"originalText": "Checks eligibility",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "83pijhqb2la89v5x",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1N",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "2scmw0korfi7p0e9",
			"type": "arrow",
			"x": 1760,
			"y": 1010,
			"width": 180,
			"height": 170,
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
			"seed": 939290910,
			"version": 2,
			"versionNonce": 1949880288,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "25CJXQiz",
					"type": "text"
				}
			],
			"updated": 1795668460907,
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
					-180,
					150
				],
				[
					-180,
					170
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "useform",
				"fixedPoint": [
					0.3076923076923077,
					0.6923076923076941
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "subapi",
				"fixedPoint": [
					0.8461538461538461,
					0.15384615384615385
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b1O",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "25CJXQiz",
			"type": "text",
			"x": 1611.830078125,
			"y": 1143.75,
			"width": 116.33984375,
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
			"seed": 2136655507,
			"version": 2,
			"versionNonce": 610573856,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Gets preset options,\nsaves the review",
			"originalText": "Gets preset options, saves the review",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "2scmw0korfi7p0e9",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1P",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "t70wr3ahsbxsvcbh",
			"type": "arrow",
			"x": 1940,
			"y": 945,
			"width": 300,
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
			"seed": 288344092,
			"version": 2,
			"versionNonce": 945017824,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "tBOfsD2G",
					"type": "text"
				}
			],
			"updated": 1795668460907,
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
				],
				[
					150,
					0
				],
				[
					220,
					0
				],
				[
					300,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "useform",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "headless",
				"fixedPoint": [
					0.03571428571428571,
					0.9642857142857143
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b1Q",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "tBOfsD2G",
			"type": "text",
			"x": 2024.965087890625,
			"y": 936.875,
			"width": 130.06982421875,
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
			"seed": 2125237476,
			"version": 2,
			"versionNonce": 107731488,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Passes fetch functions",
			"originalText": "Passes fetch functions",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "t70wr3ahsbxsvcbh",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1R",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "nri0apjogztp545b",
			"type": "arrow",
			"x": 1580,
			"y": 1010,
			"width": 900,
			"height": 125,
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
			"seed": 174787825,
			"version": 2,
			"versionNonce": 1248745440,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "ihvLUZmd",
					"type": "text"
				}
			],
			"updated": 1795668460907,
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
					420,
					75
				],
				[
					900,
					75
				],
				[
					900,
					-50
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "useelig",
				"fixedPoint": [
					0.8461538461538461,
					0.8461538461538461
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "headless",
				"fixedPoint": [
					0.8571428571428571,
					0.8571428571428567
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b1S",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "ihvLUZmd",
			"type": "text",
			"x": 1934.965087890625,
			"y": 1076.875,
			"width": 130.06982421875,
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
			"seed": 1908150319,
			"version": 2,
			"versionNonce": 472618528,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Passes fetch functions",
			"originalText": "Passes fetch functions",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "nri0apjogztp545b",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1T",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "6o342fl1ex2l9a5n",
			"type": "arrow",
			"x": 1480,
			"y": 1010,
			"width": 960,
			"height": 140,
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
			"seed": 1931436845,
			"version": 2,
			"versionNonce": 1050172384,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "Nogy9BV7",
					"type": "text"
				}
			],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					95
				],
				[
					660,
					95
				],
				[
					960,
					95
				],
				[
					960,
					140
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "useelig",
				"fixedPoint": [
					0.46153846153846156,
					0.5384615384615384
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "security",
				"fixedPoint": [
					0.7142857142857143,
					0.2857142857142837
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b1U",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "Nogy9BV7",
			"type": "text",
			"x": 2031.9755859375,
			"y": 1096.875,
			"width": 216.048828125,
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
			"seed": 1024286159,
			"version": 2,
			"versionNonce": 1519637024,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Checks that the customer is signed in",
			"originalText": "Checks that the customer is signed in",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "6o342fl1ex2l9a5n",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1V",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "4hd3OR3T",
			"type": "text",
			"x": 60,
			"y": 40,
			"width": 675.404296875,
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
			"seed": 781044140,
			"version": 2,
			"versionNonce": 652337120,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Component Diagram: Review Components (Headless)",
			"originalText": "Component Diagram: Review Components (Headless)",
			"fontSize": 28,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1W",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "uu8NqSrv",
			"type": "text",
			"x": 2660,
			"y": 120,
			"width": 396.12890625,
			"height": 210,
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
			"seed": 1706036715,
			"version": 2,
			"versionNonce": 412388896,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"text": "Legend\nLight blue box: Component, a React function component or\ncustom hook inside Review Components.\nBlue box: neighbouring Container, shown without internals.\nDark blue box: Software System.\nSolid frame: boundary (Software System or Container). Dashed\nframe: group.\nEach group is one sub-feature with its own UI, hook and API\ncomponent.\nArrows without a protocol are in-process: React props\nbetween UI components and to Headless Components, function\ncalls elsewhere.",
			"originalText": "Legend\nLight blue box: Component, a React function component or\ncustom hook inside Review Components.\nBlue box: neighbouring Container, shown without internals.\nDark blue box: Software System.\nSolid frame: boundary (Software System or Container). Dashed\nframe: group.\nEach group is one sub-feature with its own UI, hook and API\ncomponent.\nArrows without a protocol are in-process: React props\nbetween UI components and to Headless Components, function\ncalls elsewhere.",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1X",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "neuqgsk48gq7t52n",
			"type": "rectangle",
			"x": 2645,
			"y": 105,
			"width": 496.00000000000006,
			"height": 240,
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
			"seed": 1372697786,
			"version": 2,
			"versionNonce": 1398465504,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795668460907,
			"link": null,
			"locked": false,
			"index": "b1Y",
			"created": null,
			"hasTextLink": false
		}
	],
	"appState": {
		"theme": "light",
		"viewBackgroundColor": "#ffffff",
		"currentItemStrokeColor": "#1e1e1e",
		"currentItemBackgroundColor": "transparent",
		"currentItemFillStyle": "solid",
		"currentItemStickynoteStrokeColor": "#1e1e1e",
		"currentItemStrokeWidthKey": "medium",
		"currentItemStrokeVariability": "constant",
		"currentItemStrokeStyle": "solid",
		"currentItemRoughness": 1,
		"currentItemOpacity": 100,
		"currentItemFontFamily": 5,
		"currentItemFontSize": 20,
		"currentItemTextAlign": "left",
		"currentItemStartArrowhead": null,
		"currentItemEndArrowhead": "arrow",
		"currentItemArrowType": "round",
		"currentItemFrameRole": null,
		"scrollX": 678.5756195248051,
		"scrollY": 22.632900169192467,
		"zoom": {
			"value": 0.313345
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