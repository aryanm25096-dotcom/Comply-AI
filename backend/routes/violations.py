from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, Query
from services.auth_service import get_current_user, require_officer, AuthenticatedUser
from services.violation_service import violation_service
from models.violation import ViolationListResponse, ViolationResponse, ViolationUpdate, ViolationCreate, Violation
import uuid

router = APIRouter(prefix="/violations", tags=["Violations"])

@router.get("/", response_model=ViolationListResponse)
async def list_violations(
    limit: int = 50, 
    status: Optional[str] = None, 
    user: AuthenticatedUser = Depends(get_current_user)
):
    violations, source = violation_service.list_all(limit, status)
    return {
        "success": True, 
        "violations": violations, 
        "count": len(violations),
        "source": source
    }

@router.get("/counts")
async def get_counts(user: AuthenticatedUser = Depends(get_current_user)):
    counts, source = violation_service.count_by_status()
    return {"counts": counts, "source": source}

@router.get("/{violation_id}", response_model=ViolationResponse)
async def get_violation(violation_id: str, user: AuthenticatedUser = Depends(get_current_user)):
    data, source = violation_service.get_by_id(violation_id)
    if not data:
        raise HTTPException(status_code=404, detail="Violation not found")
    return {"success": True, "violation": data, "source": source}

@router.patch("/{violation_id}/status", response_model=ViolationResponse)
async def update_status(
    violation_id: str, 
    update: ViolationUpdate, 
    user: AuthenticatedUser = Depends(require_officer)
):
    if update.status == "RESOLVED" and not user.can("can_resolve"):
        raise HTTPException(status_code=403, detail="Permission denied to resolve")
    if update.status == "ESCALATED" and not user.can("can_escalate"):
        raise HTTPException(status_code=403, detail="Permission denied to escalate")

    success, source = violation_service.update_status(violation_id, update.status.value)
    if not success:
         raise HTTPException(status_code=500, detail="Update failed")
    
    # Return updated
    data, src = violation_service.get_by_id(violation_id)
    return {"success": True, "violation": data, "source": source}

@router.post("/", response_model=ViolationResponse)
async def create_violation(
    violation: ViolationCreate,
    user: AuthenticatedUser = Depends(require_officer)
):
    # Manual creation route for testing/officers
    vio_id = f"VIO-{uuid.uuid4().hex[:8].upper()}"
    data, source = violation_service.create(violation, vio_id)
    return {"success": True, "violation": data, "source": source}
