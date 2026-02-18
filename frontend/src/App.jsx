import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Analysis from './pages/Analysis';
import SystemTest from './pages/SystemTest';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
import { seedViolations } from './services/seeder';

// Simple Protected Route
const ProtectedRoute = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    if (loading) return <div style={{ color: 'var(--text)', padding: '2rem' }}>Authentication check...</div>;
    if (!user) return <Navigate to="/login" replace />;
    return children;
};

function App() {
    useEffect(() => {
        // Attempt seeding on app load
        seedViolations();
    }, []);

    return (
        <Router>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="/analysis" element={<ProtectedRoute><Analysis /></ProtectedRoute>} />
                <Route path="/system-test" element={<ProtectedRoute><SystemTest /></ProtectedRoute>} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Router>
    );
}

export default App;
