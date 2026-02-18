from fastapi import APIRouter
from services.violation_service import violation_service
from services.auth_service import get_current_user, AuthenticatedUser

router = APIRouter(prefix="/analytics", tags=["Analytics"])

@router.get("/summary")
async def get_summary():
    # Simple aggregated data
    counts, source = violation_service.count_by_status()
    
    # Mock data for other parts
    return {
        "counts": counts,
        "source": source,
        "resolution_rate": 0.94,
        "trend_7day": [
            {"day": "MON", "count": 145}, {"day": "TUE", "count": 132},
            {"day": "WED", "count": 168}, {"day": "THU", "count": 95},
            {"day": "FRI", "count": 88}, {"day": "SAT", "count": 154},
            {"day": "SUN", "count": 203}
        ]
    }
