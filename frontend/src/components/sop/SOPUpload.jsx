import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Box, Typography, Paper } from '@mui/material';

const SOPUpload = ({ onUpload }) => {
    const onDrop = useCallback((acceptedFiles) => {
        // Check if onUpload is provided
        if (onUpload && acceptedFiles.length > 0) {
            onUpload(acceptedFiles[0]);
        }
    }, [onUpload]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

    return (
        <Paper
            {...getRootProps()}
            sx={{
                p: 3,
                border: '2px dashed #ccc',
                textAlign: 'center',
                cursor: 'pointer',
                bgcolor: isDragActive ? '#f0f0f0' : 'white'
            }}
        >
            <input {...getInputProps()} />
            {isDragActive ? (
                <Typography>Drop the SOP document here...</Typography>
            ) : (
                <Typography>Drag 'n' drop an SOP document here, or click to select files</Typography>
            )}
        </Paper>
    );
};

export default SOPUpload;
