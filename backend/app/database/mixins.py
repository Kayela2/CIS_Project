"""Colonnes et types communs à tous les modèles bilingues du CMS."""

from datetime import datetime

from sqlalchemy import DateTime, func
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column


class TimestampMixin:
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now()
    )


def translatable(nullable: bool = False):
    """Colonne JSONB {"fr": "...", "en": "..."} — le français est la référence,
    l'anglais peut être absent (repli automatique côté frontend, cf. F10)."""
    return mapped_column(JSONB, nullable=nullable)
