import uuid
from datetime import date, datetime

from pydantic import BaseModel

from .common import Translatable


class ActualiteOut(BaseModel):
    id: uuid.UUID
    slug: str
    titre: Translatable
    categorie: Translatable | None = None
    extrait: Translatable | None = None
    image_url: str | None = None
    date_publication: date
    projet_id: uuid.UUID | None = None
    evenement_id: uuid.UUID | None = None

    model_config = {"from_attributes": True}


class ActualiteDetailOut(ActualiteOut):
    corps: Translatable | None = None


class EvenementOut(BaseModel):
    id: uuid.UUID
    titre: Translatable
    lieu: Translatable | None = None
    description: Translatable | None = None
    date_debut: datetime
    date_fin: datetime

    model_config = {"from_attributes": True}


class PhotoGalerieOut(BaseModel):
    id: uuid.UUID
    url: str
    legende: Translatable | None = None
    ordre: int

    model_config = {"from_attributes": True}
