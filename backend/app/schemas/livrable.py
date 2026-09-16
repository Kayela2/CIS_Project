import uuid

from pydantic import BaseModel

from app.models.livrable import EtatLivrable, NiveauAcces, TypeLivrable

from .common import Translatable


class LivrableOut(BaseModel):
    id: uuid.UUID
    projet_id: uuid.UUID
    nom: Translatable
    description: Translatable | None = None
    type: TypeLivrable
    url: str
    niveau_acces: NiveauAcces
    etat: EtatLivrable

    model_config = {"from_attributes": True}
