---

excalidraw-plugin: parsed
tags: [excalidraw]

---
==⚠  Switch to EXCALIDRAW VIEW in the MORE OPTIONS menu of this document. ⚠== You can decompress Drawing data with the command palette: 'Decompress current Excalidraw file'. For more info check in plugin's readme or on discord.

# Excalidraw Data

## Text Elements
Page ^sx1xc7n60eaa6xeo

[Container: React] ^w7kbanto6tcsrn4j

Pages of the application: provider page, review form page and My Reviews page ^d22g9arpf2ivwbgj

Rating Statistics ^awredokz2uemftcn

[Component: React] ^25w9rc8mtar6bq2o

Shows Overall and subcategory
averages, rating counts and
preset option percentages ^wnxhx5e29kfsuc5j

Provider Review List ^gbhx9akv48e8esoz

[Component: React] ^d05rk7b38nejp532

Shows the provider's reviews,
newest first ^khjaq4vkji4cfb7i

useProviderReviews ^6ou5w9h71ek51zxs

[Component: React] ^po12jsgy6dohftdc

Loads the statistics and
reviews of one provider ^pc5qywd9jfzku3mw

Provider Review API ^7hkal6laon49esj3

[Component: React] ^lak37u2tkh7i9y5j

Calls the rating-statistics and
provider reviews endpoints ^lhppdetvhogsouv5

My Review List ^3q07v7w24qr0h2kp

[Component: React] ^2u3sl4ha6tbuuyx1

Lists the customer's reviews
with Edit and Delete ^kysd20o796ywfzde

useMyReviews ^kipyz9vn1vk50upk

[Component: React] ^wnxiqnxzqvsh21m3

Loads and deletes the
customer's reviews ^du1nsfsjxdg57mul

My Review API ^qsfxc96w6c8myui4

[Component: React] ^yz70v1vy61xgbwvw

Calls the my reviews and delete
endpoints ^ecgowt2dfpenhw07

Review Form ^jpg7au0flnl02i5e

[Component: React] ^3n7bnowj1406q4h0

Stars for Overall, Service,
Friendliness and Room, preset
options and comment; creates or
edits a review ^m9gw4og550tkjybg

useReviewEligibility ^adpn198peh3mr35q

[Component: React] ^1cvvzhnzl00tq4ss

Checks that the customer is
signed in and may review this
provider ^btu0u4ltfvpzd4an

useReviewForm ^zv5u4gwzetwatcm1

[Component: React] ^56k73k1dfzpsltt7

Holds and validates the form,
saves the review ^qtxs622gjohhjvkr

Review Submission API ^sffnd64yrqrwb3gk

[Component: React] ^0aungt5jokkx3el1

Calls the eligibility, preset
options, create and edit
endpoints ^mzwqfimmjcnvham8

Provider Reviews
[Component Group] ^m9pkay27bcjzakwi

My Reviews
[Component Group] ^gxhfo8s6bzb1l6x6

Write Review
[Component Group] ^z5ugdnw0rgq8tmnd

Review Module
[Component Group] ^ekz74kxne4xvqkir

Review Components
[Container] ^t4khnziubgu2en94

Headless Components ^3zyyqtvrs8g5ri6o

[Container: React] ^sskho9barpyhaq37

Shared logic and templates with
no business concepts: Star
Rating, Option Picker, Remote
Data with loading and error views ^9qte1i1yv03ar12r

Reusable ^bdnlgrig8n88qyfj

[Container: React] ^0gf5hgfg0u9lux76

Atomic UI elements used by
components of pages ^ega0p36pnwae0mvq

URL Config ^e1ik23ka1qeacwjk

[Container: React] ^ef76xz8zhcsbuzbr

Global Configuration of Backend
URL ^83ooj899afw1irvu

HttpUtil ^ct9xlk5govn8f9zt

[Container: Axios] ^7siypyl856rma39x

Send REST requests and store responses from the backend; turns HTTP errors into one error shape; the browser adds the HttpOnly session cookie ^toc2x2drjms0wysy

Security ^dn8mhqi8xmtbxmrz

[Container: React] ^1r5umyk8rbedifkm

Tells whether a customer is
signed in and guards the review
form and My Reviews pages ^nrpicnbs0yc1e8e1

Session Storage ^qluxj8fyqthcbajn

[Container: Session Storage] ^4swuxtqm4j1ic04o

Keeps the signed-in customer's
id, role and display name for the
tab; holds no token ^4lkaid0srlby2k1g

State Management ^hqf64chotiijcemj

[Container: Redux] ^dif7iiqm2eve9r1j

Holds the signed-in session for
the whole frontend; holds no
review data ^okyahfr6kskaoddh

Frontend
[Software System] ^yc3jilkd9vlpipfc

