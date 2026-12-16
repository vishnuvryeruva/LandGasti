import os
from pathlib import Path

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://landgasti:landgasti@127.0.0.1:5433/survey_map",
)
DATA_DIR = Path(os.getenv("DATA_DIR", Path(__file__).resolve().parents[2] / "data"))
WEB_DIR = Path(os.getenv("WEB_DIR", Path(__file__).resolve().parents[2] / "web"))
CORS_ORIGINS = [o.strip() for o in os.getenv("CORS_ORIGINS", "*").split(",") if o.strip()]
BHUVAN_WMS = os.getenv(
    "BHUVAN_WMS",
    "https://bhuvan-vec1.nrsc.gov.in/bhuvan/wms",
)
BHUVAN_LAYER = os.getenv("BHUVAN_LAYER", "cadastral:TG_Cad")
