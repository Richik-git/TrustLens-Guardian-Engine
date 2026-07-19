"""Application configuration loaded from environment variables."""

from functools import lru_cache

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "TrustLens Guardian Engine"
    app_version: str = "0.1.0"

    cors_origins: list[str] = Field(
        default=[
            "http://localhost:5173",
            "https://trust-lens-guardian-engine.vercel.app",
        ]
    )

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore",
    )


@lru_cache
def get_settings():
    return Settings()