Backend ^lgx50kc51ca34spl

[Software System] ^wmgj35fy3dshicta

Customer Portal microservices behind
the API Gateway ^2nx8lxum9sgyp6rr

Renders Provider Review List ^02iwq9ywdwrhpocs

Renders My Review List ^oexexmicvzg2p6bh

Renders Review Form for a provider
or a review to edit ^ajrfdhqfqgh7sb70

Loads the statistics and reviews ^e6gmp93q4e2pxyco

Deletes a review ^soky87fhsihcy6ro

Gets the provider's
statistics and reviews ^2dgrcmznq77u4usf

Lists and deletes the
customer's reviews ^dfne375wzt6sdsyz

Uses atomic UI elements ^tzmwam9bxqdcan32

Uses atomic UI elements ^vbreo0gmf3u3i7ew

Uses atomic UI elements ^ojwz73o7gpr79je5

Uses atomic UI elements ^w0718ykija9u6iul

Passes the star and
option templates ^lls7bdm94n5q070u

Passes fetch functions ^s51ao8evtg2ru8kp

Passes fetch functions ^1v6q0mzvno8tvgje

Sends REST requests ^00jrb081r441szmd

Sends REST requests ^apswgrcrkfh0igyl

Sends REST requests ^yqyr28l15zucss94

Reads backend URL ^65m0oqwyu7xhe0h6

Reads backend URL ^il0tzeq7jx839k15

Reads backend URL ^4sethhmv0i90lemy

Make API Calls
[REST over HTTPS, JSON] ^evbmul3cnjmvkvxc

Checks that the
customer is signed in ^fohipjhqejwtr51n

Includes Rating Statistics and
passes the provider's statistics ^wi10cwsgl0hckd9d

Reads the signed-in session ^vs2pane253yo87mv

Persists the signed-in session ^xbaxsv2bzpt9iw8w

Asks whether to show the form ^vdpfys1qj48picl6

Submits the review ^m8fqq32ralfjhjvo

Checks eligibility ^zaxebjwnqqwueodq

Gets preset options, saves the review ^jc47bwkiojfuo7jf

Passes fetch functions ^ybbis4cx714rqmyq

Passes fetch functions ^yct9h8pugwyipynt

Checks that the customer is signed in ^ns4mxb2if34dj477

Component Diagram: Review Components (Headless) ^dxegpu3nd1qbxxuc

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
calls elsewhere. ^7455cyegdzxvutnp

