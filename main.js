// Copyright (C) 2026 Dr. Mohammad Loay Alshawaheen. SPDX-License-Identifier: GPL-3.0-or-later
// NOOR Plot desktop shell: opens the app in its own window, saves exports through a Save dialog,
// opens outside links in the system browser, and keeps the window size between sessions.
const { app, BrowserWindow, shell, Menu, dialog, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

const statePath = () => path.join(app.getPath('userData'), 'window.json');
function readState() { try { return JSON.parse(fs.readFileSync(statePath(), 'utf8')); } catch { return { width: 1440, height: 900 }; } }

// .mvr files opened from the system (double-click, "Open with"): read here, handed to the page once it is ready
let win0 = null, pageReady = false, pending = null;
function openFromSystem(file) {
  if (!file || path.extname(file).toLowerCase() !== '.mvr') return;
  try {
    if (fs.statSync(file).size > 300e6) throw new Error('the file is larger than 300 MB');
    pending = { name: path.basename(file), data: fs.readFileSync(file) };
  } catch (e) { dialog.showErrorBox('NOOR Plot', 'Could not open ' + path.basename(file) + '\n' + e.message); return; }
  if (pageReady && win0) sendPending(); else if (app.isReady() && !win0) createWindow();
}
function sendPending() { if (pending && win0) { win0.webContents.send('open-file', pending.name, pending.data); pending = null; } }
const fileArg = (argv, cwd) => { const a = argv.slice(1).find(x => !x.startsWith('-') && /\.mvr$/i.test(x)); return a ? path.resolve(cwd || process.cwd(), a) : null; };
ipcMain.on('page-ready', e => { if (win0 && e.sender === win0.webContents) { pageReady = true; sendPending(); } });
app.on('open-file', (e, file) => { e.preventDefault(); openFromSystem(file); }); // macOS

function createWindow() {
  pageReady = false;
  const st = readState();
  const win = new BrowserWindow({
    width: st.width || 1440, height: st.height || 900, x: st.x, y: st.y, minWidth: 960, minHeight: 600,
    backgroundColor: '#0b0d12', title: 'NOOR Plot', icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, spellcheck: false }
  });
  win0 = win;
  win.on('closed', () => { if (win0 === win) { win0 = null; pageReady = false; } });
  win.webContents.on('did-start-loading', () => { pageReady = false; });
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
  app.on('second-instance', (e, argv, cwd) => { openFromSystem(fileArg(argv, cwd)); const w = BrowserWindow.getAllWindows()[0]; if (w) { if (w.isMinimized()) w.restore(); w.focus(); } });
  app.whenReady().then(() => { openFromSystem(fileArg(process.argv)); if (!win0) createWindow(); });
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
  app.on('window-all-closed', () => { if (!isMac) app.quit(); });
}
