from fastapi import APIRouter, Depends
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.actualite import Actualite
from app.models.axe import Axe
from app.models.membre_bureau import MembreBureau
from app.models.projet import Projet
from app.models.publication import Publication
from app.models.timeline_event import TimelineEvent
from app.schemas.institution import MembreBureauOut, StatsOut, TimelineEventOut

router = APIRouter()


@router.get("/gouvernance", response_model=list[MembreBureauOut])
def list_gouvernance(db: Session = Depends(get_db)):
    stmt = select(MembreBureau).where(MembreBureau.publie.is_(True)).order_by(MembreBureau.ordre)
    return db.scalars(stmt).all()


@router.get("/timeline", response_model=list[TimelineEventOut])
def list_timeline(db: Session = Depends(get_db)):
    stmt = select(TimelineEvent).order_by(TimelineEvent.annee)
    return db.scalars(stmt).all()


@router.get("/stats", response_model=StatsOut)
def get_stats(db: Session = Depends(get_db)):
    return StatsOut(
        nb_axes=db.scalar(select(func.count()).select_from(Axe).where(Axe.publie.is_(True))) or 0,
        nb_projets=db.scalar(select(func.count()).select_from(Projet).where(Projet.publie.is_(True))) or 0,
        nb_publications=db.scalar(select(func.count()).select_from(Publication).where(Publication.publie.is_(True))) or 0,
        nb_actualites=db.scalar(select(func.count()).select_from(Actualite).where(Actualite.publie.is_(True))) or 0,
    )
