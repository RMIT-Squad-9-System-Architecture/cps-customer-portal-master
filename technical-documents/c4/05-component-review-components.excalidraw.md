---

excalidraw-plugin: parsed
tags: [excalidraw]

---
==⚠  Switch to EXCALIDRAW VIEW in the MORE OPTIONS menu of this document. ⚠== You can decompress Drawing data with the command palette: 'Decompress current Excalidraw file'. For more info check in plugin's readme or on discord.

# Excalidraw Data

## Text Elements
Page ^I0rxNss5

[Container: React] ^3aYrrXXK

Pages of the application: provider page, Bookings page (Not Reviewed), review form page and My Reviews page ^0YPgZjTE

Rating Statistics ^AYMYZGDT

[Component: React] ^a9Gk0ogA

Shows Overall and
subcategory averages,
rating counts and preset
option percentages ^1et00GbY

Provider Review List ^FecMUyFD

[Component: React] ^LgoeIOe1

Shows the provider's
reviews, newest first,
through the headless list ^x7AFsWRi

Review Card ^6XKy7UP6

[Component: React] ^L2IOfJKm

Item template: one public
review with its scores
and comment ^l2wg6sfh

useProviderReviews ^uNVhsFot

[Component: React] ^M0BWFFZP

Loads the statistics and
gives the loader of the
provider's reviews ^Rn3082PE

Provider Review API ^INRXQi0B

[Component: React] ^zO9xavCY

Calls the
rating-statistics and
provider reviews
endpoints ^IpqwlLc3

My Review List ^KUM3EcXg

[Component: React] ^AaD24sQj

Shows the customer's
reviews through the
headless list ^VpdUxzLV

My Review Card ^MgBoMVow

[Component: React] ^Cwbo9Zt5

Item template: one own
review with Edit and
Delete ^qym6KYQd

useMyReviews ^wwIgRoQU

[Component: React] ^gOBAAq18

Gives the loader of the
customer's reviews and
deletes a review ^BqMqdLr7

My Review API ^TxRKBOf4

[Component: React] ^fOPqB7Sg

Calls the my reviews and
delete endpoints ^ZmWXa6fj

Review Form ^1pAjKoiX

[Component: React] ^hWVSzh2t

Stars for Overall,
Service, Friendliness and
Room, preset options and
comment; creates or edits
a review ^s4X1na4l

useReviewEligibility ^owdQvQ6F

[Component: React] ^DvO8EjBY

Checks that the customer
is signed in and may
review this provider ^kiu2aWyP

useReviewForm ^FLWUkYII

[Component: React] ^ESVtnUHn

Holds and validates the
form, saves the review ^02LLRCcC

Review Submission API ^wKz5uKWV

[Component: React] ^KMn4iqBS

Calls the eligibility,
preset options, create
and edit endpoints ^vv7YNraU

Provider Reviews
[Component Group] ^YhXCW10J

My Reviews
[Component Group] ^6tQo6y32

Write Review
[Component Group] ^zSagkEPF

Review Module
[Component Group] ^P34DGtTN

Review Components
[Container] ^305pvR1E

Headless Components ^HtcJSF80

[Container: React] ^qikOCAF4

Shared logic and templates with
no business concepts: Headless
List, Star Rating, Option
Picker, Status View ^mjxA68nE

Reusable ^RXbWdvqq

[Container: React] ^eDz7kxWF

Atomic UI elements used
by components of pages ^Iyml43ap

Security ^VxlQQ5bY

[Container: React] ^e4jonyzE

Tells whether a customer is
signed in and guards the review
form and My Reviews pages ^ZQdHfqPX

State Management ^nb9FLHN0

[Container: Redux] ^Kzm07B9u

Holds the signed-in session for
the whole frontend; holds no
review data ^VrOzD3Ik

URL Config ^31iCbgam

[Container: React] ^HWIZFMxD

Global Configuration of Backend
URL ^2uQKY6m6

HttpUtil ^tLGmjzxG

[Container: Axios] ^B9L0aave

Send REST requests and store responses from the backend; turns HTTP errors into one error shape ^MuLkVq3j

Frontend
[Software System] ^f13Woney

Backend ^oigR9WRn

[Software System] ^vmqWuWK2

Customer Portal microservices behind
the API Gateway ^Wzt4G5Ik

Renders Provider Review List ^281xoKnz

Renders My Review List ^Xcpa5rpE

Renders Review Form for a provider,
a booking or a review to edit ^duJ3MlSQ

Passes the review loader and
the Review Card template ^fOeqb94w

Passes the my reviews loader and
the My Review Card template ^REqd5NM1

Passes the star and option templates,
options, filter keys, limits, loading state ^rBijMkxn

Includes and passes
the statistics ^m7mNOcvv

Uses as the
item template ^6ITkmO98

Uses as the
item template ^Ssy8GEc0

Uses atomic UI elements ^CNvRi9ei

Uses atomic UI elements ^vntlV32a

Uses atomic UI elements ^0IreEyn0

Uses atomic UI elements ^w34rodUD

Gets the statistics and
the review loader ^hSMgYw35

Gets the review loader,
deletes a review ^99wlmRge

Asks whether to
show the form ^b07sHQ4U

Submits the review ^1HTud9zc

Gets the provider's
statistics and reviews ^05s9OWCn

Lists and deletes the
customer's reviews ^5XEnAYvk

Checks eligibility ^TOz6e1az

Gets preset options,
saves the review ^zn4JGw6U

Checks that the
customer is signed in ^faWjbjqy

Checks that the
customer is signed in ^hoxjdWrG

Reads the signed-in session ^tpfNiYgY

Sends REST requests ^Bzn9gPPt

Sends REST requests ^6qXkewmI

Sends REST requests ^ZP88YKjv

Reads backend URL ^AAcjJSB0

Reads backend URL ^2tpUWrvW

Reads backend URL ^1WtPLS07

Make API Calls
[REST over HTTPS, JSON] ^oEUUjYPY

