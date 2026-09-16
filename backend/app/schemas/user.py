import uuid

from pydantic import BaseModel, EmailStr

from app.models.user import RoleUtilisateur


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: uuid.UUID
    email: EmailStr
    nom_complet: str
    role: RoleUtilisateur
    actif: bool

    model_config = {"from_attributes": True}
