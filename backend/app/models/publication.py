import enum
import uuid

from sqlalchemy import Boolean, Enum, ForeignKey, Integer, String, Text
from sqlalchemy.dialects.postgresql import JSONB, UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base
from app.database.mixins import TimestampMixin, translatable


class TypePublication(str, enum.Enum):
    ARTICLE_SCIENTIFIQUE = "article_scientifique"
    RAPPORT = "rapport"
    NOTE_DE_POLITIQUE = "note_de_politique"
    COMMUNICATION = "communication"
    CHAPITRE_OUVRAGE = "chapitre_ouvrage"
    PREPRINT = "preprint"


class Publication(Base, TimestampMixin):
    """Annexe B du cahier des charges — F2."""

    __tablename__ = "publications"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    slug: Mapped[str] = mapped_column(String(220), unique=True, index=True)
    titre: Mapped[str] = mapped_column(Text)

    # Auteurs dans l'ordre de signature. Chaque entrée :
    # {"nom": "Nguefack-Tsague G", "membre_cis": false}
    auteurs: Mapped[list[dict]] = mapped_column(JSONB, default=list)

    type: Mapped[TypePublication] = mapped_column(Enum(TypePublication, name="type_publication"))
    revue_ou_editeur: Mapped[str | None] = mapped_column(String(255), nullable=True)
    annee: Mapped[int] = mapped_column(Integer)
    mois: Mapped[int | None] = mapped_column(Integer, nullable=True)
    doi: Mapped[str | None] = mapped_column(String(255), nullable=True)
    url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    pdf_url: Mapped[str | None] = mapped_column(String(500), nullable=True)

    resume: Mapped[dict] = translatable(nullable=True)
    mots_cles: Mapped[list[str]] = mapped_column(JSONB, default=list)

    axe_id: Mapped[uuid.UUID | None] = mapped_column(ForeignKey("axes.id", ondelete="SET NULL"), nullable=True)
    projet_id: Mapped[uuid.UUID | None] = mapped_column(ForeignKey("projets.id", ondelete="SET NULL"), nullable=True)

    publie: Mapped[bool] = mapped_column(Boolean, default=True)

    axe: Mapped["Axe"] = relationship()
    projet: Mapped["Projet"] = relationship(back_populates="publications")
