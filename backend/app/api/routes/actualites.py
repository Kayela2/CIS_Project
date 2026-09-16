from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.actualite import Actualite
from app.models.evenement import Evenement
from app.models.galerie import PhotoGalerie
from app.schemas.actualite import ActualiteDetailOut, ActualiteOut, EvenementOut, PhotoGalerieOut

router = APIRouter()


@router.get("", response_model=list[ActualiteOut])
def list_actualites(db: Session = Depends(get_db)):
    stmt = select(Actualite).where(Actualite.publie.is_(True)).order_by(Actualite.date_publication.desc())
    return db.scalars(stmt).all()


@router.get("/{slug}", response_model=ActualiteDetailOut)
def get_actualite(slug: str, db: Session = Depends(get_db)):
    actualite = db.query(Actualite).filter(Actualite.slug == slug, Actualite.publie.is_(True)).first()
    if actualite is None:
        raise HTTPException(404, "Actualité introuvable")
    return actualite


@router.get("/{slug}/galerie", response_model=list[PhotoGalerieOut])
def get_galerie_actualite(slug: str, db: Session = Depends(get_db)):
    """Photos de l'événement/projet lié à cette actualité (F5 — médiathèque
    organisée par événement)."""
    actualite = db.query(Actualite).filter(Actualite.slug == slug, Actualite.publie.is_(True)).first()
    if actualite is None:
        raise HTTPException(404, "Actualité introuvable")

    stmt = select(PhotoGalerie).order_by(PhotoGalerie.ordre)
    if actualite.evenement_id:
        stmt = stmt.where(PhotoGalerie.evenement_id == actualite.evenement_id)
    elif actualite.projet_id:
        stmt = stmt.where(PhotoGalerie.projet_id == actualite.projet_id)
    else:
        return []
    return db.scalars(stmt).all()


@router.get("/agenda/a-venir", response_model=list[EvenementOut])
def list_evenements_a_venir(db: Session = Depends(get_db)):
    now = datetime.now(timezone.utc)
    stmt = (
        select(Evenement)
        .where(Evenement.publie.is_(True), Evenement.date_fin >= now)
        .order_by(Evenement.date_debut)
    )
    return db.scalars(stmt).all()


@router.get("/agenda/passes", response_model=list[EvenementOut])
def list_evenements_passes(db: Session = Depends(get_db)):
    now = datetime.now(timezone.utc)
    stmt = (
        select(Evenement)
        .where(Evenement.publie.is_(True), Evenement.date_fin < now)
        .order_by(Evenement.date_debut.desc())
    )
    return db.scalars(stmt).all()
