import sys
import os
import uuid
from datetime import datetime
import asyncio

# Add project root to path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from core.db_manager import get_db_manager
from ml_models.detector import detector, VIOLATION_CATALOG, BORROWER_IDS, OFFICERS, BRANCHES
import random

async def seed():
    print("Seeding data...")
    db = get_db_manager()
    
    # Create 12 random violations
    for _ in range(12):
        v_data = detector._weighted_sample().copy()
        vio_id = f"VIO-{uuid.uuid4().hex[:8].upper()}"
        
        status = random.choice(["ACTIVE", "ACTIVE", "RESOLVED", "ESCALATED"])
        
        data = {
            "id": vio_id,
            "code": v_data['code'],
            "desc": v_data['desc'],
            "severity": v_data['severity'],
            "rule": v_data['rule'],
            "borrower": random.choice(BORROWER_IDS),
            "amount": f"${random.randint(50, 950)*1000:,}",
            "officer": random.choice(OFFICERS),
            "branch": random.choice(BRANCHES),
            "ai_action": v_data['ai_action'],
            "status": status,
            "timestamp": datetime.utcnow().isoformat(),
            "created_by": "seed_script"
        }
        
        db.create_violation(data)
        print(f"Created {vio_id} ({status})")

    print("\nSeeding complete.")

if __name__ == "__main__":
    asyncio.run(seed())
