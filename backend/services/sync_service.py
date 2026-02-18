import asyncio
import logging
from core.db_manager import get_db_manager

logger = logging.getLogger(__name__)

class SyncService:
    def __init__(self):
        self._running = False
        self._task = None
        self.db = get_db_manager()

    async def start(self):
        self._running = True
        self._task = asyncio.create_task(self._run_loop())
        logger.info("Sync Service started")

    async def stop(self):
        self._running = False
        if self._task:
            self._task.cancel()
            try:
                await self._task
            except asyncio.CancelledError:
                pass
        logger.info("Sync Service stopped")

    async def _run_loop(self):
        while self._running:
            try:
                await asyncio.sleep(30) # Sync every 30s
                synced = self.db.sync_pending_to_firebase()
                if synced > 0:
                    logger.info(f"Synced {synced} outstanding records to Firestore")
            except asyncio.CancelledError:
                break
            except Exception as e:
                logger.error(f"Error in sync service: {e}")

sync_service = SyncService()
