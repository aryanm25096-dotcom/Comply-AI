import React, { useState, useRef, useEffect } from 'react';
import {
    Box, Paper, Typography, TextField, IconButton, Fab,
    List, ListItem, ListItemText, Avatar, Tooltip, Collapse, CircularProgress
} from '@mui/material';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import SendIcon from '@mui/icons-material/Send';
import CloseIcon from '@mui/icons-material/Close';
import api from '../../services/api';

const ComplianceCopilot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hello! I'm your Virtual Compliance Officer. Ask me about risks, policies, or loan status.", sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = input;
        setMessages(prev => [...prev, { text: userMsg, sender: 'user' }]);
        setInput('');
        setLoading(true);

        try {
            const res = await api.post('/copilot/chat', { message: userMsg });
            setMessages(prev => [...prev, { text: res.data.response, sender: 'bot' }]);
        } catch (err) {
            setMessages(prev => [...prev, { text: "I'm having trouble connecting to the Compliance Engine.", sender: 'bot' }]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') handleSend();
    };

    return (
        <Box sx={{ position: 'fixed', bottom: 100, right: 30, zIndex: 9000 }}>
            <Collapse in={isOpen} unmountOnExit>
                <Paper
                    elevation={6}
                    sx={{
                        width: 350,
                        height: 500,
                        display: 'flex',
                        flexDirection: 'column',
                        mb: 2,
                        borderRadius: 2,
                        overflow: 'hidden',
                        border: '1px solid rgba(0,0,0,0.1)'
                    }}
                >
                    {/* Header */}
                    <Box sx={{ p: 2, bgcolor: '#1a237e', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Box display="flex" alignItems="center" gap={1}>
                            <Avatar sx={{ bgcolor: 'white', color: '#1a237e' }}><SmartToyIcon /></Avatar>
                            <Typography variant="subtitle1" fontWeight="bold">Compliance Co-pilot</Typography>
                        </Box>
                        <IconButton size="small" onClick={() => setIsOpen(false)} sx={{ color: 'white' }}>
                            <CloseIcon />
                        </IconButton>
                    </Box>

                    {/* Chat Area */}
                    <Box sx={{ flex: 1, p: 2, overflowY: 'auto', bgcolor: '#f5f5f7' }}>
                        <List>
                            {messages.map((msg, idx) => (
                                <ListItem key={idx} sx={{ justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
                                    <Paper
                                        sx={{
                                            p: 1.5,
                                            maxWidth: '80%',
                                            bgcolor: msg.sender === 'user' ? '#1a237e' : 'white',
                                            color: msg.sender === 'user' ? 'white' : 'text.primary',
                                            borderRadius: 2
                                        }}
                                    >
                                        <ListItemText
                                            primary={msg.text}
                                            primaryTypographyProps={{
                                                variant: 'body2',
                                                sx: { whiteSpace: 'pre-line' }
                                                // Simple markdown-like bold parsing could go here
                                            }}
                                        />
                                    </Paper>
                                </ListItem>
                            ))}
                            {loading && (
                                <ListItem>
                                    <Box display="flex" gap={1} alignItems="center">
                                        <CircularProgress size={16} />
                                        <Typography variant="caption" color="textSecondary">Analyzing regulations...</Typography>
                                    </Box>
                                </ListItem>
                            )}
                            <div ref={messagesEndRef} />
                        </List>
                    </Box>

                    {/* Input Area */}
                    <Box sx={{ p: 2, bgcolor: 'white', borderTop: '1px solid #eee', display: 'flex', gap: 1 }}>
                        <TextField
                            fullWidth
                            size="small"
                            placeholder="Ask a compliance question..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            disabled={loading}
                        />
                        <IconButton color="primary" onClick={handleSend} disabled={loading || !input.trim()}>
                            <SendIcon />
                        </IconButton>
                    </Box>
                </Paper>
            </Collapse>

            <Tooltip title="AI Assistant" placement="left">
                <Fab
                    color="primary"
                    aria-label="chat"
                    onClick={() => setIsOpen(!isOpen)}
                    sx={{ boxShadow: '0px 4px 20px rgba(26, 35, 126, 0.4)' }}
                >
                    <SmartToyIcon />
                </Fab>
            </Tooltip>
        </Box>
    );
};

export default ComplianceCopilot;
