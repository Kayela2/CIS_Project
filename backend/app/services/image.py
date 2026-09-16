"""Compression automatique des images à l'upload (F5 — médiathèque)."""

import io
import uuid
from pathlib import Path

from PIL import Image

from app.core.config import settings

MAX_LARGEUR_PX = 1920
QUALITE_JPEG = 82


def compresser_et_sauvegarder(fichier_bytes: bytes, sous_dossier: str) -> str:
    image = Image.open(io.BytesIO(fichier_bytes))
    image = image.convert("RGB")

    if image.width > MAX_LARGEUR_PX:
        ratio = MAX_LARGEUR_PX / image.width
        image = image.resize((MAX_LARGEUR_PX, int(image.height * ratio)))

    nom_fichier = f"{uuid.uuid4()}.jpg"
    dossier = Path(settings.MEDIA_ROOT) / sous_dossier
    dossier.mkdir(parents=True, exist_ok=True)
    chemin = dossier / nom_fichier

    image.save(chemin, "JPEG", quality=QUALITE_JPEG, optimize=True)
    return f"/media/{sous_dossier}/{nom_fichier}"
