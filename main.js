const { app, BrowserWindow } = require('electron');
const path = require('path');
const os = require('os');

// Fecha console do Node.js imediatamente ao iniciar
if (process.stdin && process.stdin.isTTY) {
  try {
    process.stdin.destroy();
  } catch(e) {}
}
if (process.stdout && process.stdout.isTTY) {
  try { process.stdout.end(); } catch(e) {}
}
if (process.stderr && process.stderr.isTTY) {
  try { process.stderr.end(); } catch(e) {}
}

// Desativa aceleração de hardware e cache HTTP/GPU em disco para evitar erros de permissão/lock no Windows
app.disableHardwareAcceleration();
app.commandLine.appendSwitch('disable-gpu-shader-disk-cache');
app.commandLine.appendSwitch('disable-gpu-program-cache');
app.commandLine.appendSwitch('disable-http-cache');
app.setPath('cache', path.join(os.tmpdir(), 'gzls-builder-cache'));

let autoUpdater = null;
try {
  autoUpdater = require('electron-updater').autoUpdater;
  autoUpdater.autoDownload = true;
} catch (err) {
  console.warn('electron-updater nao disponivel:', err.message);
}

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 960,
    minHeight: 680,
    title: 'GzLs Builder - Criador de Jogos SNES',
    icon: path.join(__dirname, 'build', 'icon.ico'),
    backgroundColor: '#0b0f1d',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: false,
      webSecurity: false,
      allowRunningInsecureContent: true,
      experimentalFeatures: true
    }
  });

  mainWindow.setMenuBarVisibility(false);
  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  // Fecha DevTools automaticamente quando o app iniciar
  mainWindow.webContents.on('did-finish-load', () => {
    if (process.env.NODE_ENV === 'development') {
      mainWindow.webContents.closeDevTools();
    }
  });

  // Fecha console do Node.js
  process.stdout.write('\x1BC');
  process.stderr.write('\x1BC');

  // Fecha DevTools automaticamente quando o app iniciar
  mainWindow.webContents.on('did-finish-load', () => {
    mainWindow.webContents.closeDevTools();
  });
}

app.whenReady().then(() => {
  createWindow();
  if (autoUpdater && app.isPackaged) {
    autoUpdater.checkForUpdatesAndNotify().catch(err => {
      console.warn('Erro ao verificar atualizacoes:', err.message);
    });
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'win32') app.quit();
});