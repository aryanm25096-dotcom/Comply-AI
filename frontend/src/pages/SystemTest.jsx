import React, { useState } from 'react';
import Layout from '../components/Layout';
import { db, auth } from '../firebase';
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc, onSnapshot } from 'firebase/firestore';
import { CheckCircle, XCircle, Play, Loader2, Copy } from 'lucide-react';

const SystemTest = () => {
    const [results, setResults] = useState({});
    const [isRunning, setIsRunning] = useState(false);
    const [progress, setProgress] = useState(0);

    const runTests = async () => {
        setIsRunning(true);
        setResults({});
        setProgress(0);

        const tests = [
            { id: 'auth_init', name: 'Firebase Auth Initialized', run: async () => !!auth },
            { id: 'auth_user', name: 'Current User Session Valid', run: async () => !!auth.currentUser },
            { id: 'firestore_init', name: 'Firestore Connection', run: async () => !!db },
            {
                id: 'firestore_write', name: 'Firestore WRITE Test', run: async () => {
                    const docRef = await addDoc(collection(db, 'system_tests'), { timestamp: new Date(), test: true });
                    return docRef.id;
                }
            },
            {
                id: 'firestore_read', name: 'Firestore READ Test', run: async () => {
                    const snapshot = await getDocs(collection(db, 'system_tests'));
                    return !snapshot.empty;
                }
            },
            // We need the ID from the write test for update/delete, so we chain them in a smarter way in a real app, 
            // but for simplicity here we'll just check if we can write/read specific collections
            {
                id: 'violations_feed', name: 'Violence Collection Exists', run: async () => {
                    const snapshot = await getDocs(collection(db, 'violations'));
                    return !snapshot.empty;
                }
            },
        ];

        let passed = 0;
        for (let i = 0; i < tests.length; i++) {
            const test = tests[i];
            setResults(prev => ({ ...prev, [test.id]: { status: 'pending', name: test.name } }));

            try {
                // Artificial delay for UX
                await new Promise(r => setTimeout(r, 300));

                const result = await test.run();
                if (result) {
                    setResults(prev => ({ ...prev, [test.id]: { status: 'pass', name: test.name, detail: 'OK' } }));
                    passed++;
                } else {
                    setResults(prev => ({ ...prev, [test.id]: { status: 'fail', name: test.name, detail: 'Returned false' } }));
                }
            } catch (err) {
                setResults(prev => ({ ...prev, [test.id]: { status: 'fail', name: test.name, detail: err.message } }));
            }
            setProgress(((i + 1) / tests.length) * 100);
        }

        setIsRunning(false);
    };

    const copyReport = () => {
        const report = Object.values(results).map(r => `[${r.status.toUpperCase()}] ${r.name}: ${r.detail}`).join('\n');
        navigator.clipboard.writeText(report);
        alert('Report copied to clipboard');
    };

    return (
        <Layout>
            <div className="test-container glass-panel">
                <div className="test-header">
                    <h2>SYSTEM DIAGNOSTIC</h2>
                    <div className="actions">
                        <button className="btn-copy" onClick={copyReport} disabled={!Object.keys(results).length}>
                            <Copy size={16} /> COPY REPORT
                        </button>
                        <button className="btn-run" onClick={runTests} disabled={isRunning}>
                            {isRunning ? <Loader2 className="spin" size={16} /> : <Play size={16} />}
                            {isRunning ? 'RUNNING...' : 'RUN ALL TESTS'}
                        </button>
                    </div>
                </div>

                {isRunning && (
                    <div className="progress-bar">
                        <div className="fill" style={{ width: `${progress}%` }}></div>
                    </div>
                )}

                <div className="test-results">
                    {Object.values(results).length === 0 && !isRunning && (
                        <div className="empty-state">Click RUN ALL TESTS to start diagnostics</div>
                    )}

                    {Object.entries(results).map(([id, res]) => (
                        <div key={id} className={`test-row ${res.status}`}>
                            <div className="status-icon">
                                {res.status === 'pass' && <CheckCircle size={18} color="var(--green)" />}
                                {res.status === 'fail' && <XCircle size={18} color="var(--red)" />}
                                {res.status === 'pending' && <Loader2 size={18} className="spin" color="var(--text-dim)" />}
                            </div>
                            <div className="test-info">
                                <div className="test-name">{res.name}</div>
                                {res.detail && <div className="test-detail">{res.detail}</div>}
                            </div>
                            <div className="status-badge">{res.status.toUpperCase()}</div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                .test-container {
                    max-width: 800px;
                    margin: 0 auto;
                    padding: 2rem;
                }
                .test-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 2rem;
                    border-bottom: 1px solid var(--border);
                    padding-bottom: 1rem;
                }
                .actions { display: flex; gap: 1rem; }
                
                .btn-run {
                    background: var(--accent);
                    color: black;
                    border: none;
                    padding: 0.6rem 1.2rem;
                    border-radius: 4px;
                    font-weight: bold;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }
                .btn-run:disabled { opacity: 0.6; cursor: not-allowed; }
                
                .btn-copy {
                    background: transparent;
                    color: var(--text-dim);
                    border: 1px solid var(--border);
                    padding: 0.6rem 1.2rem;
                }

                .progress-bar {
                    height: 4px;
                    background: rgba(255,255,255,0.1);
                    border-radius: 2px;
                    margin-bottom: 2rem;
                    overflow: hidden;
                }
                .fill {
                    height: 100%;
                    background: var(--accent);
                    transition: width 0.3s ease;
                }

                .test-results {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }

                .test-row {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    padding: 1rem;
                    background: rgba(255,255,255,0.02);
                    border-radius: 6px;
                    border: 1px solid transparent;
                }
                .test-row.pass { border-color: rgba(34, 212, 122, 0.2); background: rgba(34, 212, 122, 0.05); }
                .test-row.fail { border-color: rgba(255, 68, 68, 0.2); background: rgba(255, 68, 68, 0.05); }

                .test-info { flex: 1; }
                .test-name { font-weight: bold; color: var(--text); }
                .test-detail { font-size: 0.8rem; color: var(--text-dim); margin-top: 0.2rem; font-family: var(--font-mono); }

                .status-badge {
                    font-size: 0.7rem;
                    font-family: var(--font-mono);
                    padding: 0.2rem 0.5rem;
                    border-radius: 4px;
                    background: rgba(0,0,0,0.2);
                }

                .spin { animation: spin 1s linear infinite; }
                @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
                
                .empty-state { text-align: center; color: var(--text-dim); padding: 2rem; font-style: italic; }
            `}</style>
        </Layout>
    );
};

export default SystemTest;
