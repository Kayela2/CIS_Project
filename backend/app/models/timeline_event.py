import uuid

from sqlalchemy import Integer
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.database.base import Base
from app.database.mixins import TimestampMixin, translatable


class TimelineEvent(Base, TimestampMixin):
    """Frise 'Notre histoire' de la page À propos."""

    __tablename__ = "timeline_events"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    annee: Mapped[int] = mapped_column(Integer)
    titre: Mapped[dict] = translatable()
    description: Mapped[dict] = translatable(nullable=True)
    ordre: Mapped[int] = mapped_column(Integer, default=0)
