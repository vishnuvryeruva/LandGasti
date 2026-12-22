"""Parcel store: PostGIS when available, else local GeoJSON demo file."""

from __future__ import annotations

import json
import logging
from pathlib import Path
from typing import Any

from shapely.geometry import Point, shape
from shapely.geometry.base import BaseGeometry
from shapely import wkt

from .config import DATA_DIR, DATABASE_URL

log = logging.getLogger(__name__)


def _parcel_dict(
    *,
    survey_number: str,
    village: str | None = None,
    mandal: str | None = None,
    district: str | None = None,
    state: str | None = None,
    area_sqm: float | None = None,
    source: str = "demo",
    geom: BaseGeometry | None = None,
    attrs: dict | None = None,
) -> dict[str, Any]:
    out: dict[str, Any] = {
        "survey_number": survey_number,
        "village": village,
        "mandal": mandal,
        "district": district,
        "state": state,
        "area_sqm": area_sqm,
        "source": source,
        "attribution": (
            "Indicative reference only — not legal boundaries. "
            "Verify via Bhu Bharati / MeeSeva FMB-Tippan."
        ),
        "attrs": attrs or {},
    }
    if geom is not None and not geom.is_empty:
        out["geometry"] = json.loads(json.dumps(geom.__geo_interface__))
    return out


class FileStore:
    def __init__(self, path: Path):
        self.path = path
        self.features: list[dict[str, Any]] = []
        self._load()

    def _load(self) -> None:
        if not self.path.exists():
            log.warning("No demo GeoJSON at %s", self.path)
            return
        data = json.loads(self.path.read_text())
        self.features = data.get("features") or []
        log.info("Loaded %s parcels from %s", len(self.features), self.path)

    def identify(self, lng: float, lat: float) -> dict[str, Any] | None:
        pt = Point(lng, lat)
        for feat in self.features:
            geom = shape(feat["geometry"])
            if geom.contains(pt) or geom.touches(pt):
                props = feat.get("properties") or {}
                return _parcel_dict(
                    survey_number=str(props.get("survey_number") or props.get("Parcel_num") or ""),
                    village=props.get("village") or props.get("V_Name"),
                    mandal=props.get("mandal") or props.get("M_Name"),
                    district=props.get("district") or props.get("D_Name"),
                    state=props.get("state"),
                    area_sqm=props.get("area_sqm") or props.get("Shape_Area"),
                    source=props.get("source", "demo"),
                    geom=geom,
                    attrs={k: v for k, v in props.items() if k not in {
                        "survey_number", "village", "mandal", "district", "state", "area_sqm", "source"
                    }},
                )
        return None

    def search(self, q: str, limit: int = 20) -> list[dict[str, Any]]:
        qn = q.strip().lower()
        hits: list[dict[str, Any]] = []
        for feat in self.features:
            props = feat.get("properties") or {}
            hay = " ".join(
                str(props.get(k) or "")
                for k in ("survey_number", "village", "mandal", "district", "state", "Parcel_num", "V_Name")
            ).lower()
            if qn and qn in hay:
                geom = shape(feat["geometry"])
                hits.append(
                    _parcel_dict(
                        survey_number=str(props.get("survey_number") or props.get("Parcel_num") or ""),
                        village=props.get("village") or props.get("V_Name"),
                        mandal=props.get("mandal") or props.get("M_Name"),
                        district=props.get("district") or props.get("D_Name"),
                        state=props.get("state"),
                        area_sqm=props.get("area_sqm") or props.get("Shape_Area"),
                        source=props.get("source", "demo"),
                        geom=geom,
                    )
                )
            if len(hits) >= limit:
                break
        return hits

    def count(self) -> int:
        return len(self.features)

    def state_counts(self) -> list[dict[str, Any]]:
        return []

    def geojson(self, bbox: tuple[float, float, float, float] | None = None) -> dict:
        feats = self.features
        if bbox:
            minx, miny, maxx, maxy = bbox
            filtered = []
            for feat in feats:
                g = shape(feat["geometry"])
                if g.bounds[2] < minx or g.bounds[0] > maxx or g.bounds[3] < miny or g.bounds[1] > maxy:
                    continue
                filtered.append(feat)
            feats = filtered
        return {"type": "FeatureCollection", "features": feats}


