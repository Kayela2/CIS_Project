import uuid
from datetime import date

from sqlalchemy import Boolean, Date, ForeignKey, String
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base
from app.database.mixins import TimestampMixin, translatable


class Actualite(Base, TimestampMixin):
    """F4 — articles datés, catégorisés, paginés."""

    __tablename__ = "actualites"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    slug: Mapped[str] = mapped_column(String(220), unique=True, index=True)
    titre: Mapped[dict] = translatable()
    categorie: Mapped[dict] = translatable(nullable=True)
    extrait: Mapped[dict] = translatable(nullable=True)
    corps: Mapped[dict] = translatable(nullable=True)
    image_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    date_publication: Mapped[date]
    projet_id: Mapped[uuid.UUID | None] = mapped_column(ForeignKey("projets.id", ondelete="SET NULL"), nullable=True)
    evenement_id: Mapped[uuid.UUID | None] = mapped_column(
        ForeignKey("evenements.id", ondelete="SET NULL"), nullable=True
    )
    publie: Mapped[bool] = mapped_column(Boolean, default=False)

    projet: Mapped["Projet"] = relationship(back_populates="actualites")
