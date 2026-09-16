import enum
import uuid

from sqlalchemy import Enum, ForeignKey, String
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base
from app.database.mixins import TimestampMixin, translatable


class TypeLivrable(str, enum.Enum):
    TABLEAU_DE_BORD = "tableau_de_bord"
    APPLICATION_COLLECTE = "application_collecte"
    MODELE = "modele"
    OUTIL_CALCUL = "outil_calcul"


class NiveauAcces(str, enum.Enum):
    PUBLIC = "public"
    SUR_DEMANDE = "sur_demande"
    RESTREINT = "restreint"


class EtatLivrable(str, enum.Enum):
    ACTIF = "actif"
    ARCHIVE = "archive"


class LivrableNumerique(Base, TimestampMixin):
    """F3/F11 — un livrable déclaré UNE SEULE FOIS ici, affiché à la fois sur
    la fiche projet ('Application associée') et dans Ressources ▸ Applications.
    Le lien est donc structurellement bidirectionnel, pas dupliqué."""

    __tablename__ = "livrables_numeriques"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    projet_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("projets.id", ondelete="CASCADE"))
    nom: Mapped[dict] = translatable()
    description: Mapped[dict] = translatable(nullable=True)
    type: Mapped[TypeLivrable] = mapped_column(Enum(TypeLivrable, name="type_livrable"))
    url: Mapped[str] = mapped_column(String(500))
    niveau_acces: Mapped[NiveauAcces] = mapped_column(
        Enum(NiveauAcces, name="niveau_acces"), default=NiveauAcces.PUBLIC
    )
    etat: Mapped[EtatLivrable] = mapped_column(Enum(EtatLivrable, name="etat_livrable"), default=EtatLivrable.ACTIF)

    projet: Mapped["Projet"] = relationship(back_populates="livrables")
