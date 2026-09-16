from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.axe import Axe
from app.schemas.axe import AxeOut

router = APIRouter()


@router.get("", response_model=list[AxeOut])
def list_axes(db: Session = Depends(get_db)):
    """Les 5 axes statutaires + éventuelles activités transverses, triés pour
    l'affichage (l'axe distinctif 'Science des données' peut être mis en
    avant par le frontend via le champ is_distinctif, §1.1/F14)."""
    stmt = select(Axe).where(Axe.publie.is_(True)).order_by(Axe.ordre)
    return db.scalars(stmt).all()


@router.get("/{slug}", response_model=AxeOut)
def get_axe(slug: str, db: Session = Depends(get_db)):
    axe = db.query(Axe).filter(Axe.slug == slug, Axe.publie.is_(True)).first()
    if axe is None:
        raise HTTPException(404, "Axe introuvable")
    return axe
