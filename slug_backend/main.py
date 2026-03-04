from pathlib import Path

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from slug_backend.api import router as api_router

# ---------------------------------------------------------------------------
# App
# ---------------------------------------------------------------------------

app = FastAPI(
    title="Slug Backend",
    description="A FastAPI backend that serves an API under /api and static "
    "files for everything else.",
    version="0.1.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json",
)

# ---------------------------------------------------------------------------
# API routes  –  all prefixed with /api
# ---------------------------------------------------------------------------

app.include_router(api_router, prefix="/api")

# ---------------------------------------------------------------------------
# Static files  –  everything that is NOT /api/* is served from ./public
# ---------------------------------------------------------------------------

PUBLIC_DIR = Path(__file__).resolve().parent / "public"
PUBLIC_DIR.mkdir(exist_ok=True)

app.mount("/", StaticFiles(directory=PUBLIC_DIR, html=True), name="static")
