import { app, BrowserWindow } from 'electron';
import path from 'node:path';
const createWindow = () => {
 const win = new BrowserWindow({ width: 1500, height: 940, minWidth: 1100, minHeight: 720, backgroundColor: '#090b12', title: 'MOD STUDIO X VIDEO', webPreferences: { contextIsolation: true, nodeIntegration: false } });
 if (app.isPackaged) win.loadFile(path.join(__dirname, '../dist/index.html')); else win.loadURL('http://localhost:5173');
};
app.whenReady().then(() => { createWindow(); app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); }); });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });