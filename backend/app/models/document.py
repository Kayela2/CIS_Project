import enum
import uuid

from sqlalchemy import Boolean, Enum, ForeignKey, Integer, String
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base
from app.database.mixins import TimestampMixin, translatable


class AccesDocument(str, enum.Enum):
    PUBLIC = "public"
    MEMBRES = "membres"


class Document(Base, TimestampMixin):
    """F6 — bibliothèque de documents téléchargeables."""

    __tablename__ = "documents"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    titre: Mapped[dict] = translatable()
    description: Mapped[dict] = translatable(nullable=True)
    fichier_url: Mapped[str] = mapped_column(String(500))
    format: Mapped[str] = mapped_column(String(20))
    poids_octets: Mapped[int] = mapped_column(Integer, default=0)
    acces: Mapped[AccesDocument] = mapped_column(Enum(AccesDocument, name="acces_document"), default=AccesDocument.PUBLIC)
    projet_id: Mapped[uuid.UUID | None] = mapped_column(ForeignKey("projets.id", ondelete="SET NULL"), nullable=True)
    publie: Mapped[bool] = mapped_column(Boolean, default=True)

    projet: Mapped["Projet"] = relationship(back_populates="documents")
