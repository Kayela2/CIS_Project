import uuid

from sqlalchemy import ForeignKey, Integer, String
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base
from app.database.mixins import TimestampMixin, translatable


class PhotoGalerie(Base, TimestampMixin):
    """F5 — médiathèque. La compression à l'envoi est faite par le service
    d'upload (app/services/image.py), pas ici."""

    __tablename__ = "photos_galerie"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    projet_id: Mapped[uuid.UUID | None] = mapped_column(ForeignKey("projets.id", ondelete="CASCADE"), nullable=True)
    evenement_id: Mapped[uuid.UUID | None] = mapped_column(
        ForeignKey("evenements.id", ondelete="CASCADE"), nullable=True
    )
    url: Mapped[str] = mapped_column(String(500))
    legende: Mapped[dict] = translatable(nullable=True)
    ordre: Mapped[int] = mapped_column(Integer, default=0)

    projet: Mapped["Projet"] = relationship(back_populates="photos")
