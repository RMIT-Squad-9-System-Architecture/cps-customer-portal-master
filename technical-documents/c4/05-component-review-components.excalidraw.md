---

excalidraw-plugin: parsed
tags: [excalidraw]

---
==⚠  Switch to EXCALIDRAW VIEW in the MORE OPTIONS menu of this document. ⚠== You can decompress Drawing data with the command palette: 'Decompress current Excalidraw file'. For more info check in plugin's readme or on discord.

# Excalidraw Data

## Text Elements
Page ^j58SLQCp

[Container: React] ^Vwm4k6ju

Pages of the application: provider page, Bookings page (Not Reviewed), review form page and My Reviews page ^mnLdx105

Rating Statistics ^RzpAAHLa

[Component: React] ^ESm8zF8s

Shows the averages,
rating counts and preset
option percentages ^2X4w4FBC

Provider Review List ^47GxmSm9

[Component: React] ^0dY7C51S

Shows the provider's
reviews, newest first,
through the headless list ^vB1YaeM8

Review Card ^6W7iu6Ba

[Component: React] ^kT5qTBym

Item template: one public
review with its scores
and comment ^78QgdOEl

useProviderReviews ^qE0oaHiZ

[Component: React] ^zkcWtWlq

Loads the statistics and
gives the loader of the
provider's reviews ^iB8LFwud

Provider Review API ^Lo1na9Nl

[Component: React] ^YxDb4d7c

Calls the statistics and
provider reviews
endpoints ^W4bwiHfQ

My Review List ^ZvhpPC2v

[Component: React] ^04MhgGGF

Shows the customer's
reviews through the
headless list ^RNvXMU4o

My Review Card ^gG8J9ExA

[Component: React] ^mQrjKvTm

Item template: one own
review with Edit and
Delete ^2YHy12zX

useMyReviews ^oU8LhixK

[Component: React] ^HQvdgRBJ

Gives the loader of the
customer's reviews and
deletes a review ^kyuNMtw3

My Review API ^VIqfKons

[Component: React] ^Bkvi6KAm

Calls the my reviews and
delete endpoints ^9e7zfTvz

Review Form ^VPgVHIKI

[Component: React] ^mYgYgvi9

Stars, preset options and
comment of one review;
creates or edits it ^72pHh8j3

useReviewEligibility ^Fpiudh7H

[Component: React] ^RN8pSlnv

Checks that the customer
is signed in and may
review this provider ^VSYla7Au

useReviewForm ^HDrCqEUR

[Component: React] ^AnZ8mmfP

Holds and validates the
form, saves the review ^lGVKdzSe

Review Submission API ^0FWXpqox

[Component: React] ^i69YSYlJ

Calls the eligibility,
preset options, create
and edit endpoints ^JWmwuuJU

Provider Reviews
[Component Group] ^QgSz1wbv

My Reviews
[Component Group] ^rm0PP1Il

Write Review
[Component Group] ^rMYqPd5Z

Review Module
[Component Group] ^ccYNGQTe

Review Components
[Container] ^Rd2pTy7g

Headless Components ^PoQYoobv

[Container: React] ^84TE4i08

Shared logic and templates with
no business concepts: Headless
List, Star Rating, Option
Picker, Status View ^e4XpTAvk

Reusable ^T3AvlIGp

[Container: React] ^ja8T7pxI

Atomic UI elements used
by components of pages ^lSVoTiYj

Security ^yvDfFHKc

[Container: React] ^pnghTYsc

Tells whether a customer is
signed in and guards the review
form and My Reviews pages ^CsaLeybM

State Management ^gHFSzpNw

[Container: Redux] ^T8shnM72

Holds the signed-in session for
the whole frontend; holds no
review data ^U8z86r3y

URL Config ^2WY6PMuR

[Container: React] ^pplHee1B

Global Configuration of Backend
URL ^WooPcOIo

HttpUtil ^ryXkPOcW

[Container: Axios] ^eUrHwPo0

Send REST requests and store responses from the backend; turns HTTP errors into one error shape
Sends requests with credentials so the browser adds the HttpOnly session cookie ^uGlhJjUe

