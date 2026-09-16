import uuid

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.projet import Projet, StatutProjet
from app.schemas.projet import ProjetDetailOut, ProjetListOut

router = APIRouter()


@router.get("", response_model=list[ProjetListOut])
def list_projets(
    db: Session = Depends(get_db),
    q: str | None = Query(None, description="Recherche texte dans le titre"),
    statut: StatutProjet | None = None,
    axe_slug: str | None = None,
    annee: int | None = None,
    avec_application: bool = Query(False, description="Ne garder que les projets avec livrable actif"),
):
    """Liste filtrable des projets — recouvre les filtres de la maquette
    (recherche, statut, domaine, année, 'avec application en ligne' = F3)."""
    stmt = select(Projet).where(Projet.publie.is_(True))
    if statut:
        stmt = stmt.where(Projet.statut == statut)
    if annee:
        stmt = stmt.where(Projet.periode_debut <= f"{annee}-12-31", Projet.periode_fin >= f"{annee}-01-01")
    if axe_slug:
        stmt = stmt.join(Projet.axes).where(Projet.axes.any(slug=axe_slug))

    projets = db.scalars(stmt.order_by(Projet.periode_debut.desc())).unique().all()

    if q:
        q_lower = q.lower()
        projets = [p for p in projets if q_lower in (p.titre.get("fr", "") + p.titre.get("en", "")).lower()]
    if avec_application:
        projets = [p for p in projets if any(l.etat.value == "actif" for l in p.livrables)]

    return projets


@router.get("/{slug}", response_model=ProjetDetailOut)
def get_projet(slug: str, db: Session = Depends(get_db)):
    projet = db.query(Projet).filter(Projet.slug == slug, Projet.publie.is_(True)).first()
    if projet is None:
        raise HTTPException(404, "Projet introuvable")
    return projet
