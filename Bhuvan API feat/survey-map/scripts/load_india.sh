#!/bin/bash
# Load one public cadastral extract per state into PostGIS.
# Telangana is already loaded (source tgrac-bhunaksha) and is skipped.
# Resumable: data/india/done/<state_code> marks a finished source.
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DATA="$ROOT/data/india"
DONE="$DATA/done"
LOG="$DATA/load.log"
mkdir -p "$DONE"
INDEXES_DROPPED=0
INDEXES_BUILT=0

psql_db() {
  docker exec -i survey-map-db-1 psql -U landgasti -d survey_map -v ON_ERROR_STOP=1 "$@" </dev/null
}

psql_file() {
  docker exec -i survey-map-db-1 psql -U landgasti -d survey_map -v ON_ERROR_STOP=1 -f - < "$1"
}

log() { echo "$(date +%H:%M:%S) $*" | tee -a "$LOG"; }

rebuild_indexes() {
  if [[ "$INDEXES_DROPPED" == 1 && "$INDEXES_BUILT" != 1 ]]; then
    log "rebuilding indexes"
    psql_db <<'SQL' >>"$LOG" 2>&1 || log "index rebuild failed"
CREATE INDEX IF NOT EXISTS parcels_geom_gix ON parcels USING GIST (geom);
CREATE INDEX IF NOT EXISTS parcels_survey_idx ON parcels (survey_number);
CREATE INDEX IF NOT EXISTS parcels_village_idx ON parcels (village);
CREATE INDEX IF NOT EXISTS parcels_district_idx ON parcels (district);
CREATE INDEX IF NOT EXISTS parcels_state_idx ON parcels (state);
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE INDEX IF NOT EXISTS parcels_village_trgm ON parcels USING GIN (village gin_trgm_ops);
CREATE INDEX IF NOT EXISTS parcels_survey_trgm ON parcels USING GIN (survey_number gin_trgm_ops);
ANALYZE parcels;
SQL
    INDEXES_BUILT=1
  fi
}
trap rebuild_indexes EXIT

log "prepare schema"
psql_db <<'SQL' >>"$LOG" 2>&1
ALTER TABLE parcels ADD COLUMN IF NOT EXISTS state TEXT;
UPDATE parcels SET state = 'Telangana' WHERE state IS NULL AND state_code = 'TG';
DROP TABLE IF EXISTS cadastral_raw;
DROP TABLE IF EXISTS stage_parcels;
SQL
rm -f "$ROOT/data/telangana/TRACGIS_Bhunaksha_Cadastrals.geojsonl"

log "drop indexes for bulk load"
psql_db <<'SQL' >>"$LOG" 2>&1
DROP INDEX IF EXISTS parcels_geom_gix;
DROP INDEX IF EXISTS parcels_survey_idx;
DROP INDEX IF EXISTS parcels_village_idx;
DROP INDEX IF EXISTS parcels_district_idx;
DROP INDEX IF EXISTS parcels_state_idx;
DROP INDEX IF EXISTS parcels_village_trgm;
DROP INDEX IF EXISTS parcels_survey_trgm;
SQL
INDEXES_DROPPED=1

