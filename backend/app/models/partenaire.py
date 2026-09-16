import uuid

from sqlalchemy import Boolean, Integer, String
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.database.base import Base
from app.database.mixins import TimestampMixin


class Partenaire(Base, TimestampMixin):
    """Rubrique 'Partenaires' maintenue mais générique : le CIS a demandé à ne
    pas nommer de partenaires précis pour l'instant. logo_url/nom restent
    vides tant que le bureau n'a pas validé la liste (cf. Annexe D, point 7)."""

    __tablename__ = "partenaires"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    nom: Mapped[str | None] = mapped_column(String(255), nullable=True)
    logo_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    site_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    ordre: Mapped[int] = mapped_column(Integer, default=0)
    publie: Mapped[bool] = mapped_column(Boolean, default=False)