%%
## Drawing
```json
{
 "type": "excalidraw",
 "version": 2,
 "source": "excalidraw-c4-skill",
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
   "version": 1,
   "versionNonce": 217918239,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
   "link": null,
   "locked": false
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
   "version": 1,
   "versionNonce": 1731156701,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
   "link": null,
   "locked": false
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
   "version": 1,
   "versionNonce": 2012911716,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
   "link": null,
   "locked": false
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
   "version": 1,
   "versionNonce": 1741485374,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
   "link": null,
   "locked": false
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
   "version": 1,
   "versionNonce": 578859145,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
   "link": null,
   "locked": false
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
   "version": 1,
   "versionNonce": 138824621,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
   "link": null,
   "locked": false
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
   "version": 1,
   "versionNonce": 1167520199,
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
   "updated": 1795667913323,
   "link": null,
   "locked": false
  },
  {
   "id": "sx1xc7n60eaa6xeo",
   "type": "text",
   "x": 110,
   "y": 170,
   "width": 1500,
   "height": 25.0,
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
   "version": 1,
   "versionNonce": 695576492,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "w7kbanto6tcsrn4j",
   "type": "text",
   "x": 110,
   "y": 197,
   "width": 1500,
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
   "version": 1,
   "versionNonce": 572064014,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "d22g9arpf2ivwbgj",
   "type": "text",
   "x": 110,
   "y": 222,
   "width": 1500,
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
   "version": 1,
   "versionNonce": 1240661148,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1966903242,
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
   "updated": 1795667913323,
   "link": null,
   "locked": false
  },
  {
   "id": "awredokz2uemftcn",
   "type": "text",
   "x": 50,
   "y": 550,
   "width": 240,
   "height": 25.0,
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
   "version": 1,
   "versionNonce": 503360570,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "25w9rc8mtar6bq2o",
   "type": "text",
   "x": 50,
   "y": 577,
   "width": 240,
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
   "version": 1,
   "versionNonce": 2128445636,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "wnxhx5e29kfsuc5j",
   "type": "text",
   "x": 50,
   "y": 602,
   "width": 240,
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
   "version": 1,
   "versionNonce": 92779078,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 470462485,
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
   "updated": 1795667913323,
   "link": null,
   "locked": false
  },
  {
   "id": "gbhx9akv48e8esoz",
   "type": "text",
   "x": 530,
   "y": 550,
   "width": 240,
   "height": 25.0,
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
   "version": 1,
   "versionNonce": 1257276634,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "d05rk7b38nejp532",
   "type": "text",
   "x": 530,
   "y": 577,
   "width": 240,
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
   "version": 1,
   "versionNonce": 527426112,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "khjaq4vkji4cfb7i",
   "type": "text",
   "x": 530,
   "y": 602,
   "width": 240,
   "height": 35.0,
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
   "version": 1,
   "versionNonce": 1126950975,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1697281396,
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
   "updated": 1795667913323,
   "link": null,
   "locked": false
  },
  {
   "id": "6ou5w9h71ek51zxs",
   "type": "text",
   "x": 410,
   "y": 890,
   "width": 240,
   "height": 25.0,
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
   "version": 1,
   "versionNonce": 986126324,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "po12jsgy6dohftdc",
   "type": "text",
   "x": 410,
   "y": 917,
   "width": 240,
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
   "version": 1,
   "versionNonce": 590697417,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "pc5qywd9jfzku3mw",
   "type": "text",
   "x": 410,
   "y": 942,
   "width": 240,
   "height": 35.0,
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
   "version": 1,
   "versionNonce": 1994400834,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 2112381264,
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
   "updated": 1795667913323,
   "link": null,
   "locked": false
  },
  {
   "id": "7hkal6laon49esj3",
   "type": "text",
   "x": 410,
   "y": 1190,
   "width": 240,
   "height": 25.0,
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
   "version": 1,
   "versionNonce": 2051788440,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "lak37u2tkh7i9y5j",
   "type": "text",
   "x": 410,
   "y": 1217,
   "width": 240,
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
   "version": 1,
   "versionNonce": 813030471,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "lhppdetvhogsouv5",
   "type": "text",
   "x": 410,
   "y": 1242,
   "width": 240,
   "height": 35.0,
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
   "version": 1,
   "versionNonce": 676929232,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1220126939,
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
   "updated": 1795667913323,
   "link": null,
   "locked": false
  },
  {
   "id": "3q07v7w24qr0h2kp",
   "type": "text",
   "x": 950,
   "y": 550,
   "width": 240,
   "height": 25.0,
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
   "version": 1,
   "versionNonce": 1885726926,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "2u3sl4ha6tbuuyx1",
   "type": "text",
   "x": 950,
   "y": 577,
   "width": 240,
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
   "version": 1,
   "versionNonce": 24181907,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "kysd20o796ywfzde",
   "type": "text",
   "x": 950,
   "y": 602,
   "width": 240,
   "height": 35.0,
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
   "version": 1,
   "versionNonce": 2075004804,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 453023925,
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
   "updated": 1795667913323,
   "link": null,
   "locked": false
  },
  {
   "id": "kipyz9vn1vk50upk",
   "type": "text",
   "x": 950,
   "y": 890,
   "width": 240,
   "height": 25.0,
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
   "version": 1,
   "versionNonce": 1337220169,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "wnxiqnxzqvsh21m3",
   "type": "text",
   "x": 950,
   "y": 917,
   "width": 240,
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
   "version": 1,
   "versionNonce": 1330065940,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "du1nsfsjxdg57mul",
   "type": "text",
   "x": 950,
   "y": 942,
   "width": 240,
   "height": 35.0,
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
   "version": 1,
   "versionNonce": 837361714,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1439375069,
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
   "updated": 1795667913323,
   "link": null,
   "locked": false
  },
  {
   "id": "qsfxc96w6c8myui4",
   "type": "text",
   "x": 950,
   "y": 1190,
   "width": 240,
   "height": 25.0,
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
   "version": 1,
   "versionNonce": 1022166081,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "yz70v1vy61xgbwvw",
   "type": "text",
   "x": 950,
   "y": 1217,
   "width": 240,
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
   "version": 1,
   "versionNonce": 2011604549,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "ecgowt2dfpenhw07",
   "type": "text",
   "x": 950,
   "y": 1242,
   "width": 240,
   "height": 35.0,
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
   "version": 1,
   "versionNonce": 363185961,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 971778260,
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
   "updated": 1795667913323,
   "link": null,
   "locked": false
  },
  {
   "id": "jpg7au0flnl02i5e",
   "type": "text",
   "x": 1370,
   "y": 550,
   "width": 240,
   "height": 25.0,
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
   "version": 1,
   "versionNonce": 1588712439,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "3n7bnowj1406q4h0",
   "type": "text",
   "x": 1370,
   "y": 577,
   "width": 240,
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
   "version": 1,
   "versionNonce": 377010693,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "m9gw4og550tkjybg",
   "type": "text",
   "x": 1370,
   "y": 602,
   "width": 240,
   "height": 70.0,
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
   "version": 1,
   "versionNonce": 2072316189,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 798860566,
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
   "updated": 1795667913323,
   "link": null,
   "locked": false
  },
  {
   "id": "adpn198peh3mr35q",
   "type": "text",
   "x": 1370,
   "y": 890,
   "width": 240,
   "height": 25.0,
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
   "version": 1,
   "versionNonce": 2012665208,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "1cvvzhnzl00tq4ss",
   "type": "text",
   "x": 1370,
   "y": 917,
   "width": 240,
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
   "version": 1,
   "versionNonce": 1980350873,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "btu0u4ltfvpzd4an",
   "type": "text",
   "x": 1370,
   "y": 942,
   "width": 240,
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
   "version": 1,
   "versionNonce": 1117114007,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 888675241,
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
   "updated": 1795667913323,
   "link": null,
   "locked": false
  },
  {
   "id": "zv5u4gwzetwatcm1",
   "type": "text",
   "x": 1690,
   "y": 890,
   "width": 240,
   "height": 25.0,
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
   "version": 1,
   "versionNonce": 1823965744,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "56k73k1dfzpsltt7",
   "type": "text",
   "x": 1690,
   "y": 917,
   "width": 240,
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
   "version": 1,
   "versionNonce": 698308106,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "qtxs622gjohhjvkr",
   "type": "text",
   "x": 1690,
   "y": 942,
   "width": 240,
   "height": 35.0,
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
   "version": 1,
   "versionNonce": 1785648000,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 446025683,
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
   "updated": 1795667913323,
   "link": null,
   "locked": false
  },
  {
   "id": "sffnd64yrqrwb3gk",
   "type": "text",
   "x": 1370,
   "y": 1190,
   "width": 240,
   "height": 25.0,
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
   "version": 1,
   "versionNonce": 349638115,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "0aungt5jokkx3el1",
   "type": "text",
   "x": 1370,
   "y": 1217,
   "width": 240,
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
   "version": 1,
   "versionNonce": 596692158,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "mzwqfimmjcnvham8",
   "type": "text",
   "x": 1370,
   "y": 1242,
   "width": 240,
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
   "version": 1,
   "versionNonce": 80618805,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "m9pkay27bcjzakwi",
   "type": "text",
   "x": 22,
   "y": 1340,
   "width": 134.9,
   "height": 35.0,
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
   "version": 1,
   "versionNonce": 1407462965,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "gxhfo8s6bzb1l6x6",
   "type": "text",
   "x": 922,
   "y": 1340,
   "width": 134.9,
   "height": 35.0,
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
   "version": 1,
   "versionNonce": 2088736897,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "z5ugdnw0rgq8tmnd",
   "type": "text",
   "x": 1342,
   "y": 1340,
   "width": 134.9,
   "height": 35.0,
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
   "version": 1,
   "versionNonce": 724124476,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "ekz74kxne4xvqkir",
   "type": "text",
   "x": -8,
   "y": 1415,
   "width": 134.9,
   "height": 35.0,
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
   "version": 1,
   "versionNonce": 438659322,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "t4khnziubgu2en94",
   "type": "text",
   "x": -38,
   "y": 1490,
   "width": 134.9,
   "height": 35.0,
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
   "version": 1,
   "versionNonce": 1259547008,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 393861431,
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
   "updated": 1795667913323,
   "link": null,
   "locked": false
  },
  {
   "id": "3zyyqtvrs8g5ri6o",
   "type": "text",
   "x": 2250,
   "y": 550,
   "width": 260,
   "height": 25.0,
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
   "version": 1,
   "versionNonce": 31967135,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "sskho9barpyhaq37",
   "type": "text",
   "x": 2250,
   "y": 577,
   "width": 260,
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
   "version": 1,
   "versionNonce": 763142514,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "9qte1i1yv03ar12r",
   "type": "text",
   "x": 2250,
   "y": 602,
   "width": 260,
   "height": 70.0,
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
   "version": 1,
   "versionNonce": 632786265,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 2013741343,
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
   "updated": 1795667913323,
   "link": null,
   "locked": false
  },
  {
   "id": "bdnlgrig8n88qyfj",
   "type": "text",
   "x": -490,
   "y": 690,
   "width": 260,
   "height": 25.0,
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
   "version": 1,
   "versionNonce": 812397342,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "0gf5hgfg0u9lux76",
   "type": "text",
   "x": -490,
   "y": 717,
   "width": 260,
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
   "version": 1,
   "versionNonce": 1865866546,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "ega0p36pnwae0mvq",
   "type": "text",
   "x": -490,
   "y": 742,
   "width": 260,
   "height": 35.0,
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
   "version": 1,
   "versionNonce": 996441526,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1617543171,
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
   "updated": 1795667913323,
   "link": null,
   "locked": false
  },
  {
   "id": "e1ik23ka1qeacwjk",
   "type": "text",
   "x": 2250,
   "y": 1780,
   "width": 240,
   "height": 25.0,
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
   "version": 1,
   "versionNonce": 162519928,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "ef76xz8zhcsbuzbr",
   "type": "text",
   "x": 2250,
   "y": 1807,
   "width": 240,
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
   "version": 1,
   "versionNonce": 278526496,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "83ooj899afw1irvu",
   "type": "text",
   "x": 2250,
   "y": 1832,
   "width": 240,
   "height": 35.0,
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
   "version": 1,
   "versionNonce": 488223780,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 263102742,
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
   "updated": 1795667913323,
   "link": null,
   "locked": false
  },
  {
   "id": "ct9xlk5govn8f9zt",
   "type": "text",
   "x": 210,
   "y": 1780,
   "width": 1280,
   "height": 25.0,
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
   "version": 1,
   "versionNonce": 1311534568,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "7siypyl856rma39x",
   "type": "text",
   "x": 210,
   "y": 1807,
   "width": 1280,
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
   "version": 1,
   "versionNonce": 393140479,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "toc2x2drjms0wysy",
   "type": "text",
   "x": 210,
   "y": 1832,
   "width": 1280,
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
   "version": 1,
   "versionNonce": 2083576752,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1372911189,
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
   "updated": 1795667913323,
   "link": null,
   "locked": false
  },
  {
   "id": "dn8mhqi8xmtbxmrz",
   "type": "text",
   "x": 2250,
   "y": 1160,
   "width": 260,
   "height": 25.0,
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
   "version": 1,
   "versionNonce": 1503752332,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "1r5umyk8rbedifkm",
   "type": "text",
   "x": 2250,
   "y": 1187,
   "width": 260,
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
   "version": 1,
   "versionNonce": 630717988,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "nrpicnbs0yc1e8e1",
   "type": "text",
   "x": 2250,
   "y": 1212,
   "width": 260,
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
   "version": 1,
   "versionNonce": 1699254659,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 220654481,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "mysw7e7nafre6nxc",
     "type": "arrow"
    }
   ],
   "updated": 1795667913323,
   "link": null,
   "locked": false
  },
  {
   "id": "qluxj8fyqthcbajn",
   "type": "text",
   "x": 2250,
   "y": 1970,
   "width": 260,
   "height": 25.0,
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
   "version": 1,
   "versionNonce": 34677134,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "4swuxtqm4j1ic04o",
   "type": "text",
   "x": 2250,
   "y": 1997,
   "width": 260,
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
   "version": 1,
   "versionNonce": 296403599,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "4lkaid0srlby2k1g",
   "type": "text",
   "x": 2250,
   "y": 2022,
   "width": 260,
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
   "version": 1,
   "versionNonce": 1457354279,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 965055483,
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
   "updated": 1795667913323,
   "link": null,
   "locked": false
  },
  {
   "id": "hqf64chotiijcemj",
   "type": "text",
   "x": 2250,
   "y": 1370,
   "width": 260,
   "height": 25.0,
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
   "version": 1,
   "versionNonce": 421150790,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "dif7iiqm2eve9r1j",
   "type": "text",
   "x": 2250,
   "y": 1397,
   "width": 260,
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
   "version": 1,
   "versionNonce": 1421449203,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "okyahfr6kskaoddh",
   "type": "text",
   "x": 2250,
   "y": 1422,
   "width": 260,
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
   "version": 1,
   "versionNonce": 145865882,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "yc3jilkd9vlpipfc",
   "type": "text",
   "x": -548,
   "y": 2160,
   "width": 134.9,
   "height": 35.0,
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
   "version": 1,
   "versionNonce": 1280062280,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1677957669,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "3uac647ex3wf4nru",
     "type": "arrow"
    }
   ],
   "updated": 1795667913323,
   "link": null,
   "locked": false
  },
  {
   "id": "lgx50kc51ca34spl",
   "type": "text",
   "x": 710,
   "y": 2310,
   "width": 280,
   "height": 25.0,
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
   "version": 1,
   "versionNonce": 1205013879,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "wmgj35fy3dshicta",
   "type": "text",
   "x": 710,
   "y": 2337,
   "width": 280,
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
   "version": 1,
   "versionNonce": 348604517,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "2nx8lxum9sgyp6rr",
   "type": "text",
   "x": 710,
   "y": 2362,
   "width": 280,
   "height": 35.0,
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
   "version": 1,
   "versionNonce": 321535102,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 928467184,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "02iwq9ywdwrhpocs",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "page",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "plist",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "02iwq9ywdwrhpocs",
   "type": "text",
   "x": 547.9,
   "y": 396.875,
   "width": 204.20000000000002,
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
   "seed": 918067663,
   "version": 1,
   "versionNonce": 1167690975,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
   "link": null,
   "locked": false,
   "text": "Renders Provider Review List",
   "originalText": "Renders Provider Review List",
   "fontSize": 13,
   "fontFamily": 2,
   "textAlign": "center",
   "verticalAlign": "middle",
   "containerId": "8m1kgmtypyoee08j",
   "autoResize": true,
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 2038230567,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "oexexmicvzg2p6bh",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "page",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "mylist",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "oexexmicvzg2p6bh",
   "type": "text",
   "x": 989.35,
   "y": 396.875,
   "width": 161.3,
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
   "version": 1,
   "versionNonce": 1700217266,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1761397422,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "ajrfdhqfqgh7sb70",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "page",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "form",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "ajrfdhqfqgh7sb70",
   "type": "text",
   "x": 1366.45,
   "y": 388.75,
   "width": 247.10000000000002,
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
   "seed": 1152765147,
   "version": 1,
   "versionNonce": 1142884022,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
   "link": null,
   "locked": false,
   "text": "Renders Review Form for a provider\nor a review to edit",
   "originalText": "Renders Review Form for a provider\nor a review to edit",
   "fontSize": 13,
   "fontFamily": 2,
   "textAlign": "center",
   "verticalAlign": "middle",
   "containerId": "w7kf6wo6fjwhcz48",
   "autoResize": true,
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1018271818,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "e6gmp93q4e2pxyco",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "useprov",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "e6gmp93q4e2pxyco",
   "type": "text",
   "x": 483.6,
   "y": 826.875,
   "width": 232.8,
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
   "seed": 1091460003,
   "version": 1,
   "versionNonce": 674764759,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
   "link": null,
   "locked": false,
   "text": "Loads the statistics and reviews",
   "originalText": "Loads the statistics and reviews",
   "fontSize": 13,
   "fontFamily": 2,
   "textAlign": "center",
   "verticalAlign": "middle",
   "containerId": "tk4h8ybx1a090z6h",
   "autoResize": true,
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1526602420,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "soky87fhsihcy6ro",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "usemy",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "soky87fhsihcy6ro",
   "type": "text",
   "x": 1010.8,
   "y": 826.875,
   "width": 118.4,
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
   "version": 1,
   "versionNonce": 688705329,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1957592444,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "2dgrcmznq77u4usf",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "useprov",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "provapi",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "2dgrcmznq77u4usf",
   "type": "text",
   "x": 449.35,
   "y": 1133.75,
   "width": 161.3,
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
   "version": 1,
   "versionNonce": 581104450,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1035523993,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "dfne375wzt6sdsyz",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "usemy",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "myapi",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "dfne375wzt6sdsyz",
   "type": "text",
   "x": 992.925,
   "y": 1133.75,
   "width": 154.15,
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
   "version": 1,
   "versionNonce": 32329846,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1189007971,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "tzmwam9bxqdcan32",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "stats",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "reusable",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "tzmwam9bxqdcan32",
   "type": "text",
   "x": -224.22500000000002,
   "y": 696.875,
   "width": 168.45000000000002,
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
   "version": 1,
   "versionNonce": 1418522161,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 162070288,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "vbreo0gmf3u3i7ew",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "plist",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "reusable",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "vbreo0gmf3u3i7ew",
   "type": "text",
   "x": -224.22500000000002,
   "y": 721.875,
   "width": 168.45000000000002,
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
   "version": 1,
   "versionNonce": 1506681906,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 677256900,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "ojwz73o7gpr79je5",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "mylist",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "reusable",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "ojwz73o7gpr79je5",
   "type": "text",
   "x": -224.22500000000002,
   "y": 746.875,
   "width": 168.45000000000002,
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
   "version": 1,
   "versionNonce": 574651343,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 47338843,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "w0718ykija9u6iul",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "form",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "reusable",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "w0718ykija9u6iul",
   "type": "text",
   "x": -224.22500000000002,
   "y": 771.875,
   "width": 168.45000000000002,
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
   "version": 1,
   "versionNonce": 1467313846,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 482124686,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "lls7bdm94n5q070u",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "form",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "headless",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "lls7bdm94n5q070u",
   "type": "text",
   "x": 2050.075,
   "y": 588.75,
   "width": 139.85000000000002,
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
   "version": 1,
   "versionNonce": 1542393357,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1928917261,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "s51ao8evtg2ru8kp",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "usemy",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "headless",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "s51ao8evtg2ru8kp",
   "type": "text",
   "x": 2059.35,
   "y": 1031.875,
   "width": 161.3,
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
   "version": 1,
   "versionNonce": 1234864357,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 625358354,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "1v6q0mzvno8tvgje",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "useprov",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "headless",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "1v6q0mzvno8tvgje",
   "type": "text",
   "x": 2059.35,
   "y": 1053.875,
   "width": 161.3,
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
   "version": 1,
   "versionNonce": 1967087407,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1483707088,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "00jrb081r441szmd",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "provapi",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "http",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "00jrb081r441szmd",
   "type": "text",
   "x": 410.075,
   "y": 1716.875,
   "width": 139.85000000000002,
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
   "version": 1,
   "versionNonce": 1154698251,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1712150205,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "apswgrcrkfh0igyl",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "myapi",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "http",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "apswgrcrkfh0igyl",
   "type": "text",
   "x": 950.075,
   "y": 1716.875,
   "width": 139.85000000000002,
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
   "version": 1,
   "versionNonce": 1820336895,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 658753370,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "yqyr28l15zucss94",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "subapi",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "http",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "yqyr28l15zucss94",
   "type": "text",
   "x": 1370.075,
   "y": 1716.875,
   "width": 139.85000000000002,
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
   "version": 1,
   "versionNonce": 1149717979,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 2060741337,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "65m0oqwyu7xhe0h6",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "provapi",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "urlcfg",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "65m0oqwyu7xhe0h6",
   "type": "text",
   "x": 1362.225,
   "y": 1661.875,
   "width": 125.55000000000001,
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
   "version": 1,
   "versionNonce": 1800619287,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1560719138,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "il0tzeq7jx839k15",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "myapi",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "urlcfg",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "il0tzeq7jx839k15",
   "type": "text",
   "x": 1667.225,
   "y": 1611.875,
   "width": 125.55000000000001,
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
   "version": 1,
   "versionNonce": 1121826676,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 79465490,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "4sethhmv0i90lemy",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "subapi",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "urlcfg",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "4sethhmv0i90lemy",
   "type": "text",
   "x": 1912.225,
   "y": 1561.875,
   "width": 125.55000000000001,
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
   "version": 1,
   "versionNonce": 1878828647,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1712271714,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "evbmul3cnjmvkvxc",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "http",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "backend",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "evbmul3cnjmvkvxc",
   "type": "text",
   "x": 885.775,
   "y": 2233.75,
   "width": 168.45000000000002,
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
   "seed": 1029312287,
   "version": 1,
   "versionNonce": 923438503,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
   "link": null,
   "locked": false,
   "text": "Make API Calls\n[REST over HTTPS, JSON]",
   "originalText": "Make API Calls\n[REST over HTTPS, JSON]",
   "fontSize": 13,
   "fontFamily": 2,
   "textAlign": "center",
   "verticalAlign": "middle",
   "containerId": "3uac647ex3wf4nru",
   "autoResize": true,
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1494237203,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "fohipjhqejwtr51n",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "usemy",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "security",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "fohipjhqejwtr51n",
   "type": "text",
   "x": 2062.925,
   "y": 1111.75,
   "width": 154.15,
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
   "version": 1,
   "versionNonce": 488636023,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 795846958,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "wi10cwsgl0hckd9d",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "stats",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "wi10cwsgl0hckd9d",
   "type": "text",
   "x": 293.6,
   "y": 588.75,
   "width": 232.8,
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
   "seed": 819382096,
   "version": 1,
   "versionNonce": 1886944249,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
   "link": null,
   "locked": false,
   "text": "Includes Rating Statistics and\npasses the provider's statistics",
   "originalText": "Includes Rating Statistics and\npasses the provider's statistics",
   "fontSize": 13,
   "fontFamily": 2,
   "textAlign": "center",
   "verticalAlign": "middle",
   "containerId": "ee3jxp6irtkhyh3h",
   "autoResize": true,
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 100548014,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "vs2pane253yo87mv",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "security",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "state",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "vs2pane253yo87mv",
   "type": "text",
   "x": 2281.475,
   "y": 1311.875,
   "width": 197.05,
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
   "seed": 2094535869,
   "version": 1,
   "versionNonce": 574777757,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
   "link": null,
   "locked": false,
   "text": "Reads the signed-in session",
   "originalText": "Reads the signed-in session",
   "fontSize": 13,
   "fontFamily": 2,
   "textAlign": "center",
   "verticalAlign": "middle",
   "containerId": "hmrjiijaojnab5a2",
   "autoResize": true,
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1687231098,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "xbaxsv2bzpt9iw8w",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "state",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "session",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "xbaxsv2bzpt9iw8w",
   "type": "text",
   "x": 2440.75,
   "y": 1719.375,
   "width": 218.50000000000003,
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
   "seed": 1297792125,
   "version": 1,
   "versionNonce": 1558568023,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
   "link": null,
   "locked": false,
   "text": "Persists the signed-in session",
   "originalText": "Persists the signed-in session",
   "fontSize": 13,
   "fontFamily": 2,
   "textAlign": "center",
   "verticalAlign": "middle",
   "containerId": "mysw7e7nafre6nxc",
   "autoResize": true,
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1378643815,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "vdpfys1qj48picl6",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "useelig",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "vdpfys1qj48picl6",
   "type": "text",
   "x": 1334.325,
   "y": 826.875,
   "width": 211.35000000000002,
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
   "seed": 1649954573,
   "version": 1,
   "versionNonce": 188497951,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
   "link": null,
   "locked": false,
   "text": "Asks whether to show the form",
   "originalText": "Asks whether to show the form",
   "fontSize": 13,
   "fontFamily": 2,
   "textAlign": "center",
   "verticalAlign": "middle",
   "containerId": "4q36auzl839nadnr",
   "autoResize": true,
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1351071546,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "m8fqq32ralfjhjvo",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "form",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "useform",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "m8fqq32ralfjhjvo",
   "type": "text",
   "x": 1628.65,
   "y": 791.875,
   "width": 132.70000000000002,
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
   "version": 1,
   "versionNonce": 1032534046,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 771747693,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "zaxebjwnqqwueodq",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "useelig",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "subapi",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "zaxebjwnqqwueodq",
   "type": "text",
   "x": 1373.65,
   "y": 1141.875,
   "width": 132.70000000000002,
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
   "version": 1,
   "versionNonce": 174197670,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 637145101,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "jc47bwkiojfuo7jf",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "useform",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "subapi",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "jc47bwkiojfuo7jf",
   "type": "text",
   "x": 1535.725,
   "y": 1151.875,
   "width": 268.55,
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
   "seed": 2136655507,
   "version": 1,
   "versionNonce": 746462752,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
   "link": null,
   "locked": false,
   "text": "Gets preset options, saves the review",
   "originalText": "Gets preset options, saves the review",
   "fontSize": 13,
   "fontFamily": 2,
   "textAlign": "center",
   "verticalAlign": "middle",
   "containerId": "2scmw0korfi7p0e9",
   "autoResize": true,
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1124044362,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "ybbis4cx714rqmyq",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "useform",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "headless",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "ybbis4cx714rqmyq",
   "type": "text",
   "x": 2009.35,
   "y": 936.875,
   "width": 161.3,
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
   "version": 1,
   "versionNonce": 587449853,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 300751086,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "yct9h8pugwyipynt",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "useelig",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "headless",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "yct9h8pugwyipynt",
   "type": "text",
   "x": 1919.35,
   "y": 1076.875,
   "width": 161.3,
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
   "version": 1,
   "versionNonce": 1887763326,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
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
   "version": 1,
   "versionNonce": 1539328751,
   "isDeleted": false,
   "boundElements": [
    {
     "id": "ns4mxb2if34dj477",
     "type": "text"
    }
   ],
   "updated": 1795667913323,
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
    "elementId": "useelig",
    "focus": 0,
    "gap": 6
   },
   "endBinding": {
    "elementId": "security",
    "focus": 0,
    "gap": 6
   },
   "startArrowhead": null,
   "endArrowhead": "arrow",
   "elbowed": false
  },
  {
   "id": "ns4mxb2if34dj477",
   "type": "text",
   "x": 2005.725,
   "y": 1096.875,
   "width": 268.55,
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
   "version": 1,
   "versionNonce": 1953760383,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "dxegpu3nd1qbxxuc",
   "type": "text",
   "x": 60,
   "y": 40,
   "width": 727.8000000000001,
   "height": 35.0,
   "angle": 0,
   "strokeColor": "#1e1e1e",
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
   "version": 1,
   "versionNonce": 1675943165,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "7455cyegdzxvutnp",
   "type": "text",
   "x": 2660,
   "y": 120,
   "width": 466.00000000000006,
   "height": 210.0,
   "angle": 0,
   "strokeColor": "#1e1e1e",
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
   "version": 1,
   "versionNonce": 1623269622,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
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
   "lineHeight": 1.25
  },
  {
   "id": "neuqgsk48gq7t52n",
   "type": "rectangle",
   "x": 2645,
   "y": 105,
   "width": 496.00000000000006,
   "height": 240.0,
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
   "version": 1,
   "versionNonce": 1890732591,
   "isDeleted": false,
   "boundElements": [],
   "updated": 1795667913323,
   "link": null,
   "locked": false
  }
 ],
 "appState": {
  "gridSize": null,
  "viewBackgroundColor": "#ffffff"
 },
 "files": {}
}
```
%%