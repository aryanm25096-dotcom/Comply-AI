import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';

const Login = () => {
  const [email, setEmail] = useState('admin@metrobank.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/');
    } catch (err) {
      console.error(err);
      if (err.code === 'auth/operation-not-allowed') {
        setError('Email/Password login is not enabled in Firebase Console.');
      } else if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        setError('Invalid credentials. User may not exist.');
      } else {
        setError('Authentication failed: ' + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/');
    } catch (err) {
      setError('Google Sign-In failed.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="background-grid">
        <div className="floating-card c1">
          <div className="fc-title">Total Violations</div>
          <div className="fc-value">1,284</div>
        </div>
        <div className="floating-card c2">
          <div className="fc-title">Active Cases</div>
          <div className="fc-value">47</div>
        </div>
        <div className="floating-card c3">
          <div className="fc-title">Resolved Today</div>
          <div className="fc-value">203</div>
        </div>
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <h1 className="glow">COMPLY·AI</h1>
          <h2>Real-Time Loan Compliance Intelligence</h2>
          <p className="tagline">Detect violations in milliseconds. Resolve before they become risk.</p>
        </div>

        <div className="login-card glass">

          <button className="btn-google" onClick={handleGoogleLogin} disabled={loading}>
            {loading ? <span className="spinner"></span> : (
              <>
                <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.64 9.20455C17.64 8.56636 17.5827 7.95273 17.4764 7.36364H9V10.845H13.8436C13.635 11.97 13.0009 12.9232 12.0477 13.5614V15.8195H14.9564C16.6582 14.2527 17.64 11.9455 17.64 9.20455Z" fill="#4285F4" />
                  <path d="M9 18C11.43 18 13.4673 17.1941 14.9564 15.8195L12.0477 13.5614C11.2418 14.1014 10.2109 14.4205 9 14.4205C6.65591 14.4205 4.67182 12.8373 3.96409 10.71H0.957275V13.0418C2.43818 15.9832 5.48182 18 9 18Z" fill="#34A853" />
                  <path d="M3.96409 10.71C3.78409 10.17 3.68182 9.59318 3.68182 9C3.68182 8.40682 3.78409 7.83 3.96409 7.29V4.95818H0.957275C0.347727 6.17318 0 7.54773 0 9C0 10.4523 0.347727 11.8268 0.957275 13.0418L3.96409 10.71Z" fill="#FBBC05" />
                  <path d="M9 3.57955C10.3214 3.57955 11.5077 4.03364 12.4405 4.92545L14.9891 2.37682C13.4673 0.957273 11.43 0 9 0C5.48182 0 2.43818 2.01682 0.957275 4.95818L3.96409 7.29C4.67182 5.16273 6.65591 3.57955 9 3.57955Z" fill="#EA4335" />
                </svg>
                Continue with Google
              </>
            )}
          </button>

          <div className="divider"><span>OR</span></div>

          <form onSubmit={handleEmailLogin}>
            <div className="form-group">
              <label>OFFICER ID (EMAIL)</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>PASSPHRASE</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-auth" disabled={loading}>
              {loading && !email ? <span className="spinner"></span> : 'AUTHENTICATE'}
            </button>
            {error && <div className="error-msg">{error}</div>}
          </form>

          <div className="hint-box">
            Demo: admin@metrobank.com / password
          </div>

          <div className="card-footer">
            SOC 2 Type II · 256-bit Encrypted · FDIC Compliant
          </div>
        </div>
      </div>

      <style>{`
        .login-container {
          min-height: 100vh;
          width: 100vw;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          background: #080a0e;
          overflow: hidden;
        }

        .background-grid {
          position: absolute;
          width: 100%;
          height: 100%;
          background-image: radial-gradient(rgba(30, 37, 53, 0.5) 1px, transparent 1px);
          background-size: 30px 30px;
          opacity: 0.3;
          animation: bgMove 60s linear infinite;
        }

        @keyframes bgMove {
            0% { background-position: 0 0; }
            100% { background-position: 30px 30px; }
        }

        .floating-card {
            position: absolute;
            background: rgba(15, 17, 23, 0.4);
            border: 1px solid rgba(255,255,255,0.05);
            backdrop-filter: blur(4px);
            padding: 1rem;
            border-radius: 6px;
            z-index: 1;
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }
        .fc-title { font-family: var(--font-mono); font-size: 0.7rem; color: var(--text-dim); }
        .fc-value { font-family: var(--font-heading); font-size: 1.2rem; color: white; margin-top: 0.2rem; }
        
        .c1 { top: 20%; left: 10%; animation: float 6s ease-in-out infinite; }
        .c2 { top: 60%; right: 15%; animation: float 7s ease-in-out infinite 1s; }
        .c3 { bottom: 15%; left: 20%; animation: float 8s ease-in-out infinite 2s; }

        @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
            100% { transform: translateY(0px); }
        }

        .hero-content {
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          max-width: 1200px;
          padding: 2rem;
          gap: 3rem;
        }

        @media (min-width: 1024px) {
          .hero-content {
            flex-direction: row;
            justify-content: space-between;
          }
           .hero-text {
            text-align: left;
            max-width: 600px;
            padding-right: 2rem;
          }
        }

        .hero-text {
          text-align: center;
        }

        h1 {
          font-size: 4rem;
          margin-bottom: 0.5rem;
          letter-spacing: -2px;
          color: white;
        }

        .glow {
          text-shadow: 0 0 30px rgba(240, 165, 0, 0.4);
        }

        h2 {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          color: white;
          margin-bottom: 1rem;
          font-weight: 500;
        }

        .tagline {
          font-size: 1.1rem;
          color: var(--text-dim);
          max-width: 450px;
          line-height: 1.6;
          margin: 0 auto 0 0;
        }

        .glass {
          background: rgba(15, 17, 23, 0.75);
          backdrop-filter: blur(16px);
          border: 1px solid var(--border);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
        }

        .login-card {
          width: 100%;
          max-width: 380px;
          padding: 2.5rem;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .btn-google {
            background: white;
            color: #333;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            font-family: var(--font-heading);
            font-weight: 600;
            border-radius: 4px;
            padding: 0.8rem;
            transition: background 0.2s;
        }
        .btn-google:hover { background: #f1f1f1; }
        
        .divider {
            display: flex;
            align-items: center;
            color: var(--border);
            font-family: var(--font-mono);
            font-size: 0.7rem;
        }
        .divider::before, .divider::after {
            content: "";
            flex: 1;
            height: 1px;
            background: var(--border);
        }
        .divider span { padding: 0 10px; }

        .form-group {
          margin-bottom: 1rem;
        }

        label {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.7rem;
          color: var(--text-dim);
          margin-bottom: 0.4rem;
        }

        input {
          width: 100%;
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid var(--border);
          padding: 0.8rem;
          color: white;
          border-radius: 4px;
          transition: border-color 0.2s;
        }

        input:focus {
          border-color: var(--accent);
        }

        .btn-auth {
          width: 100%;
          padding: 1rem;
          background: var(--accent);
          color: black;
          font-weight: bold;
          font-size: 0.9rem;
          letter-spacing: 0.5px;
          margin-top: 0.5rem;
        }

        .btn-auth:hover {
          background: #ffb822;
        }

        .hint-box {
            background: rgba(255,255,255,0.03);
            border: 1px dashed var(--border);
            padding: 0.8rem;
            font-family: var(--font-mono);
            font-size: 0.75rem;
            color: var(--text-dim);
            text-align: center;
            border-radius: 4px;
        }

        .error-msg {
          color: var(--red);
          font-size: 0.8rem;
          margin-top: 1rem;
          text-align: center;
        }

        .card-footer {
          margin-top: 0.5rem;
          font-size: 0.65rem;
          color: var(--text-dim);
          text-align: center;
          opacity: 0.6;
        }

        .spinner {
            width: 18px;
            height: 18px;
            border: 2px solid rgba(0,0,0,0.1);
            border-left-color: #333;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            display: inline-block;
        }
        .btn-auth .spinner { border-left-color: black; }
        
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default Login;
