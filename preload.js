// Marks the page as running in the desktop app and hands it the .mvr files the system asks to open; nothing else is exposed.
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('noorDesktop', {
  platform: process.platform,
  version: process.versions.electron,
  onOpenFile: cb => { ipcRenderer.on('open-file', (e, name, data) => cb(name, data)); ipcRenderer.send('page-ready'); }
});
