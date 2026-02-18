const { app, BrowserWindow } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

let mainWindow;
let apiProcess;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1280,
        height: 800,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        },
        title: 'COMPLY-AI Beta',
        icon: path.join(__dirname, '../public/vite.svg') // Update with actual icon if available
    });

    // Load the React app
    // In dev, load localhost. In prod, load index.html
    const startUrl = process.env.ELECTRON_START_URL || `file://${path.join(__dirname, '../dist/index.html')}`;
    mainWindow.loadURL(startUrl);

    mainWindow.on('closed', function () {
        mainWindow = null;
    });
}

function startBackend() {
    console.log('Starting Python Backend...');
    // Adjust path for production build vs dev
    // For simplicity in this beta plan, we focus on dev spawning or manual bundled execution
    // Ideally, you'd bundle the python executable using PyInstaller and call it here.
    // For now, we assume python is in PATH or venv

    // const backendPath = path.join(__dirname, '../../backend');
    // apiProcess = spawn('python', ['simple_main.py'], { cwd: backendPath });

    // apiProcess.stdout.on('data', (data) => {
    //   console.log(`Backend: ${data}`);
    // });
}

app.on('ready', () => {
    // startBackend(); // Uncomment to auto-start backend if fully integrated
    createWindow();
});

app.on('window-all-closed', function () {
    if (process.platform !== 'darwin') {
        if (apiProcess) apiProcess.kill();
        app.quit();
    }
});

app.on('activate', function () {
    if (mainWindow === null) {
        createWindow();
    }
});
