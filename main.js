// Copyright (C) 2026 Dr. Mohammad Loay Alshawaheen. SPDX-License-Identifier: GPL-3.0-or-later
// NOOR Plot desktop shell: opens the app in its own window, saves exports through a Save dialog,
// opens outside links in the system browser, and keeps the window size between sessions.
const { app, BrowserWindow, shell, Menu, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

const statePath = () => path.join(app.getPath('userData'), 'window.json');
function readState() { try { return JSON.parse(fs.readFileSync(statePath(), 'utf8')); } catch { return { width: 1440, height: 900 }; } }

function createWindow() {
  const st = readState();
  const win = new BrowserWindow({
    width: st.width || 1440, height: st.height || 900, x: st.x, y: st.y, minWidth: 960, minHeight: 600,
    backgroundColor: '#0b0d12', title: 'NOOR Plot', icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, spellcheck: false }
  });
  if (st.max) win.maximize();
  win.on('close', () => { try { const b = win.getNormalBounds(); fs.writeFileSync(statePath(), JSON.stringify({ ...b, max: win.isMaximized() })); } catch {} });
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file:')) { e.preventDefault(); if (/^https?:/.test(url)) shell.openExternal(url); } });
  // exports (PDF, Word, CSV, MVR, video clips): ask where to save
  win.webContents.session.on('will-download', (e, item) => {
    const p = dialog.showSaveDialogSync(win, { defaultPath: path.join(app.getPath('documents'), item.getFilename()) });
    if (p) item.setSavePath(p); else item.cancel();
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
}

const isMac = process.platform === 'darwin';
Menu.setApplicationMenu(Menu.buildFromTemplate([
  ...(isMac ? [{ role: 'appMenu' }] : []),
  { label: 'File', submenu: [isMac ? { role: 'close' } : { role: 'quit' }] },
  { role: 'editMenu' },
  { label: 'View', submenu: [{ role: 'reload' }, { role: 'togglefullscreen' }, { type: 'separator' }, { role: 'resetZoom' }, { role: 'zoomIn' }, { role: 'zoomOut' }, { type: 'separator' }, { role: 'toggleDevTools' }] },
  { role: 'windowMenu' },
  { label: 'Help', submenu: [{ label: 'NOOR Plot on GitHub', click: () => shell.openExternal('https://github.com/lool-music/noor-plot') },
    { label: 'License (GPL-3.0-or-later)', click: () => shell.openExternal('https://github.com/lool-music/noor-plot/blob/main/LICENSE') }] }
]));

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { const w = BrowserWindow.getAllWindows()[0]; if (w) { if (w.isMinimized()) w.restore(); w.focus(); } });
  app.whenReady().then(createWindow);
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
  app.on('window-all-closed', () => { if (!isMac) app.quit(); });
}
