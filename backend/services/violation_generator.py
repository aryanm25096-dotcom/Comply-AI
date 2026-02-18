import asyncio
import logging
import random
import uuid
from core.config import settings
from ml_models.detector import detector
from services.violation_service import violation_service
from models.violation import ViolationCreate

logger = logging.getLogger(__name__)

class ViolationGenerator:
    def __init__(self):
        self._running = False
        self._task = None

    async def start(self):
        self._running = True
        self._task = asyncio.create_task(self._run_loop())
        logger.info("Violation Generator service started")

    async def stop(self):
        self._running = False
        if self._task:
            self._task.cancel()
            try:
                await self._task
            except asyncio.CancelledError:
                pass
        logger.info("Violation Generator service stopped")

    async def _run_loop(self):
        while self._running:
            try:
                ms = random.randint(settings.generator_min_interval_ms, settings.generator_max_interval_ms)
                await asyncio.sleep(ms / 1000.0)
                
                await self._generate_one()
            except asyncio.CancelledError:
                break
            except Exception as e:
                logger.error(f"Error in generator loop: {e}")

    async def _generate_one(self):
        result = detector.analyze_transaction()
        if result.triggered:
            v_data = result.violation
            # Generate ID: VIO-{8 chars uppercase hex}
            vio_id = f"VIO-{uuid.uuid4().hex[:8].upper()}"
            
            # Create Pydantic model
            new_vio = ViolationCreate(
                code=v_data['code'],
                desc=v_data['desc'],
                severity=v_data['severity'],
                rule=v_data['rule'],
                borrower=v_data['borrower'],
                amount=v_data['amount'],
                officer=v_data['officer'],
                branch=v_data['branch'],
                ai_action=v_data['ai_action']
            )
            
            # Use service to persist
            violation_service.create(new_vio, vio_id)
            logger.info(f"Generated violation {vio_id} [{new_vio.code}] (Risk: {result.risk_score:.2f})")

generator_service = ViolationGenerator()
