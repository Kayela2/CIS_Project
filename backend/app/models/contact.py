import uuid
from datetime import datetime

from sqlalchemy import DateTime, String, Text, func
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.database.base import Base


class DemandeContact(Base):
    """F7 — formulaire de contact général. Chaque soumission déclenche un
    email (services/email.py) et reste archivée ici."""

    __tablename__ = "demandes_contact"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    nom_complet: Mapped[str] = mapped_column(String(255))
    email: Mapped[str] = mapped_column(String(255))
    organisation: Mapped[str | None] = mapped_column(String(255), nullable=True)
    telephone: Mapped[str | None] = mapped_column(String(40), nullable=True)
    objet: Mapped[str] = mapped_column(String(120))
    message: Mapped[str] = mapped_column(Text)
    cree_le: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())


class DemandeAdhesion(Base):
    """F7 — bulletin d'adhésion (article 3 du règlement intérieur)."""

    __tablename__ = "demandes_adhesion"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    nom_complet: Mapped[str] = mapped_column(String(255))
    email: Mapped[str] = mapped_column(String(255))
    telephone: Mapped[str | None] = mapped_column(String(40), nullable=True)
    motivation: Mapped[str] = mapped_column(Text)
    piece_jointe_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    cree_le: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
