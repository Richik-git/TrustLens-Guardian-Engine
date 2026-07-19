"""Application configuration loaded from environment variables."""

from functools import lru_cache

from dotenv import load_dotenv
from pydantic import BaseModel, Field

load_dotenv()


class Settings(BaseModel):
    app_name: str = Field(default="TrustLens Guardian Engine")
    app_version: str = Field(default="0.1.0")
    cors_origins: list[str] = Field(default_factory=lambda: ["http://localhost:5173"])


@lru_cache
def get_settings() -> Settings:
    """Return the cached application settings."""
    return Settings()