class PgStore:
    def __init__(self, dsn: str):
        import psycopg

        self.dsn = dsn
        self._conn = psycopg.connect(dsn, autocommit=True)
        self._count: int | None = None
        self._state_counts: list[dict[str, Any]] | None = None

    def identify(self, lng: float, lat: float) -> dict[str, Any] | None:
        with self._conn.cursor() as cur:
            cur.execute(
                """
                SELECT survey_number, village, mandal, district, state, area_sqm, source,
                       ST_AsGeoJSON(geom)::json, attrs
                FROM parcels
                WHERE ST_Contains(geom, ST_SetSRID(ST_MakePoint(%s, %s), 4326))
                ORDER BY id
                LIMIT 1
                """,
                (lng, lat),
            )
            row = cur.fetchone()
        if not row:
            return None
        survey, village, mandal, district, state, area_sqm, source, geojson, attrs = row
        geom = shape(geojson) if geojson else None
        return _parcel_dict(
            survey_number=survey,
            village=village,
            mandal=mandal,
            district=district,
            state=state,
            area_sqm=area_sqm,
            source=source or "postgis",
            geom=geom,
            attrs=attrs or {},
        )

    def search(self, q: str, limit: int = 20) -> list[dict[str, Any]]:
        with self._conn.cursor() as cur:
            like = f"%{q}%"
            cur.execute(
                """
                SELECT survey_number, village, mandal, district, state, area_sqm, source,
                       ST_AsGeoJSON(geom)::json, attrs
                FROM parcels
                WHERE survey_number ILIKE %s
                   OR village ILIKE %s
                   OR mandal ILIKE %s
                   OR district ILIKE %s
                   OR state ILIKE %s
                ORDER BY
                  CASE
                    WHEN lower(survey_number) = lower(%s) THEN 0
                    WHEN lower(village) = lower(%s) THEN 1
                    WHEN lower(mandal) = lower(%s) THEN 2
                    WHEN lower(district) = lower(%s) THEN 3
                    WHEN lower(state) = lower(%s) THEN 4
                    ELSE 5
                  END,
                  state, village, survey_number
                LIMIT %s
                """,
                (like, like, like, like, like, q, q, q, q, q, limit),
            )
            rows = cur.fetchall()
        out = []
        for survey, village, mandal, district, state, area_sqm, source, geojson, attrs in rows:
            out.append(
                _parcel_dict(
                    survey_number=survey,
                    village=village,
                    mandal=mandal,
                    district=district,
                    state=state,
                    area_sqm=area_sqm,
                    source=source or "postgis",
                    geom=shape(geojson) if geojson else None,
                    attrs=attrs or {},
                )
            )
        return out

    def count(self) -> int:
        if self._count:
            return self._count
        with self._conn.cursor() as cur:
            cur.execute("SELECT COUNT(*) FROM parcels")
            n = int(cur.fetchone()[0])
        if n:
            self._count = n
        return n

    def state_counts(self) -> list[dict[str, Any]]:
        if self._state_counts is None:
            self._state_counts = self._query_state_counts()
        return self._state_counts

    def _query_state_counts(self) -> list[dict[str, Any]]:
        with self._conn.cursor() as cur:
            cur.execute(
                """
                SELECT COALESCE(state, state_code), COUNT(*)
                FROM parcels
                GROUP BY 1
                ORDER BY 2 DESC
                """
            )
            return [{"state": name, "parcels": int(n)} for name, n in cur.fetchall()]

    def geojson(self, bbox: tuple[float, float, float, float] | None = None) -> dict:
        sql = """
            SELECT survey_number, village, mandal, district, state, area_sqm, source,
                   ST_AsGeoJSON(geom)::json, attrs
            FROM parcels
        """
        params: list[Any] = []
        if bbox:
            sql += """
                WHERE geom && ST_MakeEnvelope(%s, %s, %s, %s, 4326)
            """
            params.extend(bbox)
            sql += " LIMIT 8000"
        else:
            sql += " WHERE false"
        with self._conn.cursor() as cur:
            cur.execute(sql, params)
            rows = cur.fetchall()
        features = []
        for survey, village, mandal, district, state, area_sqm, source, geojson, attrs in rows:
            features.append(
                {
                    "type": "Feature",
                    "geometry": geojson,
                    "properties": {
                        "survey_number": survey,
                        "village": village,
                        "mandal": mandal,
                        "district": district,
                        "state": state,
                        "area_sqm": area_sqm,
                        "source": source,
                        **(attrs or {}),
                    },
                }
            )
        return {"type": "FeatureCollection", "features": features}


def open_store():
    demo_path = DATA_DIR / "sample_parcels.geojson"
    try:
        import psycopg

        conn = psycopg.connect(DATABASE_URL, connect_timeout=2)
        conn.execute("SELECT 1")
        conn.close()
        store = PgStore(DATABASE_URL)
        if store.count() == 0 and demo_path.exists():
            log.info("PostGIS empty — seed from %s", demo_path)
            seed_geojson_to_pg(DATABASE_URL, demo_path)
        log.info("Using PostGIS store (%s parcels)", store.count())
        return store, "postgis"
    except Exception as exc:
        log.warning("PostGIS unavailable (%s) — using file store", exc)
        return FileStore(demo_path), "file"


def seed_geojson_to_pg(dsn: str, path: Path) -> int:
    import psycopg

    data = json.loads(path.read_text())
    features = data.get("features") or []
    n = 0
    with psycopg.connect(dsn, autocommit=True) as conn:
        with conn.cursor() as cur:
            for feat in features:
                props = feat.get("properties") or {}
                geom = shape(feat["geometry"])
                if geom.geom_type == "Polygon":
                    from shapely.geometry import MultiPolygon

                    geom = MultiPolygon([geom])
                survey = str(props.get("survey_number") or props.get("Parcel_num") or "")
                if not survey:
                    continue
                cur.execute(
                    """
                    INSERT INTO parcels (
                      source, state_code, district, mandal, village,
                      survey_number, parcel_num, area_sqm, attrs, geom
                    ) VALUES (
                      %s, 'TG', %s, %s, %s, %s, %s, %s, %s::jsonb,
                      ST_Multi(ST_SetSRID(ST_GeomFromText(%s), 4326))
                    )
                    """,
                    (
                        props.get("source", "demo"),
                        props.get("district") or props.get("D_Name"),
                        props.get("mandal") or props.get("M_Name"),
                        props.get("village") or props.get("V_Name"),
                        survey,
                        props.get("parcel_num") or props.get("Parcel_num"),
                        props.get("area_sqm") or props.get("Shape_Area"),
                        json.dumps(props),
                        wkt.dumps(geom),
                    ),
                )
                n += 1
    return n
