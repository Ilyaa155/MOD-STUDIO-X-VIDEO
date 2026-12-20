import { contextBridge, ipcRenderer, webUtils } from 'electron';
import { pathToFileURL } from 'node:url';
contextBridge.exposeInMainWorld('modApi', {
 checkMediaPaths: (paths: string[]) => ipcRenderer.invoke('media:check-paths', paths),
 relinkMissingMedia: (paths: string[]) => ipcRenderer.invoke('media:relink-missing', paths),
 saveProject: (content: string) => ipcRenderer.invoke('project:save', content),
 openProject: () => ipcRenderer.invoke('project:open'),
 exportVideo: (request: unknown) => ipcRenderer.invoke('export:video', request),
 exportAudio: (request: unknown) => ipcRenderer.invoke('export:audio', request),
 aiSaveKey: (key: string) => ipcRenderer.invoke('ai:save-key', key),
 aiTranscribe: (request: {sourcePath?:string;dataUrl?:string;sourceIn:number;sourceOut:number;name:string}) => ipcRenderer.invoke('ai:transcribe', request),
 aiAsk: (request: {prompt:string;context:string;images?:string[]}) => ipcRenderer.invoke('ai:ask', request),
 onExportProgress: (callback: (seconds: number) => void) => {
  const listener = (_event: Electron.IpcRendererEvent, seconds: number) => callback(seconds);
  ipcRenderer.on('export:progress', listener);
  return () => ipcRenderer.removeListener('export:progress', listener);
 },
 getPathForFile: (file: File) => webUtils.getPathForFile(file),
 pathToFileUrl: (filePath: string) => pathToFileURL(filePath).href
});
