import secrets

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.contact import DemandeAdhesion, DemandeContact
from app.models.newsletter import NewsletterSubscriber
from app.schemas.contact import DemandeAdhesionCreate, DemandeContactCreate, NewsletterSubscribeCreate
from app.services.email import envoyer_email_contact, envoyer_email_confirmation_newsletter

router = APIRouter()


@router.post("/contact", status_code=201)
def creer_demande_contact(payload: DemandeContactCreate, db: Session = Depends(get_db)):
    if payload.site_web:
        # Honeypot rempli => bot. On répond 201 sans rien enregistrer pour ne
        # pas révéler la détection (F7 : anti-spam sans reCAPTCHA intrusif).
        return {"status": "ok"}

    if not payload.consentement:
        raise HTTPException(422, "Le consentement au traitement des données est requis")

    demande = DemandeContact(
        nom_complet=payload.nom_complet,
        email=payload.email,
        organisation=payload.organisation,
        telephone=payload.telephone,
        objet=payload.objet,
        message=payload.message,
    )
    db.add(demande)
    db.commit()

    envoyer_email_contact(demande)
    return {"status": "ok"}


@router.post("/adhesion", status_code=201)
def creer_demande_adhesion(payload: DemandeAdhesionCreate, db: Session = Depends(get_db)):
    if payload.site_web:
        return {"status": "ok"}

    demande = DemandeAdhesion(
        nom_complet=payload.nom_complet,
        email=payload.email,
        telephone=payload.telephone,
        motivation=payload.motivation,
    )
    db.add(demande)
    db.commit()
    return {"status": "ok"}


@router.post("/newsletter/inscription", status_code=201)
def inscrire_newsletter(payload: NewsletterSubscribeCreate, db: Session = Depends(get_db)):
    existant = db.query(NewsletterSubscriber).filter(NewsletterSubscriber.email == payload.email).first()
    if existant and existant.confirmed_at:
        return {"status": "deja_inscrit"}

    token = secrets.token_urlsafe(32)
    if existant:
        existant.token_confirmation = token
    else:
        existant = NewsletterSubscriber(email=payload.email, token_confirmation=token)
        db.add(existant)
    db.commit()

    envoyer_email_confirmation_newsletter(existant)
    return {"status": "confirmation_envoyee"}
