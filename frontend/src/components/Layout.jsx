import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import { auth } from '../firebase';

const Layout = ({ children }) => {
  const location = useLocation();
  const [time, setTime] = useState(new Date());
  const [user, setUser] = useState(auth.currentUser);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    const unsubscribe = auth.onAuthStateChanged(u => setUser(u));
    return () => {
      clearInterval(timer);
      unsubscribe();
    };
  }, []);

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/': return 'Command Center';
      case '/analysis': return 'Analysis Center';
      case '/system-test': return 'System Diagnostic';
      default: return '';
    }
  };

  return (
    <div className="layout">
      <Navbar time={time} user={user} />

      {/* Hero Strip */}
      <header className="hero-strip">
        <div className="hero-content">
          <h1>{getPageTitle()}</h1>
          <div className="date-display">
            {time.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {children}
      </main>

      <style>{`
        .layout { min-height: 100vh; display: flex; flex-direction: column; }
        .hero-strip {
          background: linear-gradient(180deg, var(--surface2) 0%, var(--bg) 100%);
          padding: 2rem;
          border-bottom: 1px solid var(--border);
        }
        .hero-content {
          display: flex; justify-content: space-between; align-items: flex-end;
          max-width: 1600px; margin: 0 auto;
        }
        .hero-content h1 { font-size: 2rem; margin: 0; color: white; }
        .date-display { color: var(--text-dim); font-family: var(--font-mono); font-size: 0.9rem; }
        .main-content {
          padding: 2rem; flex: 1; max-width: 1600px; margin: 0 auto; width: 100%;
        }
      `}</style>
    </div>
  );
};

export default Layout;