Frontend
[Software System] ^IBM391VQ

Backend ^ZUWwyhqL

[Software System] ^zHIVxXVX

Customer Portal microservices behind
the API Gateway ^8K8ZW07Q

Renders Provider Review List ^VGyqugW7

Renders My Review List ^lyELXQXc

Renders Review Form for a provider,
a booking or a review to edit ^bvfifiEX

Passes the review loader and
the Review Card template ^NTia2lM2

Passes the my reviews loader and
the My Review Card template ^M3ikZX7k

Passes the star and option templates,
options, limits, loading state ^2Fau3Z8O

Includes and passes
the statistics ^2ibnnATn

Uses as the
item template ^JzqHlCSM

Uses as the
item template ^N5nmALEy

Uses atomic UI elements ^QqPAUW2z

Uses atomic UI elements ^hUew3sLX

Uses atomic UI elements ^g9H5Z3uS

Uses atomic UI elements ^wYezgZV7

Gets the statistics and
the review loader ^eDTUSeQD

Gets the review loader,
deletes a review ^Cm9RExIe

Asks whether to
show the form ^CDQgihNe

Submits the review ^z4LoddEc

Gets the provider's
statistics and reviews ^arYeBYd5

Lists and deletes the
customer's reviews ^T7dO7A5l

Checks eligibility ^k4ewRS6n

Gets preset options,
saves the review ^ClXSghoo

Checks that the
customer is signed in ^ZZSIC9A2

Checks that the
customer is signed in ^Z70PJGn4

Reads the signed-in session ^LuoTrxk8

Sends REST requests ^pFUbRrKA

Sends REST requests ^puG9hSHy

Sends REST requests ^Yr8zzgm9

Reads backend URL ^qRMy1ss3

Reads backend URL ^4jjuamJ9

Reads backend URL ^nElMdcfS

Make API Calls
[REST over HTTPS, JSON] ^URF8W1fB

Component Diagram: Review Components (Headless) ^I5b6NZs6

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
calls elsewhere. ^Dre6g2OZ

Renders each item with
this template ^Rc37aRtn

