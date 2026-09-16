import uuid

from sqlalchemy import Boolean, ForeignKey, Integer, String, Text
from sqlalchemy.dialects.postgresql import JSONB, UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base
from app.database.mixins import TimestampMixin, translatable


class Axe(Base, TimestampMixin):
    """Les 5 axes statutaires (article 3) + activités transverses type
    'Évaluation du SIS' / 'Santé digitale' rattachées à l'axe le plus proche.
    is_distinctif = met en avant l'axe Science des données (§1.1, F14)."""

    __tablename__ = "axes"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    slug: Mapped[str] = mapped_column(String(120), unique=True, index=True)
    titre: Mapped[dict] = translatable()
    description_courte: Mapped[dict] = translatable()
    description_longue: Mapped[dict] = translatable(nullable=True)
    icone: Mapped[str | None] = mapped_column(String(80), nullable=True)
    ordre: Mapped[int] = mapped_column(Integer, default=0)
    is_distinctif: Mapped[bool] = mapped_column(Boolean, default=False)
    publie: Mapped[bool] = mapped_column(Boolean, default=True)

    methodes: Mapped[list["Methode"]] = relationship(back_populates="axe", cascade="all, delete-orphan")


class Methode(Base, TimestampMixin):
    """Une méthode maîtrisée listée sous un axe, avec un lien 'Appliqué dans'
    vers le projet ou la publication réel qui la justifie (§F14 : rien n'est
    mentionné sans être adossé à un travail réel du CIS)."""

    __tablename__ = "methodes"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    axe_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("axes.id", ondelete="CASCADE"))
    titre: Mapped[dict] = translatable()
    description: Mapped[dict] = translatable(nullable=True)
    ordre: Mapped[int] = mapped_column(Integer, default=0)

    applique_dans_projet_id: Mapped[uuid.UUID | None] = mapped_column(
        ForeignKey("projets.id", ondelete="SET NULL"), nullable=True
    )
    applique_dans_publication_id: Mapped[uuid.UUID | None] = mapped_column(
        ForeignKey("publications.id", ondelete="SET NULL"), nullable=True
    )

    axe: Mapped["Axe"] = relationship(back_populates="methodes")
