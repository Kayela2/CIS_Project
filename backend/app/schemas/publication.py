import uuid

from pydantic import BaseModel

from app.models.publication import TypePublication

from .common import Translatable


class Auteur(BaseModel):
    nom: str
    membre_cis: bool = False


class PublicationOut(BaseModel):
    id: uuid.UUID
    slug: str
    titre: str
    auteurs: list[Auteur]
    type: TypePublication
    revue_ou_editeur: str | None = None
    annee: int
    mois: int | None = None
    doi: str | None = None
    url: str | None = None
    pdf_url: str | None = None
    resume: Translatable | None = None
    mots_cles: list[str] = []
    axe_id: uuid.UUID | None = None
    projet_id: uuid.UUID | None = None

    model_config = {"from_attributes": True}
