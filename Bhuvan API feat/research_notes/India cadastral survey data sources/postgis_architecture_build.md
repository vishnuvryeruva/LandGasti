# PostGIS architecture for India cadastral survey parcel maps

## Is PostgreSQL + PostGIS the right store, and how does pgAdmin fit?

### Takeaway
PostgreSQL + PostGIS is the standard open-source store for survey parcel polygons and attributes; it is appropriate for India land-lookup when you need spatial query, identify-by-point, and attribute joins. pgAdmin is an admin/query UI with a limited Geometry Viewer — it is not a map server for public consumers.

### Cited Findings
- PostGIS supplies geometry/geography types, spatial GiST indexes, and hundreds of spatial functions inside PostgreSQL; industry guides describe it as the default geospatial store for polygons and location queries. — [Neon PostGIS docs](https://neon.com/docs/extensions/postgis); [Kanopy Labs PostGIS overview](https://kanopylabs.com/blog/postgres-extensions-guide-pgvector-timescaledb-postgis)
- A cadastral pilot pattern stores parcel business keys and typed polygons in PostGIS; a polygon table alone is not a full cadastral legal system (rights, evidence, LADM), but is the correct spatial foundation. — [Geosat PostGIS cadastre guide](https://geosat.com.co/en/blog/postgis-cadastre-guide)
- PostGIS workshop materials use pgAdmin as the graphical admin front-end for creating databases, running `CREATE EXTENSION postgis`, and inspecting geometries via a Geometry Viewer. — [PostGIS workshop: Creating a Spatial Database](http://postgis.net/workshops/postgis-intro/creating_db.html)
- pgAdmin’s Geometry Viewer can render PostGIS geometries on a map (max ~100,000 features / 20 MB; OSM base layer when SRID=4326; optional custom `{z}/{x}/{y}` base tiles). It is an operator debug tool, not a production tile/WMS endpoint. — [pgAdmin View/Edit Data docs](https://www.pgadmin.org/docs/pgadmin4/latest/editgrid.html)
- Geosat explicitly states PostGIS replaces storage/ops inside PostgreSQL, but a complete cadastral platform also needs workflow, evidence, identity, review, integration, and ops. — [Geosat PostGIS cadastre guide](https://geosat.com.co/en/blog/postgis-cadastre-guide)
- Supabase and Neon both officially support enabling PostGIS via `CREATE EXTENSION`. — [Supabase PostGIS docs](https://supabase.com/docs/guides/database/extensions/postgis); [Neon PostGIS docs](https://neon.com/docs/extensions/postgis)

### Inferences
- For a free consumer land-lookup feature: use PostGIS as the system of record for parcel vectors + attributes; use a separate tile/API layer for the website; use pgAdmin (or similar) only for DBA/ops.
- Do not expose pgAdmin or the DB owner role to the public web app.

### Gaps
- No single India-specific official “SOI/Bhuvan says use PostGIS” mandate was found; suitability is from general GIS architecture practice plus PostGIS/hosting vendor docs.
- Exact India nationwide parcel count / DB sizing for full-country coverage was not established in this pass (depends on which states/sources are licensed).

---

## Typical schema patterns for cadastral parcels (geometry, SRID, GiST)

### Takeaway
Store parcels as typed `geometry(MultiPolygon|Polygon, SRID)` with a stable business key, GiST on geometry, and attribute columns for survey/village/district/area; prefer WGS84 (4326) for web interoperability and transform to India UTM (or NSF LCC) only for accurate metric area/distance.

### Cited Findings
- Recommended parcel table pattern: identity PK, unique `parcel_id`/`code`, `boundary geometry(MultiPolygon, 4326)`, `CHECK (ST_IsValid(...))`, GiST index on boundary; optional generated centroid/area. — [Timescale pg-aiguide design-postgis-tables](https://github.com/timescale/pg-aiguide/blob/main/skills/design-postgis-tables/SKILL.md); [Geosat minimal cadastre model](https://geosat.com.co/en/blog/postgis-cadastre-guide)
- Always specify SRID on geometry columns; use GiST as the default spatial index; never mix SRIDs in one column without normalizing first. — [Timescale pg-aiguide](https://github.com/timescale/pg-aiguide/blob/main/skills/design-postgis-tables/SKILL.md); [Municipal GIS GiST tuning](https://www.municipalgis.org/municipal-zoning-data-architecture-compliance-frameworks/spatial-database-indexing-performance/tuning-postgis-gist-indexes-for-parcel-overlay-queries/)
- Common practice: store in EPSG:4326 for GPS/web; transform to projected CRS for precise area/distance. Casting `geom::geography` yields geodetic area in m² but is not a legal cadastral area. — [Timescale pg-aiguide](https://github.com/timescale/pg-aiguide/blob/main/skills/design-postgis-tables/SKILL.md); [Geosat cadastre guide](https://geosat.com.co/en/blog/postgis-cadastre-guide)
- India mainland spans WGS 84 UTM zones 42N–47N (EPSG:32642–32647); zone 43N (32643) and 44N (32644) cover most populated area. For multi-state national grids, EPSG:7755 (WGS 84 / India NSF LCC) is cited. Legacy survey data may use Kalianpur 1975 UTM (EPSG:24342–24347) with ~22 m transform accuracy warnings. — [GISGP India UTM zones](https://gisgp.com/utm-zone/india); [AeroYantra India survey CRS](https://gis.aeroyantra.com/crs/india-survey-crs); [EPSG.io India search](https://epsg.io/?q=india)
- Separate technical `id` from stable business `code`; keep ownership/PII out of public views; use restricted publication views. — [Geosat cadastre guide](https://geosat.com.co/en/blog/postgis-cadastre-guide)
- Temporal / history pattern for zoning/parcels: append-only rows with `valid_from`/`valid_to` (or `tstzrange`) rather than in-place overwrite. — [Municipal GIS bi-temporal zoning](https://www.municipalgis.org/municipal-zoning-data-architecture-compliance-frameworks/municipal-data-structures/best-practices-for-structuring-municipal-gis-databases/); [Municipal GIS temporal versioning](https://www.municipalgis.org/spatial-impact-analysis-zoning-change-detection/temporal-versioning-snapshots/)
- Example India-oriented attribute fields for a lookup product (not a legal cadastre): `survey_number`, `village`, `district`, `state`, `area_ha` (authoritative recorded) vs `geom_area_m2` (computed), `source_layer`, `source_updated_at`. — Inference grounded in Geosat’s “distinguish geometry area from authoritative area” guidance. — [Geosat cadastre guide](https://geosat.com.co/en/blog/postgis-cadastre-guide)

### Inferences
- Recommended storage CRS for a web land-lookup product: **EPSG:4326** (or Web Mercator 3857 only if you accept display-centric storage). Compute areas with `ST_Transform` into the correct India UTM zone or via `geography`.
- Add B-tree indexes on `(state, district, village, survey_number)` for text lookup; GiST alone does not replace attribute search.
- Prefer `MultiPolygon` if source layers have multiparts; enforce validity and homogeneous SRID before indexing.

### Gaps
- State-by-state authoritative cadastral schema (LGD village codes, khasra field names) was not inventoried here; schema should map to whatever source the data-acquisition track selects.
- Whether Bhuvan/state WFS delivers already-reprojected 4326 vs local CRS must be verified per feed.

---

## Should map “images” live in Postgres, object storage, or only as live WMS/tiles?

### Takeaway
Do **not** store rendered map images as `bytea` in Postgres for a consumer map. Store **vector parcel geometries** in PostGIS; serve display via on-the-fly vector tiles or a proxied/cached WMS/tile layer; put static tile archives (PMTiles/MBTiles) or COGs on object storage/CDN when layers are semi-static.

### Cited Findings
- PostGIS can store rasters in-DB or out-DB (S3/HTTP COG references via GDAL); out-DB keeps only metadata/URI in the DB. Production write-ups warn that heavy in-DB raster serving has operational pitfalls; one team abandoned GDAL out-db for app-managed S3 + Redis cache after intermittent cloud-read failures. — [Crunchy Data cloud rasters](https://www.crunchydata.com/blog/using-cloud-rasters-with-postgis); [Jakub Mikians PostGIS raster lessons](https://jakub-m.github.io/2023/05/07/postgis-lessons-learned.html)
- BBOX and similar servers support seeding vector/raster tiles to S3 or local files, and proxying external WMS into a tile cache. — [BBOX tile server reference](https://www.bbox.earth/docs/tile-server/reference/); [bbox-tile-server crate](https://crates.io/crates/bbox-tile-server)
- MapCache can cache MapServer WMS responses to filesystem or S3; MapServer can also read GDAL `/vsis3/` data sources. — [MapServer-users S3/MapCache thread](https://lists.osgeo.org/pipermail/mapserver-users/2025-March/083633.html)
- PMTiles: single-file tile archive on any Range-supporting static host (S3/R2/CDN); no dynamic tile server required for that tileset. — [MapLibre PMTiles patterns skill](https://github.com/maplibre/maplibre-agent-skills/blob/HEAD/skills/maplibre-pmtiles-patterns/SKILL.md)
- For cadastral parcels that must support click-to-identify and attribute filter, vectors in PostGIS are the queryable source; a WMS image alone has no attributes until GetFeatureInfo. — [OpenLayers GetFeatureInfo example](https://openlayers.org/en/latest/examples/getfeatureinfo-tile.html); [clearcraft parcel GetFeatureInfo](https://clearcraft.dev/examples/getfeatureinfo-image/)

### Inferences
- **Decision matrix for this product:**
  | Content | Store where | Serve how |
  |---|---|---|
  | Parcel polygons + survey attrs | PostGIS vectors | Identify API + MVT tiles |
  | Basemap (OSM/satellite) | Do not own; use provider URL or PMTiles | CDN / MapLibre style |
  | Government raster/WMS you cannot download | Not stored | Proxy + cache (CDN/Redis) with ToS compliance |
  | Semi-static village extracts | PMTiles/MBTiles on S3 | HTTP Range / Martin / CDN |
  | Rendered PNG per parcel | Avoid | Prefer client-side vector styling |
- Storing map PNGs in Postgres `bytea` is a poor fit for pan/zoom tile workloads.

### Gaps
- Cost/latency comparison for India-specific Bhuvan WMS proxy vs full vector download was not measured here (depends on license and whether vectors are obtainable).

---

## Tile serving: GeoServer, Martin, Tegola, pg_tileserv, MapServer (free/open)

### Takeaway
All listed options are free/open and can publish PostGIS data. For a lightweight India land-lookup site, **Martin** or **pg_tileserv** (MVT from PostGIS) is usually enough; choose **GeoServer** or **MapServer** when you need full OGC WMS/WFS/GetFeatureInfo stacks or complex SLD styling.

### Cited Findings
- **pg_tileserv** (Crunchy Data, Go): thin PostGIS-only MVT server; HTTP tile → SQL → MVT; auto-exposes tables; Docker image widely used. — [CrunchyData/pg_tileserv](https://github.com/CrunchyData/pg_tileserv); [NEOGEO vector tiles overview](https://neogeo.fr/en/navigating-the-era-of-vector-tiles-techniques-and-applications/)
- **Martin** (MapLibre, Rust): serves MVT from PostGIS tables/views/functions; auto-publishes geometry tables; TileJSON catalog; also serves MBTiles/PMTiles. — [Martin PG table sources](https://maplibre.org/martin/sources-pg-tables/); [Martin usage](https://maplibre.org/martin/run/); [Martin basemap + PostGIS recipe](https://maplibre.org/martin/recipe-basemap-postgis/)
- **Tegola** (Go): MVT from PostGIS/GeoPackage; listed in awesome-vector-tiles and comparative benchmarks. — [mapbox/awesome-vector-tiles](https://github.com/mapbox/awesome-vector-tiles/); [warefeats 2026 benchmark](https://warefeats.com/posts/2026-09-02-vector-tile-servers-martin-vs-tegola-vs-bbox-vs-pg-tileserv-vs-tipg-vs-ldproxy/)
- Independent 2026 re-benchmark (and 2024 thesis on Swiss cadastral data): Martin led throughput/latency among open MVT servers; pg_tileserv competitive on single-tile latency but weaker under high concurrency; Java options (ldproxy) much heavier RAM. — [warefeats comparison](https://warefeats.com/posts/2026-09-02-vector-tile-servers-martin-vs-tegola-vs-bbox-vs-pg-tileserv-vs-tipg-vs-ldproxy/); [warefeats/vector-tile-servers](https://github.com/warefeats/vector-tile-servers)
- **GeoServer** (Java): first-class PostGIS store → publish layer → WMS preview/OpenLayers; also supports vector tiles extension (since 2.11 per awesome-vector-tiles). Heavier full SDI stack. — [GeoServer PostGIS quickstart](https://docs.geoserver.org/latest/en/user/gettingstarted/postgis-quickstart/index.html); [mapbox/awesome-vector-tiles](https://github.com/mapbox/awesome-vector-tiles/)
- Practical GeoServer guidance: primary key, typed geom+SRID, GiST index, read-only DB user; same layer can expose WMS (image) and WFS (features). — [LizPack GeoServer PostGIS guide](https://lizpack.com/en/guides/publier-postgis-wms-wfs-geoserver); [Geosat GeoServer publish guide](https://geosat.com.co/en/blog/geoserver-publish-postgis)
- **MapServer** + MapCache: classic open WMS/tile cache; can cache to S3. — [MapServer-users thread](https://lists.osgeo.org/pipermail/mapserver-users/2025-March/083633.html)
- Supabase has published patterns for generating vector tiles with PostGIS (`ST_AsMVT`). — [Supabase PostGIS vector tiles blog](https://supabase.com/blog/postgis-generate-vector-tiles)

### Inferences
- **Recommended default for this free web feature:** Martin (or pg_tileserv) + PostGIS MVT + MapLibre; identify via `ST_Intersects` point API rather than WMS GetFeatureInfo.
- **Choose GeoServer** if product must speak WMS/WFS to partners or reuse GetFeatureInfo with rasterized styles.
- Do not run multiple heavy Java GIS stacks unless needed; memory footprint difference is material per benchmarks.

### Gaps
- License/trademark constraints of “Martin”/MapLibre styles for commercial branding are separate from tile-server choice and were not audited here.
- Official pg_tileserv README fetch returned a sparse GitHub page in this session; treat Crunchy docs/Docker as operational sources.

---

## Frontend stack norms: Leaflet / MapLibre GL / OpenLayers for click-to-identify

### Takeaway
All three are viable. **OpenLayers** has the strongest built-in WMS GetFeatureInfo helpers; **Leaflet** commonly uses `L.TileLayer.WMS` + `leaflet.wms` for identify; **MapLibre GL** is the modern vector-tile default (pairs with Martin/PMTiles) and typically uses **client hit-test on MVT** or a backend point-in-polygon API rather than native GetFeatureInfo.

### Cited Findings
- OpenLayers official example: tiled WMS + `source.getFeatureInfoUrl(...)` on click; optional `layer.getData(pixel)` for hover cursor. — [OpenLayers WMS GetFeatureInfo](https://openlayers.org/en/latest/examples/getfeatureinfo-tile.html)
- Leaflet: native `L.tileLayer.wms`; `leaflet.wms` plugin’s `L.WMS.source` adds GetFeatureInfo identify (Spanish cadastre example). — [MappingGIS Leaflet WMS](https://mappinggis.com/2018/01/accediendo-a-los-datos-de-un-servicio-wms-con-leaflet/)
- MapLibre/React patterns construct GetFeatureInfo query params (`I`,`J`,`BBOX`,`QUERY_LAYERS`, etc.) manually for WMS overlays. — [mapcomponents MlWmsLoader](https://github.com/mapcomponents/react-map-components-maplibre/blob/a7a58858d68844db5a785e250411c15fe421d42c/src/components/MlWmsLoader/MlWmsLoader.tsx)
- OGC-style GetFeatureInfo example for land parcels (BC Canada): `REQUEST=GetFeatureInfo` with `LAYERS`/`QUERY_LAYERS`/`INFO_FORMAT`/`I`/`J`. — [BC Gov WMS tips](https://bcgov.github.io/data-publication/pages/tips_tricks_webservices.html)
- Parcel-from-WMS narrative: WMS is pixels; GetFeatureInfo returns parcel id/area under the click. — [clearcraft GetFeatureInfo](https://clearcraft.dev/examples/getfeatureinfo-image/)
- Martin + MapLibre is a documented pairing for PostGIS overlays on a basemap. — [Martin basemap recipe](https://maplibre.org/martin/recipe-basemap-postgis/)

### Inferences
- For **owned PostGIS vectors**: prefer MapLibre + MVT; identify with `queryRenderedFeatures` at high zoom **or** (more reliably at all zooms) `POST /v1/parcels/identify {lng,lat}` backed by `ST_Contains`/`ST_Intersects`.
- For **proxy-only government WMS** (no downloadable vectors): OpenLayers or Leaflet + GetFeatureInfo through your backend proxy (never expose upstream keys/cookies to the browser if restricted).
- Integration seam for the other website developer should be library-agnostic HTTP/JSON, not a hard dependency on one map library.

### Gaps
- No universal “India cadastral frontend standard” was found; choice is engineering preference + data delivery mode.

---

## Caching (Redis, CDN), rate limiting, offline packs

### Takeaway
Cache tiles at CDN edge first, optionally Redis for hot origin tiles; rate-limit identify and low-zoom tile misses separately from CDN hits; for offline, ship regional **PMTiles/MBTiles** extracts rather than expecting live PostGIS.

### Cited Findings
- Three-layer tile cache model: CDN edge (`Cache-Control` + `Cache-Tag` purge), Redis hot tiles, Postgres buffer cache. TTL guidance scales with update frequency (weekly → max-age 604800; near-real-time → 60s + SWR). — [geospatial-api.com tile CDN guide](https://www.geospatial-api.com/high-performance-caching-query-optimization/tile-generation-cdn-distribution/)
- Rate-limit spatial endpoints with Redis sliding windows; different budgets for metadata vs tiles vs expensive geofence; apply limits especially on cache misses; return 429 + `Retry-After`. — [geospatial-api.com rate limiting](https://www.geospatial-api.com/securing-geospatial-apis-authentication-authorization/rate-limiting-geofence-and-tile-endpoints/)
- OSM operations discuss CDN/IP rate limiting on cache misses as the practical choke point. — [OSM operations issue #740](https://github.com/openstreetmap/operations/issues/740)
- Hybrid tile cache example: CDN → Nginx → app → Redis metadata + S3/MinIO tile blobs. — [lapig-ufg/tiles](https://github.com/lapig-ufg/tiles)
- PMTiles/MBTiles for offline/regional packs; MapLibre Native supports `pmtiles://file://` and `mbtiles://`; web prefers PMTiles over HTTP Range (MBTiles not usable in MapLibre GL JS without conversion). — [MapLibre Android PMTiles](https://maplibre.org/maplibre-native/android/examples/data/PMTiles/); [MapLibre Flutter MBTiles](https://maplibre.org/flutter-maplibre-gl/advanced/mbtiles/); [PMTiles patterns](https://github.com/maplibre/maplibre-agent-skills/blob/HEAD/skills/maplibre-pmtiles-patterns/SKILL.md)

### Inferences
- Free consumer site: Cloudflare/Fastly in front of Martin; Redis optional until origin load hurts; stricter limits on `/identify` than on cached `/tiles/{z}/{x}/{y}`.
- Offline packs are a **product add-on** (district extract generation job), not a substitute for the live DB.

### Gaps
- Concrete QPS numbers for Indian consumer traffic were not estimated.
- Whether Bhuvan ToS allows CDN caching of proxied tiles must be checked against the source license (data-acquisition track).

---

## Data update / refresh pipelines when government layers change

### Takeaway
Treat refreshes as staged, idempotent ETL: detect change (ETag/`Last-Modified`/hash) → stage → validate geometry → upsert by stable parcel key → invalidate tile caches; avoid truncate-and-reload of live tables; optional append-only version history for audit.

### Cited Findings
- Production sync pattern: conditional HTTP triggers, stage raw exports, compute spatial delta (add/remove/modify), compliance gate, versioned reversible write — never overwrite history in place. — [Municipal GIS export sync workflows](https://www.municipalgis.org/automated-feed-ingestion-gis-data-parsing/gis-export-sync-workflows/)
- Parcel ingestion DAG advice: idempotent tasks; content digest so re-runs do not fake “changes.” — [Municipal GIS idempotent DAG tasks](https://www.municipalgis.org/automated-feed-ingestion-gis-data-parsing/scheduling-orchestration-dependencies/designing-idempotent-dag-tasks-for-parcel-ingestion/)
- Real parcel warehouse example (~700k parcels): nightly GeoPandas → PostGIS upsert `ON CONFLICT DO UPDATE`, topology QA (overlaps, slivers, validity), then cache refresh — explicitly abandoned `TRUNCATE CASCADE` because it wiped child tables. — [dcad-appraisal-gis README](https://github.com/Mc3urry/dcad-appraisal-gis)
- Bitemporal versioning: close prior version + insert successor; retain GeoParquet snapshot in object storage keyed by run/hash for disaster recovery. — [Municipal GIS temporal versioning](https://www.municipalgis.org/spatial-impact-analysis-zoning-change-detection/temporal-versioning-snapshots/); [GeoVersioning time-travel](https://www.geospatial-data-versioning.com/geospatial-data-versioning-fundamentals-architecture/temporal-versioning-and-time-travel-queries/)
- After layer updates, purge CDN by `Cache-Tag` for that layer. — [geospatial-api.com tile CDN](https://www.geospatial-api.com/high-performance-caching-query-optimization/tile-generation-cdn-distribution/)

### Inferences
- Minimum viable pipeline for this feature: scheduled pull of licensed state/Bhuvan extracts → `ogr2ogr`/GDAL into `staging` schema → QA (`ST_IsValid`, SRID check, duplicate survey keys) → upsert production → Martin/CDN cache purge.
- Record `source_version`, `ingested_at`, and provenance URL on every parcel row.

### Gaps
- Cadence of Indian state cadastral updates (weekly vs annual) varies by state and was not systematically surveyed in this notes file.
- Legal right to bulk-download and retain copies is a compliance question for the data-acquisition researcher, not settled here.

---

## Hosting cost sketch: PostGIS on Supabase, RDS, Neon, self-host VPS

### Takeaway
PostGIS is supported on Supabase, Neon, and AWS RDS. For a small always-on free consumer feature, expect roughly **~$15–30/month** for a 1 GB-class managed Postgres; self-host VPS can be cheaper but shifts ops burden. Storage and egress grow quickly if you load multi-state cadastral vectors.

### Cited Findings
- PostGIS compatibility: Neon, AWS RDS, Aurora, Supabase, Cloud SQL, Azure all support PostGIS (versions vary by PG major). — [PG Radar PostGIS matrix](https://pgradar.org/extensions/postgis)
- Neon: enable with `CREATE EXTENSION IF NOT EXISTS postgis`; also lists `postgis_raster`, `postgis_topology`. — [Neon PostGIS docs](https://neon.com/docs/extensions/postgis); [Neon extensions list](https://neon.com/docs/extensions/pg-extensions)
- Supabase: enable via Dashboard or `create extension postgis with schema extensions`; warns **not** to install PostGIS into `public` (Data API exposure of `spatial_ref_sys`). — [Supabase PostGIS docs](https://supabase.com/docs/guides/database/extensions/postgis)
- Neon 2026 hosting guide pricing table (small DB): Neon Launch usage-based (~$0.106/CU-hour, $0.35/GB-month storage); RDS db.t4g.micro ~$0.016/hour (~$11.68) + gp3 storage; Supabase Pro $25/mo with $10 compute credit, 8 GB disk then $0.125/GB. — [Neon best Postgres hosting 2026](https://neon.com/guides/best-postgres-hosting-saas-and-ai-agents-2026)
- Independent Nov 2026 price script for ~1 GB RAM / 10 GB data always-on: RDS ~$13.98, DigitalOcean ~$15.15, Neon Launch 0.25 CU ~$22.84, Supabase Pro Micro ~$25.25; Neon intermittent idle example ~$15. — [rakibulinux managed Postgres pricing 2026](https://www.rakibulinux.com/blogs/managed-postgresql-pricing-2026)
- Guidance: single-extension geospatial under ~500 GB often fits managed providers at roughly $25–$200/month; self-host (e.g. Hetzner-class VPS) cited for cost efficiency at larger sizes. — [Kanopy Labs extensions guide](https://kanopylabs.com/blog/postgres-extensions-guide-pgvector-timescaledb-postgis)

### Inferences
- **MVP sketch:** Neon or Supabase Pro for PostGIS + separate small VPS/container for Martin + Cloudflare CDN. Budget tiles/API host separately from DB.
- **Watch costs:** cadastral polygons are geometry-heavy; 10 GB included storage fills fast; GiST indexes and VACUUM need RAM — bump above “micro” once a full district loads.
- Neon scale-to-zero is attractive for *dev*, risky for a public map (cold starts on every tile miss).

### Gaps
- Exact GB for “all India survey parcels” unknown without source selection.
- India region latency/egress pricing (Mumbai vs US hosts) not compared in detail.

---

## Legal / ops: attribution, ToS of source layers, PII if owner names involved

### Takeaway
Always attribute source agencies and obey layer ToS/redistribution rules. Treat **owner names and identity numbers as sensitive**: exclude them from public APIs/views by default. India’s DPDP Act has a public-records carve-out that *may* apply to lawfully published land ownership data, but legal commentary stresses minimization, purpose limits, and risk when aggregating or linking identifiers — get counsel before shipping owner fields.

### Cited Findings
- Geosat ops guidance: public users must not receive personal information merely because it shares a table with geometry; publish restricted views; validate identify/WFS responses as well as the map. — [Geosat cadastre guide](https://geosat.com.co/en/blog/postgis-cadastre-guide)
- International parallel (LINZ NZ): property data without owners is openly licensed; bulk owner/personal data requires a separate Personal Data licence with Privacy Act obligations, no public search-engine indexing, no unsolicited marketing, mandatory attribution. — [LINZ Personal Data licence](https://www.linz.govt.nz/products-services/data/licensing-and-using-data/linz-licence-personal-data); [LINZ licensing overview](https://www.linz.govt.nz/products-services/data/licensing-and-using-data)
- US county cadastral service example: redistribution prohibited without authorization; owner names may be PII. — [Cache County Cadastral MapServer iteminfo](https://gis.cachecounty.gov/arcgis/rest/services/Cadastral/Cadastral/MapServer/info/iteminfo)
- India DPDP Act s.3 interpretive materials list an exemption for personal data made publicly available under a legal obligation, with land ownership public registry cited as an example — but combining with non-public data is not exempt. — [dpdpa.com Section 3 interpretation](https://www.dpdpa.com/dpdpa2023/chapter-1/section3.html)
- Indian legal commentary on land digitization: tension between revenue-law transparency and DPDP; risks around Aadhaar/PAN linkage, unauthorized access, and commercial reuse of ownership data; calls for minimization and access controls. — [Narendra Madhu Associates](https://nma.legal/the-intersection-of-revenue-law-and-data-privacy-challenges-in-land-digitization/); [LiveLaw on Registration Bill / DPDP](https://www.livelaw.in/articles/digital-turn-land-law-federalism-privacy-registration-bill-300318); [IJLLR title-to-data analysis](https://www.ijllr.com/post/from-title-to-data-reconciling-the-transfer-of)
- SCC Times: DPDP Rules 2025 phased implementation; substantive provisions cited as coming into force 18 months from 13 Nov 2025 notification (13 May 2027). — [SCC Times DPDP State data power](https://www.scconline.com/blog/post/2026/10/22/government-data-power-dpdp-act-state-accountability-privacy/)
- OpenMapTiles / OSM basemaps require attribution (e.g. © OpenMapTiles / © OpenStreetMap). — [Martin basemap recipe](https://maplibre.org/martin/recipe-basemap-postgis/)

### Inferences
- Safe default product surface: **survey number, village, district, area, geometry** — no owner name, phone, Aadhaar, or deed scans.
- Show source attribution on the map control and in API `attribution` fields.
- Log access to any restricted endpoints; document data retention.

### Gaps
- This is not legal advice; India state revenue ToS and Bhuvan API terms must be reviewed per source (parallel research track).
- DPDP Board guidance specific to republishing cadastral maps by private websites was not found as binding soft-law in this pass.

---

## Full “what’s needed to build” checklist + API integration seams

### Takeaway
Beyond PostgreSQL/pgAdmin you need: licensed data acquisition, PostGIS schema + indexes, ETL, a tile and/or WMS layer, a backend identify/lookup API, a web map UI, caching/rate limits, monitoring, and compliance. For a separately built website, expose a small versioned HTTP contract (tiles URL + identify + attribute search) so the frontend team stays decoupled from PostGIS.

### Cited Findings
- Complete platform needs more than PostGIS: model, workflow, evidence, identity, review, integration, ops. — [Geosat cadastre guide](https://geosat.com.co/en/blog/postgis-cadastre-guide)
- GeoServer path shows the classic split: DB store → published layer → WMS/WFS clients. — [GeoServer PostGIS quickstart](https://docs.geoserver.org/latest/en/user/gettingstarted/postgis-quickstart/index.html)
- Martin/pg_tileserv path shows DB → MVT → MapLibre. — [Martin docs](https://maplibre.org/martin/sources-pg-tables/); [pg_tileserv](https://github.com/CrunchyData/pg_tileserv)
- Ops layers: CDN/Redis cache, rate limits, QA on ingest, restricted public views. — [geospatial-api.com caching](https://www.geospatial-api.com/high-performance-caching-query-optimization/tile-generation-cdn-distribution/); [Geosat publication guidance](https://geosat.com.co/en/blog/postgis-cadastre-guide)

### Inferences

#### Build checklist (components beyond “install Postgres”)

1. **Data acquisition**
   - Confirm license to store/redistribute each state/Bhuvan layer
   - Define coverage MVP (one district → one state → multi-state)
   - Capture CRS, update cadence, attribution text

2. **Database**
   - PostgreSQL + PostGIS (+ optional `postgis_topology` later)
   - Schema: `parcels` + staging + optional history
   - GiST + attribute indexes; read-only role for tile server
   - pgAdmin / psql for admin only

3. **Ingest / ETL**
   - Staging → validate → upsert pipeline
   - Geometry validity / SRID / duplicate key QA
   - Provenance fields; cache invalidation hook

4. **Tile / map service layer**
   - Martin or pg_tileserv (MVT) **or** GeoServer (WMS/WFS)
   - Optional PMTiles seed for static extracts
   - Basemap provider (OSM/satellite) with attribution

5. **Backend identify / lookup API** (integration seam for other developer)
   - Suggested contract (illustrative):
     - `GET /v1/tiles/parcels/{z}/{x}/{y}.pbf` — vector tiles
     - `GET /v1/parcels/identify?lng=&lat=` → `{ survey_number, village, district, state, area_ha, parcel_id, attribution }`
     - `GET /v1/parcels/search?state=&district=&village=&survey_number=` → list + bbox
     - `GET /v1/health` / `GET /v1/meta` → coverage, CRS, attribution, ToS URL
   - Errors: 404 empty identify, 429 rate limit, 503 upstream
   - Never return owner PII unless explicitly productized + counsel-approved

6. **Web map UI**
   - MapLibre (preferred with MVT) or Leaflet/OpenLayers
   - Click → call identify API; show popup; show attribution control

7. **Edge / performance**
   - CDN in front of tiles; Redis optional
   - Rate limits on identify & uncached tiles
   - Optional district offline PMTiles packs

8. **Hosting**
   - Managed PostGIS (Supabase/Neon/RDS) or VPS
   - Separate container for tile server + API
   - Backups, PITR where budget allows

9. **Monitoring**
   - Tile latency/error rate, identify latency, DB connections, disk growth, ETL job success, upstream WMS failures

10. **Compliance**
    - Attribution UI; ToS acceptance if required
    - Public views without PII; access logs
    - DPDP/minimization review before owner fields

#### What pgAdmin is *not*
- Not a public map
- Not a tile cache
- Not a replacement for Martin/GeoServer/API

### Gaps
- Exact OpenAPI file and auth (API key vs anonymous free tier) should be decided with the product owner.
- End-to-end latency SLO for India users depends on host region choice (not measured here).
