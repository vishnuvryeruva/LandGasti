#!/usr/bin/env python3
"""Ingest a cadastral GeoJSON into PostGIS.

Usage:
  python scripts/ingest_geojson.py path/to/parcels.geojson [--source tgrac]

Property aliases accepted:
  survey_number | Parcel_num | par_num | khasra
  village | V_Name
  mandal | M_Name | tehsil
  district | D_Name
  area_sqm | Shape_Area
"""

from __future__ import annotations

import argparse
import json
import os
import sys
from pathlib import Path

# Allow running without installing the package
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "api"))

from app.store import seed_geojson_to_pg  # noqa: E402


def main() -> None:
    p = argparse.ArgumentParser(description="Ingest cadastral GeoJSON into PostGIS")
    p.add_argument("geojson", type=Path)
    p.add_argument(
        "--dsn",
        default=os.getenv(
            "DATABASE_URL",
            "postgresql://landgasti:landgasti@127.0.0.1:5433/survey_map",
        ),
    )
    p.add_argument("--source", default=None, help="Override properties.source")
    args = p.parse_args()

    if not args.geojson.exists():
        raise SystemExit(f"File not found: {args.geojson}")

    if args.source:
        data = json.loads(args.geojson.read_text())
        for feat in data.get("features") or []:
            props = feat.setdefault("properties", {})
            props["source"] = args.source
        tmp = args.geojson.with_suffix(".ingest.tmp.geojson")
        tmp.write_text(json.dumps(data))
        path = tmp
    else:
        path = args.geojson
        tmp = None

    try:
        n = seed_geojson_to_pg(args.dsn, path)
        print(f"Inserted {n} parcels from {args.geojson}")
    finally:
        if tmp and tmp.exists():
            tmp.unlink()


if __name__ == "__main__":
    main()
