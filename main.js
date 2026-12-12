const { app, BrowserWindow, ipcMain, shell } = require('electron');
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

// Whitelist de hosts externos autorizados (hosts exatos, sem wildcard)
const ALLOWED_EXTERNAL_HOSTS = [
  'www.google.com'
];

// Valida URL para navegacao externa
function isValidExternalUrl(url) {
  try {
    const parsed = new URL(url);

    // Apenas protocolo HTTPS permitido
    if (parsed.protocol !== 'https:') {
      return { valid: false, reason: 'protocol_not_allowed' };
    }

    // Host deve ser exatamente os da whitelist
    const isAllowedHost = ALLOWED_EXTERNAL_HOSTS.some(host =>
      parsed.hostname === host
    );

    if (!isAllowedHost) {
      return { valid: false, reason: 'host_not_allowed' };
    }

    return { valid: true };
  } catch (e) {
    return { valid: false, reason: 'invalid_url' };
  }
}

// Handler IPC para abrir URLs externas com validacao
ipcMain.handle('open-external-url', async (event, url) => {
  const validation = isValidExternalUrl(url);

  if (!validation.valid) {
    return { success: false, error: validation.reason };
  }

  try {
    await shell.openExternal(url);
    return { success: true };
  } catch (error) {
    return { success: false, error: 'failed_to_open' };
  }
});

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
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true
    }
  });

  mainWindow.setMenuBarVisibility(false);
  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  // Bloquear navegacao para hosts não autorizados
  // Will-navigate: intercepta tentativas de navegacao no renderer
  mainWindow.webContents.on('will-navigate', (event, navigationUrl) => {
    try {
      const validation = isValidExternalUrl(navigationUrl);
      if (!validation.valid) {
        event.preventDefault();
      }
    } catch (e) {
      event.preventDefault();
    }
  });

  // setWindowOpenHandler: controla abertura de novas janelas
  mainWindow.setWindowOpenHandler(({ url }) => {
    const validation = isValidExternalUrl(url);
    if (!validation.valid) {
      return { cancel: true };
    }

    // Abrir URL autorizada usando shell.openExternal
    shell.openExternal(url);
    return { cancel: true };
  });

  // Fecha DevTools automaticamente quando o app iniciar
  mainWindow.webContents.on('did-finish-load', () => {
    if (process.env.NODE_ENV === 'development') {
      mainWindow.webContents.closeDevTools();
    }
  });

  // Fecha console do Node.js
  process.stdout.write('\x1BC');
  process.stderr.write('\x1BC');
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