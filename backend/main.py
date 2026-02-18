from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import logging

from core.config import settings
from core.firebase import initialize_firebase
from core.db_manager import get_db_manager
from routes import auth, violations, analytics, health
from services.violation_generator import generator_service
from services.archive_service import archive_service
from services.sync_service import sync_service

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("main")

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    logger.info("Starting COMPLY-AI Backend...")
    initialize_firebase()
    get_db_manager() # Init DB
    
    await generator_service.start()
    await archive_service.start()
    await sync_service.start()
    
    yield
    
    # Shutdown
    logger.info("Shutting down services...")
    await generator_service.stop()
    await archive_service.stop()
    await sync_service.stop()

app = FastAPI(
    title="COMPLY-AI Backend",
    version="2.0.0",
    lifespan=lifespan
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In prod, specify domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(health.router, prefix="/api")
app.include_router(auth.router, prefix="/api")
app.include_router(violations.router, prefix="/api")
app.include_router(analytics.router, prefix="/api")

@app.get("/")
def root():
    return {
        "app": "COMPLY-AI", 
        "version": "2.0.0", 
        "docs": "/docs"
    }
