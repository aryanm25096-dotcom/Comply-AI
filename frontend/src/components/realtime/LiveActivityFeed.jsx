import React, { useState, useEffect } from 'react';
import { Paper, Typography, Box, Chip, List, ListItem, ListItemText, ListItemIcon } from '@mui/material';
import WarningIcon from '@mui/icons-material/Warning';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import InfoIcon from '@mui/icons-material/Info';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

const LiveActivityFeed = () => {
    const [activities, setActivities] = useState([]);
    const [isLive, setIsLive] = useState(true);

    useEffect(() => {
        const fetchActivity = async () => {
            try {
                const response = await fetch('http://127.0.0.1:8000/api/v1/realtime/activity');
                const data = await response.json();
                setActivities(data.events || []);
                setIsLive(data.monitoring_active);
            } catch (err) {
                console.error('Failed to fetch activity:', err);
            }
        };

        fetchActivity();
        const interval = setInterval(fetchActivity, 3000); // Poll every 3 seconds
        return () => clearInterval(interval);
    }, []);

    const getIcon = (type, severity) => {
        if (type === 'violation_detected') {
            return severity === 'Critical' ?
                <WarningIcon color="error" /> :
                <WarningIcon color="warning" />;
        }
        if (type === 'violation_resolved') {
            return <CheckCircleIcon color="success" />;
        }
        return <InfoIcon color="info" />;
    };

    const getSeverityColor = (severity) => {
        switch (severity) {
            case 'Critical': return '#d32f2f';
            case 'High': return '#f57c00';
            case 'Medium': return '#fbc02d';
            default: return '#1976d2';
        }
    };

    const getBgColor = (severity) => {
        switch (severity) {
            case 'Critical': return '#ffebee';
            case 'High': return '#fff3e0';
            case 'Medium': return '#fffde7';
            default: return '#e3f2fd';
        }
    };

    return (
        <Box>
            <Box display="flex" alignItems="center" gap={1} mb={2}>
                <FiberManualRecordIcon
                    sx={{
                        color: isLive ? '#4caf50' : '#9e9e9e',
                        fontSize: 16,
                        animation: isLive ? 'pulse 2s infinite' : 'none',
                        '@keyframes pulse': {
                            '0%, 100%': { opacity: 1 },
                            '50%': { opacity: 0.3 }
                        }
                    }}
                />
                <Typography variant="h6" sx={{ color: '#1a237e', fontWeight: 'bold' }}>
                    {isLive ? 'LIVE MONITORING' : 'MONITORING PAUSED'}
                </Typography>
            </Box>

            <Paper
                elevation={2}
                sx={{
                    maxHeight: 400,
                    overflow: 'auto',
                    bgcolor: '#ffffff',
                    borderRadius: 2,
                    border: '1px solid #e0e0e0',
                    '&::-webkit-scrollbar': { width: 8 },
                    '&::-webkit-scrollbar-thumb': { 
                        bgcolor: '#bdbdbd', 
                        borderRadius: 4,
                        '&:hover': { bgcolor: '#9e9e9e' }
                    }
                }}
            >
                <List sx={{ p: 0 }}>
                    {activities.length === 0 ? (
                        <ListItem sx={{ py: 3 }}>
                            <ListItemText
                                primary="No recent activity"
                                primaryTypographyProps={{
                                    sx: { color: '#757575', textAlign: 'center', fontStyle: 'italic' }
                                }}
                            />
                        </ListItem>
                    ) : (
                        activities.map((activity, index) => (
                            <ListItem
                                key={index}
                                sx={{
                                    borderLeft: `4px solid ${getSeverityColor(activity.severity)}`,
                                    bgcolor: getBgColor(activity.severity),
                                    borderBottom: index < activities.length - 1 ? '1px solid #e0e0e0' : 'none',
                                    '&:hover': { 
                                        bgcolor: activity.severity === 'Critical' ? '#ffcdd2' :
                                                 activity.severity === 'High' ? '#ffe0b2' :
                                                 activity.severity === 'Medium' ? '#fff9c4' : '#bbdefb'
                                    },
                                    transition: 'background-color 0.2s'
                                }}
                            >
                                <ListItemIcon sx={{ minWidth: 40 }}>
                                    {getIcon(activity.type, activity.severity)}
                                </ListItemIcon>
                                <ListItemText
                                    primary={activity.message}
                                    secondary={new Date(activity.timestamp).toLocaleTimeString()}
                                    primaryTypographyProps={{
                                        sx: { 
                                            color: '#212121', 
                                            fontSize: '0.9rem',
                                            fontWeight: 500
                                        }
                                    }}
                                    secondaryTypographyProps={{
                                        sx: { 
                                            color: '#616161', 
                                            fontSize: '0.75rem',
                                            mt: 0.5
                                        }
                                    }}
                                />
                            </ListItem>
                        ))
                    )}
                </List>
            </Paper>
        </Box>
    );
};

export default LiveActivityFeed;
