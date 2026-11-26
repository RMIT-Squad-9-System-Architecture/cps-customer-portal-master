---

excalidraw-plugin: parsed
tags: [excalidraw]

---
==⚠  Switch to EXCALIDRAW VIEW in the MORE OPTIONS menu of this document. ⚠== You can decompress Drawing data with the command palette: 'Decompress current Excalidraw file'. For more info check in plugin's readme or on discord.

# Excalidraw Data

## Text Elements
Review Components ^DFkcvKvv

[Container: React] ^C1gu43uL

Business components of the review feature; pass loaders, item templates, star and option templates, options, limits and loading state (internals in T37) ^jou3RCpz

Headless List ^lLXUN3Mr

[Component: React] ^IgFYkhYh

Shows a list of items
with the item template it
is given ^QPgn8PZO

Status View ^blMIqPlZ

[Component: React] ^3frW9PnA

Shows a loading or error
state from the values it
is given ^lrLYuyP2

useListData ^xQTbXWHd

[Component: React] ^gNx9Jrr6

Calls the given loader;
returns items, loading,
error and reload ^JwXgp1Iq

Star Rating ^KDpRnVnM

[Component: React] ^zQBaBtDG

Shows 1 to 5 stars with
the template it is given,
or a default star ^DLZ8HQn4

useStarRating ^T7ZJW7HY

[Component: React] ^4hoiiwNU

Holds the value, hover
and keyboard input ^75nGWNNq

Option Picker ^Ced7TodC

[Component: React] ^B47rPTJ5

Shows the choices it is
given and marks the
selected ones ^UziJxKWZ

Option Chip ^XOYrZTQR

[Component: React] ^yndvCdq8

Default template for one
choice ^zt4Slr8D

useOptionPicker ^YE2zB1yP

[Component: React] ^0NlVCvT8

Holds the selection and
stops at a selection
limit ^uZ27HDvR

Headless List
[Component Group] ^5tNrZmki

Star Rating
[Component Group] ^UL8XgvDS

Option Picker
[Component Group] ^CmIWxJSd

Headless Components
[Container] ^0lybfeWs

Reusable ^Hfi5G3LQ

[Container: React] ^fQNe9D7a

Atomic UI elements used by components of pages ^Txt258HG

Frontend
[Software System] ^nwsUa4Xe

Passes a loader and
an item template ^hM8nTJCr

Passes the
loading state ^7vKXIlzh

Passes the star template ^biT9E5jV

Passes the options, the limit
and the option template ^pjBt2uWp

Shows while loading
or on error ^NnCn15pm

Renders each choice
(default template) ^Uno9aB8g

Passes the loader; gets
items, loading and error ^njpnITv7

Reads and sets the value ^eC3RRhcK

Reads and toggles the selection ^ZwDFmSRq

Uses atomic UI elements ^uFkL6UR6

Uses atomic UI elements ^nFiSOEZL

Uses atomic UI elements ^FDTiJJ7p

Renders each item with the
passed template (item, reload) ^ALsSIW79

Component Diagram: Headless Components (Headless) ^Pfar9sKj

