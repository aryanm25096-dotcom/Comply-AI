from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    firebase_service_account_key: str = "serviceAccountKey.json"
    sqlite_path: str = "comply_ai_backup.db"
    generator_min_interval_ms: int = 20000
    generator_max_interval_ms: int = 60000
    archive_interval_seconds: int = 60
    archive_older_than_minutes: int = 5
    api_host: str = "0.0.0.0"
    api_port: int = 8000
    debug: bool = False

    class Config:
        env_file = ".env"

settings = Settings()
