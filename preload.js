// preload.js - Interface segura entre renderer e processo principal
// GzLs Builder - RFC-001: Hardening de segurança do Electron
//
// Este preload expõe uma API mínima e validada para o renderer.
// Não expõe ipcRenderer, require, process ou acesso irrestrito ao filesystem.

const { contextBridge, ipcRenderer, shell } = require('electron');

// URL host whitelist para navegacao segura
const ALLOWED_EXTERNAL_HOSTS = [
  'www.google.com',
  'cdn.jsdelivr.net'
];

// API segura exposta ao renderer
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
  },

  // Nenhuma outra API privilegiada atualmente necessária
  // O fluxo ativo de GzLs Builder usa apenas:
  // - DOM API (localStorage, fetch, file inputs)
  // - Não requer acesso ao filesystem, shell ou processos diretamente
  //
  // Se necessário futuramente, expor funções específicas aqui:
  // - saveProject: IPC para salvar em arquivo (validado no main)
  // - loadProject: IPC para carregar de arquivo (validado no main)
  // - exportProject: IPC para exportar (validado no main)
  //
  // Exemplo de como adicionar uma API segura no futuro:
  // saveProject: (data) => ipcRenderer.invoke('save-project', data)
  //   + validação no main.js
};

// Expor apenas a API necessária ao contexto global do renderer
contextBridge.exposeInMainWorld('electronAPI', electronAPI);

// API de utilidade para futuro - canal IPC restrito
const ipcApi = {
  // Invoca IPC apenas para canais explicitamente permitidos
  invoke: async (channel, ...args) => {
    const validChannels = []; // Lista vazia = nenhum canal IPC exposto atualmente
    if (validChannels.includes(channel)) {
      return ipcRenderer.invoke(channel, ...args);
    }
    throw new Error(`Canal IPC nao autorizado: ${channel}`);
  }
};

contextBridge.exposeInMainWorld('__ipcInvoke', ipcApi.invoke);