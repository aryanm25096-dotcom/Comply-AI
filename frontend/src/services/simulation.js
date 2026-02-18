import { db } from '../firebase';
import { collection, addDoc, query, where, getDocs, deleteDoc, Timestamp, updateDoc, doc } from 'firebase/firestore';

const VIOLATION_TYPES = [
    { code: 'DTI-001', desc: 'Debt-to-Income Ratio Exceeded', severity: 'HIGH', rule: 'Reg B §202.6' },
    { code: 'LTV-002', desc: 'Loan-to-Value Threshold Breach', severity: 'HIGH', rule: 'CFPB §1026.43' },
    { code: 'APR-003', desc: 'APR Disclosure Discrepancy', severity: 'MEDIUM', rule: 'TILA §128(a)' },
    { code: 'KYC-004', desc: 'Identity Verification Incomplete', severity: 'HIGH', rule: 'BSA §31 CFR 1020' },
    { code: 'FLD-005', desc: 'Missing Required Flood Insurance', severity: 'MEDIUM', rule: 'NFIA §4012a' },
    { code: 'HMDA-006', desc: 'HMDA Data Reporting Gap', severity: 'LOW', rule: 'HMDA Reg C' },
    { code: 'ARM-007', desc: 'ARM Rate Cap Violation', severity: 'HIGH', rule: 'CFPB §1026.19' },
    { code: 'ESC-008', desc: 'Escrow Analysis Shortfall', severity: 'LOW', rule: 'RESPA §10' },
    { code: 'CRA-009', desc: 'CRA Assessment Area Mismatch', severity: 'MEDIUM', rule: 'CRA 12 CFR 228' },
    { code: 'SCRA-010', desc: 'SCRA Rate Override Required', severity: 'HIGH', rule: 'SCRA 50 U.S.C. §3937' },
];

const generateRandomViolation = async () => {
    const type = VIOLATION_TYPES[Math.floor(Math.random() * VIOLATION_TYPES.length)];

    const violation = {
        code: type.code,
        desc: type.desc,
        severity: type.severity,
        rule: type.rule,
        borrower: `BRW-${Math.floor(10000 + Math.random() * 90000)}`,
        amount: `$${(Math.floor(Math.random() * 500) * 1000).toLocaleString()}`,
        officer: `OFF-${Math.floor(10 + Math.random() * 90)}`,
        branch: ['Main St', 'Westside', 'Downtown', 'North Hills'][Math.floor(Math.random() * 4)],
        timestamp: Timestamp.now(),
        status: 'ACTIVE',
        aiAction: 'Recommended: Immediate manual review of loan file.'
    };

    try {
        await addDoc(collection(db, 'violations'), violation);
        console.log('Simulated violation added:', violation.code);
    } catch (err) {
        console.error('Error adding simulated violation:', err);
    }
};

const archiveResolvedViolations = async () => {
    // Archive violations that are RESOLVED and older than 5 minutes
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    const q = query(
        collection(db, 'violations'),
        where('status', '==', 'RESOLVED'),
        where('timestamp', '<', Timestamp.fromDate(fiveMinutesAgo))
    );

    try {
        const snapshot = await getDocs(q);
        snapshot.forEach(async (doc) => {
            await deleteDoc(doc.ref);
            console.log('Archived violation:', doc.id);
        });
    } catch (err) {
        console.error('Error archiving violations:', err);
    }
};

let simulationInterval = null;
let archiveInterval = null;

export const startSimulation = () => {
    if (simulationInterval) return;

    // Initial violation if empty
    generateRandomViolation();

    // New violation every 20-60 seconds
    simulationInterval = setInterval(() => {
        generateRandomViolation();
    }, 20000 + Math.random() * 40000); // 20s + 0-40s random = 20-60s

    // Archive check every 60 seconds
    archiveInterval = setInterval(() => {
        archiveResolvedViolations();
    }, 60000);

    console.log('Simulation started');
};

export const stopSimulation = () => {
    if (simulationInterval) clearInterval(simulationInterval);
    if (archiveInterval) clearInterval(archiveInterval);
    simulationInterval = null;
    archiveInterval = null;
    console.log('Simulation stopped');
};

export const updateViolationStatus = async (id, status) => {
    try {
        const violationRef = doc(db, 'violations', id);
        await updateDoc(violationRef, { status });
    } catch (err) {
        console.error("Error updating violation", err);
    }
};
