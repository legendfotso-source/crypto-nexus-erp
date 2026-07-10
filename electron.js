const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    titleBarStyle: 'hidden', // Gives it that modern Windows 11 seamless frame look
    backgroundColor: '#05070f',
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  // If developing locally, point to your live development server
  // When building the final installer, it will point to your compiled build folder
  win.loadURL('http://localhost:5173');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});