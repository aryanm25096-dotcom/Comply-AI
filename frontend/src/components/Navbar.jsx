import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { LayoutDashboard, BarChart3, LogOut, Activity, FlaskConical } from 'lucide-react';

const Navbar = ({ time, user }) => {
    const navigate = useNavigate();

    const handleLogout = async () => {
        await signOut(auth);
        navigate('/login');
    };

    return (
        <nav className="top-nav">
            <div className="nav-left">
                <div className="logo">COMPLY·AI</div>
                <div className="nav-links">
                    <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
                        <LayoutDashboard size={18} /> Dashboard
                    </NavLink>
                    <NavLink to="/analysis" className={({ isActive }) => isActive ? 'active' : ''}>
                        <BarChart3 size={18} /> Analysis
                    </NavLink>
                    <NavLink to="/system-test" className={({ isActive }) => isActive ? 'active' : ''}>
                        <FlaskConical size={18} /> System Test
                    </NavLink>
                </div>
            </div>
            <div className="nav-right">
                <div className="status-indicator">
                    <span className="pulse-dot"></span> LIVE
                </div>
                <div className="system-clock">
                    {time.toLocaleTimeString([], { hour12: false })}
                </div>
                <div className="user-profile">
                    {user?.photoURL && <img src={user.photoURL} alt="User" className="user-avatar" />}
                    <span>{user?.displayName || user?.email || 'Officer'}</span>
                </div>
                <button onClick={handleLogout} className="logout-btn">
                    <LogOut size={16} />
                </button>
            </div>

            <style>{`
        .top-nav {
          height: 60px;
          border-bottom: 1px solid var(--border);
          background: var(--surface);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 2rem;
          position: sticky;
          top: 0;
          z-index: 100;
        }
        .nav-left, .nav-right { display: flex; align-items: center; gap: 2rem; }
        .logo { 
            font-weight: 700; font-size: 1.2rem; letter-spacing: -1px; color: white; 
            text-shadow: 0 0 10px rgba(240, 165, 0, 0.3); 
        }
        .nav-links { display: flex; gap: 1rem; }
        .nav-links a {
          display: flex; align-items: center; gap: 0.5rem; padding: 0.5rem 1rem;
          color: var(--text-dim); border-radius: 4px; transition: all 0.2s; font-size: 0.9rem;
        }
        .nav-links a:hover { color: var(--text); background: rgba(255, 255, 255, 0.05); }
        .nav-links a.active { color: var(--accent); background: rgba(240, 165, 0, 0.1); border: 1px solid rgba(240, 165, 0, 0.2); }
        
        .status-indicator {
          display: flex; align-items: center; gap: 0.5rem; color: var(--green); font-size: 0.8rem;
          font-weight: bold; border: 1px solid rgba(34, 212, 122, 0.2);
          padding: 0.2rem 0.6rem; border-radius: 99px; background: rgba(34, 212, 122, 0.05);
        }
        .pulse-dot {
          width: 8px; height: 8px; background: var(--green); border-radius: 50%;
          box-shadow: 0 0 0 rgba(34, 212, 122, 0.4); animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(34, 212, 122, 0.4); }
          70% { box-shadow: 0 0 0 6px rgba(34, 212, 122, 0); }
          100% { box-shadow: 0 0 0 0 rgba(34, 212, 122, 0); }
        }
        .system-clock { font-family: var(--font-mono); color: var(--text); }
        
        .user-profile { 
            display: flex; align-items: center; gap: 0.8rem; 
            color: var(--text-dim); font-size: 0.9rem; 
        }
        .user-avatar { width: 32px; height: 32px; border-radius: 50%; border: 1px solid var(--border); }
        
        .logout-btn { background: transparent; color: var(--text-dim); padding: 0.5rem; }
        .logout-btn:hover { color: var(--red); background: rgba(255, 68, 68, 0.1); }
      `}</style>
        </nav>
    );
};

export default Navbar;
