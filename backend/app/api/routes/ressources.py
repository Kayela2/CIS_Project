from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.document import Document
from app.models.livrable import EtatLivrable, LivrableNumerique
from app.schemas.document import DocumentOut
from app.schemas.livrable import LivrableOut

router = APIRouter()


@router.get("/applications", response_model=list[LivrableOut])
def list_applications(db: Session = Depends(get_db)):
    """F11 — portail d'applications liées. Simple annuaire administrable :
    ajouter une application ne nécessite aucun développement, juste une ligne
    LivrableNumerique rattachée à un projet."""
    stmt = select(LivrableNumerique).where(LivrableNumerique.etat == EtatLivrable.ACTIF)
    return db.scalars(stmt).all()


@router.get("/documents", response_model=list[DocumentOut])
def list_documents(db: Session = Depends(get_db)):
    stmt = select(Document).where(Document.publie.is_(True)).order_by(Document.created_at.desc())
    return db.scalars(stmt).all()
