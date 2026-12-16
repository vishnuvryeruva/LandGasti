from __future__ import annotations

import logging
from pathlib import Path

import httpx
from fastapi import FastAPI, HTTPException, Query, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response, FileResponse
from fastapi.staticfiles import StaticFiles

from .config import BHUVAN_LAYER, BHUVAN_WMS, CORS_ORIGINS, WEB_DIR
from .store import open_store

logging.basicConfig(level=logging.INFO)
log = logging.getLogger("survey-map")

app = FastAPI(
    title="LandGasti Survey Map API",
    version="0.1.0",
    description="India survey-number identify API (indicative reference only).",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS if CORS_ORIGINS != ["*"] else ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

store, store_mode = open_store()


@app.get("/health")
def health():
    return {"ok": True, "store": store_mode, "parcels": store.count()}


@app.get("/meta")
def meta():
    return {
        "state": "India",
        "store": store_mode,
        "parcel_count": store.count(),
        "states": store.state_counts(),
        "coverage": "Public cadastral extracts for Indian states and union territories that publish one. Some states are partial or absent.",
        "disclaimer": (
            "Boundaries are indicative only (±5–30m typical offset). "
            "Not for legal demarcation, registration, or construction. "
            "Confirm with the state land-records portal."
        ),
        "basemap_note": "Use OSM/MapLibre free tiles for MVP; Mapbox/Google for production scale.",
        "bhuvan_overlay": {
            "wms": "/proxy/bhuvan-wms",
            "layer": BHUVAN_LAYER,
            "note": "Visual overlay only; bulk redistribution restricted by Bhuvan Terms.",
        },
        "endpoints": {
            "identify": "GET /parcels/identify?lng=&lat=",
            "search": "GET /parcels/search?q=",
            "geojson": "GET /parcels/geojson?bbox=minLng,minLat,maxLng,maxLat",
        },
    }


@app.get("/parcels/identify")
def identify(
    lng: float = Query(..., ge=-180, le=180),
    lat: float = Query(..., ge=-90, le=90),
):
    hit = store.identify(lng, lat)
    if not hit:
        return {
            "found": False,
            "lng": lng,
            "lat": lat,
            "message": "No parcel in local store for this point.",
            "disclaimer": (
                "Indicative reference only. Confirm on Bhu Bharati / MeeSeva."
            ),
        }
    return {"found": True, "lng": lng, "lat": lat, **hit}


@app.get("/parcels/search")
def search(q: str = Query(..., min_length=1), limit: int = Query(20, ge=1, le=100)):
    return {"query": q, "results": store.search(q, limit=limit)}


@app.get("/parcels/geojson")
def parcels_geojson(bbox: str | None = None):
    parsed = None
    if bbox:
        try:
            parts = [float(x) for x in bbox.split(",")]
            if len(parts) != 4:
                raise ValueError
            parsed = (parts[0], parts[1], parts[2], parts[3])
        except ValueError as exc:
            raise HTTPException(400, "bbox must be minLng,minLat,maxLng,maxLat") from exc
    return store.geojson(parsed)


@app.get("/proxy/bhuvan-wms")
async def proxy_bhuvan_wms(request: Request):
    """Proxy Bhuvan GetMap to avoid browser CORS for visual overlay."""
    params = dict(request.query_params)
    params.setdefault("SERVICE", "WMS")
    params.setdefault("REQUEST", "GetMap")
    params.setdefault("VERSION", "1.1.1")
    params.setdefault("LAYERS", BHUVAN_LAYER)
    params.setdefault("STYLES", "")
    params.setdefault("FORMAT", "image/png")
    params.setdefault("TRANSPARENT", "true")
    params.setdefault("SRS", params.get("SRS") or params.get("CRS") or "EPSG:3857")
    async with httpx.AsyncClient(timeout=30.0, follow_redirects=True) as client:
        r = await client.get(
            BHUVAN_WMS,
            params=params,
            headers={"User-Agent": "LandGastiSurveyMap/0.1 (reference overlay)"},
        )
    return Response(
        content=r.content,
        status_code=r.status_code,
        media_type=r.headers.get("content-type", "image/png"),
        headers={"Cache-Control": "public, max-age=300"},
    )


if WEB_DIR.exists():
    @app.get("/")
    def index():
        return FileResponse(WEB_DIR / "index.html")

    app.mount("/static", StaticFiles(directory=str(WEB_DIR)), name="static")
