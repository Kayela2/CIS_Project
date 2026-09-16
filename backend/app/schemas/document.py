import uuid

from pydantic import BaseModel

from app.models.document import AccesDocument

from .common import Translatable


class DocumentOut(BaseModel):
    id: uuid.UUID
    titre: Translatable
    description: Translatable | None = None
    fichier_url: str
    format: str
    poids_octets: int
    acces: AccesDocument
    projet_id: uuid.UUID | None = None

    model_config = {"from_attributes": True}
