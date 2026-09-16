import uuid

from pydantic import BaseModel

from .common import Translatable


class MembreBureauOut(BaseModel):
    id: uuid.UUID
    nom_complet: str
    fonction: Translatable
    role_projet_web: Translatable | None = None
    photo_url: str | None = None

    model_config = {"from_attributes": True}


class TimelineEventOut(BaseModel):
    id: uuid.UUID
    annee: int
    titre: Translatable
    description: Translatable | None = None

    model_config = {"from_attributes": True}


class StatsOut(BaseModel):
    """Compteurs calculés en direct depuis la base — jamais de chiffre en dur,
    pour ne jamais afficher une statistique non vérifiable (cf. §9.2 : toute
    affirmation chiffrée doit être sourcée)."""

    nb_axes: int
    nb_projets: int
    nb_publications: int
    nb_actualites: int
