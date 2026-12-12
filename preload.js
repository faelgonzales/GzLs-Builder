// preload.js - Interface segura entre renderer e processo principal
// GzLs Builder - RFC-001: Hardening de segurança do Electron
//
// Este preload expõe uma API mínima e validada para o renderer.
// Não expõe ipcRenderer, require, process ou acesso irrestrito ao filesystem.
//
// NOTA: shell não está disponível quando sandbox está habilitado.
// A navegação externa é controlada pelo main process via ipcRenderer.

const { contextBridge, ipcRenderer } = require('electron');

// URL host whitelist para navegacao segura (exatos, sem wildcard)
const ALLOWED_EXTERNAL_HOSTS = [
  'www.google.com'
];

// API segura exposta ao renderer
// RFC-001: Nenhuma API IPC necessária atualmente - uso apenas localStorage
const electronAPI = {
  // Abre URL externa validando host e protocolo no processo principal
  // RFC-001: Controle de navegacao externa
  openExternalUrl: (url) => {
    return ipcRenderer.invoke('open-external-url', url);
  }
};

// Expor apenas a API necessária ao contexto global do renderer
contextBridge.exposeInMainWorld('electronAPI', electronAPI);