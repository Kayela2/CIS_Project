from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    APP_NAME: str = "CIS API"
    # 55432 : 5432 et 5433 sont déjà pris par des services PostgreSQL natifs
    # sur certaines machines de dev (dont celle du point focal) — voir docker-compose.yml.
    DATABASE_URL: str = "postgresql+psycopg2://cis:cis@localhost:55432/cis"
    SECRET_KEY: str = "change-this-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

    DEBUG: bool = True
    FRONTEND_URL: str = ""

    DEFAULT_LOCALE: str = "en"  # anglais par défaut à la demande du CIS (2026-09), voir frontend/src/lib/i18n.tsx
    SUPPORTED_LOCALES: list[str] = ["fr", "en"]

    SMTP_HOST: str = ""
    SMTP_PORT: int = 587
    SMTP_USER: str = ""
    SMTP_PASSWORD: str = ""
    CONTACT_RECIPIENT_EMAIL: str = "contact@challengesinitiative.org"

    MEDIA_ROOT: str = "./media"
    MAX_UPLOAD_MB: int = 10

    model_config = {"env_file": ".env", "env_file_encoding": "utf-8"}


settings = Settings()
