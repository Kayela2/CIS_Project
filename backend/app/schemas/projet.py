import uuid
from datetime import date

from pydantic import BaseModel

from app.models.projet import StatutProjet

from .axe import AxeOut
from .common import Translatable
from .livrable import LivrableOut


class ProjetListOut(BaseModel):
    """Version allégée pour la liste /projets — sans les champs longs."""

    id: uuid.UUID
    slug: str
    acronyme: str | None = None
    titre: Translatable
    statut: StatutProjet
    periode_debut: date | None = None
    periode_fin: date | None = None
    zone_geographique: Translatable | None = None
    resume: Translatable
    image_principale_url: str | None = None
    is_projet_phare: bool
    axes: list[AxeOut] = []
    livrables: list[LivrableOut] = []

    model_config = {"from_attributes": True}


class ProjetDetailOut(ProjetListOut):
    bailleurs: list[str] = []
    partenaires: list[str] = []
    contexte: Translatable | None = None
    objectifs: Translatable | None = None
    methodologie: Translatable | None = None
    resultats: Translatable | None = None
