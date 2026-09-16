# ── Stage 1 : Build du frontend Vite ─────────────────────────────────────────
FROM node:20-slim AS frontend

WORKDIR /frontend
COPY frontend/package*.json ./
RUN npm ci --silent
COPY frontend/ ./

# URLs relatives → même domaine que le backend en production
ENV VITE_API_URL=""
RUN npm run build


# ── Stage 2 : Backend Python + fichiers statiques ────────────────────────────
FROM python:3.12-slim

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends gcc libpq-dev \
    && rm -rf /var/lib/apt/lists/*

COPY backend/requirements-prod.txt .
RUN pip install --no-cache-dir -r requirements-prod.txt

COPY backend/ ./backend/

# Build Vite → backend/static/ (lu par main.py : STATIC_DIR = parent.parent / "static")
COPY --from=frontend /frontend/dist ./backend/static/

WORKDIR /app/backend

EXPOSE 8000

# Migrations puis seed (idempotent — upsert, cf. seed_data.py) à chaque
# démarrage du conteneur, pour ne jamais redéployer avec une base vide ou
# désynchronisée du code comme lors du tout premier déploiement Render.
CMD alembic upgrade head && python -m app.seed.seed_data && uvicorn app.main:app --host 0.0.0.0 --port 8000
