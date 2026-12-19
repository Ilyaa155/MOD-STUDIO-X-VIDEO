import { contextBridge, ipcRenderer, webUtils } from 'electron';
import { pathToFileURL } from 'node:url';
contextBridge.exposeInMainWorld('modApi', {
 saveProject: (content: string) => ipcRenderer.invoke('project:save', content),
 openProject: () => ipcRenderer.invoke('project:open'),
 getPathForFile: (file: File) => webUtils.getPathForFile(file),
 pathToFileUrl: (filePath: string) => pathToFileURL(filePath).href
});
