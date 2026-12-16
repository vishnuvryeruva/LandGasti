# Free and low-cost map basemap, geocoding, and satellite options for India survey-number map feature

**Research date:** 2026-12-06  
**Scope:** Practical free-tier / low-cost comparison for a consumer web “find survey number on map” feature in India (basemaps, satellite/hybrid, geocoding, WMS overlays, self-hosting).  
**Pricing caveat:** Map API pricing and free allowances change frequently (Google India free-cap model Mar 2025; HERE Limited Plan retirement Aug 2025; CARTO basemap commercial tiers updated 2026). Re-check official pricing pages before budgeting.

## Basemap providers: free tiers, post-free pricing, India suitability

### Takeaway
For an India consumer survey-map product, the most practical hosted free/low-cost basemap lanes are **Mapbox** (50k free GL JS map loads/mo with payment method), **Google Maps Platform India** (70k free Dynamic Maps loads/mo if India-eligible), **TomTom** (200k free vector + 200k free raster tiles/mo), **MapTiler** (free non-commercial 5k sessions / 100k requests; Flex $30/mo commercial), and **CARTO** (1M free commercial tile requests/mo). OSM’s public tile server is not a production basemap.

### Cited Findings
- **Mapbox GL JS (Map Loads):** Up to **50,000 map loads/month free**, then $5.00 / 1,000 (50,001–100,000), $4.00 (100,001–200,000), $3.00 (200,001–1,000,000), $2.50 (1,000,001–5,000,000); contact sales beyond. A map load is counted when a `Map` object initializes; panning/zooming and unlimited Vector/Raster tile requests are included in that load (max session length 12 hours). — [Mapbox pricing](https://www.mapbox.com/pricing); [Mapbox GL JS pricing guide](https://docs.mapbox.com/mapbox-gl-js/guides/pricing/)
- **Mapbox without payment method (trial):** Map Loads for Web limited to **5,000/month** until a payment method is added. — [Mapbox signup / trial limits](https://docs.mapbox.com/accounts/guides/signup/)
- **Mapbox Vector Tiles API (standalone metering):** Up to **200,000** tile requests/month free, then $0.25 / 1,000 (200,001–2,000,000), with further volume discounts. Static Tiles API: 200,000 free, then $0.50 / 1,000. — [Mapbox pricing](https://www.mapbox.com/pricing)
- **Google Maps Platform India – Dynamic Maps:** Free usage cap **70,000** map loads/month; then **$2.10** per 1,000 up to 5,000,000; **$0.53** per 1,000 above 5,000,000. Effective India pricing page dated Aug 1, 2024; free-cap model replaced the old $200 credit on **March 1, 2025**. — [Google India pricing list](https://developers.google.com/maps/billing-and-pricing/pricing-india); [Google India pricing FAQ](https://developers.google.com/maps/billing-and-pricing/india)
- **Google India eligibility:** Billing in India and a large majority of usage in India; Google monitors and may disqualify non-eligible accounts. Non-India accounts get smaller Essentials free caps (e.g. Dynamic Maps **10,000**/mo globally). — [Google India FAQ](https://developers.google.com/maps/billing-and-pricing/india); [Pricing categories](https://developers.google.com/maps/billing-and-pricing/pricing-categories)
- **Google India Embed / Maps SDK:** Listed as **Unlimited** free for Embed (India) and Maps SDK (India) on the India pricing sheet. — [Google India pricing list](https://developers.google.com/maps/billing-and-pricing/pricing-india)
- **MapTiler Cloud Free:** **5,000 sessions/month**, **100,000 API requests/month**, MapTiler logo required; suitable for testing/PoC/personal/non-commercial; exceeding quota **suspends** maps until next month (no overage). — [MapTiler Cloud pricing](https://www.maptiler.com/cloud/pricing/)
- **MapTiler Flex:** **$30/month**; includes **25,000 sessions**, **500,000 API requests**; overage **$2.50 / 1,000 sessions**, **$0.15 / 1,000 API requests**. A Map Session = map init with unlimited tile interaction (session resets on reload, after 6 hours, or at 10,000 requests). Vector tile = 1 request; 256px raster = 1; 512px raster = 4. — [MapTiler pricing](https://www.maptiler.com/cloud/pricing/); [Sessions vs requests](https://docs.maptiler.com/guides/account/sessions-vs-requests/)
- **TomTom Map Display:** Free monthly allowance **200,000 Vector Tiles** and **200,000 Raster Tiles** (separate meters); no credit card required to start. On Freemium, exceeding the free allowance for an API **blocks** further requests until renewal unless upgrading to prepaid Pay-as-you-grow. Paid rates are shown via interactive calculator (not static text tiers on the page). — [TomTom pricing](https://docs.tomtom.com/pricing); [Freemium FAQs](https://docs.tomtom.com/platform/documentation/my-tomtom/freemium-and-pay-as-you-grow-faqs)
- **HERE Base Plan:** Limited Plan (1,000 free daily requests, no card) **retired Aug 31, 2025**; new users must use Base Plan with payment method. Official public pricing page is sparse (sales-oriented); partner/secondary sources report ~**30,000 free transactions/month** per map/geocoding-class service and pay-as-you-grow rates that HERE has adjusted (~6% increase cited Apr 2026 for new contracts). HERE marks some commercial-terms overage rates as confidential. — [HERE July 2025 release notes](https://www.here.com/developer/blog/july-2025-platform-release-notes); [HERE April 2025 release notes](https://www.here.com/developer/blog/april-2025-platform-release-notes); [HERE pricing landing](https://www.here.com/get-started/pricing); secondary: [Placematic HERE pricing](https://placematic.com/here-location-services/here-pricing/)
- **Stadia Maps Free:** **200,000 credits/month**; **commercial use not allowed**; hard stop (HTTP 429) at limit. Starter **$20/month** for 1,000,000 credits (+3¢/1,000 overage); Standard **$80** / 7.5M; Professional **$250** / 25M. Standard vector/raster basemap tile = **1 credit**. — [Stadia pricing](https://stadiamaps.com/pricing/); [Stadia free-tier explainer](https://stadiamaps.com/learn/what-does-a-free-map-api-cost/)
- **Thunderforest Hobby (free):** **150,000 tile requests/month**. Solo Developer **$125/mo** for 1.5M; Small Business **$255/mo** for 15M; Large Business **$525/mo** for 150M. Rough guide: typical page view ≈ **15–20 tiles**. Static Map / Vector Tiles count as **10** Map Tile requests. — [Thunderforest pricing](https://www.thunderforest.com/pricing/)
- **CARTO Basemaps:** Non-commercial free up to **5M** tile requests/month; commercial free up to **1M**/month. Above commercial free: Basemaps Commercial **$500/mo** (or $5,000/yr) up to **10M**; Commercial Plus **$1,500/mo** (or $15,000/yr) up to **50M**. Attribution to OSM + CARTO required. Keys registered before 23 Sep 2026 keep working as-is until 30 Nov 2026 (transition note on CARTO page). — [CARTO basemaps API key page](https://carto.com/basemaps/apikey/); [CARTO basemaps FAQ](https://docs.carto.com/faqs/carto-basemaps)
- **Azure Maps Gen2 free:** **5,000** free Base Map Tile **transactions**/month; **15 tiles = 1 transaction** → up to **~75,000 free base tiles**/month. Imagery Tiles free: **1,000 transactions** (~15,000 imagery tiles). Dollar unit prices on the public pricing table render as placeholders (`$-`) without signed-in Azure calculator context; Microsoft Learn confirms the free tile math. Volume discounts start ~100k transactions/mo (contact sales). — [Azure Maps pricing](https://azure.microsoft.com/en-us/pricing/details/azure-maps/); [Understanding Azure Maps transactions](https://learn.microsoft.com/en-us/azure/azure-maps/understanding-azure-maps-transactions)
- **OSM public tiles (`tile.openstreetmap.org`):** Not a free SaaS quota. Policy requires valid User-Agent, Referer (web), caching (≥7 days if headers unread), attribution; **prohibits** bulk download, prefetch, offline packs, scraping. Heavy use may be blocked without notice; **no SLA**. Production apps must use alternative OSM-derived providers or self-host. — [OSM Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/)

### Inferences
- For an India-billing consumer product, **Google India Dynamic Maps** and **Mapbox GL JS** are the clearest “map load / session” meters for cost forecasting; TomTom/CARTO/Thunderforest/Stadia are better thought of as **tile/credit** meters (multiply sessions × ~15–25 tiles).
- **India coverage quality (street/locality):** Commercial providers with India product focus (Google, HERE, TomTom) are generally strongest for addressable basemap UX; OSM-derived stacks (MapTiler, Stadia, CARTO, Mapbox Streets, Protomaps) are usually “good enough” for parcel/survey overlay context but village/street completeness varies by state. This is an inference—no primary head-to-head India coverage audit was found in this pass.
- **CARTO’s 1M commercial free tiles** can be one of the cheapest “hosted OSM-style basemap” options at early commercial scale if attribution is acceptable.
- **Stadia / MapTiler Free / Thunderforest Hobby** are poor fits for a revenue-generating India consumer app without upgrading (non-commercial or hard stop).

### Gaps
- Official **HERE Base Plan** exact free transaction counts and public pay-as-you-go unit prices are not fully published on HERE’s marketing pricing page; rely on partner quotes or console after signup.
- **TomTom** paid per-1,000 tile rates are calculator-driven, not listed as static public tables—hard to quote exact overage dollars without interacting with the slider as a signed-in user.
- **Azure Maps** public page hides numeric USD rates behind `$-`; need Azure Pricing Calculator / signed-in view for exact $/1k transaction (community Q&A cited ~$4.50/1k under 500k, but that is not an official fixed quote).
- No primary-source quantitative **India basemap completeness** comparison across providers for 2025–2026 was found.

## Satellite / hybrid imagery options and costs

### Takeaway
Satellite is usually a **separate, more expensive meter** than vector streets. Mapbox Satellite via Raster Tiles has a large free band (**750k tiles/mo**); with Mapbox GL JS map loads, satellite tiles can be included inside the map-load meter. Google India exposes 2D Map Tiles (700k free) and Aerial View (Pro, 35k free). Stadia charges **4 credits per satellite tile** and requires Standard+ for satellite. Azure Imagery has only **1,000 free transactions** (~15k tiles).

### Cited Findings
- **Mapbox Satellite** is served via the **Raster Tiles API**: free up to **750,000** tile requests/month, then $0.25 / 1,000 (750,001–2M), $0.20 (2–4M), $0.15 (4–20M). When using Mapbox GL JS billed by **map loads**, a map load includes unlimited Raster Tiles API requests. — [Mapbox pricing](https://www.mapbox.com/pricing); [Raster Tiles API docs](https://docs.mapbox.com/api/maps/raster-tiles/)
- **Google India Aerial View (Pro):** **35,000** free; then **$4.80** / 1,000 up to 5M; **$1.20** / 1,000 above. Dynamic Maps loads can show hybrid/satellite map types as part of the Maps JavaScript API load metering (Dynamic Maps India free 70k @ $2.10 thereafter)—confirm billable event rules in Google usage docs when enabling satellite map type. — [Google India pricing](https://developers.google.com/maps/billing-and-pricing/pricing-india)
- **Google India Map Tiles API – 2D Map Tiles:** **700,000** free; **$0.18** / 1,000 to 5M; **$0.045** / 1,000 above. Street View Tiles India: 700k free; $0.60 / $0.20. Photorealistic 3D Tiles (Enterprise): 7,000 free; $3.30 / $2.40. — [Google India pricing](https://developers.google.com/maps/billing-and-pricing/pricing-india)
- **Stadia satellite:** Satellite imagery tiles cost **4 credits** each; satellite basemaps available from **Standard** plan ($80/mo) upward (not on Free/Starter). — [Stadia pricing](https://stadiamaps.com/pricing/)
- **Azure Imagery Tiles:** **1,000 free transactions**/month (15 tiles = 1 transaction). — [Azure Maps pricing](https://azure.microsoft.com/en-us/pricing/details/azure-maps/)
- **MapTiler:** Raster/satellite-capable cloud maps; free plan is non-commercial with logo; Flex adds commercial raster/WMTS. Session model can absorb satellite interaction if billed as sessions rather than raw tiles (still subject to session/request caps). — [MapTiler pricing](https://www.maptiler.com/cloud/pricing/)
- **TomTom:** Separate free **200k raster tiles**/month on Map Display Raster Tiles (usable for raster imagery styles where offered). — [TomTom pricing](https://docs.tomtom.com/pricing)

### Inferences
- For survey-number UX, **hybrid/satellite at high zoom** is valuable for field boundaries; prefer meters that do **not** multiply cost per pan (Mapbox map loads, MapTiler sessions) over pure per-tile satellite billing when users zoom/pan heavily over parcels.
- OSM-derived self-hosted stacks typically **do not** include free commercial satellite; satellite usually still comes from Mapbox, Google, Bing/Azure, or a paid imagery vendor.

### Gaps
- Exact Google JavaScript API billable-event rules when switching `mapTypeId` to satellite/hybrid vs Map Tiles API 2D were not exhaustively re-read from usage-details pages in this pass—verify before assuming Dynamic Maps alone covers all hybrid tile traffic.
- **HERE** satellite/imagery free allowance and rates not confirmed from an official public table.
- India-specific **orthophoto** alternatives (Bhuvan, state GIS portals) are out of this note’s commercial-provider scope but may be relevant as free imagery overlays.

## Geocoding / reverse geocoding free tiers

### Takeaway
Public **Nominatim** is unsuitable as the production geocoder for a consumer India app (1 req/s app-wide, no autocomplete, ban risk). Better free/low-cost options: **LocationIQ** (5,000/day free, commercial OK with link), **Mapbox Temporary Geocoding** (100k/mo free, no storage), **Google Geocoding India** (70k/mo free if eligible), **OpenCage** (2,500/day testing-only free trial; paid from $50/mo).

### Cited Findings
- **Nominatim (nominatim.openstreetmap.org):** Absolute maximum **1 request per second** for the whole application (sum of all users); valid User-Agent/Referer; attribution; cache results. **Forbidden:** autocomplete, systematic/grid queries, scraping details, reselling geocoding. Bulk/periodic app traffic discouraged. LLM/no-code platforms must not embed the public API as a generic geocoder. — [Nominatim Usage Policy](https://operations.osmfoundation.org/policies/nominatim/)
- **Mapbox Temporary Geocoding:** **100,000 free requests/month**, then $0.75 / 1,000 (100,001–500,000), $0.60 (500,001–1M), $0.45 (1–5M). Results **cannot be stored/cached**. — [Mapbox pricing](https://www.mapbox.com/pricing); [Mapbox Geocoding product page](https://www.mapbox.com/geocoding)
- **Mapbox Permanent Geocoding:** **No free tier**; $5.00 / 1,000 (1–500,000), $4.00 (500,001–1M); required to store results. — [Mapbox pricing](https://www.mapbox.com/pricing)
- **Google Geocoding (India):** Free cap **70,000**/month; then **$1.50** / 1,000 up to 5M; **$0.38** / 1,000 above. Global Essentials free cap is 10,000 if not India-eligible. — [Google India pricing](https://developers.google.com/maps/billing-and-pricing/pricing-india); [Pricing categories](https://developers.google.com/maps/billing-and-pricing/pricing-categories)
- **OpenCage:** Free trial **2,500 requests/day**, **1 req/sec**, testing only, permanent storage allowed, inactive trials deleted after 3 months. Paid: X-Small **$50/mo** (10k/day), Small **$125** (30k/day), Medium **$500** (125k/day), Large **$1,000** (300k/day). Soft limits on paid plans. — [OpenCage pricing](https://opencagedata.com/pricing)
- **LocationIQ Free:** **5,000 requests/day**, **2 req/sec**, geocoding + routing + street/static maps; limited commercial use allowed if linking “Search by LocationIQ.com”. Free cache up to **48 hours**; paid can store longer. Maps Lite from **$45/mo** (10,000 map views/day). Soft daily overage up to +100% on most paid plans before 429. — [LocationIQ pricing](https://locationiq.com/pricing)
- **TomTom Places:** Autocomplete free **10k/month**; Place Details / Search free **5k/month** each (from pricing page sections). Geocoding-class free amounts appear alongside Places meters; secondary sources often cite **~20k** geocoding free/month—confirm exact Geocoding API meter on TomTom pricing calculator. — [TomTom pricing](https://docs.tomtom.com/pricing)
- **HERE Geocoding:** Partner sources cite **~30,000 free transactions/month** and ~$0.88 / 1,000 after free tier; not fully verified on HERE’s public pricing HTML. — secondary: [Placematic HERE pricing](https://placematic.com/here-location-services/here-pricing/)
- **Stadia geocoding:** On credit schedule, many geocode/reverse calls cost **20 credits** each (Free plan includes geocoding APIs but non-commercial). Persistent storage of results requires Standard+. — [Stadia pricing](https://stadiamaps.com/pricing/)
- **MapTiler search sessions:** Free **1,000**/month; Flex **3,000**/month included, overage $2.50 / 1,000 search sessions. — [MapTiler pricing](https://www.maptiler.com/cloud/pricing/)
- **Azure Maps Search:** **5,000 free Search transactions**/month; autocomplete: 10 autocomplete requests = 1 transaction. — [Azure Maps pricing](https://azure.microsoft.com/en-us/pricing/details/azure-maps/); [Transactions guide](https://learn.microsoft.com/en-us/azure/azure-maps/understanding-azure-maps-transactions)

### Inferences
- For “find survey number” UX, geocoding is usually **village/taluk/address → map center**, not the cadastral truth source; Nominatim’s 1 rps cap breaks under concurrent users long before basemap quotas do.
- If the product must **cache** village coordinates, prefer LocationIQ paid, OpenCage paid, Google, or Mapbox Permanent—not Mapbox Temporary or Nominatim public.

### Gaps
- Head-to-head **India address/village geocoding accuracy** (esp. vernacular place names, survey locality strings) was not measured.
- Exact TomTom “Geocoding API” free monthly number vs Places Autocomplete/Search meters should be confirmed in-console.
- HERE geocoding free/paid numbers need official confirmation beyond partner blogs.

## Overlaying cadastral WMS on Leaflet / MapLibre / OpenLayers

### Takeaway
Yes—**Leaflet, OpenLayers, and MapLibre GL JS** can all overlay a cadastral **WMS** (or WMTS/XYZ) as a transparent raster layer on top of any compatible basemap, provided the WMS can serve **EPSG:3857** (Web Mercator) PNG/JPEG GetMap responses with transparency. Basemap vendor choice does not block WMS overlays; CORS, projection, and WMS performance are the real constraints.

### Cited Findings
- **OpenLayers** documents tiled WMS via `TileWMS` as a `TileLayer` stacked above an OSM (or other) basemap. — [OpenLayers tiled WMS example](https://openlayers.org/en/latest/examples/wms-tiled.html)
- **MapLibre GL JS** documents adding a WMS as a `raster` source using a GetMap URL with `{bbox-epsg-3857}` placeholder. — [MapLibre: Add a WMS source](https://maplibre.org/maplibre-gl-js/docs/examples/add-a-wms-source/)
- MapLibre raster/WMS support is effectively limited to **EPSG:3857** imagery; GetCapabilities/layer-picker UI is left to the app. — [MapLibre WMS/WMTS discussion](https://github.com/maplibre/maplibre-gl-js/discussions/6862)
- **Leaflet** commonly uses `L.tileLayer.wms(...)` for WMS overlays (widely documented pattern; e.g. vendor WMS docs showing Leaflet cadastral overlays). — example pattern in [Jāņa sēta WMS docs](https://developers.kartes.lv/en/wms/)
- Google Maps JavaScript API can also add custom imagery overlays, but third-party WMS is often easier in Leaflet/MapLibre/OpenLayers; Google ToS still apply to the Google basemap underneath.

### Inferences
- For Bhuvan / state cadastral WMS layers, prefer **Leaflet or OpenLayers** if the WMS is awkward in non-3857 CRS; use a proxy if the WMS lacks CORS headers for browser clients.
- MapLibre + Mapbox/MapTiler vector basemap + WMS cadastral overlay is a common production pattern; WMS will usually be **slower** than XYZ vector tiles because each view triggers server-side render.

### Gaps
- India-specific cadastral WMS endpoints (Bhuvan, BhuNaksha, state portals) CORS, max zoom, attribution, and ToS for commercial reuse were not audited in this note (separate cadastral-data research track).
- Whether Google Maps Platform ToS allows arbitrary external WMS overlays on Dynamic Maps should be confirmed against current Google Maps Platform Terms if Google is the basemap.

## Self-hosting OSM tiles (TileServer GL / Protomaps): cost and ops tradeoffs

### Takeaway
Self-hosting OSM-derived vector tiles (especially **Protomaps PMTiles on object storage + CDN**) can drop basemap cost to roughly **single-digit to low-tens USD/month** even at high traffic, vs hundreds–thousands for hosted map-load billing—at the cost of ops (extract refresh, CORS, styles, no commercial SLA unless you build one). **TileServer GL** is heavier (VM/Docker, more RAM) but serves classic z/x/y and rasterized styles. Do **not** point production traffic at `tile.openstreetmap.org`.

### Cited Findings
- OSM tile policy: production/high traffic must use alternatives or self-host; public OSM tiles are donation-funded capacity with blocking for abuse. — [OSM Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/)
- **Protomaps / PMTiles:** Single-file archives; planet builds published by Protomaps; region extract via `pmtiles extract`; host on S3/R2 with range requests; MapLibre reads via PMTiles protocol. Secondary ops write-ups estimate country extracts in low GBs; Cloudflare R2 storage ~$0.015/GB-mo with **$0 egress**, Class B reads $0.36/million after free allotments—often **~$0–$10/mo** for a country extract at moderate traffic. — [Hitit Medya PMTiles guide](https://www.hititmedya.com/blog/self-host-openstreetmap-tiles-pmtiles); [GeoIntelligence self-host article](https://geointelligence.io/articles/ditching-the-basemap/)
- **tileserver.app cost model** (estimates read 2 Oct 2026): example high-traffic comparison—Cloudflare R2+Workers ~**$11.45/mo**, AWS S3+Lambda+CloudFront ~**$107/mo**, dedicated Hetzner+tileserver-rs ~**$304/mo**—illustrative, not a quote. — [tileserver.app hosting cost](https://docs.tileserver.app/deploy/cost)
- **TileServer GL vs Protomaps (feature comparison):** TileServer GL serves vector/raster from MBTiles, MapLibre-compatible, Docker-friendly, higher min RAM (~1 GB cited); Protomaps is static-file/CDN oriented, lighter footprint. — [selfhostindex comparison](https://selfhostindex.com/compare/protomaps-vs-tileserver-gl/)
- Attribution to OpenStreetMap (ODbL) remains mandatory on self-hosted OSM-derived maps.

### Inferences
- For an India-only survey product, an **India PMTiles extract** + MapLibre + state cadastral WMS overlay is likely the lowest long-run basemap cost path once traffic exceeds free hosted tiers.
- Ops burden: monthly/weekly extract refresh, style maintenance, CDN/CORS, monitoring, and lack of turnkey geocoding/satellite—usually still need a paid geocoder and possibly paid imagery.
- TileServer GL is preferable if you need **server-rendered raster tiles**, WMTS compatibility with legacy clients, or non-PMTiles workflows; Protomaps/PMTiles is preferable for **cheap read-heavy web maps**.

### Gaps
- Exact GB size and refresh pipeline cost for a current India-wide Protomaps extract was not measured in this research pass.
- No primary Protomaps official pricing page (it is open-source hosting guidance, not a SaaS price list).

## Rate limits and free-tier break points under consumer traffic

### Takeaway
The first things to break a “free” consumer feature are usually **Nominatim (1 rps)**, **OSM public tiles (policy/blocks)**, **hard-stop free plans** (MapTiler Free, Stadia Free, TomTom Freemium after allowance), and **small free geocoding daily caps**—not Mapbox’s 50k or Google India’s 70k map loads, which cover early traction if sessions are modest.

### Cited Findings
- Nominatim: **1 req/s absolute max** per application; autocomplete forbidden; ban for unacceptable use. — [Nominatim policy](https://operations.osmfoundation.org/policies/nominatim/)
- OSM tiles: blocks without notice for policy violations / degrading service; no SLA. — [OSM tile policy](https://operations.osmfoundation.org/policies/tiles/)
- MapTiler Free / Stadia Free: maps or APIs **stop** at monthly quota (no overage). — [MapTiler sessions guide](https://docs.maptiler.com/guides/account/sessions-vs-requests/); [Stadia free-tier article](https://stadiamaps.com/learn/what-does-a-free-map-api-cost/)
- TomTom Freemium: requests return errors / are blocked when free monthly allowance exhausted until renew or prepaid upgrade; default QPS often in **5–50** range per FAQs. — [TomTom Freemium FAQs](https://docs.tomtom.com/platform/documentation/my-tomtom/freemium-and-pay-as-you-grow-faqs); [TomTom FAQs](https://docs.tomtom.com/platform/documentation/status-and-support/faqs)
- LocationIQ Free: **2 rps** and **5,000/day**; paid soft-limit behavior differs. — [LocationIQ pricing](https://locationiq.com/pricing)
- OpenCage free trial: **1 rps**, testing only. — [OpenCage pricing](https://opencagedata.com/pricing)
- Mapbox Raster Tiles default rate limit: **100,000 requests/minute** (high; unlikely to be the consumer-web bottleneck). — [Raster Tiles API docs](https://docs.mapbox.com/api/maps/raster-tiles/)
- Thunderforest: ~15–20 tiles per typical page view → 150k free tiles ≈ only **~7.5k–10k** map page views/month before Hobby quota pressure. — [Thunderforest pricing](https://www.thunderforest.com/pricing/)

### Inferences
- Rough break points for a free consumer survey map (assuming ~2–3 map sessions/MAU/month and light geocode):
  - **Nominatim:** breaks at tens of concurrent search users.
  - **Thunderforest Hobby / Azure free tiles:** can break around low thousands of MAU if tile-heavy.
  - **MapTiler Free (5k sessions):** breaks ~1.5k–2.5k MAU at 2–3 sessions.
  - **Stadia Free (200k credits ≈ 200k tiles):** breaks roughly mid thousands of MAU depending on pan/zoom.
  - **Mapbox 50k loads / Google India 70k Dynamic Maps:** often fine into **tens of thousands of MAU** if ~2–3 sessions/user and payment method on file (Mapbox).
- Burst traffic (viral share, district campaign) hits **daily** geocoder caps (LocationIQ 5k/day) before monthly map-load caps.

### Gaps
- Provider-specific production QPS for Mapbox/Google/HERE under India regional routing were not collected beyond a few docs.
- Real tile counts per survey-map session (high-zoom cadastral pan) may exceed the 15–20 “typical page view” heuristic—instrumentation needed.

## Rough monthly cost bands: 1k / 10k / 100k MAU

### Takeaway
Under a working assumption of **~3 interactive map sessions per MAU per month** (plus light geocoding), **1k and often 10k MAU** can stay near **$0–$50/mo** on Mapbox, Google India, TomTom free tiles, or CARTO commercial free tiles; **100k MAU** typically moves into **hundreds of USD/mo** on hosted map-load pricing, while **self-hosted PMTiles** can remain **~$10–$50/mo** for basemap-only (geocoding/satellite extra).

### Cited Findings (pricing inputs used for arithmetic)
- Mapbox GL JS: 50k free loads; then $5 / $4 / $3 per 1k in successive bands. — [Mapbox pricing](https://www.mapbox.com/pricing)
- Google Dynamic Maps India: 70k free; then $2.10 / 1k to 5M. — [Google India pricing](https://developers.google.com/maps/billing-and-pricing/pricing-india)
- MapTiler Flex: $30 + $2.50 / 1k sessions over 25k. — [MapTiler pricing](https://www.maptiler.com/cloud/pricing/)
- CARTO commercial free 1M tiles; then $500/mo to 10M. — [CARTO basemaps](https://carto.com/basemaps/apikey/)
- Stadia Starter $20 / 1M credits; Standard $80 / 7.5M. — [Stadia pricing](https://stadiamaps.com/pricing/)
- Self-host PMTiles illustrative costs often **~$10/mo** order-of-magnitude at high session counts (secondary). — [tileserver.app cost](https://docs.tileserver.app/deploy/cost); [Hitit Medya](https://www.hititmedya.com/blog/self-host-openstreetmap-tiles-pmtiles)

### Inferences (scenario math — not vendor quotes)

**Assumption A:** 3 map sessions / MAU / month.  
**Assumption B:** ~20 tile requests / session when billed per tile (~60 tiles / MAU / month).  
**Assumption C:** ~1 geocode / MAU / month (village search).  
Prices exclude tax/VAT; Google figures assume **India-eligible** billing.

| MAU | Sessions/mo | Mapbox GL JS (loads) | Google Dynamic Maps India | MapTiler Flex (sessions) | CARTO tiles @20/session | Stadia (credits≈tiles) | Self-host PMTiles basemap |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1,000 | 3,000 | **~$0** (under 50k free) | **~$0** (under 70k free) | **~$30** Flex floor (or Free if non-commercial & under 5k sessions—won’t fit 3k? 3k sessions fits Free sessions but commercial needs Flex) | **~$0** (60k tiles ≪ 1M free commercial) | **~$20** Starter if commercial (Free disallowed) | **~$0–$10** |
| 10,000 | 30,000 | **~$0** | **~$0** | **~$30 + ~$12.50 ≈ $42–45** (5k sessions overage) | **~$0** (600k tiles ≪ 1M) | **~$20** Starter (600k credits) | **~$0–$15** |
| 100,000 | 300,000 | **~$950** banded estimate: 50k free + 50k×$5 + 100k×$4 + 100k×$3 | **~$483**: (300k−70k)×$2.10/1k | **~$30 + $687.50 ≈ $718** | **~$500** Commercial plan (6M tiles needs up-to-10M tier) | **~$80–$250** (6M credits → Standard; or Professional if heavier) | **~$10–$50** typical CDN/object storage band |

**Geocoding add-on (same MAU, 1 req/MAU):**
- 1k: Mapbox Temporary / Google India / LocationIQ free likely **$0**.
- 10k: still often **$0** on Mapbox Temporary (100k free) or Google India (70k free)—LocationIQ free day cap (5k/day) is OK if traffic is smooth.
- 100k: Mapbox Temporary still free if ≤100k and **not stored**; Google India ≈ (100k−70k)×$1.50/1k ≈ **$45**; LocationIQ needs paid plan; OpenCage ~Small/Medium monthly subscription.

**Satellite add-on:** If billed inside Mapbox map loads → same as Mapbox column. If Stadia satellite at 4 credits/tile with heavy imagery use, multiply tile credits ×4 and expect earlier plan upgrades. Azure imagery free band is small (1k transactions).

### Gaps
- Real session multiplicity for “survey number” flows (search → pan → zoom → toggle satellite → share link) may be **higher than 3**, which linearly scales hosted costs.
- TomTom/HERE 100k MAU dollar costs omitted from the table because public overage unit prices are incomplete.
- CDN egress region (India users) can change AWS CloudFront costs materially vs Cloudflare R2 free egress—self-host band is sensitive to host choice.

---

## Source index (primary preferred)

| Provider / topic | URL |
| --- | --- |
| Mapbox pricing | https://www.mapbox.com/pricing |
| Mapbox GL JS pricing guide | https://docs.mapbox.com/mapbox-gl-js/guides/pricing/ |
| Mapbox trial limits | https://docs.mapbox.com/accounts/guides/signup/ |
| Google Maps India pricing | https://developers.google.com/maps/billing-and-pricing/pricing-india |
| Google Maps India FAQ | https://developers.google.com/maps/billing-and-pricing/india |
| Google pricing categories | https://developers.google.com/maps/billing-and-pricing/pricing-categories |
| MapTiler Cloud pricing | https://www.maptiler.com/cloud/pricing/ |
| MapTiler sessions vs requests | https://docs.maptiler.com/guides/account/sessions-vs-requests/ |
| TomTom pricing | https://docs.tomtom.com/pricing |
| TomTom Freemium FAQs | https://docs.tomtom.com/platform/documentation/my-tomtom/freemium-and-pay-as-you-grow-faqs |
| HERE Limited Plan retirement | https://www.here.com/developer/blog/july-2025-platform-release-notes |
| Stadia pricing | https://stadiamaps.com/pricing/ |
| Thunderforest pricing | https://www.thunderforest.com/pricing/ |
| CARTO basemaps | https://carto.com/basemaps/apikey/ |
| Azure Maps pricing | https://azure.microsoft.com/en-us/pricing/details/azure-maps/ |
| Azure Maps transactions | https://learn.microsoft.com/en-us/azure/azure-maps/understanding-azure-maps-transactions |
| OSM tile usage policy | https://operations.osmfoundation.org/policies/tiles/ |
| Nominatim usage policy | https://operations.osmfoundation.org/policies/nominatim/ |
| OpenCage pricing | https://opencagedata.com/pricing |
| LocationIQ pricing | https://locationiq.com/pricing |
| MapLibre WMS example | https://maplibre.org/maplibre-gl-js/docs/examples/add-a-wms-source/ |
| OpenLayers tiled WMS | https://openlayers.org/en/latest/examples/wms-tiled.html |
