import enum
import uuid
from datetime import date

from sqlalchemy import Boolean, Date, Enum, ForeignKey, String, Table, Column
from sqlalchemy.dialects.postgresql import JSONB, UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base
from app.database.mixins import TimestampMixin, translatable

projet_axe = Table(
    "projet_axe",
    Base.metadata,
    Column("projet_id", ForeignKey("projets.id", ondelete="CASCADE"), primary_key=True),
    Column("axe_id", ForeignKey("axes.id", ondelete="CASCADE"), primary_key=True),
)


class StatutProjet(str, enum.Enum):
    EN_COURS = "en_cours"
    ACHEVE = "acheve"


class Projet(Base, TimestampMixin):
    """Modèle de fiche projet — Annexe C du cahier des charges."""

    __tablename__ = "projets"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    slug: Mapped[str] = mapped_column(String(160), unique=True, index=True)
    acronyme: Mapped[str | None] = mapped_column(String(40), nullable=True)
    titre: Mapped[dict] = translatable()
    statut: Mapped[StatutProjet] = mapped_column(Enum(StatutProjet, name="statut_projet"))
    periode_debut: Mapped[date | None] = mapped_column(Date, nullable=True)
    periode_fin: Mapped[date | None] = mapped_column(Date, nullable=True)
    bailleurs: Mapped[list[str]] = mapped_column(JSONB, default=list)
    partenaires: Mapped[list[str]] = mapped_column(JSONB, default=list)
    zone_geographique: Mapped[dict] = translatable(nullable=True)

    resume: Mapped[dict] = translatable()
    contexte: Mapped[dict] = translatable(nullable=True)
    objectifs: Mapped[dict] = translatable(nullable=True)
    methodologie: Mapped[dict] = translatable(nullable=True)
    resultats: Mapped[dict] = translatable(nullable=True)

    image_principale_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    is_projet_phare: Mapped[bool] = mapped_column(Boolean, default=False)
    publie: Mapped[bool] = mapped_column(Boolean, default=False)

    axes: Mapped[list["Axe"]] = relationship(secondary=projet_axe)
    livrables: Mapped[list["LivrableNumerique"]] = relationship(
        back_populates="projet", cascade="all, delete-orphan"
    )
    publications: Mapped[list["Publication"]] = relationship(back_populates="projet")
    documents: Mapped[list["Document"]] = relationship(back_populates="projet")
    actualites: Mapped[list["Actualite"]] = relationship(back_populates="projet")
    photos: Mapped[list["PhotoGalerie"]] = relationship(back_populates="projet", cascade="all, delete-orphan")
