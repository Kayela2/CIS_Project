from fastapi import APIRouter, Depends, Query
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.publication import Publication, TypePublication
from app.schemas.publication import PublicationOut

router = APIRouter()


@router.get("", response_model=list[PublicationOut])
def list_publications(
    db: Session = Depends(get_db),
    annee: int | None = None,
    type: TypePublication | None = None,
    axe_slug: str | None = None,
    auteur: str | None = Query(None, description="Nom (partiel) d'un auteur"),
):
    """F2 — filtrable par année, type, axe, auteur."""
    stmt = select(Publication).where(Publication.publie.is_(True))
    if annee:
        stmt = stmt.where(Publication.annee == annee)
    if type:
        stmt = stmt.where(Publication.type == type)
    if axe_slug:
        stmt = stmt.join(Publication.axe).where(Publication.axe.has(slug=axe_slug))

    publications = db.scalars(stmt.order_by(Publication.annee.desc(), Publication.mois.desc())).all()

    if auteur:
        auteur_lower = auteur.lower()
        publications = [
            p for p in publications if any(auteur_lower in a["nom"].lower() for a in p.auteurs)
        ]

    return publications