# code|name|source|comma-separated urls
MANIFEST=$(cat <<'EOF'
DL|Delhi|gsdl|https://github.com/ramSeraph/indian_cadastrals/releases/download/delhi/GSDL_Cadastrals.geojsonl.7z
PY|Puducherry|ncscm-py|https://github.com/ramSeraph/indian_cadastrals/releases/download/puducherry/NCSCM_PC_Cadastrals.geojsonl.7z
LD|Lakshadweep|bharatmaps-ld|https://github.com/ramSeraph/indian_cadastrals/releases/download/lakshadweep/Bharatmaps_Lakshadweep_Cadastrals.geojsonl.7z
AN|Andaman and Nicobar Islands|ncscm-an|https://github.com/ramSeraph/indian_cadastrals/releases/download/andaman-and-nicobar/NCSCM_AN_Cadastrals.geojsonl.7z
DN|Dadra and Nagar Haveli and Daman and Diu|ncscm-dnhdd|https://github.com/ramSeraph/indian_cadastrals/releases/download/dadra-and-nagar-haveli-and-daman-and-diu/NCSCM_DNHDD_Cadastrals.geojsonl.7z
GA|Goa|goa-bhunaksha|https://github.com/ramSeraph/indian_cadastrals/releases/download/goa/Goa_Bhunaksha_Cadastrals.geojsonl.7z
KL|Kerala|bhuvan-kerala|https://github.com/ramSeraph/indian_cadastrals/releases/download/kerala/Bhuvan_Kerala_Cadastrals.geojsonl.7z
PB|Punjab|punjabgis|https://github.com/ramSeraph/indian_cadastrals/releases/download/punjab/PunjabGIS_PB_Cadastrals.geojsonl.7z
MN|Manipur|marsac|https://github.com/ramSeraph/indian_cadastrals/releases/download/manipur/MARSAC_MN_Cadastrals.geojsonl.7z
CG|Chhattisgarh|bhuvan-cg|https://github.com/ramSeraph/indian_cadastrals/releases/download/chhattisgarh/Bhuvan_Chhattisgarh_Cadastrals.geojsonl.7z
TR|Tripura|nesdr-tripura|https://github.com/ramSeraph/indian_cadastrals/releases/download/tripura/NESDR_Tripura_Cadastrals.geojsonl.7z
JK|Jammu and Kashmir|lris-jk|https://github.com/ramSeraph/indian_cadastrals/releases/download/jammu-and-kashmir/LRIS_JK_Khasra_Cadastrals.geojsonl.7z
WB|West Bengal|bhuvan-sisdp-wb|https://github.com/ramSeraph/indian_cadastrals/releases/download/west-bengal/Bhuvan_SISDP_WestBengal_Cadastrals.geojsonl.7z
GJ|Gujarat|ncog-gujarat|https://github.com/ramSeraph/indian_cadastrals/releases/download/gujarat/NCOG_Gujarat_Cadastrals.geojsonl.7z
MP|Madhya Pradesh|mpbhulekh|https://github.com/ramSeraph/indian_cadastrals/releases/download/madhya-pradesh/MPBhulekh_MP_Plot_Cadastrals.geojsonl.7z
TN|Tamil Nadu|tngis|https://github.com/ramSeraph/indian_cadastrals/releases/download/tamil-nadu/TNGIS_TN_Cadastrals.geojsonl.7z
AP|Andhra Pradesh|apsac|https://github.com/ramSeraph/indian_cadastrals/releases/download/andhra-pradesh/APSAC_AP_Cadastrals.geojsonl.7z
HR|Haryana|hrsac|https://github.com/ramSeraph/indian_cadastrals/releases/download/haryana/HRSAC_HR_Cadastrals.geojsonl.7z
KA|Karnataka|kgis|https://github.com/ramSeraph/indian_cadastrals/releases/download/karnataka/KGISMAPS_KN_Cadastrals.geojsonl.7z
AS|Assam|bhuvan-assam|https://github.com/ramSeraph/indian_cadastrals/releases/download/assam/Bhuvan_Assam_Cadastrals.geojsonl.7z
BR|Bihar|ncog-bihar|https://github.com/ramSeraph/indian_cadastrals/releases/download/bihar/NCOG_Bihar_Cadastrals.geojsonl.7z
MH|Maharashtra|mrsac|https://github.com/ramSeraph/indian_cadastrals/releases/download/maharashtra/MRSAC_Cadastrals.geojsonl.7z
UP|Uttar Pradesh|ncog-up|https://github.com/ramSeraph/indian_cadastrals/releases/download/uttar-pradesh/NCOG_UttarPradesh_Cadastrals.geojsonl.7z
JH|Jharkhand|jsac|https://github.com/ramSeraph/indian_cadastrals/releases/download/jharkhand/JSAC_JH_Cadastrals.geojsonl.7z.001,https://github.com/ramSeraph/indian_cadastrals/releases/download/jharkhand/JSAC_JH_Cadastrals.geojsonl.7z.002
OD|Odisha|odisha4kgeo|https://github.com/ramSeraph/indian_cadastrals/releases/download/odisha/Odisha4kgeo_OD_Cadastrals.geojsonl.7z.001,https://github.com/ramSeraph/indian_cadastrals/releases/download/odisha/Odisha4kgeo_OD_Cadastrals.geojsonl.7z.002
RJ|Rajasthan|rajdharaa|https://github.com/ramSeraph/indian_cadastrals/releases/download/rajasthan/Rajdharaa_RJ_Cadastrals.geojsonl.7z.001,https://github.com/ramSeraph/indian_cadastrals/releases/download/rajasthan/Rajdharaa_RJ_Cadastrals.geojsonl.7z.002
EOF
)

