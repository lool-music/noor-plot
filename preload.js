// Marks the page as running in the desktop app; nothing else is exposed to the page.
const { contextBridge } = require('electron');
contextBridge.exposeInMainWorld('noorDesktop', { platform: process.platform, version: process.versions.electron });
