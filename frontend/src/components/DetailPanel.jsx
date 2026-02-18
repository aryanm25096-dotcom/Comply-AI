import React from 'react';
import { ShieldAlert, CheckCircle, AlertCircle, Activity, X } from 'lucide-react';

const DetailPanel = ({ violation, onClose, onResolve, onEscalate }) => {
    if (!violation) {
        return (
            <div className="detail-panel glass-panel empty">
                <div className="empty-text">← Select a violation</div>
            </div>
        );
    }

    return (
        <div className="detail-panel glass-panel open">
            <div className="detail-header">
                <h4>VIOLATION DETAILS</h4>
                <div className="header-right">
                    <span className="mono-id">{violation.id}</span>
                    <button onClick={onClose} className="btn-close"><X size={16} /></button>
                </div>
            </div>

            <div className="detail-content">
                <div className="field-group">
                    <label>RULE REFERENCE</label>
                    <div className="value highlight">{violation.rule}</div>
                </div>

                <div className="field-group">
                    <label>DESCRIPTION</label>
                    <div className="value">{violation.desc}</div>
                </div>

                <div className="row-group">
                    <div className="field-group">
                        <label>OFFICER</label>
                        <div className="value mono">{violation.officer}</div>
                    </div>
                    <div className="field-group">
                        <label>BRANCH</label>
                        <div className="value">{violation.branch}</div>
                    </div>
                </div>

                <div className="row-group">
                    <div className="field-group">
                        <label>BORROWER</label>
                        <div className="value mono">{violation.borrower}</div>
                    </div>
                    <div className="field-group">
                        <label>AMOUNT</label>
                        <div className="value mono">{violation.amount}</div>
                    </div>
                </div>

                <div className="ai-recommendation">
                    <div className="ai-title"><Activity size={14} /> AI RECOMMENDED ACTION</div>
                    <p>{violation.aiAction}</p>
                </div>

                <div className="action-buttons">
                    <button
                        className="btn-resolve"
                        onClick={() => onResolve(violation.id)}
                        disabled={violation.status === 'RESOLVED'}
                    >
                        <CheckCircle size={16} /> RESOLVE
                    </button>
                    <button
                        className="btn-escalate"
                        onClick={() => onEscalate(violation.id)}
                        disabled={violation.status === 'RESOLVED' || violation.status === 'ESCALATED'}
                    >
                        <AlertCircle size={16} /> ESCALATE
                    </button>
                </div>
            </div>
            <style>{`
        .detail-panel {
          flex: 1;
          padding: 1.5rem;
          border-left: 2px solid transparent;
          transition: border-color 0.3s;
          display: flex;
          flex-direction: column;
        }
        .detail-panel.open { border-left-color: var(--accent); }
        .detail-panel.empty { align-items: center; justify-content: center; color: var(--text-dim); font-style: italic; }
        
        .header-right { display: flex; align-items: center; gap: 1rem; }
        .btn-close { background: transparent; color: var(--text-dim); padding: 0; }
        .btn-close:hover { color: white; }

        .detail-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          border-bottom: 1px solid var(--border);
          padding-bottom: 1rem;
        }
        .detail-header h4 { margin: 0; color: var(--accent); font-size: 1rem; }
        .mono-id { font-family: var(--font-mono); color: var(--text-dim); font-size: 0.8rem; }

        .field-group { margin-bottom: 1.5rem; }
        label { display: block; font-size: 0.7rem; color: var(--text-dim); margin-bottom: 0.4rem; font-family: var(--font-mono); }
        .value { font-size: 0.95rem; line-height: 1.4; color: var(--text); }
        .value.highlight { color: var(--accent2); font-weight: 500; }
        .row-group { display: flex; gap: 2rem; }
        
        .ai-recommendation {
          background: rgba(61, 127, 255, 0.05);
          border: 1px solid rgba(61, 127, 255, 0.2);
          padding: 1rem;
          border-radius: 4px;
          margin: 1rem 0 2rem;
        }
        .ai-title { color: var(--accent2); font-size: 0.75rem; font-weight: bold; display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem; }
        .ai-recommendation p { font-size: 0.9rem; margin: 0; line-height: 1.4; }

        .action-buttons { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: auto; }
        .btn-resolve, .btn-escalate {
          padding: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-weight: bold;
          font-size: 0.8rem;
          color: white;
          border-radius: 4px;
        }
        .btn-resolve { background: var(--green); color: black; }
        .btn-resolve:hover { background: #1eb869; }
        .btn-escalate { background: rgba(255, 68, 68, 0.1); color: var(--red); border: 1px solid var(--red); }
        .btn-escalate:hover { background: rgba(255, 68, 68, 0.2); }
        button:disabled { opacity: 0.5; cursor: not-allowed; filter: grayscale(1); }
      `}</style>
        </div>
    );
};

export default DetailPanel;
