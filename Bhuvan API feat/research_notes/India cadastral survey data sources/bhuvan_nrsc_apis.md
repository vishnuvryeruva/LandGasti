# Bhuvan NRSC NG Maps and cadastral APIs

Research compiled 2026-12-06. Focus: India cadastral/survey layers on Bhuvan (NRSC/ISRO), official OGC/API surfaces, Telangana vs state portals, licensing, and third-party integration patterns. Primary sources preferred; network probes of live GetCapabilities noted explicitly as observed 2026-12-06.

## What is https://bhuvan.nrsc.gov.in/ngmaps and what layers does it expose?

### Takeaway
NG Maps is Bhuvan’s modern 2D/map viewer UI exposing admin hierarchy (State → District → Taluk → Village) plus a toggleable **Cadastral Boundary** overlay, infrastructure, and hydrology layers; cadastral parcel coverage is state-limited and Bhuvan itself labels georeferenced cadastre as planning-only, not regulatory.

### Cited Findings
- The NG Maps science/viewer UI lists Admin controls for **State, District, Taluk, Village, Cadastral Boundary**, plus Infrastructure (Rail, Road), Hydrology (Drainage, Basin, Subbasin, Watershed, WaterBody), Labels, Sat Data, and base maps (Base Map / Hybrid / Terrain / Overlay) — [Bhuvan NG Maps science](https://bhuvan.nrsc.gov.in/ngmaps/science); [Bhuvan NG Maps](https://bhuvan.nrsc.gov.in/ngmaps).
- Bhuvan 2D viewer includes a **Cadastral Boundary** layer with explicit disclaimer: “Georeferenced Cadastral data available in this portal can be used for planning and development purposes and is not valid for measurements and regulatory applications.” — [Bhuvan 2D Viewer](https://bhuvan-app1.nrsc.gov.in/bhuvan2d/bhuvan/bhuvan2d.php).
- Bhuvan “Know Your Resources” (KYR) states parcel-wise information depends on cadastral availability and lists **six states**: Andhra Pradesh, Assam, Haryana, Kerala, Tamil Nadu, Telangana; cadastral reference URLs point to State Portals and Bhuvan-2D — [Bhuvan KYR demo](https://bhuvanlite.nrsc.gov.in/kyrdemo/).
- Live WMS GetCapabilities on `bhuvan-vec1` (observed 2026-12-06) exposes many cadastral layer names including national aggregates and state codes, e.g. `cadastral:cad_india`, `cadastral:cadastral_india`, `cadastral:AP_Cad`, `cadastral:AS_Cad`, `cadastral:HR_Cad`, `cadastral:KL_Cad`, `cadastral:TG_Cad`, `cadastral:tn_cad`, `cadastral:CG_CAD`, `cadastral:WB_cad`, plus SIS-DP Phase-2 district layers (e.g. `cadastral:Telangana_Cad_sisdp_p2`, many `*_Cad_sisdp_p2`) and Telangana-specific `TS_RAD_CADASTRAL` / `sdv:TS_RAD_Cadastral_*` — source: live response from [bhuvan-vec1 WMS GetCapabilities](https://bhuvan-vec1.nrsc.gov.in/bhuvan/wms?SERVICE=WMS&REQUEST=GetCapabilities&VERSION=1.1.1) (network observation).
- Live WMS GetCapabilities on `bhuvan-vec3` (observed 2026-12-06) exposes numerous Telangana **CDMA** (municipal) cadastral map layers, e.g. `cdma:CDMA_Warangal_Cadastral_Map`, `cdma:CDMA_Nizamabad_Cadastral_Map`, `cdma:cdma_cadastralmap` — source: live response from [bhuvan-vec3 OWS GetCapabilities](https://bhuvan-vec3.nrsc.gov.in/bhuvan/ows?service=WMS&version=1.3.0&request=GetCapabilities) (network observation).
- A GetMap/style error for `cadastral:Telangana_Cad_sisdp_p2` referenced an attribute named `par_num` (parcel/survey-number style field), confirming parcel-number attributes exist in at least some Telangana cadastral WMS styles — network observation against [bhuvan-vec1 WMS](https://bhuvan-vec1.nrsc.gov.in/bhuvan/wms) (2026-12-06).

### Inferences
- NG Maps is a presentation front-end over Bhuvan’s GeoServer/WMS vector stack; “Cadastral Boundary” in the UI maps to layers in the `cadastral:` workspace (and related state layers), not a separate documented REST “survey number API.”
- KYR’s “6 states” list is the practical consumer-facing coverage claim for parcel-wise info; WMS also lists Chhattisgarh/West Bengal and district SIS-DP layers, so backend coverage may be broader/partial than the KYR marketing list.
- Survey numbers appear as map labels/attributes on cadastral polygons when zoomed/queried; they are not a first-class Bhuvan API product category alongside Village Geocoding / LULC stats.

### Gaps
- No official NRSC page found that enumerates NG Maps layer schema, zoom thresholds, or which states’ survey numbers are labeled vs boundary-only.
- Spot GetFeatureInfo probes for `TG_Cad` / `AS_Cad` / `KL_Cad` at sample bbox returned empty FeatureCollections (2026-12-06); attribute schemas were not captured from live query—likely scale/extent dependent or sparse at chosen points.
- Exact relationship between UI “Cadastral Boundary” toggle and specific layer names (`cad_india` vs `TG_Cad` vs SIS-DP) is inferred from naming/network patterns, not documented by NRSC.

## Are there official Bhuvan APIs, GeoServer/WMS/WFS endpoints, OGC services, or developer programs for parcel/cadastral layers?

### Takeaway
Bhuvan publishes OGC **WMS/WMTS** (GeoServer) openly discoverable via GetCapabilities, and a separate tokenized **Bhuvan API** for proximity/geocoding/LULC/routing—but **no official cadastral/parcel REST API** is listed; WFS for `bhuvan-vec1` reported itself disabled when probed.

### Cited Findings
- Official Bhuvan API catalog lists only: Postal & Hospital Details; Village Geocoding; Village Reverse Geocoding; LULC 50K/250K (and AOI-wise) statistics; Shortest Path; Ellipsoid→Geoid — **no cadastral/survey/parcel endpoint** — [Bhuvan API](https://bhuvan-app1.nrsc.gov.in/api/index.php); [Bhuvan API root](https://bhuvan-app1.nrsc.gov.in/api/).
- Third-party docs and community usage describe Bhuvan API access via registration + **Access Token** (often cited as ~24h validity) for LULC/routing themes — [OutSystems ShortestPath_API notes](https://www.outsystems.com/forge/component-overview/14265/shortestpath-apiindia-o11); [GIS Stack Exchange LULC example](https://gis.stackexchange.com/questions/486044/decrease-in-built-up-area-of-telangana-india-obtained-from-bhuvan-api-lulc-250k); account/profile entrypoint — [Bhuvan CAS profile](https://bhuvan-cas1.nrsc.gov.in/new_cas_files/WebClientProfile.php?r=).
- Bhuvan Thematic Services help states thematic services are OGC-compliant **WMS and WMTS** consumable by any OGC-compliant application, and points users to a Policy when using them in applications — [Web Services help](https://bhuvan-app1.nrsc.gov.in/thematic/thematic/help/html/web_services.htm).
- Catalogued OGC endpoints for Bhuvan GeoServer include WMS 1.1.1/1.3.0, WFS, WCS, WPS, TMS at `https://bhuvan-vec3.nrsc.gov.in/bhuvan/ows` (and gwc TMS) — [dateno.io registry entry](https://dateno.io/registry/catalog/cdi00005126/).
- Community documentation lists common WMS bases: `https://bhuvan-vec1.nrsc.gov.in/bhuvan/wms`, `https://bhuvan-vec2.nrsc.gov.in/bhuvan/wms`, raster `bhuvan-ras*`, thematic via app1 — [India Data Atlas – Bhuvan OGC](https://indiadataatlas.deccanspatial.com/chapters/ch06-apis/bhuvan-ogc/); [India Data and GIS Portals list](https://github.com/DraconainDevil/India-Data-and-GIS-Portals/blob/main/GIS%20Service%20Portals.md).
- Bhuvan Store documents thematic WMS/WMTS URLs (LULC, land degradation, NUIS, AMRUT, SIS-DP, etc.) — primarily natural-resource themes, not a cadastral download catalog — [Bhuvan Store](https://bhuvan-app1.nrsc.gov.in/2dresources/bhuvanstore.php).
- Live probe (2026-12-06): `DescribeLayer` for `cadastral:TG_Cad` returned WFS URLs pointing at `https://bhuvan-vec1.nrsc.gov.in/bhuvan/wfs?`, but `DescribeFeatureType` for the same typeName returned **`Service WFS is disabled`** — network observation.
- India Data Atlas claims “No Login for WMS | Login for WFS Downloads” and “Free for non-commercial use” — [India Data Atlas – Bhuvan OGC](https://indiadataatlas.deccanspatial.com/chapters/ch06-apis/bhuvan-ogc/) (secondary source; not an NRSC primary policy page).
- A Dec 2025 Reddit thread from a Hyderabad developer reports inability to find documented REST/WMS cadastral access for an app and asks for legal options — [r/landsurveying thread](https://www.reddit.com/r/landsurveying/comments/1ptuy64/how_to_legally_access_isro_bhuvan_cadastral_map/).

### Inferences
- For parcel/survey display, the only *official-ish* machine interface is **WMS GetMap + GetFeatureInfo** against cadastral layers discovered via GetCapabilities—not the tokenized Bhuvan API suite.
- Bulk vector export via WFS cannot be treated as a supported public path on `bhuvan-vec1` as of the 2026-12-06 probe (service disabled), even though DescribeLayer advertises WFS.
- “Developer program” for Bhuvan effectively means: (1) free CAS registration + short-lived tokens for listed APIs; (2) consume published WMS/WMTS for thematic/admin layers; (3) for hosting *your* government data *on* Bhuvan, follow data-sharing/NOC process in the User Handbook—not a cadastral open-data API.

### Gaps
- No primary NRSC developer guide found that authorizes or documents cadastral WMS consumption in third-party consumer apps.
- Rate limits / quotas for WMS tile requests are not documented on pages reviewed.
- Whether WFS is enabled on other Bhuvan hosts (`vec2`/`vec3`) for cadastral types was not exhaustively verified beyond `vec1` disablement and `vec3` CDMA WMS listing.

## For Telangana and other major states, what cadastral layers appear on Bhuvan vs state portals?

### Takeaway
Telangana appears on Bhuvan as `cadastral:TG_Cad`, SIS-DP, RAD, and many CDMA municipal layers, but the authoritative consumer land-records + LPM experience in 2026 is **state Bhu Bharati / TRACGIS–Bhunaksha**, not Bhuvan; community extracts for Telangana come from TRACGIS, while Assam/Kerala extracts often cite Bhuvan WMS.

### Cited Findings
- Bhuvan KYR includes **Telangana** among six states with cadastral parcel data — [Bhuvan KYR](https://bhuvanlite.nrsc.gov.in/kyrdemo/).
- Live WMS layers include `cadastral:TG_Cad`, `cadastral:Telangana_Cad_sisdp_p2`, `TS_RAD_CADASTRAL` / `TS_RAD_CADASTRAL_New`, village RAD layers under `sdv:TS_RAD_Cadastral_*`, and dozens of `cdma:CDMA_*_Cadastral_Map` town layers on vec3 — network observation of [vec1](https://bhuvan-vec1.nrsc.gov.in/bhuvan/wms?SERVICE=WMS&REQUEST=GetCapabilities) and [vec3](https://bhuvan-vec3.nrsc.gov.in/bhuvan/ows?service=WMS&version=1.3.0&request=GetCapabilities) (2026-12-06).
- Bhuvan State Viewer for Telangana (`/state/TS`) page content emphasizes FP/FI, infrastructure, settlements—not a rich cadastral control surface in the fetched HTML — [Bhuvan State TS](https://bhuvan-app1.nrsc.gov.in/state/TS).
- Telangana’s official citizen portal **Bhu Bharati** provides Aadhaar-authenticated ROR-1B, ownership history, survey details and **Land Parcel Maps (LPM)** with survey number, boundaries, extent, geo-referenced location — [Bhu Bharati home](https://bhubharati.telangana.gov.in/homePage?lang=en); GIS UI — [Bhu Bharati GIS](https://bhubharati.telangana.gov.in/gis/).
- Dec 2026 news: Telangana minister states Dharani was abolished / replaced by Bhu Bharathi; second-phase statewide land survey to begin 1 Jan, targeting completion in ~1.5 years; registration, survey, and Bhu Bharathi to be integrated — [New Indian Express, 6 Dec 2026](https://www.newindianexpress.com/states/telangana/2026/Dec/06/second-phase-of-land-survey-to-begin-on-january-1-ponguleti).
- Community cadastral release for Telangana is sourced from **TRACGIS / Bhunaksha**, not Bhuvan: “Source: Telangana Remote Sensing Applications Centre - https://tgrac.telangana.gov.in/trac/” with tiles at indianopenmaps — [ramSeraph indian_cadastrals Telangana release](https://github.com/ramSeraph/indian_cadastrals/releases/tag/telangana).
- Contrast: Assam and Kerala releases in the same repo cite **Bhuvan** + `bhuvan-vec1.nrsc.gov.in/bhuvan/wms` as source — [Assam release](https://github.com/ramSeraph/indian_cadastrals/releases); [Kerala release](https://github.com/ramSeraph/indian_cadastrals/releases/tag/kerala).
- India village-finder project documents Telangana parcels as **TRACGIS**, Andhra as APSAC, Karnataka as KGIS, Tamil Nadu as TNGIS, Kerala as Bhuvan — [mchittineni/india-village-finder](https://github.com/mchittineni/india-village-finder); TG/KA PR notes fields `Parcel_num`, `V_Name`, `Shape_Area` for Telangana PMTiles — [PR #40](https://github.com/mchittineni/india-village-finder/pull/40).
- Third-party catalog lists Telangana GIS endpoints: `http://trac.telangana.gov.in/trac/webgis.php` and ArcGIS REST `http://tracgis.telangana.gov.in/arcgis/rest/services` — [India GIS Service Portals](https://github.com/DraconainDevil/India-Data-and-GIS-Portals/blob/main/GIS%20Service%20Portals.md).
- Aggregator notes for Telangana (as of Oct 2026 scrape): DILRMP-MIS high RoR computerisation but very low map digitisation/linkage percentages; cadastral plot maps attributed to TRACGIS Bhunaksha; SVAMITVA: 5 villages notified/surveyed, 0 property cards distributed — [indiapropertyregister Telangana](https://indiapropertyregister.com/state/telangana) (secondary aggregator; treat metrics as provisional).
- Commercial/consumer app “Telangana LandGrid” claims survey boundaries/survey numbers from “publicly accessible NRSC Bhuvan portal,” disclaims government affiliation and legal use — [techavenuelabs/tslandgrid](https://github.com/techavenuelabs/tslandgrid).

### Inferences
- For a Telangana “find survey number from map” product, **Bhu Bharati LPM / TRACGIS** is the state system of record for parcels; Bhuvan is a parallel/hosting visualization channel with overlapping but not necessarily identical or current geometry.
- Bhuvan’s CDMA cadastral layers appear to be town/ULB cadastral maps (municipal), distinct from statewide revenue survey parcels.
- State portals elsewhere (Haryana BhuNaksha, Rajasthan Bhu-Naksha, TNGIS, APSAC, KGIS) are often richer/fresher than Bhuvan for operational land use; Bhuvan aggregates what states/SIS-DP shared.

### Gaps
- No official NRSC–TRAC crosswalk documenting whether `TG_Cad` equals TRACGIS Bhunaksha extracts or an older SIS-DP product.
- Freshness/update cadence of Bhuvan Telangana cadastral layers vs Bhu Bharati after Dharani replacement is undocumented in sources found.
- Live TRACGIS ArcGIS REST capabilities were not fetched in this research pass.

## What is the data provenance (state revenue departments, Digital India land records, SVAMITVA, etc.)?

### Takeaway
Bhuvan cadastral layers are **hosted/visualized by NRSC** after state (and programme) agencies share georeferenced cadastre under Bhuvan data-sharing rules; ownership remains with providing agencies. SVAMITVA is a separate SoI/MoPR abadi (habitation) property-card programme and is not the source of Bhuvan’s statewide survey-number rural cadastre for Telangana.

### Cited Findings
- Bhuvan User Handbook (Aug 2015): Bhuvan acts as a national platform/cloud for government agencies to host and share spatial data; collaborating agencies must provide **NOC**; **ownership of datasets remains with the providing agency**; datasets once hosted are irrevocable; data should be geographic WGS-84 — [Bhuvan User Handbook PDF](https://bhuvan-app1.nrsc.gov.in/2dresources/documents/1_Bhuvan_User_Handbook.pdf).
- Handbook describes State Portals as platforms for states to host department datasets (admin, disaster, agriculture, etc.) — same PDF, Chapter 10 — [User Handbook](https://bhuvan-app1.nrsc.gov.in/2dresources/documents/1_Bhuvan_User_Handbook.pdf).
- KYR cadastral theme points to **State Portals** and Bhuvan-2D as references — [KYR](https://bhuvanlite.nrsc.gov.in/kyrdemo/).
- Bhuvan Terms note third-party content from SOI, NBSS & LUB, Census, SRTM, etc., with IP owned by those parties — [Bhuvan Terms](https://bhuvan.nrsc.gov.in/terms.php).
- DataMeet discussion: Bhuvan layers often inherit source-agency policies (e.g., SOI map policy for some boundaries); NRSC staff anecdotal comment that digitizing layers for own web visualizations may be OK, download redistribution unclear — [DataMeet Google Group](https://groups.google.com/g/datameet/c/S9Xr1a5pcmM) (community, not official policy).
- SIS-DP Phase-2 LULC 1:10k and related products appear in Bhuvan Store; many WMS cadastral layer names include `sisdp_p2`, linking cadastre overlays to Space-based Information Support for Decentralized Planning programmes — [Bhuvan Store](https://bhuvan-app1.nrsc.gov.in/2dresources/bhuvanstore.php); layer names from live GetCapabilities (network observation).
- SVAMITVA (MoPR + Survey of India drones/CORS) targets **rural inhabited (abadi)** Record of Rights / property cards—not agricultural survey numbers nationwide. Lok Sabha answer 04.08.2026: ~3.30 lakh villages drone-surveyed; Telangana row shows **5** notified/completed villages and **0** property cards prepared/distributed — [Lok Sabha AU2553 PDF](https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU2553_19L3xE.pdf).
- NIC **Bhu-Naksha** is the common state cadastral mapping solution stack used by multiple state revenue departments (e.g., Rajasthan site notes updates by State Government and DoLR/MoRD) — [Rajasthan Bhu-Naksha](https://bhunaksha.rajasthan.gov.in/georef_gmaps.html); Haryana revenue mapping portal — [maps.revenueharyana.gov.in](https://maps.revenueharyana.gov.in/index).

### Inferences
- Provenance chain for Bhuvan rural survey parcels is typically: **State Revenue / state remote-sensing centre (e.g., TRAC) → georeferenced cadastre → hosted on Bhuvan (SIS-DP / state portal / 2D)**. NRSC is distributor/host, not the cadastral survey authority.
- Digital India Land Records Modernisation Programme (DILRMP) / DoLR drives RoR computerisation and map digitisation at state level; Bhuvan is one dissemination channel among many (Bhunaksha, state GIS).
- SVAMITVA should not be assumed as Bhuvan cadastral provenance for Telangana agricultural survey maps; abadi property cards there are essentially not rolled out as of the Aug 2026 parliamentary figures.

### Gaps
- No public dataset-level metadata (provider agency, survey year, accuracy, geo-referencing method) found for `cadastral:TG_Cad` specifically.
- Unclear how much Bhuvan cadastre was produced under SIS-DP vs direct revenue-department uploads vs older paper-map digitisation projects.

## Licensing, attribution, commercial use restrictions, rate limits

### Takeaway
Bhuvan portal Terms are **restrictive**: viewing via Bhuvan’s provided means; no copying, redistribution, bulk feeds, or reverse engineering without prior written DOS/ISRO/NRSC authorization. Separate NRSC downloadable/product terms emphasize non-commercial use, single-user license, and bar internet hosting of originals—**no public rate-limit schedule** was found.

### Cited Findings
- Bhuvan Terms of Service grant non-exclusive, non-transferable license to access portal/content; restrictions without prior written authorization include: access by means other than Bhuvan portal; copy/translate/modify/derivative works; redistribute/sublicense/sell/transfer content; reverse engineer; **mass downloads or bulk feeds** of coordinates, imagery, visible map data; remove notices; use for real-time navigation / autonomous vehicle control — [Bhuvan Terms](https://bhuvan.nrsc.gov.in/terms.php).
- Terms: image/map data “provided for **viewing purposes only**”; users receive no ownership; third-party content (SOI etc.) separately protected — [Bhuvan Terms](https://bhuvan.nrsc.gov.in/terms.php).
- NRSC site terms: downloadable content for **non-commercial purposes** with attribution “Source: NRSC, ISRO/DOS”; VAPs/derivatives allowed; data and web services remain exclusive property of NRSC/ISRO — [NRSC Terms](https://www.nrsc.gov.in/nrscnew/termsConditions.php).
- Bhuvan NOEDA / EO product usage policy (as summarized on OSM Wiki from 2015 policy): single-user license; install on premises/internal network with **exclusion of Internet-based hosting** of original product; print/post limited 1K×1K visualization with credit; NRSC disowns liability for commercial/legal uses; citation format specified — [OSM Wiki – Open Geospatial Data from Government of India](https://wiki.openstreetmap.org/wiki/Open_Geospatial_Data_from_Government_of_India); similar text in [DataMeet thread](https://groups.google.com/g/datameet/c/S9Xr1a5pcmM).
- Thematic WMS help: “Please read the Policy When you are using these services in your application” — [Web Services help](https://bhuvan-app1.nrsc.gov.in/thematic/thematic/help/html/web_services.htm) (policy link target not fully captured in fetch).
- Secondary atlas page claims “Free for non-commercial use” for Bhuvan OGC — [India Data Atlas](https://indiadataatlas.deccanspatial.com/chapters/ch06-apis/bhuvan-ogc/) (not primary).
- Bhuvan 2D cadastral disclaimer: planning/development only; **not valid for measurements and regulatory applications** — [Bhuvan 2D](https://bhuvan-app1.nrsc.gov.in/bhuvan2d/bhuvan/bhuvan2d.php).
- GODL-India (data.gov.in) is a separate, more permissive open-data license and **does not automatically apply** to Bhuvan portal map tiles/services merely because NRSC has some data.gov.in catalogs — [OSM Wiki GODL section](https://wiki.openstreetmap.org/wiki/Open_Geospatial_Data_from_Government_of_India); [data.gov.in Bhuvan catalogs mentioned](https://data.gov.in/catalog/bhuvan-geoportal-nrscisro).

### Inferences
- A free consumer app that **proxies, caches, or redistributes** Bhuvan cadastral imagery/vectors at scale is in tension with portal Terms (bulk feeds / copy / redistribute / means other than portal) unless written authorization is obtained.
- Even “non-commercial” consumer use is not clearly blessed for redistributing cadastre; Terms emphasize viewing on Bhuvan’s stack.
- Attribution alone does not cure redistribution restrictions under the portal Terms.

### Gaps
- No published QPS/rate-limit or tile-quota documentation found for WMS endpoints.
- Written-authorization contact process/SLA for commercial apps not found in reviewed pages (email `bhuvan@nrsc.gov.in` appears on KYR as contact).
- Conflict between permissive community CC0 republishing of extracted cadastre and strict Bhuvan Terms is unresolved legally in public sources.

## Can apps legally cache/tile/store Bhuvan map imagery or vector parcel geometries?

### Takeaway
Under published Bhuvan Terms, **no**—not without prior written authorization: copying, derivative works, redistribution, bulk feeds, and non-portal access means are prohibited; EO download policy separately forbids internet hosting of original products. Community projects do cache/extract anyway under self-asserted CC0—**high ToS risk**, not a safe legal basis.

### Cited Findings
- Portal Terms prohibit copy/modify/derivatives; redistribute/make available to third parties; access via technology/means other than Bhuvan portal; mass downloads/bulk feeds of imagery and visible map data — [Bhuvan Terms](https://bhuvan.nrsc.gov.in/terms.php).
- EO/NOEDA-style terms: exclusion of Internet-based hosting of original product; limited public posting of small visualization excerpts with credit — [OSM Wiki](https://wiki.openstreetmap.org/wiki/Open_Geospatial_Data_from_Government_of_India).
- NRSC terms retain exclusive property of data and web services — [NRSC Terms](https://www.nrsc.gov.in/nrscnew/termsConditions.php).
- Community extracts publish PMTiles/GeoJSONL from Bhuvan WMS for Assam/Kerala/Chhattisgarh labeled **CC0 1.0** “but attribute datameet and the original government source,” with tile URLs like `https://indianopenmaps.com/not-so-open/cadastrals/.../bhuvan/{z}/{x}/{y}.pbf` — [ramSeraph Assam/Kerala releases](https://github.com/ramSeraph/indian_cadastrals/releases/tag/kerala).
- India Data Atlas itself documents embedding Bhuvan WMS in QGIS—consistent with *consuming* live WMS, not necessarily storing tiles — [India Data Atlas](https://indiadataatlas.deccanspatial.com/chapters/ch06-apis/bhuvan-ogc/).

### Inferences
- Lowest-risk technical pattern under a literal Terms reading: deep-link/embed users into Bhuvan viewers, or obtain written NRSC/state license; do **not** mirror tiles or parcel polygons.
- Mid-risk pattern used in the wild: live WMS GetMap/GetFeatureInfo proxy without persistent store—still may violate “means other than portal” and bulk-use clauses if automated at consumer scale.
- State-agency extracts (TRACGIS/APSAC/KGIS) may have different legal posture than Bhuvan-hosted copies, but those agencies are often token-gated and not clearly open for commercial redistribution either; community CC0 claims are self-applied.

### Gaps
- No court case or official NRSC enforcement guidance found regarding indianopenmaps / indian_cadastrals mirrors.
- No written license template for startups requesting cadastral WMS redistribution rights was located.

## Known GitHub projects, reverse-engineered tile URLs, and integration patterns (technical findings; ToS risks)

### Takeaway
A mature open-data community (datameet / ramSeraph / indianopenmaps) reverse-engineers Bhuvan and state GIS into PMTiles; consumer apps either stream those archives or claim Bhuvan as imagery source. These are **technical facts about public repos**, not endorsements—Bhuvan Terms and state ToS likely forbid scraping/bulk extraction.

### Cited Findings
- **ramSeraph/indian_cadastrals**: multi-state cadastral GeoJSONL/Parquet/PMTiles; Bhuvan-sourced releases document endpoint `https://bhuvan-vec1.nrsc.gov.in/bhuvan/wms`; Telangana release instead cites TRACGIS; tiles served from `indianopenmaps.com/not-so-open/cadastrals/...` — [repo](https://github.com/ramSeraph/indian_cadastrals); [Telangana](https://github.com/ramSeraph/indian_cadastrals/releases/tag/telangana); [Kerala](https://github.com/ramSeraph/indian_cadastrals/releases/tag/kerala).
- **mchittineni/india-village-finder**: streams cadastral PMTiles (AP/TG/KA/TN/KL); Kerala from Bhuvan, Telangana from TRACGIS; links out to official portals for FMB (BhuNaksha AP / Bhu Bharati TG / Bhoomi KA) because portals don’t accept URL prefill — [README](https://github.com/mchittineni/india-village-finder).
- **BumiAtlas/assam-dag-parcels-mcp**: Assam dag lookup by lat/lon from Bhuvan Assam layer via indian_cadastrals compile; notes source has dag number only (no mouza/owner); disclaims affiliation — [GitHub](https://github.com/BumiAtlas/assam-dag-parcels-mcp).
- **techavenuelabs/tslandgrid**: Telangana survey map consumer app; states data from publicly accessible NRSC Bhuvan; reference-only disclaimer — [tslandgrid](https://github.com/techavenuelabs/tslandgrid).
- Endpoint inventory repos list Bhuvan WMS hosts (`vec1`–`vec3`, `gp1`, panchayat geoserver) — [India-Data-and-GIS-Portals](https://github.com/DraconainDevil/India-Data-and-GIS-Portals/blob/main/GIS%20Service%20Portals.md).
- dateno registry documents full OGC capability URL matrix for `bhuvan-vec3` GeoServer — [dateno.io](https://dateno.io/registry/catalog/cdi00005126/).
- Practical integration patterns observed across sources:
  1. **Live WMS in GIS clients** (QGIS Add WMS → GetCapabilities → pick layer) — [India Data Atlas](https://indiadataatlas.deccanspatial.com/chapters/ch06-apis/bhuvan-ogc/).
  2. **GetFeatureInfo** for point→parcel attribute (community assumption; attribute names like `par_num` appear in styles) — network observation + atlas guidance.
  3. **Offline extract → PMTiles/PBF** redistributed on third-party CDNs (ToS-hostile relative to Bhuvan Terms) — indian_cadastrals releases.
  4. **Official Bhuvan API tokens** for non-cadastral APIs only — [Bhuvan API](https://bhuvan-app1.nrsc.gov.in/api/).
  5. **Hybrid UX**: show open cadastral geometry, deep-link users to state RoR/LPM for legal records — india-village-finder pattern.

### Inferences
- For “find survey number from map” as a free consumer feature: technically feasible in covered states via WMS GetFeatureInfo or community PMTiles; **legally fragile** if built on Bhuvan tiles/vectors without authorization; more defensible if built on an explicitly licensed state open dataset (rare) or by linking into Bhu Bharati after user auth.
- Telangana specifically: prefer TRACGIS/Bhu Bharati path over Bhuvan scrape for accuracy and provenance clarity—even though Bhuvan still exposes `TG_Cad` and CDMA layers.

### Gaps
- Extraction methodology (tile scraping vs WMS GetFeature vs internal exports) is not fully documented in release notes beyond naming the WMS host.
- No confirmed official WMTS layer list dedicated solely to cadastral parcels (thematic WMTS docs emphasize LULC etc.).
- CORS, authentication cookies, and anti-bot controls on Bhuvan WMS over time were not systematically tested.

## Practical limits for a free consumer “find survey number from map” feature (synthesis for report writer)

### Takeaway
Coverage is incomplete and state-skewed; Bhuvan cadastre is non-authoritative for legal/measurement use; there is no first-party parcel API; Terms block bulk cache/redistribution; Telangana’s real system of record in 2025–2026 is Bhu Bharati/TRACGIS amid an active resurvey.

### Cited Findings
- Six-state parcel info claim — [KYR](https://bhuvanlite.nrsc.gov.in/kyrdemo/).
- Planning-only cadastral disclaimer — [Bhuvan 2D](https://bhuvan-app1.nrsc.gov.in/bhuvan2d/bhuvan/bhuvan2d.php).
- No cadastral entry in Bhuvan API catalog — [Bhuvan API](https://bhuvan-app1.nrsc.gov.in/api/index.php).
- WFS disabled on vec1 for probed cadastral type — network observation (2026-12-06).
- Restrictive portal Terms on copy/bulk/redistribution — [Bhuvan Terms](https://bhuvan.nrsc.gov.in/terms.php).
- Telangana official LPM via Bhu Bharati — [Bhu Bharati](https://bhubharati.telangana.gov.in/homePage?lang=en); statewide resurvey announced — [NIE 2026-12-06](https://www.newindianexpress.com/states/telangana/2026/Dec/06/second-phase-of-land-survey-to-begin-on-january-1-ponguleti).
- SVAMITVA not a substitute for TG agricultural survey maps (5 villages / 0 cards) — [Lok Sabha AU2553](https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU2553_19L3xE.pdf).

### Inferences
- Product options ordered by legal/operational realism: (A) partner/license with state GIS or NRSC; (B) UX that opens official portals with copied identifiers; (C) live OGC overlay without storing geometries (still Terms risk); (D) community PMTiles (highest ToS/IP risk).
- Expect missing villages, georeferencing offsets, incomplete attribute sets (e.g., Assam dag-only), and stale geometries vs live RoR—especially during Telangana resurvey 2026–2027.

### Gaps
- Quantitative accuracy studies of Bhuvan cadastre vs ground truth for Telangana not found in this pass.
- Official commercial licensing price/process for cadastral WMS redistribution not found.
