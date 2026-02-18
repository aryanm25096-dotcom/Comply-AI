import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import TrendChart from '../components/TrendChart';
import DetailPanel from '../components/DetailPanel';
import { db } from '../firebase';
import { collection, onSnapshot, query, orderBy, limit, doc, updateDoc } from 'firebase/firestore';
import { startSimulation, stopSimulation } from '../services/simulation';
import { ShieldAlert, Activity, AlertCircle, CheckCircle } from 'lucide-react';

const Dashboard = () => {
  const [violations, setViolations] = useState([]);
  const [selectedViolation, setSelectedViolation] = useState(null);
  const [stats, setStats] = useState({ total: 0, active: 0, resolved: 0, escalated: 0 });
  const [trendData, setTrendData] = useState([]);

  useEffect(() => {
    startSimulation(); // Start background generator

    // Real-time listener
    const q = query(collection(db, 'violations'), orderBy('timestamp', 'desc'), limit(50));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setViolations(data);

      // Update stats based on live data + seeds
      setStats({
        total: 1284 + data.length,
        active: data.filter(v => v.status === 'ACTIVE').length + 42,
        resolved: data.filter(v => v.status === 'RESOLVED').length + 203,
        escalated: data.filter(v => v.status === 'ESCALATED').length
      });

      // Mock aggregated trend data
      setTrendData([
        { day: 'MON', count: 145 }, { day: 'TUE', count: 132 },
        { day: 'WED', count: 168 }, { day: 'THU', count: 95 },
        { day: 'FRI', count: 88 }, { day: 'SAT', count: 154 },
        { day: 'SUN', count: 203 + data.length, active: true },
      ]);
    });

    return () => {
      unsubscribe();
      stopSimulation();
    };
  }, []);

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await updateDoc(doc(db, 'violations', id), { status: newStatus });
      setSelectedViolation(prev => prev && prev.id === id ? { ...prev, status: newStatus } : prev);
    } catch (err) {
      console.error("Failed to update", err);
    }
  };

  const getSeverityStyle = (sev) => {
    switch (sev) {
      case 'HIGH': return { bg: '#2d1b1b', color: 'var(--red)' }; // Red bg
      case 'MEDIUM': return { bg: '#2b2210', color: 'var(--accent)' }; // Amber bg
      case 'LOW': return { bg: '#102b1f', color: 'var(--green)' }; // Green bg
      default: return { bg: 'transparent', color: 'white' };
    }
  };

  return (
    <Layout>
      <div className="dashboard-grid">
        <div className="kpi-row">
          <KPICard title="Total Violations" value={stats.total.toLocaleString()} icon={<ShieldAlert color="white" />} />
          <KPICard title="Active Cases" value={stats.active} icon={<Activity color="var(--accent2)" />} />
          <KPICard title="Escalated" value={stats.escalated} icon={<AlertCircle color="var(--red)" />} />
          <KPICard title="Resolved Today" value={stats.resolved} icon={<CheckCircle color="var(--green)" />} />
        </div>

        <div className="main-area">
          {/* Left Column: Live Feed */}
          <div className="feed-container glass-panel">
            <div className="panel-header">
              <h3>Live Violation Feed</h3>
            </div>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>ID</th><th>CODE</th><th>DESCRIPTION</th><th>BORROWER</th>
                    <th>AMOUNT</th><th>SEVERITY</th><th>STATUS</th><th>TIME</th>
                  </tr>
                </thead>
                <tbody>
                  {violations.map((v) => {
                    const sevStyle = getSeverityStyle(v.severity);
                    return (
                      <tr
                        key={v.id}
                        onClick={() => setSelectedViolation(v)}
                        className={selectedViolation?.id === v.id ? 'active-row' : ''}
                      >
                        <td className="mono">{v.id}</td>
                        <td className="mono">{v.code}</td>
                        <td>{v.desc}</td>
                        <td className="mono">{v.borrower}</td>
                        <td className="mono">{v.amount}</td>
                        <td>
                          <span className="badge" style={{ backgroundColor: sevStyle.bg, color: sevStyle.color, border: 'none' }}>
                            {v.severity}
                          </span>
                        </td>
                        <td><StatusBadge status={v.status} /></td>
                        <td className="mono timestamp">
                          {v.timestamp?.toDate ? v.timestamp.toDate().toLocaleTimeString([], { hour12: false }) : '--:--'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column */}
          <div className="side-column">
            <TrendChart data={trendData} />
            <DetailPanel
              violation={selectedViolation}
              onClose={() => setSelectedViolation(null)}
              onResolve={(id) => handleStatusUpdate(id, 'RESOLVED')}
              onEscalate={(id) => handleStatusUpdate(id, 'ESCALATED')}
            />
          </div>
        </div>
      </div>

      <style>{`
        .dashboard-grid { display: flex; flex-direction: column; gap: 1.5rem; height: calc(100vh - 140px); }
        .kpi-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }
        .main-area { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; flex: 1; min-height: 0; }
        .side-column { display: flex; flex-direction: column; gap: 1.5rem; }
        
        .glass-panel {
          background: rgba(22, 27, 37, 0.6); border: 1px solid var(--border);
          border-radius: 6px; backdrop-filter: blur(10px); display: flex; flex-direction: column; overflow: hidden;
        }
        .panel-header { padding: 1rem; border-bottom: 1px solid var(--border); }
        .panel-header h3 { font-size: 1rem; margin: 0; color: var(--text); }
        
        .table-wrapper { flex: 1; overflow-y: auto; }
        table { width: 100%; border-collapse: collapse; font-size: 0.8rem; }
        thead { position: sticky; top: 0; background: rgba(15,17,23,0.95); z-index: 10; }
        th { text-align: left; padding: 1rem; color: var(--text-dim); font-weight: 500; font-size: 0.7rem; }
        td { padding: 0.8rem 1rem; border-bottom: 1px solid rgba(255,255,255,0.03); color: var(--text); }
        tr:hover { background: rgba(255,255,255,0.03); cursor: pointer; }
        tr.active-row { background: rgba(61, 127, 255, 0.1); border-left: 2px solid var(--accent2); }

        .badge { padding: 0.2rem 0.6rem; border-radius: 4px; font-weight: bold; font-size: 0.7rem; }
        .mono { font-family: var(--font-mono); }
        .timestamp { color: var(--text-dim); }
      `}</style>
    </Layout>
  );
};

const KPICard = ({ title, value, icon }) => (
  <div className="kpi-card">
    <div className="kpi-content">
      <div className="kpi-icon">{icon}</div>
      <div className="kpi-text">
        <div className="kpi-val">{value}</div>
        <div className="kpi-title">{title}</div>
      </div>
    </div>
    <style>{`
        .kpi-card { background: var(--surface); border: 1px solid var(--border); padding: 1.5rem; border-radius: 8px; }
        .kpi-content { display: flex; align-items: center; gap: 1rem; }
        .kpi-val { font-size: 1.8rem; font-weight: 700; color: white; font-family: var(--font-heading); line-height: 1; }
        .kpi-title { color: var(--text-dim); font-size: 0.75rem; margin-top: 0.3rem; text-transform: uppercase; letter-spacing: 0.5px; }
    `}</style>
  </div>
);

const StatusBadge = ({ status }) => {
  let color = 'white';
  let bg = 'rgba(255,255,255,0.1)';
  if (status === 'ACTIVE') { color = '#3d7fff'; bg = 'rgba(61, 127, 255, 0.1)'; }
  if (status === 'RESOLVED') { color = '#22d47a'; bg = 'rgba(34, 212, 122, 0.1)'; }
  if (status === 'ESCALATED') { color = '#ff4444'; bg = 'rgba(255, 68, 68, 0.1)'; }
  return (
    <span style={{ color, background: bg, padding: '2px 8px', borderRadius: '12px', fontSize: '10px', fontWeight: 'bold' }}>
      {status}
    </span>
  );
};

export default Dashboard;