Legend
Light blue box: Component, a React function component or
custom hook inside Headless Components.
Blue box: neighbouring Container, shown without internals.
Solid frame: boundary (Software System or Container). Dashed
frame: group.
Each group is one headless unit: a hook with its default
templates. No name or description holds a business concept.
Arrows without a protocol are in-process: React props to UI
components, function calls to hooks. ^bOYVAPJy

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
			"x": -70,
			"y": 95,
			"width": 2220,
			"height": 1410,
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
			"seed": 432012834,
			"version": 2,
			"versionNonce": 60929778,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"index": "a0",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "b_hc",
			"type": "rectangle",
			"x": -20,
			"y": 525,
			"width": 2120,
			"height": 675,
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
			"seed": 1513353827,
			"version": 2,
			"versionNonce": 1236199726,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"index": "a1",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "g_pick",
			"type": "rectangle",
			"x": 1270,
			"y": 570,
			"width": 800,
			"height": 555,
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
			"seed": 1090465107,
			"version": 2,
			"versionNonce": 468846770,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"index": "a2",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "g_star",
			"type": "rectangle",
			"x": 880,
			"y": 570,
			"width": 320,
			"height": 555,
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
			"seed": 2036841682,
			"version": 2,
			"versionNonce": 1519752046,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"index": "a3",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "g_list",
			"type": "rectangle",
			"x": 10,
			"y": 570,
			"width": 280,
			"height": 555,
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
			"seed": 1974654570,
			"version": 2,
			"versionNonce": 1909596786,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"index": "a4",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "rc",
			"type": "rectangle",
			"x": 40,
			"y": 160,
			"width": 2000,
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
				"01gex3xckwurvt4z"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 479518158,
			"version": 2,
			"versionNonce": 1705833902,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "rmbl29z79h3ad4e9",
					"type": "arrow"
				},
				{
					"id": "tugwm33hsb8m79lc",
					"type": "arrow"
				},
				{
					"id": "s3qv4kai56ah8j23",
					"type": "arrow"
				},
				{
					"id": "73tjqxh1163iutjd",
					"type": "arrow"
				},
				{
					"id": "kzgl6cdsr778iktd",
					"type": "arrow"
				}
			],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "a5",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "DFkcvKvv",
			"type": "text",
			"x": 947.734375,
			"y": 170,
			"width": 184.53125,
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
				"01gex3xckwurvt4z"
			],
			"frameId": null,
			"roundness": null,
			"seed": 537302325,
			"version": 2,
			"versionNonce": 1342768178,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Review Components",
			"originalText": "Review Components",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "a6",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "C1gu43uL",
			"type": "text",
			"x": 983.5830078125,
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
				"01gex3xckwurvt4z"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1480633756,
			"version": 2,
			"versionNonce": 1411256302,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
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
			"index": "a7",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "jou3RCpz",
			"type": "text",
			"x": 574.64697265625,
			"y": 222,
			"width": 930.7060546875,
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
				"01gex3xckwurvt4z"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1870237752,
			"version": 2,
			"versionNonce": 276671986,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Business components of the review feature; pass loaders, item templates, star and option templates, options, limits and loading state (internals in T37)",
			"originalText": "Business components of the review feature; pass loaders, item templates, star and option templates, options, limits and loading state (internals in T37)",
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
			"id": "list",
			"type": "rectangle",
			"x": 40,
			"y": 600,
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
				"coyj2ekc82ajyi7q"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 421430113,
			"version": 2,
			"versionNonce": 32629294,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "rmbl29z79h3ad4e9",
					"type": "arrow"
				},
				{
					"id": "bs75qy0vvtfugo07",
					"type": "arrow"
				},
				{
					"id": "v2gtsfxhlofegro9",
					"type": "arrow"
				},
				{
					"id": "kzgl6cdsr778iktd",
					"type": "arrow"
				}
			],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "a9",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "lLXUN3Mr",
			"type": "text",
			"x": 89.970703125,
			"y": 610,
			"width": 120.05859375,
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
				"coyj2ekc82ajyi7q"
			],
			"frameId": null,
			"roundness": null,
			"seed": 810316790,
			"version": 2,
			"versionNonce": 943136690,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Headless List",
			"originalText": "Headless List",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aA",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "IgFYkhYh",
			"type": "text",
			"x": 87.7451171875,
			"y": 637,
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
				"coyj2ekc82ajyi7q"
			],
			"frameId": null,
			"roundness": null,
			"seed": 463307408,
			"version": 2,
			"versionNonce": 1645309038,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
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
			"index": "aB",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "QPgn8PZO",
			"type": "text",
			"x": 76.46923828125,
			"y": 662,
			"width": 147.0615234375,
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
				"coyj2ekc82ajyi7q"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2023400863,
			"version": 2,
			"versionNonce": 324819314,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Shows a list of items\nwith the item template it\nis given",
			"originalText": "Shows a list of items\nwith the item template it\nis given",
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
			"id": "status",
			"type": "rectangle",
			"x": 560,
			"y": 600,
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
				"z4omowrgj9qvgcd6"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 825912724,
			"version": 2,
			"versionNonce": 574992046,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "tugwm33hsb8m79lc",
					"type": "arrow"
				},
				{
					"id": "bs75qy0vvtfugo07",
					"type": "arrow"
				},
				{
					"id": "cth1kgbp49kx4uc6",
					"type": "arrow"
				}
			],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "aD",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "blMIqPlZ",
			"type": "text",
			"x": 617.3779296875,
			"y": 610,
			"width": 105.244140625,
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
				"z4omowrgj9qvgcd6"
			],
			"frameId": null,
			"roundness": null,
			"seed": 537604660,
			"version": 2,
			"versionNonce": 1362385714,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Status View",
			"originalText": "Status View",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aE",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "3frW9PnA",
			"type": "text",
			"x": 607.7451171875,
			"y": 637,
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
				"z4omowrgj9qvgcd6"
			],
			"frameId": null,
			"roundness": null,
			"seed": 719462189,
			"version": 2,
			"versionNonce": 1329047790,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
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
			"index": "aF",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "lrLYuyP2",
			"type": "text",
			"x": 593.73828125,
			"y": 662,
			"width": 152.5234375,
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
				"z4omowrgj9qvgcd6"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1951366905,
			"version": 2,
			"versionNonce": 539370738,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Shows a loading or error\nstate from the values it\nis given",
			"originalText": "Shows a loading or error\nstate from the values it\nis given",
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
			"id": "uselist",
			"type": "rectangle",
			"x": 40,
			"y": 920,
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
				"0nhks1d6826c36qj"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 23204748,
			"version": 2,
			"versionNonce": 2020629294,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "v2gtsfxhlofegro9",
					"type": "arrow"
				}
			],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "aH",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "xQTbXWHd",
			"type": "text",
			"x": 97.1923828125,
			"y": 930,
			"width": 105.615234375,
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
				"0nhks1d6826c36qj"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1308900645,
			"version": 2,
			"versionNonce": 1236842162,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "useListData",
			"originalText": "useListData",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aI",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "gNx9Jrr6",
			"type": "text",
			"x": 87.7451171875,
			"y": 957,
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
				"0nhks1d6826c36qj"
			],
			"frameId": null,
			"roundness": null,
			"seed": 344622676,
			"version": 2,
			"versionNonce": 1415103854,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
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
			"index": "aJ",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "JwXgp1Iq",
			"type": "text",
			"x": 80.73828125,
			"y": 982,
			"width": 138.5234375,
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
				"0nhks1d6826c36qj"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2136896470,
			"version": 2,
			"versionNonce": 1318260850,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Calls the given loader;\nreturns items, loading,\nerror and reload",
			"originalText": "Calls the given loader;\nreturns items, loading,\nerror and reload",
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
			"id": "star",
			"type": "rectangle",
			"x": 910,
			"y": 600,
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
				"uxbijni8cz6qba9c"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 992182081,
			"version": 2,
			"versionNonce": 1681516462,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "s3qv4kai56ah8j23",
					"type": "arrow"
				},
				{
					"id": "by8wh9w0teh8xoxf",
					"type": "arrow"
				},
				{
					"id": "422ym39n1di248hm",
					"type": "arrow"
				}
			],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "aL",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "KDpRnVnM",
			"type": "text",
			"x": 969.9755859375,
			"y": 610,
			"width": 100.048828125,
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
				"uxbijni8cz6qba9c"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1737872780,
			"version": 2,
			"versionNonce": 41693746,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Star Rating",
			"originalText": "Star Rating",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aM",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "zQBaBtDG",
			"type": "text",
			"x": 957.7451171875,
			"y": 637,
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
				"uxbijni8cz6qba9c"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1430126749,
			"version": 2,
			"versionNonce": 406634990,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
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
			"index": "aN",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "DLZ8HQn4",
			"type": "text",
			"x": 948.0244140625,
			"y": 662,
			"width": 143.951171875,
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
				"uxbijni8cz6qba9c"
			],
			"frameId": null,
			"roundness": null,
			"seed": 954172209,
			"version": 2,
			"versionNonce": 677059570,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Shows 1 to 5 stars with\nthe template it is given,\nor a default star",
			"originalText": "Shows 1 to 5 stars with\nthe template it is given,\nor a default star",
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
			"id": "usestar",
			"type": "rectangle",
			"x": 950,
			"y": 920,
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
				"dgil0xxcvtv80abs"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 571333033,
			"version": 2,
			"versionNonce": 1936348206,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "by8wh9w0teh8xoxf",
					"type": "arrow"
				}
			],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "aP",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "T7ZJW7HY",
			"type": "text",
			"x": 996.630859375,
			"y": 930,
			"width": 126.73828125,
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
				"dgil0xxcvtv80abs"
			],
			"frameId": null,
			"roundness": null,
			"seed": 410079045,
			"version": 2,
			"versionNonce": 238472626,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "useStarRating",
			"originalText": "useStarRating",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aQ",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "4hoiiwNU",
			"type": "text",
			"x": 997.7451171875,
			"y": 957,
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
				"dgil0xxcvtv80abs"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1765036514,
			"version": 2,
			"versionNonce": 799776366,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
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
			"index": "aR",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "75nGWNNq",
			"type": "text",
			"x": 990.3486328125,
			"y": 982,
			"width": 139.302734375,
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
				"dgil0xxcvtv80abs"
			],
			"frameId": null,
			"roundness": null,
			"seed": 271176623,
			"version": 2,
			"versionNonce": 691423090,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Holds the value, hover\nand keyboard input",
			"originalText": "Holds the value, hover\nand keyboard input",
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
			"id": "picker",
			"type": "rectangle",
			"x": 1300,
			"y": 600,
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
				"z7680lxcxn3c1hyq"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1176475500,
			"version": 2,
			"versionNonce": 1640603822,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "73tjqxh1163iutjd",
					"type": "arrow"
				},
				{
					"id": "cnrv3ijgrljxaylq",
					"type": "arrow"
				},
				{
					"id": "uacrzhv7yep8b4bl",
					"type": "arrow"
				}
			],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "aT",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "Ced7TodC",
			"type": "text",
			"x": 1349.9755859375,
			"y": 610,
			"width": 120.048828125,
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
				"z7680lxcxn3c1hyq"
			],
			"frameId": null,
			"roundness": null,
			"seed": 531877413,
			"version": 2,
			"versionNonce": 832604466,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Option Picker",
			"originalText": "Option Picker",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aU",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "B47rPTJ5",
			"type": "text",
			"x": 1347.7451171875,
			"y": 637,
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
				"z7680lxcxn3c1hyq"
			],
			"frameId": null,
			"roundness": null,
			"seed": 986435185,
			"version": 2,
			"versionNonce": 493705966,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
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
			"index": "aV",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "UziJxKWZ",
			"type": "text",
			"x": 1339.18994140625,
			"y": 662,
			"width": 141.6201171875,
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
				"z7680lxcxn3c1hyq"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1887109752,
			"version": 2,
			"versionNonce": 1054642930,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Shows the choices it is\ngiven and marks the\nselected ones",
			"originalText": "Shows the choices it is\ngiven and marks the\nselected ones",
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
			"id": "chip",
			"type": "rectangle",
			"x": 1820,
			"y": 600,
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
				"kyujzztx9b6ci2gw"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 626427438,
			"version": 2,
			"versionNonce": 421514542,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "cnrv3ijgrljxaylq",
					"type": "arrow"
				},
				{
					"id": "6b0ibvkzmla59qy0",
					"type": "arrow"
				}
			],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "aX",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "XOYrZTQR",
			"type": "text",
			"x": 1877.1923828125,
			"y": 610,
			"width": 105.615234375,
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
				"kyujzztx9b6ci2gw"
			],
			"frameId": null,
			"roundness": null,
			"seed": 495116127,
			"version": 2,
			"versionNonce": 1668375730,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Option Chip",
			"originalText": "Option Chip",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "aY",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "yndvCdq8",
			"type": "text",
			"x": 1867.7451171875,
			"y": 637,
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
				"kyujzztx9b6ci2gw"
			],
			"frameId": null,
			"roundness": null,
			"seed": 809110120,
			"version": 2,
			"versionNonce": 1380579182,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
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
			"index": "aZ",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "zt4Slr8D",
			"type": "text",
			"x": 1855.2900390625,
			"y": 662,
			"width": 149.419921875,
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
				"kyujzztx9b6ci2gw"
			],
			"frameId": null,
			"roundness": null,
			"seed": 2084120220,
			"version": 2,
			"versionNonce": 1225129586,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Default template for one\nchoice",
			"originalText": "Default template for one\nchoice",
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
			"id": "usepicker",
			"type": "rectangle",
			"x": 1300,
			"y": 920,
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
				"naf6hmtdbzbuupao"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 609436997,
			"version": 2,
			"versionNonce": 825547182,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "uacrzhv7yep8b4bl",
					"type": "arrow"
				}
			],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "ab",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "YE2zB1yP",
			"type": "text",
			"x": 1336.630859375,
			"y": 930,
			"width": 146.73828125,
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
				"naf6hmtdbzbuupao"
			],
			"frameId": null,
			"roundness": null,
			"seed": 26697861,
			"version": 2,
			"versionNonce": 1281450034,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "useOptionPicker",
			"originalText": "useOptionPicker",
			"fontSize": 20,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "ac",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "0NlVCvT8",
			"type": "text",
			"x": 1347.7451171875,
			"y": 957,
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
				"naf6hmtdbzbuupao"
			],
			"frameId": null,
			"roundness": null,
			"seed": 394561578,
			"version": 2,
			"versionNonce": 755594222,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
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
			"index": "ad",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "uZ27HDvR",
			"type": "text",
			"x": 1337.2314453125,
			"y": 982,
			"width": 145.537109375,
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
				"naf6hmtdbzbuupao"
			],
			"frameId": null,
			"roundness": null,
			"seed": 25571208,
			"version": 2,
			"versionNonce": 426412530,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Holds the selection and\nstops at a selection\nlimit",
			"originalText": "Holds the selection and\nstops at a selection\nlimit",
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
			"id": "5tNrZmki",
			"type": "text",
			"x": 22,
			"y": 1080,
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
			"seed": 307134263,
			"version": 2,
			"versionNonce": 1875953198,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Headless List\n[Component Group]",
			"originalText": "Headless List\n[Component Group]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "left",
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
			"id": "UL8XgvDS",
			"type": "text",
			"x": 892,
			"y": 1080,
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
			"seed": 1924827488,
			"version": 2,
			"versionNonce": 1193835442,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Star Rating\n[Component Group]",
			"originalText": "Star Rating\n[Component Group]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "left",
			"verticalAlign": "top",
			"containerId": null,
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "ag",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "CmIWxJSd",
			"type": "text",
			"x": 1282,
			"y": 1080,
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
			"seed": 811322236,
			"version": 2,
			"versionNonce": 2054410350,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Option Picker\n[Component Group]",
			"originalText": "Option Picker\n[Component Group]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "left",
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
			"id": "0lybfeWs",
			"type": "text",
			"x": -8,
			"y": 1155,
			"width": 141.6337890625,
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
			"seed": 1185916027,
			"version": 2,
			"versionNonce": 1942107506,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Headless Components\n[Container]",
			"originalText": "Headless Components\n[Container]",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "left",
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
			"id": "reusable",
			"type": "rectangle",
			"x": 40,
			"y": 1300,
			"width": 2000,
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
				"nre88vi3oe94xwdt"
			],
			"frameId": null,
			"roundness": {
				"type": 3
			},
			"seed": 1838469056,
			"version": 2,
			"versionNonce": 1220252334,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "cth1kgbp49kx4uc6",
					"type": "arrow"
				},
				{
					"id": "422ym39n1di248hm",
					"type": "arrow"
				},
				{
					"id": "6b0ibvkzmla59qy0",
					"type": "arrow"
				}
			],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "aj",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "Hfi5G3LQ",
			"type": "text",
			"x": 997.7490234375,
			"y": 1310,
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
				"nre88vi3oe94xwdt"
			],
			"frameId": null,
			"roundness": null,
			"seed": 909826292,
			"version": 2,
			"versionNonce": 1618917170,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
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
			"index": "ak",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "fQNe9D7a",
			"type": "text",
			"x": 983.5830078125,
			"y": 1337,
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
				"nre88vi3oe94xwdt"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1378194388,
			"version": 2,
			"versionNonce": 1968245998,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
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
			"index": "al",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "Txt258HG",
			"type": "text",
			"x": 883.97314453125,
			"y": 1362,
			"width": 312.0537109375,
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
				"nre88vi3oe94xwdt"
			],
			"frameId": null,
			"roundness": null,
			"seed": 1079599428,
			"version": 2,
			"versionNonce": 231014642,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Atomic UI elements used by components of pages",
			"originalText": "Atomic UI elements used by components of pages",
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
			"id": "nwsUa4Xe",
			"type": "text",
			"x": -58,
			"y": 1460,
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
			"seed": 1025117721,
			"version": 2,
			"versionNonce": 1572683566,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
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
			"index": "an",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "rmbl29z79h3ad4e9",
			"type": "arrow",
			"x": 85,
			"y": 270,
			"width": 0,
			"height": 330,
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
			"seed": 602900039,
			"version": 2,
			"versionNonce": 1461457586,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "hM8nTJCr",
					"type": "text"
				}
			],
			"updated": 1795710516680,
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
					0,
					330
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "rc",
				"fixedPoint": [
					0.0225,
					0.9774999999999998
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "list",
				"fixedPoint": [
					0.20454545454545456,
					0.20454545454545392
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "ao",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "hM8nTJCr",
			"type": "text",
			"x": 25.73828125,
			"y": 463.75,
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
			"seed": 620426497,
			"version": 2,
			"versionNonce": 1181297006,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Passes a loader and\nan item template",
			"originalText": "Passes a loader and\nan item template",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "rmbl29z79h3ad4e9",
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
			"id": "tugwm33hsb8m79lc",
			"type": "arrow",
			"x": 670,
			"y": 270,
			"width": 0,
			"height": 330,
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
			"seed": 1889326412,
			"version": 2,
			"versionNonce": 254471282,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "7vKXIlzh",
					"type": "text"
				}
			],
			"updated": 1795710516680,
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
					0,
					330
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "rc",
				"fixedPoint": [
					0.315,
					0.6849999999999999
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "status",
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
			"index": "aq",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "7vKXIlzh",
			"type": "text",
			"x": 633.13916015625,
			"y": 463.75,
			"width": 73.7216796875,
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
			"seed": 1963743281,
			"version": 2,
			"versionNonce": 2124270510,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Passes the\nloading state",
			"originalText": "Passes the\nloading state",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "tugwm33hsb8m79lc",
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
			"id": "s3qv4kai56ah8j23",
			"type": "arrow",
			"x": 1020,
			"y": 270,
			"width": 0,
			"height": 330,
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
			"seed": 1016261009,
			"version": 2,
			"versionNonce": 465079858,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "biT9E5jV",
					"type": "text"
				}
			],
			"updated": 1795710516680,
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
					0,
					330
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "rc",
				"fixedPoint": [
					0.49,
					0.5100000000000002
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "star",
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
			"index": "as",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "biT9E5jV",
			"type": "text",
			"x": 975.2014160156251,
			"y": 463.75,
			"width": 89.59716796875,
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
			"seed": 1746513887,
			"version": 2,
			"versionNonce": 75769326,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Passes the star\ntemplate",
			"originalText": "Passes the star template",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "s3qv4kai56ah8j23",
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
			"id": "73tjqxh1163iutjd",
			"type": "arrow",
			"x": 1410,
			"y": 270,
			"width": 0,
			"height": 330,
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
			"seed": 1577382358,
			"version": 2,
			"versionNonce": 296482802,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "pjBt2uWp",
					"type": "text"
				}
			],
			"updated": 1795710516680,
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
					0,
					330
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "rc",
				"fixedPoint": [
					0.6850000000000002,
					0.6849999999999997
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "picker",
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
			"index": "au",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "pjBt2uWp",
			"type": "text",
			"x": 1342.06103515625,
			"y": 455.625,
			"width": 135.8779296875,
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
			"seed": 1551600785,
			"version": 2,
			"versionNonce": 690305070,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Passes the options, the\nlimit\nand the option template",
			"originalText": "Passes the options, the limit\nand the option template",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "73tjqxh1163iutjd",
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
			"id": "bs75qy0vvtfugo07",
			"type": "arrow",
			"x": 260,
			"y": 665,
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
			"seed": 109279873,
			"version": 2,
			"versionNonce": 1359751602,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "NnCn15pm",
					"type": "text"
				}
			],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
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
					300,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "list",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "status",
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
			"index": "aw",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "NnCn15pm",
			"type": "text",
			"x": 351.103271484375,
			"y": 648.75,
			"width": 117.79345703125,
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
			"seed": 730911094,
			"version": 2,
			"versionNonce": 879362670,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Shows while loading\nor on error",
			"originalText": "Shows while loading\nor on error",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "bs75qy0vvtfugo07",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "ax",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "cnrv3ijgrljxaylq",
			"type": "arrow",
			"x": 1520,
			"y": 665,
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
			"seed": 2102208061,
			"version": 2,
			"versionNonce": 553657202,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "Uno9aB8g",
					"type": "text"
				}
			],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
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
					300,
					0
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "picker",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "chip",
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
			"index": "ay",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "Uno9aB8g",
			"type": "text",
			"x": 1608.935546875,
			"y": 648.75,
			"width": 122.12890625,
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
			"seed": 1285993036,
			"version": 2,
			"versionNonce": 152798382,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Renders each choice\n(default template)",
			"originalText": "Renders each choice\n(default template)",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "cnrv3ijgrljxaylq",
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
			"id": "v2gtsfxhlofegro9",
			"type": "arrow",
			"x": 150,
			"y": 730,
			"width": 0,
			"height": 190,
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
			"seed": 949790120,
			"version": 2,
			"versionNonce": 1271850290,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "njpnITv7",
					"type": "text"
				}
			],
			"updated": 1795710516680,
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
					190
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "list",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "uselist",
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
			"index": "b00",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "njpnITv7",
			"type": "text",
			"x": 81.715087890625,
			"y": 843.75,
			"width": 136.56982421875,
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
			"seed": 18811027,
			"version": 2,
			"versionNonce": 1222819566,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Passes the loader; gets\nitems, loading and error",
			"originalText": "Passes the loader; gets\nitems, loading and error",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "v2gtsfxhlofegro9",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b01",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "by8wh9w0teh8xoxf",
			"type": "arrow",
			"x": 1070,
			"y": 730,
			"width": 0,
			"height": 190,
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
			"seed": 208993173,
			"version": 2,
			"versionNonce": 987721458,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "eC3RRhcK",
					"type": "text"
				}
			],
			"updated": 1795710516680,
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
					190
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "star",
				"fixedPoint": [
					0.7272727272727273,
					0.727272727272727
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "usestar",
				"fixedPoint": [
					0.5454545454545444,
					0.4545454545454548
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b02",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "eC3RRhcK",
			"type": "text",
			"x": 1013.9914550781251,
			"y": 843.75,
			"width": 112.01708984375,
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
			"seed": 2100734280,
			"version": 2,
			"versionNonce": 2018029870,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Reads and sets the\nvalue",
			"originalText": "Reads and sets the value",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "by8wh9w0teh8xoxf",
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
			"id": "uacrzhv7yep8b4bl",
			"type": "arrow",
			"x": 1410,
			"y": 730,
			"width": 0,
			"height": 190,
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
			"seed": 392439508,
			"version": 2,
			"versionNonce": 314097842,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "ZwDFmSRq",
					"type": "text"
				}
			],
			"updated": 1795710516680,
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
					190
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "picker",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "usepicker",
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
			"index": "b04",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "ZwDFmSRq",
			"type": "text",
			"x": 1344.952392578125,
			"y": 843.75,
			"width": 130.09521484375,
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
			"seed": 2087196803,
			"version": 2,
			"versionNonce": 582376302,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Reads and toggles the\nselection",
			"originalText": "Reads and toggles the selection",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "uacrzhv7yep8b4bl",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b05",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "cth1kgbp49kx4uc6",
			"type": "arrow",
			"x": 730,
			"y": 730,
			"width": 0,
			"height": 570,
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
			"seed": 1675161663,
			"version": 2,
			"versionNonce": 1325521522,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "uFkL6UR6",
					"type": "text"
				}
			],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					520
				],
				[
					0,
					570
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "status",
				"fixedPoint": [
					0.7727272727272727,
					0.7727272727272722
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "reusable",
				"fixedPoint": [
					0.3450000000000001,
					0.3450000000000004
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b06",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "uFkL6UR6",
			"type": "text",
			"x": 685.9345703125,
			"y": 1233.75,
			"width": 88.130859375,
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
			"seed": 1595612627,
			"version": 2,
			"versionNonce": 2121579950,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Uses atomic UI\nelements",
			"originalText": "Uses atomic UI elements",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "cth1kgbp49kx4uc6",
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
			"id": "422ym39n1di248hm",
			"type": "arrow",
			"x": 925,
			"y": 730,
			"width": 0,
			"height": 570,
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
			"seed": 1724050946,
			"version": 2,
			"versionNonce": 1585560626,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "nFiSOEZL",
					"type": "text"
				}
			],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					520
				],
				[
					0,
					570
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "star",
				"fixedPoint": [
					0.06818181818181818,
					0.9318181818181791
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "reusable",
				"fixedPoint": [
					0.4425,
					0.44250000000000167
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b08",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "nFiSOEZL",
			"type": "text",
			"x": 880.9345703125,
			"y": 1233.75,
			"width": 88.130859375,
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
			"seed": 489748263,
			"version": 2,
			"versionNonce": 279762926,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Uses atomic UI\nelements",
			"originalText": "Uses atomic UI elements",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "422ym39n1di248hm",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b09",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "6b0ibvkzmla59qy0",
			"type": "arrow",
			"x": 1930,
			"y": 730,
			"width": 0,
			"height": 570,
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
			"seed": 1756923416,
			"version": 2,
			"versionNonce": 1059022322,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "FDTiJJ7p",
					"type": "text"
				}
			],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"points": [
				[
					0,
					0
				],
				[
					0,
					520
				],
				[
					0,
					570
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "chip",
				"fixedPoint": [
					0.5001,
					0.5001
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "reusable",
				"fixedPoint": [
					0.945,
					0.05500000000000165
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b0A",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "FDTiJJ7p",
			"type": "text",
			"x": 1885.9345703125,
			"y": 1233.75,
			"width": 88.130859375,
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
			"seed": 1255747635,
			"version": 2,
			"versionNonce": 1365748270,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Uses atomic UI\nelements",
			"originalText": "Uses atomic UI elements",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "6b0ibvkzmla59qy0",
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
			"id": "kzgl6cdsr778iktd",
			"type": "arrow",
			"x": 245,
			"y": 600,
			"width": 0,
			"height": 330,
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
			"seed": 53588114,
			"version": 2,
			"versionNonce": 434231218,
			"isDeleted": false,
			"boundElements": [
				{
					"id": "ALsSIW79",
					"type": "text"
				}
			],
			"updated": 1795710516680,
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
					0,
					-330
				]
			],
			"lastCommittedPoint": null,
			"startBinding": {
				"mode": "orbit",
				"elementId": "list",
				"fixedPoint": [
					0.931818181818182,
					0.06818181818181739
				]
			},
			"endBinding": {
				"mode": "orbit",
				"elementId": "rc",
				"fixedPoint": [
					0.10250000000000001,
					0.8975000000000002
				]
			},
			"startArrowhead": null,
			"endArrowhead": "arrow",
			"elbowed": false,
			"customData": {
				"legacyTextWrap": true
			},
			"index": "b0C",
			"created": null,
			"hasTextLink": false
		},
		{
			"id": "ALsSIW79",
			"type": "text",
			"x": 177.080078125,
			"y": 367.5,
			"width": 135.83984375,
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
			"seed": 1892631902,
			"version": 2,
			"versionNonce": 1334719598,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Renders each item with\nthe\npassed template (item,\nreload)",
			"originalText": "Renders each item with the\npassed template (item, reload)",
			"fontSize": 13,
			"fontFamily": 2,
			"textAlign": "center",
			"verticalAlign": "middle",
			"containerId": "kzgl6cdsr778iktd",
			"autoResize": true,
			"lineHeight": 1.25,
			"index": "b0D",
			"created": null,
			"hasTextLink": false,
			"rawText": "",
			"labelPosition": null,
			"baseFontSize": null
		},
		{
			"id": "Pfar9sKj",
			"type": "text",
			"x": 60,
			"y": 40,
			"width": 700.328125,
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
			"seed": 1285880339,
			"version": 2,
			"versionNonce": 1592791410,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Component Diagram: Headless Components (Headless)",
			"originalText": "Component Diagram: Headless Components (Headless)",
			"fontSize": 28,
			"fontFamily": 2,
			"textAlign": "left",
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
			"id": "bOYVAPJy",
			"type": "text",
			"x": 40,
			"y": 1540,
			"width": 392.95703125,
			"height": 175,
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
			"seed": 1165755,
			"version": 2,
			"versionNonce": 1424586414,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"text": "Legend\nLight blue box: Component, a React function component or\ncustom hook inside Headless Components.\nBlue box: neighbouring Container, shown without internals.\nSolid frame: boundary (Software System or Container). Dashed\nframe: group.\nEach group is one headless unit: a hook with its default\ntemplates. No name or description holds a business concept.\nArrows without a protocol are in-process: React props to UI\ncomponents, function calls to hooks.",
			"originalText": "Legend\nLight blue box: Component, a React function component or\ncustom hook inside Headless Components.\nBlue box: neighbouring Container, shown without internals.\nSolid frame: boundary (Software System or Container). Dashed\nframe: group.\nEach group is one headless unit: a hook with its default\ntemplates. No name or description holds a business concept.\nArrows without a protocol are in-process: React props to UI\ncomponents, function calls to hooks.",
			"fontSize": 14,
			"fontFamily": 2,
			"textAlign": "left",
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
			"id": "4iqmanc2sgp06wex",
			"type": "rectangle",
			"x": 25,
			"y": 1525,
			"width": 496.00000000000006,
			"height": 205,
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
			"seed": 1473524292,
			"version": 2,
			"versionNonce": 1636897586,
			"isDeleted": false,
			"boundElements": [],
			"updated": 1795710516680,
			"link": null,
			"locked": false,
			"index": "b0G",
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
		"scrollX": 358.2083897035663,
		"scrollY": 910.9301396701762,
		"zoom": {
			"value": 0.441279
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