coalesce_cols() {
  local expr="" c bit
  for c in "$@"; do
    if echo "$COLS" | grep -qx "$c"; then
      bit="NULLIF(btrim(\"${c}\"::text), '')"
      if [[ -z "$expr" ]]; then expr="$bit"; else expr="COALESCE($expr, $bit)"; fi
    fi
  done
  if [[ -z "$expr" ]]; then echo "NULL::text"; else echo "$expr"; fi
}

load_one() {
  local code="$1" name="$2" source="$3" urls="$4"
  local marker="$DONE/$code"
  if [[ -f "$marker" ]]; then
    log "skip $code (already loaded)"
    return 0
  fi
  local avail
  avail=$(df -g /System/Volumes/Data | awk 'NR==2{print $4}')
  if [[ "${avail:-0}" -lt 45 ]]; then
    log "stop: only ${avail}GB free"
    return 1
  fi
  local dir="$DATA/work/$code"
  rm -rf "$dir"
  mkdir -p "$dir"
  log "download $code $name"
  local url base
  IFS=',' read -r -a url_arr <<< "$urls"
  for url in "${url_arr[@]}"; do
    base="${url##*/}"
    if ! curl -fL --retry 3 --retry-delay 2 -A "LandGastiSurveyMap/0.1" -o "$dir/$base" "$url"; then
      log "FAIL download $code $url"
      rm -rf "$dir"
      return 0
    fi
  done
  log "extract $code"
  local archive
  archive=$(find "$dir" -name '*.7z.001' -o -name '*.7z' | head -1)
  if ! docker run --rm -v "$dir:/data" alpine:3.20 sh -c "apk add --no-cache p7zip >/dev/null && 7z x -y -o/data '/data/$(basename "$archive")'"; then
    log "FAIL extract $code"
    rm -rf "$dir"
    return 0
  fi
  local gj
  gj=$(find "$dir" -name '*.geojsonl' -o -name '*.geojson' | head -1)
  if [[ -z "$gj" ]]; then
    log "FAIL no geojson $code"
    rm -rf "$dir"
    return 0
  fi
  log "ogr2ogr $code $(du -h "$gj" | awk '{print $1}')"
  if ! docker run --rm --network survey-map_default -v "$dir:/data:ro" \
    ghcr.io/osgeo/gdal:alpine-small-latest \
    ogr2ogr -f PostgreSQL \
    "PG:host=db port=5432 user=landgasti password=landgasti dbname=survey_map" \
    "/data/$(basename "$gj")" \
    -nln stage_parcels \
    -lco GEOMETRY_NAME=geom \
    -lco FID=ogc_fid \
    -lco SPATIAL_INDEX=NONE \
    -nlt PROMOTE_TO_MULTI \
    -t_srs EPSG:4326 \
    -gt 100000 \
    --config PG_USE_COPY YES \
    -overwrite >>"$LOG" 2>&1; then
    log "FAIL ogr2ogr $code"
    psql_db -c "DROP TABLE IF EXISTS stage_parcels;" >>"$LOG" 2>&1 || true
    rm -rf "$dir"
    return 0
  fi
  rm -rf "$dir"

  COLS=$(psql_db -tA -c "SELECT column_name FROM information_schema.columns WHERE table_name='stage_parcels' AND udt_name <> 'geometry' ORDER BY 1")
  log "columns $code: $(echo "$COLS" | tr '\n' ' ')"

  local xmin ymin
  read -r xmin ymin <<EOF
$(psql_db -tA -F ' ' -c "SELECT round(ST_XMin(e)::numeric,1), round(ST_YMin(e)::numeric,1) FROM (SELECT ST_Extent(geom) e FROM (SELECT geom FROM stage_parcels WHERE geom IS NOT NULL LIMIT 3000) q) s;")
EOF
  local geom_sql="geom"
  log "extent sample $code xmin=$xmin ymin=$ymin"
  if awk -v x="${xmin:-9999}" 'BEGIN{exit !(x>180 || x<-180)}'; then
    local zone lon lat best=""
    for zone in 32642 32643 32644 32645 32646 32647; do
      read -r lon lat <<EOF
$(psql_db -tA -F ' ' -c "SELECT round(avg(ST_X(p))::numeric,2), round(avg(ST_Y(p))::numeric,2) FROM (SELECT ST_Transform(ST_SetSRID(ST_Centroid(geom), $zone), 4326) p FROM stage_parcels WHERE geom IS NOT NULL LIMIT 300) s;")
EOF
      if awk -v lo="$lon" -v la="$lat" 'BEGIN{exit !(lo>=66 && lo<=99 && la>=5 && la<=38)}'; then
        best=$zone
        break
      fi
    done
    if [[ -z "$best" ]]; then
      log "FAIL crs $code xmin=$xmin"
      psql_db -c "DROP TABLE IF EXISTS stage_parcels;" >>"$LOG" 2>&1 || true
      return 0
    fi
    log "reproject $code EPSG:$best"
    geom_sql="ST_Transform(ST_SetSRID(geom, $best), 4326)"
  fi

  local survey village mandal district remarks
  survey=$(coalesce_cols m_khasra_n khasra_n khasra_no parcel_num parcel_no parcelno parcel_id survey_number survey_no surveyno survey_num surveynumber surveynumber_old survey_number_old sy_no syno sy_num sy_number khasra khasra_number khasrano khesra kh_no plot_no plotno plot_num plot_number par_num parno kide kid lpm_no ulpin m_khasra_r)
  village=$(coalesce_cols new_villagename vill_nm v_name village village_name vill_name vname villname vil_nm village_nam v_name_1)
  mandal=$(coalesce_cols new_mandal subdiv_nm m_name mandal mandal_nam tehsil tehsil_name teh_name taluk taluka taluk_name taluka_name subdistrict sub_district)
  district=$(coalesce_cols new_district d_name district dist_name district_name district_n dist_nm dt_name distname)
  remarks=$(coalesce_cols remarks remark descriptio description landuse land_use)

  local sqlfile="$DATA/promote-$code.sql"
  cat > "$sqlfile" <<SQL
DELETE FROM parcels WHERE source = '${source}';
INSERT INTO parcels (
  source, state_code, state, district, mandal, village,
  survey_number, parcel_num, area_sqm, attrs, geom
)
SELECT
  '${source}',
  '${code}',
  '${name}',
  ${district},
  ${mandal},
  ${village},
  COALESCE(${survey}, ${remarks}, '—'),
  ${survey},
  ST_Area(g::geography),
  jsonb_strip_nulls(jsonb_build_object('layer', '${source}')),
  g
FROM (
  SELECT ST_Multi(ST_CollectionExtract(ST_MakeValid(${geom_sql}), 3)) AS g,
         stage_parcels.*
  FROM stage_parcels
  WHERE geom IS NOT NULL
) s
WHERE g IS NOT NULL
  AND NOT ST_IsEmpty(g)
  AND ST_Intersects(g, ST_MakeEnvelope(66, 5, 99, 38, 4326));
DROP TABLE stage_parcels;
SQL
  log "promote $code"
  if ! psql_file "$sqlfile" >>"$LOG" 2>&1; then
    log "FAIL promote $code"
    psql_db -c "DROP TABLE IF EXISTS stage_parcels;" >>"$LOG" 2>&1 || true
    rm -f "$sqlfile"
    return 0
  fi
  rm -f "$sqlfile"
  local n
  n=$(psql_db -tA -c "SELECT COUNT(*) FROM parcels WHERE source='${source}';")
  local labeled
  labeled=$(psql_db -tA -c "SELECT COUNT(*) FROM parcels WHERE source='${source}' AND survey_number <> '—';")
  local sample
  sample=$(psql_db -tA -c "SELECT survey_number || ' | ' || COALESCE(village,'') || ' | ' || COALESCE(mandal,'') || ' | ' || COALESCE(district,'') FROM parcels WHERE source='${source}' AND survey_number <> '—' LIMIT 1;")
  echo "$n" > "$marker"
  log "done $code $name rows=$n labeled=$labeled sample=${sample:-none}"
}

fail=0
while IFS='|' read -r code name source urls; do
  [[ -z "${code:-}" ]] && continue
  if ! load_one "$code" "$name" "$source" "$urls"; then
    fail=1
    break
  fi
done <<< "$MANIFEST"

log "final counts"
psql_db -c "SELECT state_code, state, source, COUNT(*) FROM parcels GROUP BY 1,2,3 ORDER BY 1;" >>"$LOG" 2>&1 || true
rebuild_indexes
log "india load finished fail=$fail"
exit "$fail"
