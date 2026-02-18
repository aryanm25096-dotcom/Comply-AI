import random
from typing import Optional
from dataclasses import dataclass

@dataclass
class DetectionResult:
    triggered: bool
    violation: Optional[dict] = None
    confidence: float = 0.0
    risk_score: float = 0.0

VIOLATION_CATALOG = [
    {"code": "DTI-001", "desc": "Debt-to-Income Ratio Exceeded", "severity": "HIGH", "rule": "Reg B §202.6", "weight": 0.18, "ai_action": "Escalate to compliance officer and suspend loan processing."},
    {"code": "LTV-002", "desc": "Loan-to-Value Threshold Breach", "severity": "HIGH", "rule": "CFPB §1026.43", "weight": 0.15, "ai_action": "Halt disbursement and request updated property appraisal."},
    {"code": "APR-003", "desc": "APR Disclosure Discrepancy", "severity": "MEDIUM", "rule": "TILA §128(a)", "weight": 0.12, "ai_action": "Flag for secondary review within 24 hours."},
    {"code": "KYC-004", "desc": "Identity Verification Incomplete", "severity": "HIGH", "rule": "BSA §31 CFR 1020", "weight": 0.14, "ai_action": "Suspend account activity pending identity confirmation."},
    {"code": "FLD-005", "desc": "Missing Required Flood Insurance", "severity": "MEDIUM", "rule": "NFIA §4012a", "weight": 0.08, "ai_action": "Notify borrower and require proof of coverage within 48 hours."},
    {"code": "HMDA-006", "desc": "HMDA Data Reporting Gap", "severity": "LOW", "rule": "HMDA Reg C", "weight": 0.07, "ai_action": "Log for quarterly audit report and data reconciliation."},
    {"code": "ARM-007", "desc": "ARM Rate Cap Violation", "severity": "HIGH", "rule": "CFPB §1026.19", "weight": 0.10, "ai_action": "Freeze rate adjustment and escalate to senior officer."},
    {"code": "ESC-008", "desc": "Escrow Analysis Shortfall", "severity": "LOW", "rule": "RESPA §10", "weight": 0.06, "ai_action": "Schedule escrow re-analysis at next payment cycle."},
    {"code": "CRA-009", "desc": "CRA Assessment Area Mismatch", "severity": "MEDIUM", "rule": "CRA 12 CFR 228", "weight": 0.05, "ai_action": "Route to CRA compliance team for area reassessment."},
    {"code": "SCRA-010", "desc": "SCRA Rate Override Required", "severity": "HIGH", "rule": "SCRA 50 U.S.C. §3937", "weight": 0.05, "ai_action": "Apply 6% rate cap immediately and notify legal team."},
]

BORROWER_IDS = ["BRW-48291", "BRW-73104", "BRW-55820", "BRW-91437", "BRW-62009", "BRW-34876", "BRW-80123"]
OFFICERS = ["K. Thornton", "M. Okafor", "S. Patel", "R. Delgado", "J. Wu", "A. Novak"]
BRANCHES = ["Downtown HQ", "Westside", "Harbor Dist.", "North Plaza", "Tech Corridor"]

class ViolationDetector:
    def __init__(self, trigger_probability=0.85):
        self.trigger_probability = trigger_probability

    def analyze_transaction(self, transaction: dict = None) -> DetectionResult:
        if not transaction:
            transaction = self._synthetic_transaction()
        
        risk_score = self._compute_risk_score(transaction)
        confidence = random.uniform(0.72, 0.99)

        if random.random() < self.trigger_probability:
            violation = self._weighted_sample().copy()
            # Enrich violation with transaction data
            violation['borrower'] = random.choice(BORROWER_IDS)
            violation['officer'] = random.choice(OFFICERS)
            violation['branch'] = random.choice(BRANCHES)
            violation['amount'] = f"${transaction['loan_amount']:,}"
            
            return DetectionResult(
                triggered=True,
                violation=violation,
                confidence=confidence,
                risk_score=risk_score
            )
        
        return DetectionResult(triggered=False, confidence=confidence, risk_score=risk_score)

    def _compute_risk_score(self, tx: dict) -> float:
        dti_contrib = (tx['loan_amount'] * 0.06 / max(tx['income'], 1)) / 0.50 * 0.40
        ltv_contrib = (tx['loan_amount'] / max(tx['property_value'], 1)) * 0.35
        credit_contrib = max(0, (700 - tx['credit_score']) / 200) * 0.25
        return min(dti_contrib + ltv_contrib + credit_contrib, 1.0)

    def _synthetic_transaction(self) -> dict:
        return {
            "loan_amount": random.randrange(50000, 950000, 25000),
            "income": random.randrange(40000, 250000, 5000),
            "property_value": random.randrange(100000, 1500000, 10000),
            "credit_score": random.randrange(580, 850),
            "loan_term_yrs": random.choice([15, 30]),
            "loan_type": random.choice(["Fixed", "ARM", "FHA"])
        }

    def _weighted_sample(self) -> dict:
        weights = [v['weight'] for v in VIOLATION_CATALOG]
        return random.choices(VIOLATION_CATALOG, weights=weights, k=1)[0]

detector = ViolationDetector()
