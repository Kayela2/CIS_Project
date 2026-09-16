import uuid
from datetime import datetime

from sqlalchemy import Boolean, DateTime, String
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.database.base import Base
from app.database.mixins import TimestampMixin, translatable


class Evenement(Base, TimestampMixin):
    """F4 — agenda ; à venir/passé calculé côté API sur date_fin."""

    __tablename__ = "evenements"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    titre: Mapped[dict] = translatable()
    lieu: Mapped[dict] = translatable(nullable=True)
    description: Mapped[dict] = translatable(nullable=True)
    date_debut: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    date_fin: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    publie: Mapped[bool] = mapped_column(Boolean, default=False)
