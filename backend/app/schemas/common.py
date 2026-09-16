from pydantic import BaseModel


class Translatable(BaseModel):
    fr: str
    en: str | None = None


class PageMeta(BaseModel):
    total: int
    page: int
    page_size: int
    total_pages: int
