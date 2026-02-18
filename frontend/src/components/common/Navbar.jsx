import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/authSlice';
import { useNavigate, Link } from 'react-router-dom';

const Navbar = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user, token } = useSelector((state) => state.auth);

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    const isLoggedIn = !!token;

    return (
        <AppBar position="static" sx={{ bgcolor: '#1a237e' }}>
            <Toolbar>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
                    COMPLY-AI
                </Typography>

                {isLoggedIn && (
                    <Box sx={{ display: 'flex', gap: 2, mr: 3 }}>
                        <Button color="inherit" component={Link} to="/">Dashboard</Button>
                        <Button color="inherit" component={Link} to="/analysis">Analysis</Button>
                        <Button color="inherit" component={Link} to="/sop-manager">SOPs</Button>
                        <Button color="inherit" component={Link} to="/settings">Settings</Button>
                    </Box>
                )}

                {isLoggedIn ? (
                    <Button color="inherit" variant="outlined" onClick={handleLogout} sx={{ borderColor: 'rgba(255,255,255,0.5)' }}>Logout</Button>
                ) : (
                    <Button color="inherit" onClick={() => navigate('/login')}>Login</Button>
                )}
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;