Component Diagram: Review Components (Headless) ^Pei7pQDu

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
calls elsewhere. ^r2qZk1in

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
			"x": -550,
			"y": 95,
			"width": 3360,
			"height": 2080,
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
			"seed": 1549364707,
			"version": 2,
			"versionNonce": 1371940832,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"index": "a0",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "b_rc",
			"type": "rectangle",
			"x": -70,
			"y": 595,
			"width": 2520,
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
			"seed": 529068684,
			"version": 2,
			"versionNonce": 855164448,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"index": "a1",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "g_mod",
			"type": "rectangle",
			"x": -40,
			"y": 640,
			"width": 2460,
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
			"seed": 200773486,
			"version": 2,
			"versionNonce": 712387552,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"index": "a2",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "g_write",
			"type": "rectangle",
			"x": 1760,
			"y": 670,
			"width": 630,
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
			"seed": 222237648,
			"version": 2,
			"versionNonce": 3867168,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"index": "a3",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "g_my",
			"type": "rectangle",
			"x": 1050,
			"y": 670,
			"width": 630,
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
			"seed": 739351275,
			"version": 2,
			"versionNonce": 1988472800,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"index": "a4",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "g_prov",
			"type": "rectangle",
			"x": -10,
			"y": 670,
			"width": 980,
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
			"seed": 763142514,
			"version": 2,
			"versionNonce": 1641397792,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"index": "a5",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "page",
			"type": "rectangle",
			"x": 20,
			"y": 160,
			"width": 2340,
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
			"versionNonce": 503624672,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "cz48ajrfdhqfqgh7",
					"type": "arrow"
				},
				{
					"id": "z6he6gmp93q4e2px",
					"type": "arrow"
				},
				{
					"id": "4q6soky87fhsihcy",
					"type": "arrow"
				}
			],
			"updated": 1795697196183,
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
			"id": "I0rxNss5",
			"type": "text",
			"x": 1166.6455078125,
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
			"versionNonce": 951646752,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"rawText": "Page",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "3aYrrXXK",
			"type": "text",
			"x": 1133.5830078125,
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
			"versionNonce": 117651424,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"rawText": "[Container: React]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "0YPgZjTE",
			"type": "text",
			"x": 839.80517578125,
			"y": 222,
			"width": 700.3896484375,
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
			"versionNonce": 1205122592,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Pages of the application: provider page, Bookings page (Not Reviewed), review form page and My Reviews page",
			"originalText": "Pages of the application: provider page, Bookings page (Not Reviewed), review form page and My Reviews page",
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
			"rawText": "Pages of the application: provider page, Bookings page (Not Reviewed), review form page and My Reviews page",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "stats",
			"type": "rectangle",
			"x": 20,
			"y": 700,
			"width": 220,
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
			"versionNonce": 1435581408,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "p3ivbreo0gmf3u3i",
					"type": "arrow"
				},
				{
					"id": "hroklls7bdm94n5q",
					"type": "arrow"
				}
			],
			"updated": 1795697196183,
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
			"id": "AYMYZGDT",
			"type": "text",
			"x": 58.3056640625,
			"y": 710,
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
			"versionNonce": 1947791904,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"rawText": "Rating Statistics",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "a9Gk0ogA",
			"type": "text",
			"x": 67.7451171875,
			"y": 737,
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
			"versionNonce": 733921248,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"rawText": "[Component: React]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "1et00GbY",
			"type": "text",
			"x": 54.89697265625,
			"y": 762,
			"width": 150.2060546875,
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
				"k6p7s4bl8sinhk17"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1880773891,
			"version": 2,
			"versionNonce": 74821152,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Shows Overall and\nsubcategory averages,\nrating counts and preset\noption percentages",
			"originalText": "Shows Overall and\nsubcategory averages,\nrating counts and preset\noption percentages",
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
			"rawText": "Shows Overall and\nsubcategory averages,\nrating counts and preset\noption percentages",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "plist",
			"type": "rectangle",
			"x": 370,
			"y": 700,
			"width": 220,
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
			"versionNonce": 1771815904,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "cz48ajrfdhqfqgh7",
					"type": "arrow"
				},
				{
					"id": "89v2dgrcmznq77u4",
					"type": "arrow"
				},
				{
					"id": "p3ivbreo0gmf3u3i",
					"type": "arrow"
				},
				{
					"id": "224ojwz73o7gpr79",
					"type": "arrow"
				},
				{
					"id": "uogsfstapswgrcrk",
					"type": "arrow"
				}
			],
			"updated": 1795697196183,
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
			"id": "FecMUyFD",
			"type": "text",
			"x": 388.857421875,
			"y": 710,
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
			"versionNonce": 1641736736,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"rawText": "Provider Review List",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "LgoeIOe1",
			"type": "text",
			"x": 417.7451171875,
			"y": 737,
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
			"versionNonce": 1832404960,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"rawText": "[Component: React]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "x7AFsWRi",
			"type": "text",
			"x": 404.11767578125,
			"y": 762,
			"width": 151.7646484375,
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
				"u3f5ljxmkkouekgr"
			],
			"frameId": null,
			"roundness": null,
			"seed": 98455199,
			"version": 2,
			"versionNonce": 1463330336,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Shows the provider's\nreviews, newest first,\nthrough the headless list",
			"originalText": "Shows the provider's\nreviews, newest first,\nthrough the headless list",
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
			"rawText": "Shows the provider's\nreviews, newest first,\nthrough the headless list",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "card",
			"type": "rectangle",
			"x": 720,
			"y": 700,
			"width": 220,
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
			"versionNonce": 1386499040,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "224ojwz73o7gpr79",
					"type": "arrow"
				},
				{
					"id": "fubxbs51ao8evtg2",
					"type": "arrow"
				}
			],
			"updated": 1795697196183,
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
			"id": "6XKy7UP6",
			"type": "text",
			"x": 772.7587890625,
			"y": 710,
			"width": 114.482421875,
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
			"versionNonce": 1367269920,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Review Card",
			"originalText": "Review Card",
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
			"rawText": "Review Card",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "L2IOfJKm",
			"type": "text",
			"x": 767.7451171875,
			"y": 737,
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
			"versionNonce": 871354336,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"rawText": "[Component: React]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "l2wg6sfh",
			"type": "text",
			"x": 751.7900390625,
			"y": 762,
			"width": 156.419921875,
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
				"pqq9po5swz55z66e"
			],
			"frameId": null,
			"roundness": null,
			"seed": 978686386,
			"version": 2,
			"versionNonce": 530423328,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Item template: one public\nreview with its scores\nand comment",
			"originalText": "Item template: one public\nreview with its scores\nand comment",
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
			"rawText": "Item template: one public\nreview with its scores\nand comment",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "useprov",
			"type": "rectangle",
			"x": 370,
			"y": 1040,
			"width": 220,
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
			"versionNonce": 1764414432,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "uogsfstapswgrcrk",
					"type": "arrow"
				},
				{
					"id": "yyzq3os4sethhmv0",
					"type": "arrow"
				}
			],
			"updated": 1795697196183,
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
			"id": "uNVhsFot",
			"type": "text",
			"x": 388.8525390625,
			"y": 1050,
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
				"w7qm840w7wejz875"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1063079690,
			"version": 2,
			"versionNonce": 847567392,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "aN",
			"created": null,
			"hasTextLink": false,
			"rawText": "useProviderReviews",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "M0BWFFZP",
			"type": "text",
			"x": 417.7451171875,
			"y": 1077,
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
			"versionNonce": 1214601184,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"rawText": "[Component: React]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "Rn3082PE",
			"type": "text",
			"x": 406.84521484375,
			"y": 1102,
			"width": 146.3095703125,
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
				"w7qm840w7wejz875"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2084564059,
			"version": 2,
			"versionNonce": 1562678816,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Loads the statistics and\ngives the loader of the\nprovider's reviews",
			"originalText": "Loads the statistics and\ngives the loader of the\nprovider's reviews",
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
			"rawText": "Loads the statistics and\ngives the loader of the\nprovider's reviews",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "provapi",
			"type": "rectangle",
			"x": 370,
			"y": 1340,
			"width": 220,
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
			"versionNonce": 1705991136,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "yyzq3os4sethhmv0",
					"type": "arrow"
				},
				{
					"id": "3ytnxm53y2am8fqq",
					"type": "arrow"
				},
				{
					"id": "wr3ahsbxsvcbhybb",
					"type": "arrow"
				}
			],
			"updated": 1795697196183,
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
			"id": "INRXQi0B",
			"type": "text",
			"x": 388.30078125,
			"y": 1350,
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
				"k7k3fepde1sr6cxs"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1003232300,
			"version": 2,
			"versionNonce": 342676000,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "aR",
			"created": null,
			"hasTextLink": false,
			"rawText": "Provider Review API",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "zO9xavCY",
			"type": "text",
			"x": 417.7451171875,
			"y": 1377,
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
			"versionNonce": 1394139104,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"rawText": "[Component: React]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "IpqwlLc3",
			"type": "text",
			"x": 419.69677734375,
			"y": 1402,
			"width": 120.6064453125,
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
				"k7k3fepde1sr6cxs"
			],
			"frameId": null,
			"roundness": null,
			"seed": 313133819,
			"version": 2,
			"versionNonce": 793611808,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Calls the\nrating-statistics and\nprovider reviews\nendpoints",
			"originalText": "Calls the\nrating-statistics and\nprovider reviews\nendpoints",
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
			"rawText": "Calls the\nrating-statistics and\nprovider reviews\nendpoints",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "mylist",
			"type": "rectangle",
			"x": 1080,
			"y": 700,
			"width": 220,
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
			"versionNonce": 1622270944,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "z6he6gmp93q4e2px",
					"type": "arrow"
				},
				{
					"id": "n6dfne375wzt6sds",
					"type": "arrow"
				},
				{
					"id": "ojw0718ykija9u6i",
					"type": "arrow"
				},
				{
					"id": "dzejeuyqyr28l15z",
					"type": "arrow"
				}
			],
			"updated": 1795697196183,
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
			"id": "KUM3EcXg",
			"type": "text",
			"x": 1122.763671875,
			"y": 710,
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
				"0smssvu03cih3p63"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1205098761,
			"version": 2,
			"versionNonce": 649513504,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "aV",
			"created": null,
			"hasTextLink": false,
			"rawText": "My Review List",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "AaD24sQj",
			"type": "text",
			"x": 1127.7451171875,
			"y": 737,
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
			"versionNonce": 1552574432,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"rawText": "[Component: React]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "VpdUxzLV",
			"type": "text",
			"x": 1121.74658203125,
			"y": 762,
			"width": 136.5068359375,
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
				"0smssvu03cih3p63"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1559728541,
			"version": 2,
			"versionNonce": 1436059168,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Shows the customer's\nreviews through the\nheadless list",
			"originalText": "Shows the customer's\nreviews through the\nheadless list",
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
			"rawText": "Shows the customer's\nreviews through the\nheadless list",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "mycard",
			"type": "rectangle",
			"x": 1430,
			"y": 700,
			"width": 220,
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
			"versionNonce": 1387424736,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "ojw0718ykija9u6i",
					"type": "arrow"
				},
				{
					"id": "ctsjnj1v6q0mzvno",
					"type": "arrow"
				}
			],
			"updated": 1795697196183,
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
			"id": "MgBoMVow",
			"type": "text",
			"x": 1466.650390625,
			"y": 710,
			"width": 146.69921875,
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
			"versionNonce": 954384928,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "My Review Card",
			"originalText": "My Review Card",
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
			"rawText": "My Review Card",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "Cwbo9Zt5",
			"type": "text",
			"x": 1477.7451171875,
			"y": 737,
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
			"versionNonce": 1295642592,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"rawText": "[Component: React]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "qym6KYQd",
			"type": "text",
			"x": 1467.23828125,
			"y": 762,
			"width": 145.5234375,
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
				"mehrxq65iaav5fyy"
			],
			"frameId": null,
			"roundness": null,
			"seed": 246237217,
			"version": 2,
			"versionNonce": 797277728,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Item template: one own\nreview with Edit and\nDelete",
			"originalText": "Item template: one own\nreview with Edit and\nDelete",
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
			"rawText": "Item template: one own\nreview with Edit and\nDelete",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "usemy",
			"type": "rectangle",
			"x": 1080,
			"y": 1040,
			"width": 220,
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
			"versionNonce": 338752480,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "dzejeuyqyr28l15z",
					"type": "arrow"
				},
				{
					"id": "x3wf4nruevbmul3c",
					"type": "arrow"
				},
				{
					"id": "ijaojnab5a2vs2pa",
					"type": "arrow"
				}
			],
			"updated": 1795697196183,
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
			"id": "wwIgRoQU",
			"type": "text",
			"x": 1122.7587890625,
			"y": 1050,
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
				"114mwrr06g2krhto"
			],
			"frameId": null,
			"roundness": null,
			"seed": 436861963,
			"version": 2,
			"versionNonce": 980466208,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "ad",
			"created": null,
			"hasTextLink": false,
			"rawText": "useMyReviews",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "gOBAAq18",
			"type": "text",
			"x": 1127.7451171875,
			"y": 1077,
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
			"versionNonce": 1839691744,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"rawText": "[Component: React]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "BqMqdLr7",
			"type": "text",
			"x": 1117.0810546875,
			"y": 1102,
			"width": 145.837890625,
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
				"114mwrr06g2krhto"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1154753661,
			"version": 2,
			"versionNonce": 1016362528,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Gives the loader of the\ncustomer's reviews and\ndeletes a review",
			"originalText": "Gives the loader of the\ncustomer's reviews and\ndeletes a review",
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
			"rawText": "Gives the loader of the\ncustomer's reviews and\ndeletes a review",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "myapi",
			"type": "rectangle",
			"x": 1080,
			"y": 1340,
			"width": 220,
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
			"versionNonce": 1571650528,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "x3wf4nruevbmul3c",
					"type": "arrow"
				},
				{
					"id": "qb2la89v5xzaxebj",
					"type": "arrow"
				},
				{
					"id": "i0apjogztp545byc",
					"type": "arrow"
				}
			],
			"updated": 1795697196183,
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
			"id": "TxRKBOf4",
			"type": "text",
			"x": 1122.20703125,
			"y": 1350,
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
				"xv70clpmigs9lvhf"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1179025019,
			"version": 2,
			"versionNonce": 987804192,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "ah",
			"created": null,
			"hasTextLink": false,
			"rawText": "My Review API",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "fOPqB7Sg",
			"type": "text",
			"x": 1127.7451171875,
			"y": 1377,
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
			"versionNonce": 1716715488,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"rawText": "[Component: React]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "ZmWXa6fj",
			"type": "text",
			"x": 1112.193359375,
			"y": 1402,
			"width": 155.61328125,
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
				"xv70clpmigs9lvhf"
			],
			"frameId": null,
			"roundness": null,
			"seed": 461466,
			"version": 2,
			"versionNonce": 474312224,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Calls the my reviews and\ndelete endpoints",
			"originalText": "Calls the my reviews and\ndelete endpoints",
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
			"rawText": "Calls the my reviews and\ndelete endpoints",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "form",
			"type": "rectangle",
			"x": 1790,
			"y": 700,
			"width": 220,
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
			"versionNonce": 1202193376,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "4q6soky87fhsihcy",
					"type": "arrow"
				},
				{
					"id": "uyhtzmwam9bxqdca",
					"type": "arrow"
				},
				{
					"id": "hpxfxp00jrb081r4",
					"type": "arrow"
				},
				{
					"id": "t9nlhj65m0oqwyu7",
					"type": "arrow"
				},
				{
					"id": "jpkgzil0tzeq7jx8",
					"type": "arrow"
				}
			],
			"updated": 1795697196183,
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
			"id": "1pAjKoiX",
			"type": "text",
			"x": 1841.103515625,
			"y": 710,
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
				"cvq0g21ua7sg0dkt"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2016962946,
			"version": 2,
			"versionNonce": 1773316640,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "al",
			"created": null,
			"hasTextLink": false,
			"rawText": "Review Form",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "hWVSzh2t",
			"type": "text",
			"x": 1837.7451171875,
			"y": 737,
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
			"versionNonce": 1069320160,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"rawText": "[Component: React]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "s4X1na4l",
			"type": "text",
			"x": 1819.46923828125,
			"y": 762,
			"width": 161.0615234375,
			"height": 87.5,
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
			"versionNonce": 236480032,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Stars for Overall,\nService, Friendliness and\nRoom, preset options and\ncomment; creates or edits\na review",
			"originalText": "Stars for Overall,\nService, Friendliness and\nRoom, preset options and\ncomment; creates or edits\na review",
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
			"rawText": "Stars for Overall,\nService, Friendliness and\nRoom, preset options and\ncomment; creates or edits\na review",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "useelig",
			"type": "rectangle",
			"x": 1790,
			"y": 1040,
			"width": 220,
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
			"versionNonce": 1252035552,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "t9nlhj65m0oqwyu7",
					"type": "arrow"
				},
				{
					"id": "ma5f8lavofohipjh",
					"type": "arrow"
				},
				{
					"id": "e7nafre6nxcxbaxs",
					"type": "arrow"
				}
			],
			"updated": 1795697196183,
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
			"id": "owdQvQ6F",
			"type": "text",
			"x": 1812.1875,
			"y": 1050,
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
				"etvurq831f34ssqu"
			],
			"frameId": null,
			"roundness": null,
			"seed": 664571566,
			"version": 2,
			"versionNonce": 375824928,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "ap",
			"created": null,
			"hasTextLink": false,
			"rawText": "useReviewEligibility",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "DvO8EjBY",
			"type": "text",
			"x": 1837.7451171875,
			"y": 1077,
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
			"versionNonce": 1650724832,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"rawText": "[Component: React]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "kiu2aWyP",
			"type": "text",
			"x": 1820.63134765625,
			"y": 1102,
			"width": 158.7373046875,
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
			"versionNonce": 1905090080,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Checks that the customer\nis signed in and may\nreview this provider",
			"originalText": "Checks that the customer\nis signed in and may\nreview this provider",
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
			"rawText": "Checks that the customer\nis signed in and may\nreview this provider",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "useform",
			"type": "rectangle",
			"x": 2140,
			"y": 1040,
			"width": 220,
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
				"em9pkay27bcjzakw"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1682884992,
			"version": 2,
			"versionNonce": 1058477024,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "jpkgzil0tzeq7jx8",
					"type": "arrow"
				},
				{
					"id": "6irtkhyh3hwi10cw",
					"type": "arrow"
				}
			],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "as",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "FLWUkYII",
			"type": "text",
			"x": 2177.7587890625,
			"y": 1050,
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
				"em9pkay27bcjzakw"
			],
			"frameId": null,
			"roundness": null,
			"seed": 782934833,
			"version": 2,
			"versionNonce": 813472288,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "at",
			"created": null,
			"hasTextLink": false,
			"rawText": "useReviewForm",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "ESVtnUHn",
			"type": "text",
			"x": 2187.7451171875,
			"y": 1077,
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
				"em9pkay27bcjzakw"
			],
			"frameId": null,
			"roundness": null,
			"seed": 114975046,
			"version": 2,
			"versionNonce": 382310368,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "au",
			"created": null,
			"hasTextLink": false,
			"rawText": "[Component: React]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "02LLRCcC",
			"type": "text",
			"x": 2177.2314453125,
			"y": 1102,
			"width": 145.537109375,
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
				"em9pkay27bcjzakw"
			],
			"frameId": null,
			"roundness": null,
			"seed": 272483129,
			"version": 2,
			"versionNonce": 1176786464,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Holds and validates the\nform, saves the review",
			"originalText": "Holds and validates the\nform, saves the review",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "av",
			"created": null,
			"hasTextLink": false,
			"rawText": "Holds and validates the\nform, saves the review",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "subapi",
			"type": "rectangle",
			"x": 1790,
			"y": 1340,
			"width": 220,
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
				"nnt4khnziubgu2en"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1204474805,
			"version": 2,
			"versionNonce": 1569430496,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "ma5f8lavofohipjh",
					"type": "arrow"
				},
				{
					"id": "6irtkhyh3hwi10cw",
					"type": "arrow"
				},
				{
					"id": "w0korfi7p0e9jc47",
					"type": "arrow"
				},
				{
					"id": "6o342fl1ex2l9a5n",
					"type": "arrow"
				}
			],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "aw",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "wKz5uKWV",
			"type": "text",
			"x": 1793.84765625,
			"y": 1350,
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
				"nnt4khnziubgu2en"
			],
			"frameId": null,
			"roundness": null,
			"seed": 98609627,
			"version": 2,
			"versionNonce": 1198821920,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "ax",
			"created": null,
			"hasTextLink": false,
			"rawText": "Review Submission API",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "KMn4iqBS",
			"type": "text",
			"x": 1837.7451171875,
			"y": 1377,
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
				"nnt4khnziubgu2en"
			],
			"frameId": null,
			"roundness": null,
			"seed": 487684788,
			"version": 2,
			"versionNonce": 91037664,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "ay",
			"created": null,
			"hasTextLink": false,
			"rawText": "[Component: React]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "vv7YNraU",
			"type": "text",
			"x": 1832.68310546875,
			"y": 1402,
			"width": 134.6337890625,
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
				"nnt4khnziubgu2en"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1128111877,
			"version": 2,
			"versionNonce": 727535136,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Calls the eligibility,\npreset options, create\nand edit endpoints",
			"originalText": "Calls the eligibility,\npreset options, create\nand edit endpoints",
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
			"rawText": "Calls the eligibility,\npreset options, create\nand edit endpoints",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "YhXCW10J",
			"type": "text",
			"x": 2,
			"y": 1500,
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
			"seed": 632786265,
			"version": 2,
			"versionNonce": 1048454112,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "b00",
			"created": null,
			"hasTextLink": false,
			"rawText": "Provider Reviews\n[Component Group]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "6tQo6y32",
			"type": "text",
			"x": 1062,
			"y": 1500,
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
			"seed": 466237343,
			"version": 2,
			"versionNonce": 181307936,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "b01",
			"created": null,
			"hasTextLink": false,
			"rawText": "My Reviews\n[Component Group]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "zSagkEPF",
			"type": "text",
			"x": 1772,
			"y": 1500,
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
			"seed": 245558526,
			"version": 2,
			"versionNonce": 919513056,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "b02",
			"created": null,
			"hasTextLink": false,
			"rawText": "Write Review\n[Component Group]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "P34DGtTN",
			"type": "text",
			"x": -28,
			"y": 1575,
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
			"seed": 1918406717,
			"version": 2,
			"versionNonce": 1622689312,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "b03",
			"created": null,
			"hasTextLink": false,
			"rawText": "Review Module\n[Component Group]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "305pvR1E",
			"type": "text",
			"x": -58,
			"y": 1650,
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
			"seed": 326961015,
			"version": 2,
			"versionNonce": 1517202400,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "b04",
			"created": null,
			"hasTextLink": false,
			"rawText": "Review Components\n[Container]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "headless",
			"type": "rectangle",
			"x": 2500,
			"y": 320,
			"width": 260,
			"height": 320,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"q0sjk04e1ik23ka1"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 2141878366,
			"version": 2,
			"versionNonce": 1242202656,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "89v2dgrcmznq77u4",
					"type": "arrow"
				},
				{
					"id": "n6dfne375wzt6sds",
					"type": "arrow"
				},
				{
					"id": "uyhtzmwam9bxqdca",
					"type": "arrow"
				}
			],
			"updated": 1795697196183,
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
			"id": "HtcJSF80",
			"type": "text",
			"x": 2528.8330078125,
			"y": 330,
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
				"q0sjk04e1ik23ka1"
			],
			"frameId": null,
			"roundness": null,
			"seed": 91999691,
			"version": 2,
			"versionNonce": 325988320,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "b06",
			"created": null,
			"hasTextLink": false,
			"rawText": "Headless Components",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "qikOCAF4",
			"type": "text",
			"x": 2573.5830078125,
			"y": 357,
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
				"q0sjk04e1ik23ka1"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1382427062,
			"version": 2,
			"versionNonce": 1169505824,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"rawText": "[Container: React]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "mjxA68nE",
			"type": "text",
			"x": 2529.607421875,
			"y": 382,
			"width": 200.78515625,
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
				"q0sjk04e1ik23ka1"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1094426918,
			"version": 2,
			"versionNonce": 165491680,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Shared logic and templates with\nno business concepts: Headless\nList, Star Rating, Option\nPicker, Status View",
			"originalText": "Shared logic and templates with\nno business concepts: Headless\nList, Star Rating, Option\nPicker, Status View",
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
			"rawText": "Shared logic and templates with\nno business concepts: Headless\nList, Star Rating, Option\nPicker, Status View",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "reusable",
			"type": "rectangle",
			"x": -500,
			"y": 820,
			"width": 220,
			"height": 150,
			"angle": 0,
			"strokeColor": "#3c7fc0",
			"backgroundColor": "#438dd5",
			"fillStyle": "solid",
			"strokeWidth": 1,
			"strokeStyle": "solid",
			"roughness": 0,
			"opacity": 100,
			"groupIds": [
				"pq3rzbhct9xlk5go"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 709285245,
			"version": 2,
			"versionNonce": 1957198368,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "hroklls7bdm94n5q",
					"type": "arrow"
				},
				{
					"id": "fubxbs51ao8evtg2",
					"type": "arrow"
				},
				{
					"id": "ctsjnj1v6q0mzvno",
					"type": "arrow"
				},
				{
					"id": "hpxfxp00jrb081r4",
					"type": "arrow"
				}
			],
			"updated": 1795697196183,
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
			"id": "RXbWdvqq",
			"type": "text",
			"x": -432.2509765625,
			"y": 830,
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
				"pq3rzbhct9xlk5go"
			],
			"frameId": null,
			"roundness": null,
			"seed": 583678841,
			"version": 2,
			"versionNonce": 1674295264,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "b0A",
			"created": null,
			"hasTextLink": false,
			"rawText": "Reusable",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "eDz7kxWF",
			"type": "text",
			"x": -446.4169921875,
			"y": 857,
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
				"pq3rzbhct9xlk5go"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1699657185,
			"version": 2,
			"versionNonce": 1507079712,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "b0B",
			"created": null,
			"hasTextLink": false,
			"rawText": "[Container: React]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "Iyml43ap",
			"type": "text",
			"x": -467.81005859375,
			"y": 882,
			"width": 155.6201171875,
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
				"pq3rzbhct9xlk5go"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1504395733,
			"version": 2,
			"versionNonce": 88718304,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Atomic UI elements used\nby components of pages",
			"originalText": "Atomic UI elements used\nby components of pages",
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
			"rawText": "Atomic UI elements used\nby components of pages",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "security",
			"type": "rectangle",
			"x": 2500,
			"y": 1260,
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
				"0ke5skdn8mhqi8xm"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 658285983,
			"version": 2,
			"versionNonce": 438858272,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "ijaojnab5a2vs2pa",
					"type": "arrow"
				},
				{
					"id": "e7nafre6nxcxbaxs",
					"type": "arrow"
				},
				{
					"id": "zl839nadnrvdpfys",
					"type": "arrow"
				}
			],
			"updated": 1795697196183,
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
			"id": "VxlQQ5bY",
			"type": "text",
			"x": 2593.876953125,
			"y": 1270,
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
				"0ke5skdn8mhqi8xm"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1703109668,
			"version": 2,
			"versionNonce": 1348943840,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"rawText": "Security",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "e4jonyzE",
			"type": "text",
			"x": 2573.5830078125,
			"y": 1297,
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
				"0ke5skdn8mhqi8xm"
			],
			"frameId": null,
			"roundness": null,
			"seed": 834923919,
			"version": 2,
			"versionNonce": 1016409632,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"rawText": "[Container: React]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "ZQdHfqPX",
			"type": "text",
			"x": 2531.1591796875,
			"y": 1322,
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
				"0ke5skdn8mhqi8xm"
			],
			"frameId": null,
			"roundness": null,
			"seed": 415038789,
			"version": 2,
			"versionNonce": 1697924064,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"rawText": "Tells whether a customer is\nsigned in and guards the review\nform and My Reviews pages",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "state",
			"type": "rectangle",
			"x": 2500,
			"y": 1480,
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
				"a08dfgqluxj8fyqt"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1379256235,
			"version": 2,
			"versionNonce": 1779067424,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "zl839nadnrvdpfys",
					"type": "arrow"
				}
			],
			"updated": 1795697196183,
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
			"id": "nb9FLHN0",
			"type": "text",
			"x": 2545.5029296875,
			"y": 1490,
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
				"a08dfgqluxj8fyqt"
			],
			"frameId": null,
			"roundness": null,
			"seed": 936932656,
			"version": 2,
			"versionNonce": 1640024032,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "b0I",
			"created": null,
			"hasTextLink": false,
			"rawText": "State Management",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "Kzm07B9u",
			"type": "text",
			"x": 2571.634765625,
			"y": 1517,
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
				"a08dfgqluxj8fyqt"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2120268072,
			"version": 2,
			"versionNonce": 762848800,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "b0J",
			"created": null,
			"hasTextLink": false,
			"rawText": "[Container: Redux]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "VrOzD3Ik",
			"type": "text",
			"x": 2534.283203125,
			"y": 1542,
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
				"a08dfgqluxj8fyqt"
			],
			"frameId": null,
			"roundness": null,
			"seed": 292360731,
			"version": 2,
			"versionNonce": 572312544,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "b0K",
			"created": null,
			"hasTextLink": false,
			"rawText": "Holds the signed-in session for\nthe whole frontend; holds no\nreview data",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "urlcfg",
			"type": "rectangle",
			"x": 2500,
			"y": 1960,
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
				"7mkd2hqf64chotii"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 329841740,
			"version": 2,
			"versionNonce": 869163552,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "wr3ahsbxsvcbhybb",
					"type": "arrow"
				},
				{
					"id": "i0apjogztp545byc",
					"type": "arrow"
				},
				{
					"id": "6o342fl1ex2l9a5n",
					"type": "arrow"
				}
			],
			"updated": 1795697196183,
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
			"id": "31iCbgam",
			"type": "text",
			"x": 2578.310546875,
			"y": 1970,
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
				"7mkd2hqf64chotii"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1694268243,
			"version": 2,
			"versionNonce": 5787616,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "b0M",
			"created": null,
			"hasTextLink": false,
			"rawText": "URL Config",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "HWIZFMxD",
			"type": "text",
			"x": 2573.5830078125,
			"y": 1997,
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
				"7mkd2hqf64chotii"
			],
			"frameId": null,
			"roundness": null,
			"seed": 474443057,
			"version": 2,
			"versionNonce": 201137696,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "b0N",
			"created": null,
			"hasTextLink": false,
			"rawText": "[Container: React]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "2uQKY6m6",
			"type": "text",
			"x": 2529.21435546875,
			"y": 2022,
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
				"7mkd2hqf64chotii"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1917215038,
			"version": 2,
			"versionNonce": 344151008,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "b0O",
			"created": null,
			"hasTextLink": false,
			"rawText": "Global Configuration of Backend\nURL",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "http",
			"type": "rectangle",
			"x": 200,
			"y": 1960,
			"width": 2100,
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
				"ipfcg5y7u5pt5314"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1900300851,
			"version": 2,
			"versionNonce": 1727289888,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "3ytnxm53y2am8fqq",
					"type": "arrow"
				},
				{
					"id": "qb2la89v5xzaxebj",
					"type": "arrow"
				},
				{
					"id": "w0korfi7p0e9jc47",
					"type": "arrow"
				},
				{
					"id": "dxegpu3nd1qbxxuc",
					"type": "arrow"
				}
			],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b0P",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "tLGmjzxG",
			"type": "text",
			"x": 1217.216796875,
			"y": 1970,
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
				"ipfcg5y7u5pt5314"
			],
			"frameId": null,
			"roundness": null,
			"seed": 604156060,
			"version": 2,
			"versionNonce": 1957550048,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "b0Q",
			"created": null,
			"hasTextLink": false,
			"rawText": "HttpUtil",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "B9L0aave",
			"type": "text",
			"x": 1194.751953125,
			"y": 1997,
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
				"ipfcg5y7u5pt5314"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1596805983,
			"version": 2,
			"versionNonce": 1470371360,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "b0R",
			"created": null,
			"hasTextLink": false,
			"rawText": "[Container: Axios]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "MuLkVq3j",
			"type": "text",
			"x": 938.349609375,
			"y": 2022,
			"width": 623.30078125,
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
				"ipfcg5y7u5pt5314"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1078424454,
			"version": 2,
			"versionNonce": 1961352160,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Send REST requests and store responses from the backend; turns HTTP errors into one error shape",
			"originalText": "Send REST requests and store responses from the backend; turns HTTP errors into one error shape",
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
			"rawText": "Send REST requests and store responses from the backend; turns HTTP errors into one error shape",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "f13Woney",
			"type": "text",
			"x": -538,
			"y": 2130,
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
			"seed": 1155094708,
			"version": 2,
			"versionNonce": 318525984,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "b0T",
			"created": null,
			"hasTextLink": false,
			"rawText": "Frontend\n[Software System]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "backend",
			"type": "rectangle",
			"x": 1100,
			"y": 2260,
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
				"j02iwq9ywdwrhpoc"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1311903432,
			"version": 2,
			"versionNonce": 1732337632,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "dxegpu3nd1qbxxuc",
					"type": "arrow"
				}
			],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b0U",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "oigR9WRn",
			"type": "text",
			"x": 1211.083984375,
			"y": 2270,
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
				"j02iwq9ywdwrhpoc"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1734884937,
			"version": 2,
			"versionNonce": 804064800,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "b0V",
			"created": null,
			"hasTextLink": false,
			"rawText": "Backend",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "vmqWuWK2",
			"type": "text",
			"x": 1193.20361328125,
			"y": 2297,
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
				"j02iwq9ywdwrhpoc"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1397514649,
			"version": 2,
			"versionNonce": 1539990496,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "b0W",
			"created": null,
			"hasTextLink": false,
			"rawText": "[Software System]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "Wzt4G5Ik",
			"type": "text",
			"x": 1131.73486328125,
			"y": 2322,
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
				"j02iwq9ywdwrhpoc"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1805565088,
			"version": 2,
			"versionNonce": 1734756896,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "b0X",
			"created": null,
			"hasTextLink": false,
			"rawText": "Customer Portal microservices behind\nthe API Gateway",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "cz48ajrfdhqfqgh7",
			"type": "arrow",
			"x": 480,
			"y": 270,
			"width": 0,
			"height": 430,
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
			"seed": 897768398,
			"version": 2,
			"versionNonce": 1620240352,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "281xoKnz",
					"type": "text"
				}
			],
			"updated": 1795697196183,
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
					0,
					430
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "page",
				"mode": "orbit",
				"fixedPoint": [
					0.19658119658119655,
					0.8034188034188036
				]
			},
			"endBinding": {
				"elementId": "plist",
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
			"index": "b0Y",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "281xoKnz",
			"type": "text",
			"x": 429.421875,
			"y": 513.75,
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
			"seed": 1190708378,
			"version": 2,
			"versionNonce": 1415054880,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Renders Provider\nReview List",
			"originalText": "Renders Provider Review List",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "cz48ajrfdhqfqgh7",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0Z",
			"created": null,
			"hasTextLink": false,
			"rawText": "Renders Provider Review List",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "z6he6gmp93q4e2px",
			"type": "arrow",
			"x": 1190,
			"y": 270,
			"width": 0,
			"height": 430,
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
			"seed": 805022253,
			"version": 2,
			"versionNonce": 1101720544,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "Xcpa5rpE",
					"type": "text"
				}
			],
			"updated": 1795697196183,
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
					0,
					430
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "page",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"elementId": "mylist",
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
			"index": "b0a",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "Xcpa5rpE",
			"type": "text",
			"x": 1119.921875,
			"y": 521.875,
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
			"seed": 380633606,
			"version": 2,
			"versionNonce": 867320352,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Renders My Review List",
			"originalText": "Renders My Review List",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "z6he6gmp93q4e2px",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0b",
			"created": null,
			"hasTextLink": false,
			"rawText": "Renders My Review List",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "4q6soky87fhsihcy",
			"type": "arrow",
			"x": 1900,
			"y": 270,
			"width": 0,
			"height": 430,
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
			"seed": 720709646,
			"version": 2,
			"versionNonce": 1226993632,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "duJ3MlSQ",
					"type": "text"
				}
			],
			"updated": 1795697196183,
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
					0,
					430
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "page",
				"mode": "orbit",
				"fixedPoint": [
					0.8034188034188035,
					0.8034188034188036
				]
			},
			"endBinding": {
				"elementId": "form",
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
			"index": "b0c",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "duJ3MlSQ",
			"type": "text",
			"x": 1830.98828125,
			"y": 497.5,
			"width": 138.0234375,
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
			"seed": 1967583252,
			"version": 2,
			"versionNonce": 610598432,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Renders Review Form\nfor a provider,\na booking or a review to\nedit",
			"originalText": "Renders Review Form for a provider,\na booking or a review to edit",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "4q6soky87fhsihcy",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0d",
			"created": null,
			"hasTextLink": false,
			"rawText": "Renders Review Form for a provider,\na booking or a review to edit",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "89v2dgrcmznq77u4",
			"type": "arrow",
			"x": 540,
			"y": 700,
			"width": 1960,
			"height": 340,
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
			"seed": 564321277,
			"version": 2,
			"versionNonce": 2131325920,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "fOeqb94w",
					"type": "text"
				}
			],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					-340
				],
				[
					1810,
					-340
				],
				[
					1880,
					-340
				],
				[
					1960,
					-340
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "plist",
				"mode": "orbit",
				"fixedPoint": [
					0.7727272727272727,
					0.22727272727272782
				]
			},
			"endBinding": {
				"elementId": "headless",
				"mode": "orbit",
				"fixedPoint": [
					0.12500000000000175,
					0.125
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
			"id": "fOeqb94w",
			"type": "text",
			"x": 2264.728759765625,
			"y": 343.75,
			"width": 170.54248046875,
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
			"seed": 899856872,
			"version": 2,
			"versionNonce": 1734359584,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Passes the review loader and\nthe Review Card template",
			"originalText": "Passes the review loader and\nthe Review Card template",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "89v2dgrcmznq77u4",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0f",
			"created": null,
			"hasTextLink": false,
			"rawText": "Passes the review loader and\nthe Review Card template",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "n6dfne375wzt6sds",
			"type": "arrow",
			"x": 1250,
			"y": 700,
			"width": 1250,
			"height": 295,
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
			"seed": 62298623,
			"version": 2,
			"versionNonce": 1768945632,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "REqd5NM1",
					"type": "text"
				}
			],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					-295
				],
				[
					1100,
					-295
				],
				[
					1170,
					-295
				],
				[
					1250,
					-295
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "mylist",
				"mode": "orbit",
				"fixedPoint": [
					0.7727272727272727,
					0.22727272727272696
				]
			},
			"endBinding": {
				"elementId": "headless",
				"mode": "orbit",
				"fixedPoint": [
					0.2656250000000018,
					0.26562500000000017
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
			"id": "REqd5NM1",
			"type": "text",
			"x": 2251.00830078125,
			"y": 388.75,
			"width": 197.9833984375,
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
			"seed": 287168668,
			"version": 2,
			"versionNonce": 529790496,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Passes the my reviews loader and\nthe My Review Card template",
			"originalText": "Passes the my reviews loader and\nthe My Review Card template",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "n6dfne375wzt6sds",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0h",
			"created": null,
			"hasTextLink": false,
			"rawText": "Passes the my reviews loader and\nthe My Review Card template",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "uyhtzmwam9bxqdca",
			"type": "arrow",
			"x": 1960,
			"y": 700,
			"width": 540,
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
			"seed": 216150740,
			"version": 2,
			"versionNonce": 1281752032,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "rBijMkxn",
					"type": "text"
				}
			],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					-250
				],
				[
					390,
					-250
				],
				[
					460,
					-250
				],
				[
					540,
					-250
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "form",
				"mode": "orbit",
				"fixedPoint": [
					0.7727272727272727,
					0.22727272727272696
				]
			},
			"endBinding": {
				"elementId": "headless",
				"mode": "orbit",
				"fixedPoint": [
					0.4062500000000018,
					0.40625000000000017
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
			"id": "rBijMkxn",
			"type": "text",
			"x": 2239.090576171875,
			"y": 433.75,
			"width": 221.81884765625,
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
			"seed": 1429722508,
			"version": 2,
			"versionNonce": 300954144,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Passes the star and option templates,\noptions, filter keys, limits, loading state",
			"originalText": "Passes the star and option templates,\noptions, filter keys, limits, loading state",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "uyhtzmwam9bxqdca",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0j",
			"created": null,
			"hasTextLink": false,
			"rawText": "Passes the star and option templates,\noptions, filter keys, limits, loading state",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "p3ivbreo0gmf3u3i",
			"type": "arrow",
			"x": 370,
			"y": 765,
			"width": 130,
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
			"seed": 1269552334,
			"version": 2,
			"versionNonce": 1778089952,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "m7mNOcvv",
					"type": "text"
				}
			],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					-65,
					0
				],
				[
					-130,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "plist",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"elementId": "stats",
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
			"index": "b0k",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "m7mNOcvv",
			"type": "text",
			"x": 245.73828125,
			"y": 748.75,
			"width": 118.5234375,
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
			"seed": 296001610,
			"version": 2,
			"versionNonce": 1701113376,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Includes and passes\nthe statistics",
			"originalText": "Includes and passes\nthe statistics",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "p3ivbreo0gmf3u3i",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0l",
			"created": null,
			"hasTextLink": false,
			"rawText": "Includes and passes\nthe statistics",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "224ojwz73o7gpr79",
			"type": "arrow",
			"x": 590,
			"y": 765,
			"width": 130,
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
			"seed": 838940170,
			"version": 2,
			"versionNonce": 1111524320,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "6ITkmO98",
					"type": "text"
				}
			],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					65,
					0
				],
				[
					130,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "plist",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"elementId": "card",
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
			"index": "b0m",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "6ITkmO98",
			"type": "text",
			"x": 615.984130859375,
			"y": 748.75,
			"width": 78.03173828125,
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
			"seed": 75554848,
			"version": 2,
			"versionNonce": 1658989088,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Uses as the\nitem template",
			"originalText": "Uses as the\nitem template",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "224ojwz73o7gpr79",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0n",
			"created": null,
			"hasTextLink": false,
			"rawText": "Uses as the\nitem template",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "ojw0718ykija9u6i",
			"type": "arrow",
			"x": 1300,
			"y": 765,
			"width": 130,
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
			"seed": 1984634918,
			"version": 2,
			"versionNonce": 1397032928,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "Ssy8GEc0",
					"type": "text"
				}
			],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					65,
					0
				],
				[
					130,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "mylist",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"elementId": "mycard",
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
			"index": "b0o",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "Ssy8GEc0",
			"type": "text",
			"x": 1325.984130859375,
			"y": 748.75,
			"width": 78.03173828125,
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
			"seed": 1854002767,
			"version": 2,
			"versionNonce": 894952992,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Uses as the\nitem template",
			"originalText": "Uses as the\nitem template",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "ojw0718ykija9u6i",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0p",
			"created": null,
			"hasTextLink": false,
			"rawText": "Uses as the\nitem template",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "hroklls7bdm94n5q",
			"type": "arrow",
			"x": 60,
			"y": 830,
			"width": 340,
			"height": 30,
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
			"seed": 1342794313,
			"version": 2,
			"versionNonce": 1494813664,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "CNvRi9ei",
					"type": "text"
				}
			],
			"updated": 1795697196183,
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
					-250,
					30
				],
				[
					-300,
					30
				],
				[
					-340,
					30
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "stats",
				"mode": "orbit",
				"fixedPoint": [
					0.18181818181818182,
					0.8181818181818182
				]
			},
			"endBinding": {
				"elementId": "reusable",
				"mode": "orbit",
				"fixedPoint": [
					0.7333333333333333,
					0.26666666666666744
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
			"id": "CNvRi9ei",
			"type": "text",
			"x": -262.245849609375,
			"y": 851.875,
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
			"seed": 1315014069,
			"version": 2,
			"versionNonce": 699802144,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Uses atomic UI elements",
			"originalText": "Uses atomic UI elements",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "hroklls7bdm94n5q",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0r",
			"created": null,
			"hasTextLink": false,
			"rawText": "Uses atomic UI elements",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "fubxbs51ao8evtg2",
			"type": "arrow",
			"x": 760,
			"y": 830,
			"width": 1040,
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
			"seed": 1279982187,
			"version": 2,
			"versionNonce": 231509984,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "vntlV32a",
					"type": "text"
				}
			],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					55
				],
				[
					-950,
					55
				],
				[
					-1000,
					55
				],
				[
					-1040,
					55
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "card",
				"mode": "orbit",
				"fixedPoint": [
					0.18181818181818182,
					0.8181818181818182
				]
			},
			"endBinding": {
				"elementId": "reusable",
				"mode": "orbit",
				"fixedPoint": [
					0.5666666666666668,
					0.43333333333333407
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
			"id": "vntlV32a",
			"type": "text",
			"x": -262.245849609375,
			"y": 876.875,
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
			"seed": 9009687,
			"version": 2,
			"versionNonce": 1861017120,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Uses atomic UI elements",
			"originalText": "Uses atomic UI elements",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "fubxbs51ao8evtg2",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0t",
			"created": null,
			"hasTextLink": false,
			"rawText": "Uses atomic UI elements",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "ctsjnj1v6q0mzvno",
			"type": "arrow",
			"x": 1470,
			"y": 830,
			"width": 1750,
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
			"seed": 259187568,
			"version": 2,
			"versionNonce": 1768920032,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "0IreEyn0",
					"type": "text"
				}
			],
			"updated": 1795697196183,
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
					-1660,
					80
				],
				[
					-1710,
					80
				],
				[
					-1750,
					80
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "mycard",
				"mode": "orbit",
				"fixedPoint": [
					0.18181818181818182,
					0.8181818181818182
				]
			},
			"endBinding": {
				"elementId": "reusable",
				"mode": "orbit",
				"fixedPoint": [
					0.6,
					0.6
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
			"id": "0IreEyn0",
			"type": "text",
			"x": -262.245849609375,
			"y": 901.875,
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
			"seed": 1254468721,
			"version": 2,
			"versionNonce": 1441536544,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Uses atomic UI elements",
			"originalText": "Uses atomic UI elements",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "ctsjnj1v6q0mzvno",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0v",
			"created": null,
			"hasTextLink": false,
			"rawText": "Uses atomic UI elements",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "hpxfxp00jrb081r4",
			"type": "arrow",
			"x": 1830,
			"y": 830,
			"width": 2110,
			"height": 105,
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
			"seed": 1421786351,
			"version": 2,
			"versionNonce": 1645352928,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "w34rodUD",
					"type": "text"
				}
			],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					105
				],
				[
					-2020,
					105
				],
				[
					-2070,
					105
				],
				[
					-2110,
					105
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "form",
				"mode": "orbit",
				"fixedPoint": [
					0.18181818181818285,
					0.8181818181818182
				]
			},
			"endBinding": {
				"elementId": "reusable",
				"mode": "orbit",
				"fixedPoint": [
					0.7666666666666663,
					0.7666666666666667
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
			"id": "w34rodUD",
			"type": "text",
			"x": -262.245849609375,
			"y": 926.875,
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
			"seed": 1408770391,
			"version": 2,
			"versionNonce": 295949856,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Uses atomic UI elements",
			"originalText": "Uses atomic UI elements",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "hpxfxp00jrb081r4",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0x",
			"created": null,
			"hasTextLink": false,
			"rawText": "Uses atomic UI elements",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "uogsfstapswgrcrk",
			"type": "arrow",
			"x": 480,
			"y": 830,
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
			"seed": 361554718,
			"version": 2,
			"versionNonce": 734272480,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "hSMgYw35",
					"type": "text"
				}
			],
			"updated": 1795697196183,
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
				"elementId": "plist",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"elementId": "useprov",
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
			"index": "b0y",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "hSMgYw35",
			"type": "text",
			"x": 416.0537109375,
			"y": 978.75,
			"width": 127.892578125,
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
			"seed": 1061872670,
			"version": 2,
			"versionNonce": 1996755488,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Gets the statistics and\nthe review loader",
			"originalText": "Gets the statistics and\nthe review loader",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "uogsfstapswgrcrk",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0z",
			"created": null,
			"hasTextLink": false,
			"rawText": "Gets the statistics and\nthe review loader",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "dzejeuyqyr28l15z",
			"type": "arrow",
			"x": 1190,
			"y": 830,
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
			"seed": 260735829,
			"version": 2,
			"versionNonce": 2023071712,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "99wlmRge",
					"type": "text"
				}
			],
			"updated": 1795697196183,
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
				"elementId": "mylist",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"elementId": "usemy",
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
			"index": "b10",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "99wlmRge",
			"type": "text",
			"x": 1123.52099609375,
			"y": 978.75,
			"width": 132.9580078125,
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
			"seed": 399069462,
			"version": 2,
			"versionNonce": 1023200800,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Gets the review loader,\ndeletes a review",
			"originalText": "Gets the review loader,\ndeletes a review",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "dzejeuyqyr28l15z",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b11",
			"created": null,
			"hasTextLink": false,
			"rawText": "Gets the review loader,\ndeletes a review",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "t9nlhj65m0oqwyu7",
			"type": "arrow",
			"x": 1900,
			"y": 830,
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
			"seed": 2101609535,
			"version": 2,
			"versionNonce": 949396448,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "b07sHQ4U",
					"type": "text"
				}
			],
			"updated": 1795697196183,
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
				"elementId": "form",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"elementId": "useelig",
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
			"index": "b12",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "b07sHQ4U",
			"type": "text",
			"x": 1853.75732421875,
			"y": 978.75,
			"width": 92.4853515625,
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
			"seed": 48447516,
			"version": 2,
			"versionNonce": 1014893088,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Asks whether to\nshow the form",
			"originalText": "Asks whether to\nshow the form",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "t9nlhj65m0oqwyu7",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b13",
			"created": null,
			"hasTextLink": false,
			"rawText": "Asks whether to\nshow the form",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "jpkgzil0tzeq7jx8",
			"type": "arrow",
			"x": 1990,
			"y": 830,
			"width": 260,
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
			"seed": 1512480757,
			"version": 2,
			"versionNonce": 1507272672,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "1HTud9zc",
					"type": "text"
				}
			],
			"updated": 1795697196183,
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
					260,
					130
				],
				[
					260,
					210
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "form",
				"mode": "orbit",
				"fixedPoint": [
					0.9090909090909091,
					0.9090909090909096
				]
			},
			"endBinding": {
				"elementId": "useform",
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
			"index": "b14",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "1HTud9zc",
			"type": "text",
			"x": 2065.089599609375,
			"y": 951.875,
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
			"seed": 2098121863,
			"version": 2,
			"versionNonce": 813155872,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Submits the review",
			"originalText": "Submits the review",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "jpkgzil0tzeq7jx8",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b15",
			"created": null,
			"hasTextLink": false,
			"rawText": "Submits the review",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "yyzq3os4sethhmv0",
			"type": "arrow",
			"x": 480,
			"y": 1170,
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
			"seed": 2059521317,
			"version": 2,
			"versionNonce": 140979168,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "05s9OWCn",
					"type": "text"
				}
			],
			"updated": 1795697196183,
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
					0,
					170
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "useprov",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"elementId": "provapi",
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
			"index": "b16",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "05s9OWCn",
			"type": "text",
			"x": 418.589599609375,
			"y": 1283.75,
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
			"seed": 1127525055,
			"version": 2,
			"versionNonce": 1977221664,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Gets the provider's\nstatistics and reviews",
			"originalText": "Gets the provider's\nstatistics and reviews",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "yyzq3os4sethhmv0",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b17",
			"created": null,
			"hasTextLink": false,
			"rawText": "Gets the provider's\nstatistics and reviews",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "x3wf4nruevbmul3c",
			"type": "arrow",
			"x": 1190,
			"y": 1170,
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
			"seed": 1224106672,
			"version": 2,
			"versionNonce": 1851174880,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "5XEnAYvk",
					"type": "text"
				}
			],
			"updated": 1795697196183,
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
					0,
					170
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "usemy",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"elementId": "myapi",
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
			"index": "b18",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "5XEnAYvk",
			"type": "text",
			"x": 1130.37646484375,
			"y": 1283.75,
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
			"seed": 1013180149,
			"version": 2,
			"versionNonce": 1268039200,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Lists and deletes the\ncustomer's reviews",
			"originalText": "Lists and deletes the\ncustomer's reviews",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "x3wf4nruevbmul3c",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b19",
			"created": null,
			"hasTextLink": false,
			"rawText": "Lists and deletes the\ncustomer's reviews",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "ma5f8lavofohipjh",
			"type": "arrow",
			"x": 1900,
			"y": 1170,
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
			"seed": 1856185817,
			"version": 2,
			"versionNonce": 1941287904,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "TOz6e1az",
					"type": "text"
				}
			],
			"updated": 1795697196183,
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
					0,
					170
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "useelig",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"elementId": "subapi",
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
			"index": "b1A",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "TOz6e1az",
			"type": "text",
			"x": 1851.95458984375,
			"y": 1291.875,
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
			"seed": 506511916,
			"version": 2,
			"versionNonce": 311949856,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Checks eligibility",
			"originalText": "Checks eligibility",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "ma5f8lavofohipjh",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1B",
			"created": null,
			"hasTextLink": false,
			"rawText": "Checks eligibility",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "6irtkhyh3hwi10cw",
			"type": "arrow",
			"x": 2250,
			"y": 1170,
			"width": 260,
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
			"seed": 1535290436,
			"version": 2,
			"versionNonce": 2123642848,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "zn4JGw6U",
					"type": "text"
				}
			],
			"updated": 1795697196183,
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
					-260,
					145
				],
				[
					-260,
					170
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "useform",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"elementId": "subapi",
				"mode": "orbit",
				"fixedPoint": [
					0.9090909090909081,
					0.09090909090908868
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
			"id": "zn4JGw6U",
			"type": "text",
			"x": 2061.830078125,
			"y": 1298.75,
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
			"seed": 2054076270,
			"version": 2,
			"versionNonce": 231978528,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Gets preset options,\nsaves the review",
			"originalText": "Gets preset options,\nsaves the review",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "6irtkhyh3hwi10cw",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1D",
			"created": null,
			"hasTextLink": false,
			"rawText": "Gets preset options,\nsaves the review",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "ijaojnab5a2vs2pa",
			"type": "arrow",
			"x": 1250,
			"y": 1170,
			"width": 1410,
			"height": 90,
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
			"seed": 627075769,
			"version": 2,
			"versionNonce": 855784416,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "faWjbjqy",
					"type": "text"
				}
			],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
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
					1130,
					25
				],
				[
					1410,
					25
				],
				[
					1410,
					90
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "usemy",
				"mode": "orbit",
				"fixedPoint": [
					0.7727272727272727,
					0.7727272727272713
				]
			},
			"endBinding": {
				"elementId": "security",
				"mode": "orbit",
				"fixedPoint": [
					0.6153846153846154,
					0.38461538461538114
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
			"id": "faWjbjqy",
			"type": "text",
			"x": 2318.945068359375,
			"y": 1178.75,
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
			"seed": 1243308991,
			"version": 2,
			"versionNonce": 574091808,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Checks that the\ncustomer is signed in",
			"originalText": "Checks that the\ncustomer is signed in",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "ijaojnab5a2vs2pa",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1F",
			"created": null,
			"hasTextLink": false,
			"rawText": "Checks that the\ncustomer is signed in",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "e7nafre6nxcxbaxs",
			"type": "arrow",
			"x": 1960,
			"y": 1170,
			"width": 600,
			"height": 90,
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
			"seed": 1948888787,
			"version": 2,
			"versionNonce": 856670176,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "hoxjdWrG",
					"type": "text"
				}
			],
			"updated": 1795697196183,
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
					420,
					70
				],
				[
					600,
					70
				],
				[
					600,
					90
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "useelig",
				"mode": "orbit",
				"fixedPoint": [
					0.7727272727272727,
					0.772727272727273
				]
			},
			"endBinding": {
				"elementId": "security",
				"mode": "orbit",
				"fixedPoint": [
					0.23076923076923078,
					0.23076923076922903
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
			"id": "hoxjdWrG",
			"type": "text",
			"x": 2318.945068359375,
			"y": 1223.75,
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
			"seed": 666465,
			"version": 2,
			"versionNonce": 380939808,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Checks that the\ncustomer is signed in",
			"originalText": "Checks that the\ncustomer is signed in",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "e7nafre6nxcxbaxs",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1H",
			"created": null,
			"hasTextLink": false,
			"rawText": "Checks that the\ncustomer is signed in",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "zl839nadnrvdpfys",
			"type": "arrow",
			"x": 2630,
			"y": 1390,
			"width": 0,
			"height": 90,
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
			"seed": 99661794,
			"version": 2,
			"versionNonce": 1590477792,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "tpfNiYgY",
					"type": "text"
				}
			],
			"updated": 1795697196183,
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
					90
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "security",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"elementId": "state",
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
			"index": "b1I",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "tpfNiYgY",
			"type": "text",
			"x": 2572.185546875,
			"y": 1418.75,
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
			"seed": 1351205141,
			"version": 2,
			"versionNonce": 1413081632,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Reads the signed-in\nsession",
			"originalText": "Reads the signed-in session",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "zl839nadnrvdpfys",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1J",
			"created": null,
			"hasTextLink": false,
			"rawText": "Reads the signed-in session",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "3ytnxm53y2am8fqq",
			"type": "arrow",
			"x": 430,
			"y": 1470,
			"width": 0,
			"height": 490,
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
			"seed": 331328677,
			"version": 2,
			"versionNonce": 340346848,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "Bzn9gPPt",
					"type": "text"
				}
			],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					450
				],
				[
					0,
					490
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "provapi",
				"mode": "orbit",
				"fixedPoint": [
					0.272727272727273,
					0.7272727272727287
				]
			},
			"endBinding": {
				"elementId": "http",
				"mode": "orbit",
				"fixedPoint": [
					0.10952380952380955,
					0.10952380952381115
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
			"id": "Bzn9gPPt",
			"type": "text",
			"x": 365.69189453125,
			"y": 1911.875,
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
			"seed": 239940478,
			"version": 2,
			"versionNonce": 632792608,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Sends REST requests",
			"originalText": "Sends REST requests",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "3ytnxm53y2am8fqq",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1L",
			"created": null,
			"hasTextLink": false,
			"rawText": "Sends REST requests",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "qb2la89v5xzaxebj",
			"type": "arrow",
			"x": 1140,
			"y": 1470,
			"width": 0,
			"height": 490,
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
			"seed": 1932416800,
			"version": 2,
			"versionNonce": 1872055264,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "6qXkewmI",
					"type": "text"
				}
			],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					450
				],
				[
					0,
					490
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "myapi",
				"mode": "orbit",
				"fixedPoint": [
					0.2727272727272727,
					0.727272727272727
				]
			},
			"endBinding": {
				"elementId": "http",
				"mode": "orbit",
				"fixedPoint": [
					0.44761904761904764,
					0.4476190476190501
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
			"id": "6qXkewmI",
			"type": "text",
			"x": 1075.69189453125,
			"y": 1911.875,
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
			"seed": 1285631676,
			"version": 2,
			"versionNonce": 2015224352,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Sends REST requests",
			"originalText": "Sends REST requests",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "qb2la89v5xzaxebj",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1N",
			"created": null,
			"hasTextLink": false,
			"rawText": "Sends REST requests",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "w0korfi7p0e9jc47",
			"type": "arrow",
			"x": 1850,
			"y": 1470,
			"width": 0,
			"height": 490,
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
			"seed": 1126127764,
			"version": 2,
			"versionNonce": 180408288,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "ZP88YKjv",
					"type": "text"
				}
			],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					450
				],
				[
					0,
					490
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "subapi",
				"mode": "orbit",
				"fixedPoint": [
					0.2727272727272727,
					0.7272727272727252
				]
			},
			"endBinding": {
				"elementId": "http",
				"mode": "orbit",
				"fixedPoint": [
					0.7857142857142857,
					0.21428571428571672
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
			"id": "ZP88YKjv",
			"type": "text",
			"x": 1785.69189453125,
			"y": 1911.875,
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
			"seed": 1710858525,
			"version": 2,
			"versionNonce": 442277408,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Sends REST requests",
			"originalText": "Sends REST requests",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "w0korfi7p0e9jc47",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1P",
			"created": null,
			"hasTextLink": false,
			"rawText": "Sends REST requests",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "wr3ahsbxsvcbhybb",
			"type": "arrow",
			"x": 530,
			"y": 1470,
			"width": 2000,
			"height": 490,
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
			"seed": 457964423,
			"version": 2,
			"versionNonce": 1037816800,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "AAcjJSB0",
					"type": "text"
				}
			],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					380
				],
				[
					2000,
					380
				],
				[
					2000,
					490
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "provapi",
				"mode": "orbit",
				"fixedPoint": [
					0.7272727272727277,
					0.727272727272727
				]
			},
			"endBinding": {
				"elementId": "urlcfg",
				"mode": "orbit",
				"fixedPoint": [
					0.11538461538461539,
					0.11538461538461699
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
			"id": "AAcjJSB0",
			"type": "text",
			"x": 1470.02099609375,
			"y": 1841.875,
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
			"seed": 582518675,
			"version": 2,
			"versionNonce": 2103695904,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Reads backend URL",
			"originalText": "Reads backend URL",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "wr3ahsbxsvcbhybb",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1R",
			"created": null,
			"hasTextLink": false,
			"rawText": "Reads backend URL",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "i0apjogztp545byc",
			"type": "arrow",
			"x": 1240,
			"y": 1470,
			"width": 1380,
			"height": 490,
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
			"versionNonce": 1593202656,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "2tpUWrvW",
					"type": "text"
				}
			],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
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
					1380,
					330
				],
				[
					1380,
					490
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "myapi",
				"mode": "orbit",
				"fixedPoint": [
					0.7272727272727273,
					0.727272727272727
				]
			},
			"endBinding": {
				"elementId": "urlcfg",
				"mode": "orbit",
				"fixedPoint": [
					0.4615384615384633,
					0.4615384615384642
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
			"id": "2tpUWrvW",
			"type": "text",
			"x": 1870.02099609375,
			"y": 1791.875,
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
			"seed": 1993363603,
			"version": 2,
			"versionNonce": 1948489248,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Reads backend URL",
			"originalText": "Reads backend URL",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "i0apjogztp545byc",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1T",
			"created": null,
			"hasTextLink": false,
			"rawText": "Reads backend URL",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "6o342fl1ex2l9a5n",
			"type": "arrow",
			"x": 1950,
			"y": 1470,
			"width": 760,
			"height": 490,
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
			"versionNonce": 35675104,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "1WtPLS07",
					"type": "text"
				}
			],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					280
				],
				[
					760,
					280
				],
				[
					760,
					490
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "subapi",
				"mode": "orbit",
				"fixedPoint": [
					0.7272727272727273,
					0.727272727272727
				]
			},
			"endBinding": {
				"elementId": "urlcfg",
				"mode": "orbit",
				"fixedPoint": [
					0.8076923076923077,
					0.19230769230769246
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
			"id": "1WtPLS07",
			"type": "text",
			"x": 2270.02099609375,
			"y": 1741.875,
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
			"seed": 1024286159,
			"version": 2,
			"versionNonce": 1938543136,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Reads backend URL",
			"originalText": "Reads backend URL",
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
			"rawText": "Reads backend URL",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "dxegpu3nd1qbxxuc",
			"type": "arrow",
			"x": 1250,
			"y": 2080,
			"width": 0,
			"height": 180,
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
			"seed": 1365733817,
			"version": 2,
			"versionNonce": 963239904,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "oEUUjYPY",
					"type": "text"
				}
			],
			"updated": 1795697196183,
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
					0,
					180
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "http",
				"mode": "orbit",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"elementId": "backend",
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
			"index": "b1W",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "oEUUjYPY",
			"type": "text",
			"x": 1191.490478515625,
			"y": 2185.625,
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
			"seed": 521115793,
			"version": 2,
			"versionNonce": 1384943136,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"text": "Make API Calls\n[REST over HTTPS,\nJSON]",
			"originalText": "Make API Calls\n[REST over HTTPS, JSON]",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "dxegpu3nd1qbxxuc",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1X",
			"created": null,
			"hasTextLink": false,
			"rawText": "Make API Calls\n[REST over HTTPS, JSON]",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "Pei7pQDu",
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
			"seed": 1372697786,
			"version": 2,
			"versionNonce": 1424155616,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "b1Y",
			"created": null,
			"hasTextLink": false,
			"rawText": "Component Diagram: Review Components (Headless)",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "r2qZk1in",
			"type": "text",
			"x": 1600,
			"y": 2260,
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
			"seed": 1397999734,
			"version": 2,
			"versionNonce": 169200160,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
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
			"index": "b1Z",
			"created": null,
			"hasTextLink": false,
			"rawText": "Legend\nLight blue box: Component, a React function component or\ncustom hook inside Review Components.\nBlue box: neighbouring Container, shown without internals.\nDark blue box: Software System.\nSolid frame: boundary (Software System or Container). Dashed\nframe: group.\nEach group is one sub-feature with its own UI, hook and API\ncomponent.\nArrows without a protocol are in-process: React props\nbetween UI components and to Headless Components, function\ncalls elsewhere.",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "gpwn5cm65mdfbkej",
			"type": "rectangle",
			"x": 1585,
			"y": 2245,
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
			"seed": 2033372329,
			"version": 2,
			"versionNonce": 580610016,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795697196183,
			"link": null,
			"locked": false,
			"index": "b1a",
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
		"scrollX": 892.8513351802374,
		"scrollY": 24.34247038183574,
		"zoom": {
			"value": 0.305015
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