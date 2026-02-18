import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#1a237e', // Royal Blue
            light: '#534bae',
            dark: '#000051',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#e65100', // Deep Orange/Rust (High Contrast against light orange)
            light: '#ff833a',
            dark: '#ac1900',
            contrastText: '#ffffff',
        },
        background: {
            default: '#ede7f6', // Light Royal Purple
            paper: '#ffffff',   // White cards for contrast
        },
        text: {
            primary: '#311b92', // Deep Purple text
            secondary: '#4527a0', // Lighter Purple text
        },
        error: {
            main: '#d32f2f',
        },
        warning: {
            main: '#ed6c02',
        },
        success: {
            main: '#2e7d32',
        },
    },
    typography: {
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
        allVariants: {
            color: '#1a237e', // Default to Dark Blue for headings/text
        },
        h1: { fontWeight: 700 },
        h2: { fontWeight: 700 },
        h3: { fontWeight: 600 },
        h4: { fontWeight: 600 },
        h5: { fontWeight: 600 },
        h6: { fontWeight: 600 },
        body1: {
            fontWeight: 500, // Slightly bolder for readability
            color: '#0d47a1',
        },
        body2: {
            fontWeight: 500,
            color: '#1a237e', // Ensure small text is readable
        },
    },
    components: {
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                    boxShadow: '0px 4px 20px rgba(0,0,0,0.05)', // Soft shadow
                }
            }
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    fontWeight: 700,
                }
            }
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    boxShadow: '0px 4px 10px rgba(0,0,0,0.1)',
                }
            }
        }
    }
});

export default theme;
