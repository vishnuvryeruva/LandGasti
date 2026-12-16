# Landeed Find My Survey and Telangana cadastral data sources

Research date: 2026-12-06. Scope: Telangana-focused competitor behavior (especially Landeed), official GIS/land-record sources for lat/lng or map-click → survey number / village / khata / extent, related open-data programmes, and redistribution compliance notes. Confirmed vs inferred clearly marked.

## What does Landeed's Find My Survey do UX-wise (map click, search, what fields returned)?

### Takeaway
Landeed’s Telangana Find My Survey is a Mapbox satellite map with address/landmark geocode search, GPS locate, and plot-click; cadastral outlines render without login, but the survey-number readout is gated behind mobile OTP (or work-email) sign-in.

### Cited Findings
- Marketing copy states the tool finds survey number by address or landmark and returns survey number, village, mandal, and district. — [Landeed Find My Survey (Telangana)](https://web.landeed.com/telangana/find-my-survey)
- FAQ claims authenticity via connection to “government database Dharani & Bhumata portal,” with addresses overlaid on those records; documents are “for information purpose” and “cannot be used in any official or legal proceedings.” — [Landeed Find My Survey (Telangana)](https://web.landeed.com/telangana/find-my-survey)
- Live page UX (browser observation, 2026-12-06): Mapbox-branded map; prompt “Click your plot on the map”; search box placeholder “e.g. Hyderabad”; “Show my location”; geocode autocomplete for “Gachibowli Hyderabad” returned places such as Gachibowli, Hyderabad Central University, street-level Gachibowli addresses. — Observed at [web.landeed.com/telangana/find-my-survey](https://web.landeed.com/telangana/find-my-survey)
- After selecting Gachibowli, map zoomed to Indira Nagar / Gachibowli (~17.4400802, 78.3489168); white parcel outlines were visible; pin callout and bottom sheet: “Sign in to see the survey number for this spot” with +91 OTP and “Use your work email.” — Observed at [web.landeed.com/telangana/find-my-survey](https://web.landeed.com/telangana/find-my-survey)
- Network (browser-intercepted): `/api/places?action=details&query=<Google-style Place ID>` and `/api/places?action=address&query=<lat>,<lng>`; Mapbox satellite tiles; Mapbox style `acctformpbx/cld10kpqx000401rurbel93n6` (“landeed”); Facebook pixel event `map_spot_result` with `result=sign_in`. — Observed on [web.landeed.com/telangana/find-my-survey](https://web.landeed.com/telangana/find-my-survey)
- Related Survey Map product claims fields: survey number, village, mandal, district, vertex coordinates, Google Maps location; “basic non-certified” version free/instant; certified Tippan ~10–15 working days via Survey office; authenticity claimed via “Dharani and public records.” — [Landeed Telangana Survey Map](https://web.landeed.com/telangana/survey-map)
- Separate “Find My Property” product describes pin/survey placement on village map, EC-by-name, Bhu Bharati pahani, resurvey/subdivision tracing; schedule note “checked 24 Oct 2026.” — [Landeed Find My Property Telangana](https://web.landeed.com/products/telangana/find-my-property)
- App Store copy: search by survey number, owner name or address; “Point to the land on the map”; Telangana tippon / old village / Sethwar maps; disclaimer that Landeed is independent and does not represent government; “No record alteration or storage of government data” (product claim). — [Landeed App Store listing](https://apps.apple.com/in/app/landeed-land-records-bills/id1600425050)

### Inferences
- Unauthenticated users can browse/navigate cadastral outlines and geocode; **survey attributes (and likely village/mandal labels as text result)** are behind account creation — a lead-gen / freemium wall, not a fully free public lookup.
- Geocoding appears to use a Google Places–compatible Place ID path proxied through Landeed’s `/api/places`, while the basemap and cadastral vector layers are Mapbox-hosted.
- FAQ still says “Dharani & Bhumata” even though Telangana’s live RoR portal is now Bhu Bharati (see official sources section) — marketing lag or dual naming.

### Gaps
- Could not observe the post-login field payload (survey no., extent, khata, owner) without completing OTP.
- “Bhumata” portal identity was not independently verified in official Telangana docs during this pass.
- Exact click → attribute API path (beyond places geocode) was not returned while signed out.

---

## What backend/data sources do competitors likely use (state GIS, Bhuvan, paid vendors, scraped cadastral shapefiles)?

### Takeaway
Competitors almost certainly host **derived vector tiles / PMTiles** from state GIS (TGRAC/Bhunaksha, APSAC, KGIS, etc.) and/or community mirrors, over commercial basemaps—not live official public “survey APIs.” Landeed’s own hiring and Mapbox style confirm in-house GIS scraping/tiling pipelines.

### Cited Findings
- Landeed Senior GIS Engineer JD explicitly requires: parse government GIS portals, reverse-engineer schemas, scrape/automate ingestion, PostGIS, Mapbox/QGIS/ArcGIS, multi-state urban/peri-urban/rural datasets. — [YC Landeed Senior GIS Engineer](https://www.ycombinator.com/companies/landeed/jobs/YZ8WIvS-senior-gis-engineer)
- Landeed Mapbox style “landeed” includes custom vector tilesets `mapbox://acctformpbx.av8cbzih` with layers `surveysfgb_poly`, `surveysfgb_label` sourcing source-layer `surveys`; also tilesets `acctformpbx.d86eog9y`, `acctformpbx.70np32rx`, `acctformpbx.41ni0m77` (mandal points). — Mapbox style JSON for `acctformpbx/cld10kpqx000401rurbel93n6` (token observed on page; style URL under [api.mapbox.com](https://api.mapbox.com/styles/v1/acctformpbx/cld10kpqx000401rurbel93n6))
- Open community cadastral archive lists Telangana among state downloads; release notes for other states cite Bhuvan WMS, NCOG, and state ArcGIS REST (e.g. Rajasthan Rajdharaa) as scrape sources; license framing “CC0 1.0 but attribute datameet and original government source.” — [ramSeraph/indian_cadastrals](https://github.com/ramSeraph/indian_cadastrals/); [releases](https://github.com/ramSeraph/indian_cadastrals/releases)
- India village-finder PR documents Telangana cadastral PMTiles as `TRACGIS_Bhunaksha_Cadastrals.pmtiles` (~649 MB) sourced from TRACGIS/Bhunaksha via indian_cadastrals, with TG fields `Parcel_num`, `V_Name`, `Shape_Area`. — [india-village-finder PR #40](https://github.com/mchittineni/india-village-finder/pull/40)
- Landeed commercial API products advertise parcel query by survey number or coordinates, multi-state document procurement “read at source” where online else field pickup, and DILRMP-ready government modules—not a claim of exclusive government API partnership for cadastral polygons. — [Landeed Land Intelligence](https://www.landeed.com/products/land-intelligence); [Landeed API/MCP](https://www.landeed.com/products/api-mcp); [Landeed Government](https://www.landeed.com/solutions/government)
- LandGrid (consumer competitor) states it shows “publicly available survey boundaries,” is “not affiliated with any government,” and does not show owner names. — [LandGrid](https://www.landgrid.app/)
- 1acre Telangana page: coverage “All revenue villages”; format “Vector (GeoJSON) + Raster Tiles”; boundaries “derived from publicly available government records”; last verified July 2026. — [1acre Telangana survey numbers](https://1acre.in/find-any-survey-number/telangana)

### Inferences
- **Confirmed for Landeed UI stack:** Mapbox basemap + **self-hosted Mapbox vector tileset(s) named around “surveys/surveysfgb”** + Landeed `/api/places` geocoder + auth gate.
- **Likely cadastral provenance (inferred, high confidence):** Telangana TGRAC/TRACGIS Bhunaksha (and/or related CCLA survey layers), ingested offline into tiles—matching the same pattern used by open mirrors—not a documented public Dharani/Bhu Bharati REST “find survey by lat/lng” API.
- Bhuvan WMS appears in open-data scrape ecosystems for some states; Telangana competitor stacks observed here more strongly point to **state ArcGIS REST / Bhunaksha** than Bhuvan as the primary TG parcel source.
- No evidence in this research of a paid exclusive “official cadastral vendor” for Landeed’s free map feature; enterprise APIs appear to wrap portal fetches + field procurement.

### Gaps
- Exact upstream shapefile/service Landeed used to build `acctformpbx.av8cbzih` was not disclosed and was not reverse-engineered beyond tileset naming.
- Whether Landeed also queries live Bhu Bharati/Dharani for **textual** RoR after login was not observed.

---

## Official Telangana sources: Dharani, Bhu Bharati, TGRAC/IGIS-style GIS, CCLA, cadastral maps — public APIs? downloads? WMS?

### Takeaway
Telangana’s authoritative **textual RoR** is now **Bhu Bharati** (Dharani replaced 2025). Spatial cadastral services are exposed primarily as **TGRAC ArcGIS REST MapServers** (Bhunaksha, Bhubarathi, Abadi, etc.) and citizen GIS viewers—not as a documented open consumer lat/lng→survey JSON API or bulk shapefile download portal.

### Cited Findings
- **Bhu Bharati** launched as replacement for Dharani; Dharani deactivated per news. — [Deccan Chronicle](https://www.deccanchronicle.com/southern-states/telangana/bhu-bharati-portal-goes-live-replaces-dharani-1873120); [The News Minute comparison](https://www.thenewsminute.com/telangana/how-is-bhu-bharati-telanganas-new-land-records-system-different-from-dharani)
- Telangana Bhu Bharati (Record of Rights in Land) Act, 2025: RoR Portal named “Bhu Bharati”; extracts available online; repeals 2020 Pattadar Pass Books Act; statutory text replaces “Dharani” with “RoR Portal” in other Acts. — [Gazette Act PDF on bhubharati.telangana.gov.in](https://bhubharati.telangana.gov.in/assets/images/userManuals/Telangana_Gazette_Part_IV_B_Act_No_1_of_2025.pdf)
- Bhu Bharati GIS viewer exists at `bhubharati.telangana.gov.in/gis/` with village select / survey scale UI (citizen map, not documented API). — [Bhu Bharati GIS](https://bhubharati.telangana.gov.in/gis/)
- Magicbricks guide (secondary): Bhu Bharathi land search by survey/sub-division, PPB, or 11-digit Bhudhaar; mentions official LPM map view; lists LandGrid, Landeed, 1acre as unofficial map tools. — [Magicbricks Telangana survey maps](https://www.magicbricks.com/blog/telangana-land-survey-maps/151135.html)
- 1acre claims government portal typically requires survey number / owner / passbook first and does **not** offer map-first reverse lookup. — [1acre Telangana](https://1acre.in/find-any-survey-number/telangana)
- **MeeBhoomi** is Andhra Pradesh’s portal (Adangal / 1-B), not Telangana—common confusion. — [Agriva Bhu Bharati explainer](https://www.agriva.ai/blog/bhu-bharati-telangana-explained); [BigHaat state portal table](https://www.bighaat.com/kisan-vedika/blogs/how-to-check-land-records-online-state-wise-guide)
- Legacy Dharani homepage still referenced historically as CCLA Integrated Land Records Management System. — [dharani.telangana.gov.in](https://dharani.telangana.gov.in/homePage?lang=en)
- **TGRAC** (Telangana GeoSpatial / Planning) hosts Web GIS apps including Bhubharathi, Bhunaksha, Abadi, GHMC, HMDA, Forest, etc. — [TGRAC Web GIS](https://tgrac.telangana.gov.in/trac/webgis.php)
- Public ArcGIS REST root lists folders including `Bhunaksha_Folder`, `Bhubarathi_Folder`, `Abadi_Folder`, `CadastralAgricultureLULC`, `GHMCDockets_Folder`, `HMDA_Folder`, `StampsAndRegistrations_Folder`. — [tgrac.telangana.gov.in/arcgis/rest/services](https://tgrac.telangana.gov.in/arcgis/rest/services)
- `Bhunaksha_Folder` services: `Bhunaksha_Cadastral`, `Bhunaksha_query`, `Bhunaksha` MapServers. — [Bhunaksha_Folder](https://tgrac.telangana.gov.in/arcgis/rest/services/Bhunaksha_Folder)
- `Bhunaksha_Cadastral` MapServer: SR 4326; supports Export Map, Identify, Find (classic ArcGIS ops)—i.e. **service query/identify**, not a published OAuth consumer API product. — [Bhunaksha_Cadastral MapServer](https://tgrac.telangana.gov.in/arcgis/rest/services/Bhunaksha_Folder/Bhunaksha_Cadastral/MapServer)
- Example cadastral parcel layer (TGSRTC folder): “Cadastral Parcel (Base Survey No)” with fields `Base_Syno`, District, Mandal, Village, shape area; SR 4326; MaxRecordCount 1000; JSON query supported. — [RTC_Properties MapServer/1](https://tgrac.telangana.gov.in/arcgis/rest/services/TGSRTC_Folder/RTC_Properties/MapServer/1)
- `Abadi_Folder` includes Abadi_Admin, Abadi_Final, Abadi_Drone_Image, etc.—relevant to village inhabited (abadi) parcels / drone imagery, distinct from rural survey-number agriculture layers. — [Abadi_Folder](https://tgrac.telangana.gov.in/arcgis/rest/services/Abadi_Folder)
- BhuNaksha (NIC) lists Telangana among customized/integrated states; product is cadastral mapping software integrated with state ROR, not a national open download. — [bhunaksha.nic.in customization](https://bhunaksha.nic.in/bhunaksha/customization.jsp); [NIC BhuNaksha project](https://www.nic.gov.in/project/bhunaksha/)
- State-wise Bhu Naksha portal list (verified 28 Oct 2026 by LegiScore) notes Telangana Bhu Bharati home listed **no** public map service among information services that day (contrast other states’ `bhunaksha.*` portals). — [LegiScore Bhu Naksha state list](https://legiscore.in/blog/bhu-naksha-land-map-online-state-wise)
- Legacy/alternate hostnames appear in catalogs: `tracgis.telangana.gov.in`, `tgracgis.telangana.gov.in/Bhunaksha`. — [Dateno catalog](https://dateno.io/registry/catalog/temp00005943/); [Bhunaksha ULB](http://tgracgis.telangana.gov.in/Bhunaksha/BN/home.aspx)
- CCLA Telangana cited by 1acre as land administration authority: `ccla.telangana.gov.in`; certified copies via MeeSeva. — [1acre Telangana](https://1acre.in/find-any-survey-number/telangana)

### Inferences
- **Confirmed official spatial access pattern:** ArcGIS Server REST (query/identify/export) under TGRAC + citizen GIS UIs (Bhu Bharati GIS / Bhunaksha apps). This can power lat/lng → parcel **if** Identify/Query-by-geometry is enabled on the relevant layer—but it is **not** a supported SLA’d public product API.
- **No confirmed** official bulk shapefile open-data download for statewide Telangana cadastral parcels on data.gov.in-style portals in this research pass.
- “IGIS” as a branded Telangana product was not found as a current public name; TGRAC/TRACGIS WebGIS is the operational state GIS stack observed.
- Multi-state expansion requires **per-state** RoR portals + per-state GIS (BhuNaksha variants, KGIS, APSAC, MahaBhuNaksha, etc.).

### Gaps
- Did not exhaustively test Identify-by-point success rates / auth walls / CAPTCHA on every TGRAC layer.
- Bhudhaar / LPM official schema and public API availability not verified from primary technical docs.
- Terms of use for automated querying of tgrac ArcGIS services not located in this pass.

---

## Coverage: rural survey numbers vs urban municipal plots; accuracy caveats

### Takeaway
Consumer map tools primarily cover **revenue survey-number / cadastral parcels** (rural and peri-urban). Dense urban municipal plots (GHMC/HMDA/ULB property systems) are separate layers; cadastral sketches are widely described as indicative, often based on older surveys, and unsafe as legal boundary proof.

### Cited Findings
- 1acre FAQ: tool covers survey numbers from revenue records (agricultural and peri-urban); “Urban plot numbers under municipal records may not be available yet.” — [1acre Survey Number Lookup FAQ](https://1acre.in/find-any-survey-number)
- LandGrid Telangana claims 33 districts, 10,800+ villages, 38 lakh+ parcels; independent, reference-only. — [LandGrid](https://www.landgrid.app/)
- Deedwise / Bhu-Naksha explainer: maps labelled indicative; proportions approximate; digitised from old chain-and-rope surveys; can drift from GPS and registered sale plans; not title proof. — [Deedwise Bhu-Naksha guide](https://www.deedwise.ai/blog/bhu-naksha-cadastral-map-survey-number)
- Landeed Find My Property notes resurvey, subdivision renumbering, mandal redraws can make old deed survey numbers obsolete. — [Landeed Find My Property](https://web.landeed.com/products/telangana/find-my-property)
- News on Bhu Bharati: abadi and non-agriculture lands to be maintained separately; survey map at registration emphasized to reduce boundary disputes; Dharani-era errors can carry into Bhu Bharati. — [The News Minute](https://www.thenewsminute.com/telangana/how-is-bhu-bharati-telanganas-new-land-records-system-different-from-dharani); [Agriva](https://www.agriva.ai/blog/bhu-bharati-telangana-explained)
- TGRAC hosts distinct **GHMC Dockets**, **HMDA**, **Abadi** GIS apps—signaling urban/municipal and abadi datasets are departmental, not the same as village survey grids. — [TGRAC Web GIS](https://tgrac.telangana.gov.in/trac/webgis.php)
- Open TG Bhunaksha PMTiles field sample uses `Parcel_num` / `V_Name`—village cadastral schema, not municipal property ID. — [india-village-finder PR #40](https://github.com/mchittineni/india-village-finder/pull/40)

### Inferences
- Map-click → survey number works best outside core municipal property-card regimes; in Hyderabad IT corridor (e.g. Gachibowli) parcel outlines may still appear from revenue cadastral overlays, but legal identity may be PTIN/door number/GHMC docket rather than rural-style survey/sub-division alone.
- Accuracy risks: georeference drift, stale subdivisions, resurvey renumbering, locked/wrong RoR entries, and mismatch between visual cadastral and registered extent.

### Gaps
- Quantitative accuracy studies (RMSE vs ground control) for Telangana Bhunaksha layers were not found.
- Exact Hyderabad GHMC vs revenue survey overlap policy not researched in depth.

---

## Other competitors (NoBroker, Square Yards, local land apps, 99acres) — how do they get survey/plot data?

### Takeaway
Major listing portals (99acres, Magicbricks, NoBroker) mostly **publish guides to official portals**, not first-class map-click survey products. Dedicated local apps (LandGrid, 1acre, Landeed) host derived cadastral layers; NoBroker forum answers point users to state revenue map portals.

### Cited Findings
- **LandGrid:** free map tap → survey number, village, mandal/taluk, district, computed area; GPS/coords/village search; no owner names; paid village PDF; 8 states including Telangana. — [LandGrid](https://www.landgrid.app/)
- **1acre:** map-first pin/village search; shows boundary + survey number; freemium lookup limits; states data derived from government cadastral maps; Telangana + multi-state tool. — [1acre Telangana](https://1acre.in/find-any-survey-number/telangana); [1acre lookup FAQ](https://1acre.in/find-any-survey-number)
- **Magicbricks:** editorial content listing Bhu Bharathi + LandGrid + Landeed + 1acre; not itself the GIS host. — [Magicbricks blog](https://www.magicbricks.com/blog/telangana-land-survey-maps/151135.html)
- **99acres:** how-to articles for AP Bhunaksha / survey number concepts; directs users to state portals. — [99acres Bhunaksha AP](https://www.99acres.com/articles/bhunaksha-andhra-pradesh.html); [99acres survey number explainer](https://www.99acres.com/articles/all-you-need-to-know-about-a-land-survey-number.html)
- **NoBroker forum:** users told to use Karnataka Bhoomi revenue maps / Maharashtra Bhulekh & MahaBhuNaksha—not a NoBroker-hosted cadastral product. — [NoBroker property map forum](https://www.nobroker.in/forum/how-to-find-map-of-my-property/); [NoBroker Maharashtra survey FAQ](https://www.nobroker.in/forum/how-to-find-survey-number-of-land-in-maharashtra/)
- Square Yards: no dedicated map-click survey product surfaced in this search pass (gap below).

### Inferences
- Competitive set for “find survey by map” in Telangana is **Landeed, LandGrid, 1acre** (plus niche GIS apps), not the big classifieds platforms.
- Data acquisition pattern across niche apps: scrape/mirror state GIS → vector tiles → optional auth/paywall; textual RoR still fetched from official portals or human procurement.

### Gaps
- Square Yards / 99acres product UIs were not browser-tested for hidden survey tools.
- Paid data vendors (e.g. enterprise title plants) not inventoried.

---

## SVAMITVA, DILRMP — relevant open data?

### Takeaway
SVAMITVA and DILRMP are **modernisation programmes**, not turnkey nationwide open cadastral APIs. data.gov.in’s SVAMITVA catalog entry had **no downloadable dataset** when fetched; useful open artifacts are uneven state GIS services and community mirrors.

### Cited Findings
- data.gov.in SVAMITVA catalog: scheme description; “No Result Found” / empty groups for downloadable data in the fetched page. — [data.gov.in SVAMITVA catalog](https://www.data.gov.in/catalog/survey-villages-abadi-and-mapping-improvised-technology-village-areas-svamitva)
- SVAMITVA official site offers drone-survey status and GIS dashboard (programme monitoring), not parcel GeoJSON dumps. — [svamitva.nic.in drone survey](https://svamitva.nic.in/svamitva/getDroneSurvey.html); [GIS dashboard](http://svamitva.nic.in/svamitva/gis-dashboard.html)
- TGRAC `Abadi_Folder` with drone image layers aligns thematically with abadi/drone survey work but is a state GIS service, not a labelled SVAMITVA open dump. — [Abadi_Folder](https://tgrac.telangana.gov.in/arcgis/rest/services/Abadi_Folder)
- Landeed government marketing claims “DILRMP ready modules” and multi-language record structuring—product positioning, not proof of public DILRMP open API. — [Landeed Government](https://www.landeed.com/solutions/government)
- NIC BhuNaksha is the DILRMP-era cadastral software stack used across many states. — [NIC BhuNaksha](https://www.nic.gov.in/project/bhunaksha/)
- Community indian_cadastrals aggregates Bhuvan/NCOG/state GIS extracts with incomplete coverage notes. — [indian_cadastrals releases](https://github.com/ramSeraph/indian_cadastrals/releases)

### Inferences
- For Telangana map→survey features, **TGRAC Bhunaksha / Bhu Bharati GIS** is more actionable today than SVAMITVA open data.
- SVAMITVA matters for **abadi/property card** villages where drone parcels exist; do not assume SVAMITVA replaces revenue survey numbers statewide.

### Gaps
- Telangana-specific SVAMITVA completion % and public parcel access path not quantified from primary SOI/MoPR datasets.
- DILRMP 3.0 / ULPIN API status for Telangana not verified from DoLR primary docs in this pass.

---

## Legal / compliance notes for redistributing cadastral survey data as a free consumer feature

### Takeaway
DST 2021 geospatial liberalisation broadly allows Indian entities to publish maps without prior security licences, but **state portal terms, copyright in map compilations, misleading “official” branding, and personal-data (owner) exposure** remain the practical constraints. Competitors universally label layers as reference-only.

### Cited Findings
- DST Guidelines (15 Feb 2021): for Indian entities, no prior approval/licence for collecting, generating, disseminating, publishing geospatial data/maps within India (with negative-list attribute caveats; self-certification regime). — [DST Guidelines portal](https://geospatial.dst.gov.in/Guidelines.aspx); [PIB announcement](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1698196)
- PIB: “All geospatial data produced using public funds, except classified… will be made accessible… to all Indian Entities” (policy statement; implementation still uneven). — [PIB](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1698196)
- Bhu-Naksha NIC copyright policy: material may be reproduced free if accurate, not misleading/derogatory, source acknowledged; third-party copyright excluded; framing in pages not allowed. — [bhunaksha.nic.in policy](https://bhunaksha.nic.in/bhunaksha/policy.jsp)
- Legal commentary: maps copyrightable; geospatial databases need originality for copyright; SOI maps historically restricted; DST liberalisation coexists with Copyright Act / Official Secrets / publication instructions complexity. — [AMLegals maps copyright](https://amlegals.com/understanding-the-copyrightability-of-maps-in-india/); [SpicyIP geospatial deregulation](https://spicyip.com/2021/03/of-geospatial-data-deregulation-intellectual-property-and-personal-data-protection.html)
- Consumer apps’ own disclaimers: LandGrid “not official”; 1acre “not for legal proceedings”; Landeed Tippan/passbook copies informational only. — [LandGrid](https://www.landgrid.app/); [1acre FAQ](https://1acre.in/find-any-survey-number); [Landeed Find My Survey](https://web.landeed.com/telangana/find-my-survey)

### Inferences
- A free consumer “find survey by map” feature is **commercially practised** under reference-only framing; legal comfort is higher for **geometry + survey number + village hierarchy** than for republishing **owner/khata personal data**.
- Risk controls used by competitors: no “government affiliated” claim; informational disclaimer; push users to MeeSeva/Bhu Bharati for certified copies; auth walls / rate limits.
- Scraping ArcGIS REST may still violate site ToS even if DST mapping policy is liberal—compliance review should cover portal terms + IT Act + state revenue rules, not only DST guidelines.
- Multi-state: each state’s RoR portal ToS and BhuNaksha deployment policy can differ (NIC policy ≠ every state mirror).

### Gaps
- No formal legal opinion obtained; notes are research pointers only.
- Telangana-specific copyright / ToS text for TGRAC ArcGIS redistribution not retrieved.
- DPDP Act implications for displaying pattadar names on a free map were not researched in depth.

---

## Cross-cutting confirmation matrix (quick reference)

| Claim | Status |
| --- | --- |
| Landeed map UX: search + click + Mapbox + sign-in wall | **Confirmed** (browser) |
| Landeed returns survey/village/mandal/district after login | **Claimed** by marketing; **not observed** post-auth |
| Landeed cadastral polygons from Mapbox tileset `surveys` | **Confirmed** (style JSON) |
| Landeed source = live official Dharani API | **Unconfirmed**; FAQ claim conflicts with Dharani shutdown / no public API found |
| TGRAC ArcGIS cadastral MapServers exist | **Confirmed** |
| Official TG lat/lng→survey public API product | **Not found** |
| MeeBhoomi = Telangana | **False** (AP only) |
| SVAMITVA bulk open cadastral on data.gov.in | **Not found** (empty catalog) |
| Competitors host derived public cadastral layers | **Confirmed** pattern (LandGrid, 1acre, open mirrors; Landeed tiles) |
