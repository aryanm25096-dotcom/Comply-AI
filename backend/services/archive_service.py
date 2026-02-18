import asyncio
import logging
from core.config import settings
from services.violation_service import violation_service

logger = logging.getLogger(__name__)

class ArchiveService:
    def __init__(self):
        self._running = False
        self._task = None

    async def start(self):
        self._running = True
        self._task = asyncio.create_task(self._run_loop())
        logger.info("Archive Service started")

    async def stop(self):
        self._running = False
        if self._task:
            self._task.cancel()
            try:
                await self._task
            except asyncio.CancelledError:
                pass
        logger.info("Archive Service stopped")

    async def _run_loop(self):
        while self._running:
            try:
                await asyncio.sleep(settings.archive_interval_seconds)
                deleted_count = violation_service.delete_old_resolved(settings.archive_older_than_minutes)
                if deleted_count > 0:
                    logger.info(f"Archived {deleted_count} old resolved violations")
            except asyncio.CancelledError:
                break
            except Exception as e:
                logger.error(f"Error in archive service: {e}")

archive_service = ArchiveService()
