-- India cadastral parcels (PostGIS)
CREATE EXTENSION IF NOT EXISTS postgis;

CREATE TABLE IF NOT EXISTS parcels (
  id            BIGSERIAL PRIMARY KEY,
  source        TEXT NOT NULL DEFAULT 'demo',
  state_code    TEXT NOT NULL DEFAULT 'TG',
  state         TEXT,
  district      TEXT,
  mandal        TEXT,
  village       TEXT,
  survey_number TEXT NOT NULL,
  parcel_num    TEXT,
  area_sqm      DOUBLE PRECISION,
  attrs         JSONB NOT NULL DEFAULT '{}'::jsonb,
  geom          geometry(MultiPolygon, 4326) NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS parcels_geom_gix ON parcels USING GIST (geom);
CREATE INDEX IF NOT EXISTS parcels_survey_idx ON parcels (survey_number);
CREATE INDEX IF NOT EXISTS parcels_village_idx ON parcels (village);
CREATE INDEX IF NOT EXISTS parcels_district_idx ON parcels (district);

CREATE OR REPLACE VIEW parcels_mvt_source AS
SELECT
  id,
  survey_number,
  village,
  mandal,
  district,
  state,
  area_sqm,
  geom
FROM parcels;
