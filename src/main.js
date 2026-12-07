const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

// Project storage path
const PROJECTS_DIR = path.join(app.getPath('userData'), 'GzLsBuilder', 'projects');

// Ensure projects directory exists
if (!fs.existsSync(PROJECTS_DIR)) {
  fs.mkdirSync(PROJECTS_DIR, { recursive: true });
}

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: false,
      enableRemoteModule: true,
      webSecurity: false,
      allowRunningInsecureContent: true
    }
  });

  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  if (process.env.NODE_ENV === 'development') {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'win32') app.quit();
});

// IPC Handlers for Projects
ipcMain.handle('save-project', async (event, projectData) => {
  try {
    const fileName = projectData.metadata.name.replace(/\s+/g, '_') + '.json';
    const filePath = path.join(PROJECTS_DIR, fileName);

    const project = { ...projectData };
    project.metadata.updatedAt = new Date().toISOString();

    fs.writeFileSync(filePath, JSON.stringify(project, null, 2), 'utf-8');

    return { success: true, path: filePath, fileName };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('load-project', async (event, fileName) => {
  try {
    const filePath = path.join(PROJECTS_DIR, fileName);

    if (!fs.existsSync(filePath)) {
      return { success: false, error: 'Project not found' };
    }

    const data = fs.readFileSync(filePath, 'utf-8');
    const project = JSON.parse(data);

    return { success: true, project, path: filePath };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('list-projects', async (event) => {
  try {
    if (!fs.existsSync(PROJECTS_DIR)) {
      return { success: true, projects: [] };
    }

    const files = fs.readdirSync(PROJECTS_DIR).filter(f => f.endsWith('.json'));

    const projects = files.map(file => {
      try {
        const data = JSON.parse(fs.readFileSync(path.join(PROJECTS_DIR, file), 'utf-8'));
        return {
          name: data.metadata.name,
          file: file,
          title: data.game?.title || data.metadata.name,
          genre: data.game?.genre,
          updatedAt: data.metadata.updatedAt,
          status: data.status || {}
        };
      } catch {
        return null;
      }
    }).filter(Boolean);

    return { success: true, projects };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('delete-project', async (event, fileName) => {
  try {
    const filePath = path.join(PROJECTS_DIR, fileName);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      return { success: true };
    }

    return { success: false, error: 'File not found' };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('select-folder', async (event, options) => {
  const result = await dialog.showOpenDialog(mainWindow, {
    ...options,
    properties: options?.properties || []
  });
  return result;
});

// Export APIs to renderer
window.electronAPI = {
  saveProject: (data) => ipcMain.handle('save-project', null, data),
  loadProject: (fileName) => ipcMain.handle('load-project', null, fileName),
  listProjects: () => ipcMain.handle('list-projects', null),
  deleteProject: (fileName) => ipcMain.handle('delete-project', null, fileName),
  selectFolder: (options) => ipcMain.handle('select-folder', null, options)
};