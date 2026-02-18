import pytest
import os
from fastapi.testclient import TestClient
from main import app
from ml_models.detector import detector
from models.violation import ViolationCreate

client = TestClient(app)

# Mocking Firebase 
from unittest.mock import MagicMock, patch

@pytest.fixture
def mock_firebase():
    with patch("core.db_manager.get_db") as mock:
        mock.return_value = None # Force SQLite fallback
        yield mock

def test_root():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json()['app'] == "COMPLY-AI"

def test_health():
    response = client.get("/api/health/")
    assert response.status_code == 200
    assert response.json()['status'] == "ok"

def test_detector_logic():
    res = detector.analyze_transaction()
    assert 0.0 <= res.risk_score <= 1.0
    if res.triggered:
        assert res.violation is not None
        assert 'code' in res.violation

def test_violation_model():
    v = ViolationCreate(
        code="TEST-001",
        desc="Test Violation",
        severity="HIGH",
        rule="Test Rule",
        borrower="John Doe",
        amount="$100k",
        officer="Officer A",
        branch="HQ",
        ai_action="Fix it"
    )
    assert v.severity == "HIGH"

# Integration tests using SQLite fallback
def test_create_and_list_violation(mock_firebase):
    # Attempt to bypass auth for this test or mock auth dependency
    # For simplicity, we test the DB manager directly
    from core.db_manager import get_db_manager
    from datetime import datetime
    
    db = get_db_manager()
    data = {
        "id": "TEST-VIO-123",
        "code": "TEST", "desc": "T", "severity": "LOW", "rule": "R",
        "borrower": "B", "amount": "A", "officer": "O", "branch": "Br",
        "ai_action": "Act", "status": "ACTIVE", 
        "timestamp": datetime.now(), "created_by": "test"
    }
    
    db.create_violation(data)
    
    res, src = db.get_violation("TEST-VIO-123")
    assert res['id'] == "TEST-VIO-123"
    assert src == "sqlite"
