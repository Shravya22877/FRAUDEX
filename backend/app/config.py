from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "FRAUDEX"
    app_env: str = "development"
    debug: bool = False

    gemini_api_key: str = ""
    gemini_model: str = "gemini-3.8-flash"

    urlhaus_auth_key: str = ""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = Settings()