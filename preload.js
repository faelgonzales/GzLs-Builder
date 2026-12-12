// preload.js - Interface segura entre renderer e processo principal
// GzLs Builder - RFC-001: Hardening de segurança do Electron
//
// Este preload expõe uma API mínima e validada para o renderer.
// Não expõe ipcRenderer, require, process ou acesso irrestrito ao filesystem.

const { contextBridge, shell } = require('electron');

// URL host whitelist para navegacao segura
const ALLOWED_EXTERNAL_HOSTS = [
  'www.google.com',
  'cdn.jsdelivr.net'
];

// API segura exposta ao renderer
// RFC-001: Nenhuma API IPC necessária atualmente - uso apenas localStorage
const electronAPI = {
  // Abre URL externa com validacao de host e protocolo
  // RFC-001: Controle de navegacao externa
  openExternalUrl: (url) => {
    try {
      const parsedUrl = new URL(url);

      // Validar protocolo - apenas https permitido
      if (parsedUrl.protocol !== 'https:') {
        throw new Error('Protocolo nao autorizado');
      }

      // Validar host contra whitelist
      const isAllowedHost = ALLOWED_EXTERNAL_HOSTS.some(host =>
        parsedUrl.hostname === host || parsedUrl.hostname.endsWith('.' + host)
      );

      if (!isAllowedHost) {
        throw new Error('Host nao autorizado: ' + parsedUrl.hostname);
      }

      // Usar shell.openExternal para abrir URL de forma segura
      shell.openExternal(url);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};

// Expor apenas a API necessária ao contexto global do renderer
contextBridge.exposeInMainWorld('electronAPI', electronAPI);