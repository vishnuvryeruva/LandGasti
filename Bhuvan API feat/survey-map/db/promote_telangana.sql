-- Copy TGRAC Bhunaksha rows from cadastral_raw into parcels.
-- Run after ogr2ogr has loaded cadastral_raw. Safe to re-run: parcels are truncated first.

TRUNCATE parcels RESTART IDENTITY;

DROP INDEX IF EXISTS parcels_geom_gix;
DROP INDEX IF EXISTS parcels_survey_idx;
DROP INDEX IF EXISTS parcels_village_idx;
DROP INDEX IF EXISTS parcels_district_idx;

INSERT INTO parcels (
  source, state_code, district, mandal, village,
  survey_number, parcel_num, area_sqm, attrs, geom
)
SELECT
  'tgrac-bhunaksha',
  'TG',
  NULLIF(btrim(COALESCE(new_district, d_name)), ''),
  NULLIF(btrim(COALESCE(new_mandal, m_name)), ''),
  NULLIF(btrim(COALESCE(new_villagename, v_name)), ''),
  COALESCE(NULLIF(btrim(parcel_num), ''), NULLIF(btrim(remarks), ''), '—'),
  NULLIF(btrim(parcel_num), ''),
  ST_Area(g::geography),
  jsonb_strip_nulls(jsonb_build_object(
    'dmv_code', NULLIF(btrim(dmv_code), ''),
    'census_code_2011', NULLIF(btrim(census_code_2011), ''),
    'revenue_division', NULLIF(btrim(new_revenue_division), ''),
    'old_district', NULLIF(btrim(d_name), ''),
    'old_mandal', NULLIF(btrim(m_name), ''),
    'old_village', NULLIF(btrim(v_name), ''),
    'remarks', NULLIF(btrim(remarks), ''),
    'feature_code', NULLIF(btrim(feature_co), ''),
    'classification', NULLIF(btrim(classification_code), ''),
    'objectid', objectid_12
  )),
  g
FROM (
  SELECT
    cadastral_raw.*,
    ST_Multi(ST_CollectionExtract(ST_MakeValid(geom), 3)) AS g
  FROM cadastral_raw
  WHERE geom IS NOT NULL
) s
WHERE g IS NOT NULL AND NOT ST_IsEmpty(g);

CREATE INDEX parcels_geom_gix ON parcels USING GIST (geom);
CREATE INDEX parcels_survey_idx ON parcels (survey_number);
CREATE INDEX parcels_village_idx ON parcels (village);
CREATE INDEX parcels_district_idx ON parcels (district);

ANALYZE parcels;
