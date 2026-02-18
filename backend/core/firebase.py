import firebase_admin
from firebase_admin import credentials, firestore
from core.config import settings
import os
import logging

logger = logging.getLogger(__name__)

_db = None

def initialize_firebase():
    global _db
    if _db:
        return _db

    try:
        if os.path.exists(settings.firebase_service_account_key):
            cred = credentials.Certificate(settings.firebase_service_account_key)
            firebase_admin.initialize_app(cred)
            logger.info(f"Initialized Firebase with service account: {settings.firebase_service_account_key}")
        else:
            logger.warning(f"Service account key not found at {settings.firebase_service_account_key}. Trying Application Default Credentials.")
            firebase_admin.initialize_app()
            logger.info("Initialized Firebase with Application Default Credentials")

        _db = firestore.client()
        return _db
    except Exception as e:
        logger.error(f"Failed to initialize Firebase: {e}")
        # We don't raise here to allow the app to start in SQLite-only mode if needed, 
        # though get_db_manager will handle the fallback.
        return None

def get_db():
    global _db
    if not _db:
        return initialize_firebase()
    return _db
