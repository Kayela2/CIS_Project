from pydantic import BaseModel, EmailStr


class DemandeContactCreate(BaseModel):
    nom_complet: str
    email: EmailStr
    organisation: str | None = None
    telephone: str | None = None
    objet: str
    message: str
    consentement: bool
    # Anti-spam honeypot : champ invisible pour un humain, rempli seulement
    # par les bots. La route rejette silencieusement si non vide (F7).
    site_web: str = ""


class DemandeAdhesionCreate(BaseModel):
    nom_complet: str
    email: EmailStr
    telephone: str | None = None
    motivation: str
    site_web: str = ""


class NewsletterSubscribeCreate(BaseModel):
    email: EmailStr
