import React, { useState, useEffect } from 'react';
import { Fab, Tooltip, Snackbar, Alert, Dialog, DialogTitle, DialogContent, Typography, Box } from '@mui/material';
import MicIcon from '@mui/icons-material/Mic';
import MicOffIcon from '@mui/icons-material/MicOff';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../../services/api';

const VoiceControl = () => {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [feedback, setFeedback] = useState(null);
    const [recognition, setRecognition] = useState(null);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        if ('webkitSpeechRecognition' in window) {
            const recognitionInstance = new window.webkitSpeechRecognition();
            recognitionInstance.continuous = false;
            recognitionInstance.interimResults = false;
            recognitionInstance.lang = 'en-US';

            recognitionInstance.onstart = () => setIsListening(true);
            recognitionInstance.onend = () => setIsListening(false);

            recognitionInstance.onresult = (event) => {
                const command = event.results[0][0].transcript.toLowerCase();
                setTranscript(command);
                handleCommand(command);
            };

            recognitionInstance.onerror = (event) => {
                console.error("Speech recognition error", event.error);
                setFeedback({ message: "Could not hear you. Try again.", type: "error" });
                setIsListening(false);
            };

            setRecognition(recognitionInstance);
        } else {
            console.warn("Web Speech API not supported in this browser.");
        }
    }, [location]);

    const handleCommand = async (command) => {
        let actionTaken = false;

        // --- Navigation Commands ---
        if (command.includes('dashboard') || command.includes('home')) {
            navigate('/');
            setFeedback({ message: "Navigating to Dashboard...", type: "success" });
            actionTaken = true;
        } else if (command.includes('analysis') || command.includes('process')) {
            navigate('/analysis');
            setFeedback({ message: "Opening Analysis View...", type: "success" });
            actionTaken = true;
        } else if (command.includes('sop') || command.includes('documents')) {
            navigate('/sop');
            setFeedback({ message: "Opening SOP Manager...", type: "success" });
            actionTaken = true;
        }

        // --- Action Commands ---
        else if (command.includes('train') || command.includes('learn') || command.includes('start')) {
            setFeedback({ message: "Initiating AI Training Sequence...", type: "info" });
            try {
                await api.post('/analysis/train');
                setFeedback({ message: "AI Training & Analysis Complete!", type: "success" });
                // If on dashboard, it will auto-poll and update.
                if (location.pathname !== '/') navigate('/');
            } catch (err) {
                setFeedback({ message: "Training failed to start.", type: "error" });
            }
            actionTaken = true;
        }
        else if (command.includes('refresh') || command.includes('reload')) {
            window.location.reload();
            actionTaken = true;
        }

        if (!actionTaken) {
            setFeedback({ message: `Command not recognized: "${command}"`, type: "warning" });
        }
    };

    const toggleListening = () => {
        if (!recognition) return;
        if (isListening) {
            recognition.stop();
        } else {
            recognition.start();
        }
    };

    if (!recognition) return null; // Don't render if not supported

    return (
        <>
            <Tooltip title="Voice Command (Try: 'Go to Dashboard', 'Train Model')">
                <Fab
                    color={isListening ? "secondary" : "primary"}
                    aria-label="voice-control"
                    onClick={toggleListening}
                    sx={{
                        position: 'fixed',
                        bottom: 30,
                        right: 30,
                        zIndex: 9999,
                        animation: isListening ? 'pulse 1.5s infinite' : 'none',
                        '@keyframes pulse': {
                            '0%': { boxShadow: '0 0 0 0 rgba(220, 0, 78, 0.7)' },
                            '70%': { boxShadow: '0 0 0 20px rgba(220, 0, 78, 0)' },
                            '100%': { boxShadow: '0 0 0 0 rgba(220, 0, 78, 0)' },
                        },
                    }}
                >
                    {isListening ? <MicIcon /> : <MicOffIcon />}
                </Fab>
            </Tooltip>

            {/* Visual Feedback for Voice Input */}
            <Dialog open={isListening} hideBackdrop sx={{ pointerEvents: 'none' }} PaperProps={{ sx: { position: 'fixed', bottom: 100, right: 30, pointerEvents: 'none', p: 2, minWidth: 200 } }}>
                <Box display="flex" alignItems="center" gap={1}>
                    <MicIcon color="secondary" />
                    <Typography>Listening...</Typography>
                </Box>
            </Dialog>

            <Snackbar
                open={!!feedback}
                autoHideDuration={4000}
                onClose={() => setFeedback(null)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert severity={feedback?.type || 'info'} variant="filled">
                    {feedback?.message}
                </Alert>
            </Snackbar>
        </>
    );
};

export default VoiceControl;
