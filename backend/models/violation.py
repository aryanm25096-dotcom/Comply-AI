from pydantic import BaseModel, ConfigDict
from enum import Enum
from datetime import datetime
from typing import Optional, List

class Severity(str, Enum):
    HIGH = "HIGH"
    MEDIUM = "MEDIUM"
    LOW = "LOW"

class ViolationStatus(str, Enum):
    ACTIVE = "ACTIVE"
    RESOLVED = "RESOLVED"
    ESCALATED = "ESCALATED"

class ViolationCreate(BaseModel):
    code: str
    desc: str
    severity: Severity
    rule: str
    borrower: str
    amount: str
    officer: str
    branch: str
    ai_action: str

class ViolationUpdate(BaseModel):
    status: ViolationStatus

class Violation(BaseModel):
    id: str
    code: str
    desc: str
    severity: Severity
    rule: str
    borrower: str
    amount: str
    officer: str
    branch: str
    ai_action: str
    status: ViolationStatus = ViolationStatus.ACTIVE
    timestamp: datetime
    created_by: str = "system"

    model_config = ConfigDict(from_attributes=True)

class ViolationResponse(BaseModel):
    success: bool
    violation: Optional[Violation] = None
    message: Optional[str] = None
    source: str = "unknown"

class ViolationListResponse(BaseModel):
    success: bool
    violations: List[Violation]
    count: int
    source: str = "unknown"
