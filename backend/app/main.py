from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from .api.routes import actualites, auth, axes, contact, institution, projets, publications, ressources
from .core.config import settings

app = FastAPI(
    title=settings.APP_NAME,
    description="API du site institutionnel du CIS (Challenges Initiative Solutions)",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r"http://localhost:\d+",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/auth", tags=["Authentification"])
app.include_router(axes.router, prefix="/axes", tags=["Axes d'intervention"])
app.include_router(projets.router, prefix="/projets", tags=["Projets"])
app.include_router(publications.router, prefix="/publications", tags=["Publications"])
app.include_router(actualites.router, prefix="/actualites", tags=["Actualités & agenda"])
app.include_router(ressources.router, prefix="/ressources", tags=["Ressources"])
app.include_router(institution.router, prefix="/institution", tags=["Institution"])
app.include_router(contact.router, tags=["Formulaires"])

media_dir = Path(settings.MEDIA_ROOT)
media_dir.mkdir(parents=True, exist_ok=True)
app.mount("/media", StaticFiles(directory=media_dir), name="media")


@app.get("/health", tags=["Santé"])
def health():
    return {"status": "ok"}


# ── Frontend Vite (production) ──────────────────────────────────────────────
# Build → backend/static/ (copié par le Dockerfile racine), même mécanisme
# que sur HEARTH : le backend sert le SPA compilé, une seule URL en prod.
STATIC_DIR = Path(__file__).parent.parent / "static"

if STATIC_DIR.exists():
    app.mount("/assets", StaticFiles(directory=STATIC_DIR / "assets"), name="assets")

    @app.get("/{full_path:path}", include_in_schema=False)
    async def serve_spa(full_path: str):
        file_path = STATIC_DIR / full_path
        if file_path.exists() and file_path.is_file():
            return FileResponse(file_path)
        return FileResponse(STATIC_DIR / "index.html")
else:

    @app.get("/", include_in_schema=False)
    def root():
        return {"app": settings.APP_NAME, "status": "running", "version": "1.0.0"}
