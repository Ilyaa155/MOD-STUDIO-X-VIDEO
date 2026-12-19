import { app, BrowserWindow, dialog, ipcMain } from 'electron';
import fs from 'node:fs/promises';
import path from 'node:path';
const createWindow = () => {
 const win = new BrowserWindow({ width: 1500, height: 940, minWidth: 1100, minHeight: 720, backgroundColor: '#090b12', title: 'MOD STUDIO X VIDEO', webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false } });
 if (app.isPackaged) win.loadFile(path.join(__dirname, '../dist/index.html')); else win.loadURL('http://localhost:5173');
};
ipcMain.handle('project:save', async (_event, content: string) => {
 const result = await dialog.showSaveDialog({ title: 'Сохранить проект MOD STUDIO X VIDEO', defaultPath: 'Мой проект.msxv', filters: [{ name: 'Проект MOD STUDIO X VIDEO', extensions: ['msxv', 'json'] }] });
 if (result.canceled || !result.filePath) return { canceled: true };
 await fs.writeFile(result.filePath, content, 'utf8');
 return { canceled: false, filePath: result.filePath };
});
ipcMain.handle('project:open', async () => {
 const result = await dialog.showOpenDialog({ title: 'Открыть проект MOD STUDIO X VIDEO', properties: ['openFile'], filters: [{ name: 'Проект MOD STUDIO X VIDEO', extensions: ['msxv', 'json'] }] });
 if (result.canceled || !result.filePaths[0]) return { canceled: true };
 return { canceled: false, filePath: result.filePaths[0], content: await fs.readFile(result.filePaths[0], 'utf8') };
});
app.whenReady().then(() => { createWindow(); app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); }); });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
