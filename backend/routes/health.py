from fastapi import APIRouter
from core.db_manager import get_db_manager
from datetime import datetime
import time

router = APIRouter(prefix="/health", tags=["Health"])
start_time = time.time()

@router.get("/")
async def health_check():
    return {"status": "ok", "timestamp": datetime.utcnow()}

@router.get("/detailed")
async def detailed_health():
    db = get_db_manager()
    return {
        "status": "active",
        "uptime_seconds": int(time.time() - start_time),
        "timestamp": datetime.utcnow(),
        "database": {
            "firebase": db.firebase_status(),
            "sqlite": db.sqlite_status()
        }
    }
