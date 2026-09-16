import uuid

from sqlalchemy import Boolean, Integer, String
from sqlalchemy.dialects.postgresql import JSONB, UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.database.base import Base
from app.database.mixins import TimestampMixin, translatable


class MembreBureau(Base, TimestampMixin):
    """Gouvernance (§1.2). Noms/photos réels non fournis pour l'instant —
    laisser vide/placeholder jusqu'à validation par le point focal."""

    __tablename__ = "membres_bureau"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    nom_complet: Mapped[str] = mapped_column(String(255))
    fonction: Mapped[dict] = translatable()
    role_projet_web: Mapped[dict] = translatable(nullable=True)
    photo_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    ordre: Mapped[int] = mapped_column(Integer, default=0)
    publie: Mapped[bool] = mapped_column(Boolean, default=False)
