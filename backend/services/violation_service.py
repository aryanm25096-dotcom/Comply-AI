from typing import List, Optional, Tuple
from core.db_manager import get_db_manager
from models.violation import ViolationCreate, Violation
from datetime import datetime

class ViolationService:
    def __init__(self):
        self.db = get_db_manager()

    def create(self, data: ViolationCreate, violation_id: str) -> Tuple[dict, str]:
        violation_dict = data.model_dump()
        violation_dict['id'] = violation_id
        violation_dict['status'] = 'ACTIVE'
        violation_dict['timestamp'] = datetime.utcnow()
        return self.db.create_violation(violation_dict)

    def list_all(self, limit: int = 50, status: Optional[str] = None) -> Tuple[List[dict], str]:
        return self.db.list_violations(limit, status)

    def get_by_id(self, violation_id: str) -> Tuple[Optional[dict], str]:
        return self.db.get_violation(violation_id)

    def update_status(self, violation_id: str, status: str) -> Tuple[bool, str]:
        return self.db.update_status(violation_id, status)

    def count_by_status(self) -> Tuple[dict, str]:
        return self.db.count_by_status()

    def delete_old_resolved(self, minutes: int) -> int:
        return self.db.delete_old_resolved(minutes)

violation_service = ViolationService()
