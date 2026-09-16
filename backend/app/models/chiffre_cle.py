import uuid

from sqlalchemy import ForeignKey, Integer, String
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.database.base import Base
from app.database.mixins import TimestampMixin, translatable


class ChiffreCle(Base, TimestampMixin):
    """Composant réutilisable pour les blocs de statistiques (accueil, à
    propos, fiche projet, portail EDSC). Rattachable à un projet, ou libre
    (contexte='homepage', 'about', ...)."""

    __tablename__ = "chiffres_cles"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    contexte: Mapped[str] = mapped_column(String(80), index=True)
    projet_id: Mapped[uuid.UUID | None] = mapped_column(
        ForeignKey("projets.id", ondelete="CASCADE"), nullable=True
    )
    valeur: Mapped[str] = mapped_column(String(60))
    libelle: Mapped[dict] = translatable()
    source: Mapped[dict] = translatable(nullable=True)
    ordre: Mapped[int] = mapped_column(Integer, default=0)
