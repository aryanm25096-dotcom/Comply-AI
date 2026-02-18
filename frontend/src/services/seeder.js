import { db } from '../firebase';
import { collection, getCountFromServer, addDoc, Timestamp } from 'firebase/firestore';

const VIOLATION_TYPES = [
    { code: 'DTI-001', desc: 'Debt-to-Income Ratio Exceeded', severity: 'HIGH', rule: 'Reg B §202.6', aiAction: "Escalate to compliance officer and suspend loan processing." },
    { code: 'LTV-002', desc: 'Loan-to-Value Threshold Breach', severity: 'HIGH', rule: 'CFPB §1026.43', aiAction: "Halt disbursement and request updated property appraisal." },
    { code: 'APR-003', desc: 'APR Disclosure Discrepancy', severity: 'MEDIUM', rule: 'TILA §128(a)', aiAction: "Flag for secondary review within 24 hours." },
    { code: 'KYC-004', desc: 'Identity Verification Incomplete', severity: 'HIGH', rule: 'BSA §31 CFR 1020', aiAction: "Suspend account activity pending identity confirmation." },
    { code: 'FLD-005', desc: 'Missing Required Flood Insurance', severity: 'MEDIUM', rule: 'NFIA §4012a', aiAction: "Notify borrower and require proof of coverage within 48 hours." },
    { code: 'HMDA-006', desc: 'HMDA Data Reporting Gap', severity: 'LOW', rule: 'HMDA Reg C', aiAction: "Log for quarterly audit report and data reconciliation." },
    { code: 'ARM-007', desc: 'ARM Rate Cap Violation', severity: 'HIGH', rule: 'CFPB §1026.19', aiAction: "Freeze rate adjustment and escalate to senior officer." },
    { code: 'ESC-008', desc: 'Escrow Analysis Shortfall', severity: 'LOW', rule: 'RESPA §10', aiAction: "Schedule escrow re-analysis at next payment cycle." },
    { code: 'CRA-009', desc: 'CRA Assessment Area Mismatch', severity: 'MEDIUM', rule: 'CRA 12 CFR 228', aiAction: "Route to CRA compliance team for area reassessment." },
    { code: 'SCRA-010', desc: 'SCRA Rate Override Required', severity: 'HIGH', rule: 'SCRA 50 U.S.C. §3937', aiAction: "Apply 6% rate cap immediately and notify legal team." },
];

export const seedViolations = async () => {
    try {
        const coll = collection(db, 'violations');
        const snapshot = await getCountFromServer(coll);

        if (snapshot.data().count < 5) {
            console.log('Seeding initial violation data...');

            const statuses = ['ACTIVE', 'ACTIVE', 'ACTIVE', 'ACTIVE', 'RESOLVED', 'ESCALATED'];

            for (let i = 0; i < 12; i++) {
                const type = VIOLATION_TYPES[Math.floor(Math.random() * VIOLATION_TYPES.length)];
                const status = statuses[Math.floor(Math.random() * statuses.length)];

                // Random time in last 15 mins
                const timeOffset = Math.floor(Math.random() * 15 * 60 * 1000);
                const timestamp = Timestamp.fromMillis(Date.now() - timeOffset);

                await addDoc(coll, {
                    code: type.code,
                    desc: type.desc,
                    severity: type.severity,
                    rule: type.rule,
                    borrower: `BRW-${Math.floor(10000 + Math.random() * 90000)}`,
                    amount: `$${(Math.floor(Math.random() * 500) * 1000).toLocaleString()}`,
                    officer: `OFF-${Math.floor(10 + Math.random() * 90)}`,
                    branch: ['Main St', 'Westside', 'Downtown', 'North Hills'][Math.floor(Math.random() * 4)],
                    timestamp: timestamp, // Seeded with past time
                    status: status,
                    aiAction: type.aiAction
                });
            }
            console.log('Seeding complete.');
        }
    } catch (err) {
        console.error('Error seeding data:', err);
    }
};