Renders each item with
this template ^Rm37bRtn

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
			"width": 3630,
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
			"versionNonce": 270336836,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"width": 2790,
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
			"versionNonce": 1318765308,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"width": 2730,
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
			"versionNonce": 262404804,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
			"link": null,
			"locked": false,
			"index": "a2",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "g_write",
			"type": "rectangle",
			"x": 2030,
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
			"versionNonce": 683737980,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
			"link": null,
			"locked": false,
			"index": "a3",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "g_my",
			"type": "rectangle",
			"x": 1230,
			"y": 670,
			"width": 720,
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
			"versionNonce": 39846468,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"width": 1160,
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
			"versionNonce": 1430991868,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"width": 2610,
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
			"versionNonce": 1596922308,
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
			"updated": 1795710359238,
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
			"id": "j58SLQCp",
			"type": "text",
			"x": 1301.6455078125,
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
			"versionNonce": 1111184508,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "Vwm4k6ju",
			"type": "text",
			"x": 1268.5830078125,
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
			"versionNonce": 288309572,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "mnLdx105",
			"type": "text",
			"x": 974.80517578125,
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
			"versionNonce": 1297310972,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"versionNonce": 1874753732,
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
			"updated": 1795710359238,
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
			"id": "RzpAAHLa",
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
			"versionNonce": 1276470652,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "ESm8zF8s",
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
			"versionNonce": 914014276,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "2X4w4FBC",
			"type": "text",
			"x": 54.89697265625,
			"y": 762,
			"width": 150.2060546875,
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
			"versionNonce": 331568636,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
			"link": null,
			"locked": false,
			"text": "Shows the averages,\nrating counts and preset\noption percentages",
			"originalText": "Shows the averages,\nrating counts and preset\noption percentages",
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
			"rawText": "Shows the averages,\nrating counts and preset\noption percentages",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "plist",
			"type": "rectangle",
			"x": 460,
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
			"versionNonce": 2101483460,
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
			"updated": 1795710359238,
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
			"id": "47GxmSm9",
			"type": "text",
			"x": 478.857421875,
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
			"versionNonce": 23017084,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "0dY7C51S",
			"type": "text",
			"x": 507.7451171875,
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
			"versionNonce": 808615748,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "vB1YaeM8",
			"type": "text",
			"x": 494.11767578125,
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
			"versionNonce": 27985660,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 900,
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
			"versionNonce": 128579268,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "224ojwz73o7gpr79",
					"type": "arrow"
				},
				{
					"id": "fubxbs51ao8evtg2",
					"type": "arrow"
				},
				{
					"id": "rtcardq37a1b2c3d",
					"type": "arrow"
				}
			],
			"updated": 1795710359238,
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
			"id": "6W7iu6Ba",
			"type": "text",
			"x": 952.7587890625,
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
			"versionNonce": 422102908,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "kT5qTBym",
			"type": "text",
			"x": 947.7451171875,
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
			"versionNonce": 4619844,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "78QgdOEl",
			"type": "text",
			"x": 931.7900390625,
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
			"versionNonce": 1813673980,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 460,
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
			"versionNonce": 1390810564,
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
			"updated": 1795710359238,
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
			"id": "qE0oaHiZ",
			"type": "text",
			"x": 478.8525390625,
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
			"versionNonce": 1182931068,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "zkcWtWlq",
			"type": "text",
			"x": 507.7451171875,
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
			"versionNonce": 1822866756,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "iB8LFwud",
			"type": "text",
			"x": 496.84521484375,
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
			"versionNonce": 606185724,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 460,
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
			"versionNonce": 1726379204,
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
			"updated": 1795710359238,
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
			"id": "Lo1na9Nl",
			"type": "text",
			"x": 478.30078125,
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
			"versionNonce": 947595644,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "YxDb4d7c",
			"type": "text",
			"x": 507.7451171875,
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
			"versionNonce": 2135112772,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "W4bwiHfQ",
			"type": "text",
			"x": 500.35888671875,
			"y": 1402,
			"width": 139.2822265625,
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
				"k7k3fepde1sr6cxs"
			],
			"frameId": null,
			"roundness": null,
			"seed": 313133819,
			"version": 2,
			"versionNonce": 1993382396,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
			"link": null,
			"locked": false,
			"text": "Calls the statistics and\nprovider reviews\nendpoints",
			"originalText": "Calls the statistics and\nprovider reviews\nendpoints",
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
			"rawText": "Calls the statistics and\nprovider reviews\nendpoints",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "mylist",
			"type": "rectangle",
			"x": 1260,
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
			"versionNonce": 261821380,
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
			"updated": 1795710359238,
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
			"id": "ZvhpPC2v",
			"type": "text",
			"x": 1302.763671875,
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
			"versionNonce": 438565500,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "04MhgGGF",
			"type": "text",
			"x": 1307.7451171875,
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
			"versionNonce": 101448516,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "RNvXMU4o",
			"type": "text",
			"x": 1301.74658203125,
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
			"versionNonce": 758598396,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 1700,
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
			"versionNonce": 1559491268,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "ojw0718ykija9u6i",
					"type": "arrow"
				},
				{
					"id": "ctsjnj1v6q0mzvno",
					"type": "arrow"
				},
				{
					"id": "rtmycrd37e4f5g6h",
					"type": "arrow"
				}
			],
			"updated": 1795710359238,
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
			"id": "gG8J9ExA",
			"type": "text",
			"x": 1736.650390625,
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
			"versionNonce": 311200636,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "mQrjKvTm",
			"type": "text",
			"x": 1747.7451171875,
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
			"versionNonce": 317782596,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "2YHy12zX",
			"type": "text",
			"x": 1737.23828125,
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
			"versionNonce": 207993852,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 1260,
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
			"versionNonce": 585175492,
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
			"updated": 1795710359238,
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
			"id": "oU8LhixK",
			"type": "text",
			"x": 1302.7587890625,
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
			"versionNonce": 1153752188,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "HQvdgRBJ",
			"type": "text",
			"x": 1307.7451171875,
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
			"versionNonce": 2078423364,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "kyuNMtw3",
			"type": "text",
			"x": 1297.0810546875,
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
			"versionNonce": 1433136380,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 1260,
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
			"versionNonce": 2035445956,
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
			"updated": 1795710359238,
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
			"id": "VIqfKons",
			"type": "text",
			"x": 1302.20703125,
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
			"versionNonce": 1339878780,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "Bkvi6KAm",
			"type": "text",
			"x": 1307.7451171875,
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
			"versionNonce": 1523562564,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "9e7zfTvz",
			"type": "text",
			"x": 1292.193359375,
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
			"versionNonce": 1163517436,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 2060,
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
			"versionNonce": 1010307012,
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
			"updated": 1795710359238,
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
			"id": "VPgVHIKI",
			"type": "text",
			"x": 2111.103515625,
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
			"versionNonce": 1323613820,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "mYgYgvi9",
			"type": "text",
			"x": 2107.7451171875,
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
			"versionNonce": 229209924,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "72pHh8j3",
			"type": "text",
			"x": 2092.17626953125,
			"y": 762,
			"width": 155.6474609375,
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
				"cvq0g21ua7sg0dkt"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1269426387,
			"version": 2,
			"versionNonce": 356486908,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
			"link": null,
			"locked": false,
			"text": "Stars, preset options and\ncomment of one review;\ncreates or edits it",
			"originalText": "Stars, preset options and\ncomment of one review;\ncreates or edits it",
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
			"rawText": "Stars, preset options and\ncomment of one review;\ncreates or edits it",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "useelig",
			"type": "rectangle",
			"x": 2060,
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
			"versionNonce": 193064644,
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
			"updated": 1795710359238,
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
			"id": "Fpiudh7H",
			"type": "text",
			"x": 2082.1875,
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
			"versionNonce": 1491881852,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "RN8pSlnv",
			"type": "text",
			"x": 2107.7451171875,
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
			"versionNonce": 912225860,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "VSYla7Au",
			"type": "text",
			"x": 2090.63134765625,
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
			"versionNonce": 2049769468,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 2410,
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
			"versionNonce": 1260391876,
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
			"updated": 1795710359238,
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
			"id": "HDrCqEUR",
			"type": "text",
			"x": 2447.7587890625,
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
			"versionNonce": 17014908,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "AnZ8mmfP",
			"type": "text",
			"x": 2457.7451171875,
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
			"versionNonce": 987870532,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "lGVKdzSe",
			"type": "text",
			"x": 2447.2314453125,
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
			"versionNonce": 624046332,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 2060,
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
			"versionNonce": 587361476,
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
			"updated": 1795710359238,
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
			"id": "0FWXpqox",
			"type": "text",
			"x": 2063.84765625,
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
			"versionNonce": 1446687100,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "i69YSYlJ",
			"type": "text",
			"x": 2107.7451171875,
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
			"versionNonce": 1159738436,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "JWmwuuJU",
			"type": "text",
			"x": 2102.68310546875,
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
			"versionNonce": 1130308092,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "QgSz1wbv",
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
			"versionNonce": 2132347844,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "rm0PP1Il",
			"type": "text",
			"x": 1242,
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
			"versionNonce": 1671529084,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "rMYqPd5Z",
			"type": "text",
			"x": 2042,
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
			"versionNonce": 1124791108,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "ccYNGQTe",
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
			"versionNonce": 2109985532,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "Rd2pTy7g",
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
			"versionNonce": 257157828,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 2770,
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
			"versionNonce": 810029948,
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
				},
				{
					"id": "rtcardq37a1b2c3d",
					"type": "arrow"
				},
				{
					"id": "rtmycrd37e4f5g6h",
					"type": "arrow"
				}
			],
			"updated": 1795710359238,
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
			"id": "PoQYoobv",
			"type": "text",
			"x": 2798.8330078125,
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
			"versionNonce": 1720840772,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "84TE4i08",
			"type": "text",
			"x": 2843.5830078125,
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
			"versionNonce": 2037400572,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "e4XpTAvk",
			"type": "text",
			"x": 2799.607421875,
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
			"versionNonce": 1201867204,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"versionNonce": 1061053564,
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
			"updated": 1795710359238,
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
			"id": "T3AvlIGp",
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
			"versionNonce": 631583044,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "ja8T7pxI",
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
			"versionNonce": 1467249916,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "lSVoTiYj",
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
			"versionNonce": 1609984196,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 2770,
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
			"versionNonce": 261387644,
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
			"updated": 1795710359238,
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
			"id": "yvDfFHKc",
			"type": "text",
			"x": 2863.876953125,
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
			"versionNonce": 976531524,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "pnghTYsc",
			"type": "text",
			"x": 2843.5830078125,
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
			"versionNonce": 887121404,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "CsaLeybM",
			"type": "text",
			"x": 2801.1591796875,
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
			"versionNonce": 1413351364,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 2770,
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
			"versionNonce": 475678332,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "zl839nadnrvdpfys",
					"type": "arrow"
				}
			],
			"updated": 1795710359238,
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
			"id": "gHFSzpNw",
			"type": "text",
			"x": 2815.5029296875,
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
			"versionNonce": 573599556,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "T8shnM72",
			"type": "text",
			"x": 2841.634765625,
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
			"versionNonce": 717494012,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "U8z86r3y",
			"type": "text",
			"x": 2804.283203125,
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
			"versionNonce": 1684661956,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 2770,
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
			"versionNonce": 1553979260,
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
			"updated": 1795710359238,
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
			"id": "2WY6PMuR",
			"type": "text",
			"x": 2848.310546875,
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
			"versionNonce": 529034820,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "pplHee1B",
			"type": "text",
			"x": 2843.5830078125,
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
			"versionNonce": 1311737852,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "WooPcOIo",
			"type": "text",
			"x": 2799.21435546875,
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
			"versionNonce": 342492612,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"versionNonce": 1131751548,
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
			"updated": 1795710359238,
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
			"id": "ryXkPOcW",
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
			"versionNonce": 942452036,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "eUrHwPo0",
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
			"versionNonce": 808630524,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "uGlhJjUe",
			"type": "text",
			"x": 938.349609375,
			"y": 2022,
			"width": 623.30078125,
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
				"ipfcg5y7u5pt5314"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1078424454,
			"version": 3,
			"versionNonce": 741237956,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
			"link": null,
			"locked": false,
			"text": "Send REST requests and store responses from the backend; turns HTTP errors into one error shape\nSends requests with credentials so the browser adds the HttpOnly session cookie",
			"originalText": "Send REST requests and store responses from the backend; turns HTTP errors into one error shape\nSends requests with credentials so the browser adds the HttpOnly session cookie",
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
			"rawText": "Send REST requests and store responses from the backend; turns HTTP errors into one error shape\nSends requests with credentials so the browser adds the HttpOnly session cookie",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "IBM391VQ",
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
			"versionNonce": 1072314748,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 1280,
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
			"versionNonce": 906832964,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "dxegpu3nd1qbxxuc",
					"type": "arrow"
				}
			],
			"updated": 1795710359238,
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
			"id": "ZUWwyhqL",
			"type": "text",
			"x": 1391.083984375,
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
			"versionNonce": 1574808060,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "zHIVxXVX",
			"type": "text",
			"x": 1373.20361328125,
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
			"versionNonce": 933692356,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "8K8ZW07Q",
			"type": "text",
			"x": 1311.73486328125,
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
			"versionNonce": 1024395900,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 570,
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
			"versionNonce": 656010052,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "VGyqugW7",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
					0.21072796934865895,
					0.7892720306513406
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
			"id": "VGyqugW7",
			"type": "text",
			"x": 519.421875,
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
			"versionNonce": 1614830332,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 1370,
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
			"versionNonce": 113500868,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "lyELXQXc",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
					0.5172413793103449,
					0.5172413793103446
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
			"id": "lyELXQXc",
			"type": "text",
			"x": 1299.921875,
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
			"versionNonce": 569613180,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 2170,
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
			"versionNonce": 1564666436,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "bvfifiEX",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
					0.8237547892720308,
					0.8237547892720308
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
			"id": "bvfifiEX",
			"type": "text",
			"x": 2100.98828125,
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
			"versionNonce": 1013631996,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 630,
			"y": 700,
			"width": 2140,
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
			"versionNonce": 762642884,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "NTia2lM2",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
					1990,
					-340
				],
				[
					2060,
					-340
				],
				[
					2140,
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
					0.1250000000000035,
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
			"id": "NTia2lM2",
			"type": "text",
			"x": 2534.728759765625,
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
			"versionNonce": 1369959548,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 1430,
			"y": 700,
			"width": 1340,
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
			"versionNonce": 1853368644,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "M3ikZX7k",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
					1190,
					-295
				],
				[
					1260,
					-295
				],
				[
					1340,
					-295
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "mylist",
				"mode": "orbit",
				"fixedPoint": [
					0.7727272727272737,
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
			"id": "M3ikZX7k",
			"type": "text",
			"x": 2521.00830078125,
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
			"versionNonce": 1936522492,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 2230,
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
			"versionNonce": 61497540,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "2Fau3Z8O",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
			"id": "2Fau3Z8O",
			"type": "text",
			"x": 2511.242431640625,
			"y": 433.75,
			"width": 217.51513671875,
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
			"versionNonce": 725351804,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
			"link": null,
			"locked": false,
			"text": "Passes the star and option templates,\noptions, limits, loading state",
			"originalText": "Passes the star and option templates,\noptions, limits, loading state",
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
			"rawText": "Passes the star and option templates,\noptions, limits, loading state",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "p3ivbreo0gmf3u3i",
			"type": "arrow",
			"x": 460,
			"y": 765,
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
			"seed": 1269552334,
			"version": 2,
			"versionNonce": 883533892,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "2ibnnATn",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
			"id": "2ibnnATn",
			"type": "text",
			"x": 290.73828125,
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
			"versionNonce": 39251452,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 680,
			"y": 765,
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
			"seed": 838940170,
			"version": 2,
			"versionNonce": 626261956,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "JzqHlCSM",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
			"id": "JzqHlCSM",
			"type": "text",
			"x": 750.984130859375,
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
			"versionNonce": 163565180,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 1480,
			"y": 765,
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
			"seed": 1984634918,
			"version": 2,
			"versionNonce": 1304913732,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "N5nmALEy",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
			"id": "N5nmALEy",
			"type": "text",
			"x": 1550.984130859375,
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
			"versionNonce": 1647877884,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"versionNonce": 1919016644,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "QqPAUW2z",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
			"id": "QqPAUW2z",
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
			"versionNonce": 1145266044,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 940,
			"y": 830,
			"width": 1220,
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
			"versionNonce": 465659460,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "hUew3sLX",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
					-1130,
					55
				],
				[
					-1180,
					55
				],
				[
					-1220,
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
			"id": "hUew3sLX",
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
			"versionNonce": 136450044,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 1740,
			"y": 830,
			"width": 2020,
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
			"versionNonce": 247725508,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "g9H5Z3uS",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
					-1930,
					80
				],
				[
					-1980,
					80
				],
				[
					-2020,
					80
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "mycard",
				"mode": "orbit",
				"fixedPoint": [
					0.18181818181818285,
					0.8181818181818173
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
			"id": "g9H5Z3uS",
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
			"versionNonce": 769044604,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 2100,
			"y": 830,
			"width": 2380,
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
			"versionNonce": 1149740356,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "wYezgZV7",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
					-2290,
					105
				],
				[
					-2340,
					105
				],
				[
					-2380,
					105
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "form",
				"mode": "orbit",
				"fixedPoint": [
					0.18181818181817974,
					0.81818181818182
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
			"id": "wYezgZV7",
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
			"versionNonce": 1696809212,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 570,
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
			"versionNonce": 1651137732,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "eDTUSeQD",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
			"id": "eDTUSeQD",
			"type": "text",
			"x": 506.0537109375,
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
			"versionNonce": 361349500,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 1370,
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
			"versionNonce": 839525444,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "Cm9RExIe",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
			"id": "Cm9RExIe",
			"type": "text",
			"x": 1303.52099609375,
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
			"versionNonce": 1716269564,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 2170,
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
			"versionNonce": 423951300,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "CDQgihNe",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
			"id": "CDQgihNe",
			"type": "text",
			"x": 2123.75732421875,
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
			"versionNonce": 1181520508,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 2260,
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
			"versionNonce": 305718084,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "z4LoddEc",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
					0.9090909090909104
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
			"id": "z4LoddEc",
			"type": "text",
			"x": 2335.089599609375,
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
			"versionNonce": 1957487356,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 570,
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
			"versionNonce": 591649476,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "arYeBYd5",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
			"id": "arYeBYd5",
			"type": "text",
			"x": 508.589599609375,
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
			"versionNonce": 126821244,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 1370,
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
			"versionNonce": 1459872324,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "T7dO7A5l",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
			"id": "T7dO7A5l",
			"type": "text",
			"x": 1310.37646484375,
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
			"versionNonce": 1968526332,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 2170,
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
			"versionNonce": 878115268,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "k4ewRS6n",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
			"id": "k4ewRS6n",
			"type": "text",
			"x": 2121.95458984375,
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
			"versionNonce": 469857404,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 2520,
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
			"versionNonce": 911941956,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "ClXSghoo",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
					0.9090909090909091,
					0.09090909090909043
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
			"id": "ClXSghoo",
			"type": "text",
			"x": 2331.830078125,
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
			"versionNonce": 1230341372,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 1430,
			"y": 1170,
			"width": 1500,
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
			"versionNonce": 1148082372,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "ZZSIC9A2",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
					1220,
					25
				],
				[
					1500,
					25
				],
				[
					1500,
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
					0.6153846153846171,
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
			"id": "ZZSIC9A2",
			"type": "text",
			"x": 2588.945068359375,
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
			"versionNonce": 1121158524,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 2230,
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
			"versionNonce": 707698756,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "Z70PJGn4",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
			"id": "Z70PJGn4",
			"type": "text",
			"x": 2588.945068359375,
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
			"versionNonce": 1304262140,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 2900,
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
			"versionNonce": 259651524,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "LuoTrxk8",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
			"id": "LuoTrxk8",
			"type": "text",
			"x": 2842.185546875,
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
			"versionNonce": 924145276,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 520,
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
			"versionNonce": 1886281540,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "pFUbRrKA",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
					0.2727272727272727,
					0.7272727272727252
				]
			},
			"endBinding": {
				"elementId": "http",
				"mode": "orbit",
				"fixedPoint": [
					0.15238095238095242,
					0.15238095238095564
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
			"id": "pFUbRrKA",
			"type": "text",
			"x": 455.69189453125,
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
			"versionNonce": 1537025788,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 1320,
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
			"versionNonce": 359257796,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "puG9hSHy",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
					0.2727272727272717,
					0.7272727272727252
				]
			},
			"endBinding": {
				"elementId": "http",
				"mode": "orbit",
				"fixedPoint": [
					0.5333333333333333,
					0.46666666666667045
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
			"id": "puG9hSHy",
			"type": "text",
			"x": 1255.69189453125,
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
			"versionNonce": 802613116,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 2120,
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
			"versionNonce": 185228868,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "Yr8zzgm9",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
					0.27272727272727065,
					0.7272727272727252
				]
			},
			"endBinding": {
				"elementId": "http",
				"mode": "orbit",
				"fixedPoint": [
					0.9142857142857143,
					0.08571428571428706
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
			"id": "Yr8zzgm9",
			"type": "text",
			"x": 2055.69189453125,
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
			"versionNonce": 1208260604,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 620,
			"y": 1470,
			"width": 2180,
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
			"versionNonce": 439219652,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "qRMy1ss3",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
					2180,
					380
				],
				[
					2180,
					490
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "provapi",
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
					0.11538461538461539,
					0.1153846153846151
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
			"id": "qRMy1ss3",
			"type": "text",
			"x": 1650.02099609375,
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
			"versionNonce": 1613248636,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 1420,
			"y": 1470,
			"width": 1470,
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
			"versionNonce": 1072864580,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "4jjuamJ9",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
					1470,
					330
				],
				[
					1470,
					490
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "myapi",
				"mode": "orbit",
				"fixedPoint": [
					0.7272727272727283,
					0.727272727272727
				]
			},
			"endBinding": {
				"elementId": "urlcfg",
				"mode": "orbit",
				"fixedPoint": [
					0.46153846153846156,
					0.4615384615384604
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
			"id": "4jjuamJ9",
			"type": "text",
			"x": 2095.02099609375,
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
			"versionNonce": 1677969660,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 2220,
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
			"versionNonce": 632706244,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "nElMdcfS",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
					0.19230769230768865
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
			"id": "nElMdcfS",
			"type": "text",
			"x": 2540.02099609375,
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
			"versionNonce": 1998145916,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 1430,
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
			"versionNonce": 420944964,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "URF8W1fB",
					"type": "text"
				}
			],
			"updated": 1795710359238,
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
					0.5857142857142856,
					0.5857142857142833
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
			"id": "URF8W1fB",
			"type": "text",
			"x": 1371.490478515625,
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
			"versionNonce": 2091563516,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "I5b6NZs6",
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
			"versionNonce": 66253764,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"id": "Dre6g2OZ",
			"type": "text",
			"x": 1870,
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
			"versionNonce": 532290172,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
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
			"x": 1855,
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
			"versionNonce": 1684527940,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710359238,
			"link": null,
			"locked": false,
			"index": "b1a",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "rtcardq37a1b2c3d",
			"type": "arrow",
			"x": 2770,
			"y": 575,
			"width": 1770,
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
			"seed": 37000,
			"version": 2,
			"versionNonce": 1006934902,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "Rc37aRtn",
					"type": "text"
				}
			],
			"updated": 1795747206398,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					-1170,
					0
				],
				[
					-1570,
					0
				],
				[
					-1770,
					0
				],
				[
					-1770,
					125
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "headless",
				"mode": "orbit",
				"fixedPoint": [
					0.0001,
					0.796875
				]
			},
			"endBinding": {
				"elementId": "card",
				"mode": "orbit",
				"fixedPoint": [
					0.45454545454545453,
					0.0001
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b1b",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "Rc37aRtn",
			"type": "text",
			"x": 1132.080078125,
			"y": 558.75,
			"width": 135.83984375,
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
			"seed": 37200,
			"version": 2,
			"versionNonce": 1757249258,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795747206398,
			"link": null,
			"locked": false,
			"text": "Renders each item with\nthis template",
			"originalText": "Renders each item with\nthis template",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "rtcardq37a1b2c3d",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1c",
			"created": null,
			"hasTextLink": false,
			"rawText": "Renders each item with\nthis template",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "rtmycrd37e4f5g6h",
			"type": "arrow",
			"x": 2770,
			"y": 617,
			"width": 900,
			"height": 83,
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
			"seed": 37001,
			"version": 2,
			"versionNonce": 722320566,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "Rm37bRtn",
					"type": "text"
				}
			],
			"updated": 1795747206398,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					-170,
					0
				],
				[
					-295,
					0
				],
				[
					-900,
					0
				],
				[
					-900,
					83
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"elementId": "headless",
				"mode": "orbit",
				"fixedPoint": [
					0.0001,
					0.928125
				]
			},
			"endBinding": {
				"elementId": "mycard",
				"mode": "orbit",
				"fixedPoint": [
					0.7727272727272727,
					0.0001
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b1d",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "Rm37bRtn",
			"type": "text",
			"x": 2407.080078125,
			"y": 600.75,
			"width": 135.83984375,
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
			"seed": 37201,
			"version": 2,
			"versionNonce": 591532458,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795747206398,
			"link": null,
			"locked": false,
			"text": "Renders each item with\nthis template",
			"originalText": "Renders each item with\nthis template",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "rtmycrd37e4f5g6h",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b1e",
			"created": null,
			"hasTextLink": false,
			"rawText": "Renders each item with\nthis template",
			"labelPosition": null,
			"baseFontSize": null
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
		"scrollX": 757.8513351802374,
		"scrollY": 1007.9006560448361,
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