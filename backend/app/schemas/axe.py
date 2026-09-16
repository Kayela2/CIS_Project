import uuid

from pydantic import BaseModel

from .common import Translatable


class MethodeOut(BaseModel):
    id: uuid.UUID
    titre: Translatable
    description: Translatable | None = None
    applique_dans_projet_id: uuid.UUID | None = None
    applique_dans_publication_id: uuid.UUID | None = None

    model_config = {"from_attributes": True}


class AxeOut(BaseModel):
    id: uuid.UUID
    slug: str
    titre: Translatable
    description_courte: Translatable
    description_longue: Translatable | None = None
    icone: str | None = None
    is_distinctif: bool
    methodes: list[MethodeOut] = []

    model_config = {"from_attributes": True}
