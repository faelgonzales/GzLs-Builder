# SKILL: GzLs Electron Security

**Tipo:** Security Review  
**Nível de esforço:** médio  
**Modelo sugerido:** sonnet (análise aprofundada de segurança)  

---

## Objetivo e Responsabilidades

Esta Skill fornece um processo sistemático para identificar, avaliar e corrigir vulnerabilidades de segurança em aplicações Electron, com foco no GzLs Builder.

**Responsabilidades:**
- Auditar configurações seguras do Electron (contextIsolation, sandbox, webSecurity, preload)
- Identificar e corrigir vulnerabilidades XSS e injeção de código
- Validar IPC channels e preload APIs
- Avaliar dependências para vulnerabilidades conhecidas
- Aplicar princípios de menor privilégio e defesa em profundidade
- Gerar relatórios de segurança com evidências

---

## Regras Obrigatórias de Segurança

### Configuração Electron (webPreferences)

**OBRIGATÓRIO:**
- `contextIsolation: true` — separa contexto web do processo principal
- `sandbox: true` — isola o renderer
- `webSecurity: true` — bloqueia conteúdo misto e ataque de homem no meio
- `nodeIntegration: false` — impede acesso direto a Node.js

**PROIBIDO:**
- `allowRunningInsecureContent: true`
- `webviewTag: true`
- `experimentalFeatures: true` (a menos estritamente necessário)

### Preload Script

**OBRIGATÓRIO:**
- Usar `contextBridge.exposeInMainWorld()` para APIs
- Não expor `ipcRenderer` diretamente
- Não expor `require`, `process`, filesystem, shell
- Validar todos os argumentos antes de processar

### IPC Channels

**OBRIGATÓRIO:**
- Lista explícita de canais permitidos
- Validação de tipo, formato e tamanho de argumentos
- Validação de origem/remetente
- Tratamento seguro de erros (sem stack traces)

---

## Processo de Auditoria

### 1. Inventário Inicial
- [ ] Identificar todos os arquivos de entrada (main.js, renderer, preload)
- [ ] Mapear APIs Electron usadas (shell, dialog, ipcRenderer, fs, etc.)
- [ ] Identificar dependências de desenvolvimento e produção

### 2. Análise de Configurações
- [ ] Verificar `webPreferences` em todos os BrowserWindow
- [ ] Verificar presença e conteúdo do preload script
- [ ] Validar CSP (Content Security Policy) existente

### 3. Análise de Código
- [ ] Buscar uso de `innerHTML` com dados não confiáveis
- [ ] Buscar uso de `eval()`, `new Function()`, `setTimeout(string)`
- [ ] Buscar referências a `process`, `require`, `ipcRenderer` no renderer
- [ ] Buscar endpoints externos e validação de URLs

### 4. Validação de Dependências
- [ ] Executar `npm audit` e analisar vulnérabilités
- [ ] Verificar versões de Electron e compatibilidade sandbox
- [ ] Verificar dependências desnecessárias

### 5. Testes de Segurança
- [ ] Testar sandbox ativo
- [ ] Testar contextIsolation ativo
- [ ] Testar CSP aplicada
- [ ] Testar navegação externa controlada

---

## Modelagem de Ameaças

| Ameaça | Probabilidade | Impacto | Mitigation |
|--------|---------------|---------|------------|
| XSS via innerHTML | Alta | Crítico | Usar DOM APIs + textContent |
| Prototype Pollution | Média | Alto | Validar entrada de objeto |
| Deserialization | Média | Alto | JSON.parse() com try/catch |
| SSRF via navegação | Baixa | Médio | Whitelist de hosts + protocolo |
| Node.js integration | Baixa | Crítico | nodeIntegration: false |
| Context bypass | Baixa | Crítico | contextIsolation: true |

---

## Checklist de Segurança Electron

```
[ ] webPreferences.configurado corretamente
[ ] contextIsolation: true
[ ] sandbox: true
[ ] webSecurity: true
[ ] nodeIntegration: false
[ ] preload script presente e funcional
[ ] contextBridge usado (não ipcRenderer diretamente)
[ ] Nenhuma referência a process no renderer
[ ] CSP aplicado no index.html
[ ] Nenhum innerHTML com dados dinâmicos
[ ] Navegação externa controlada por whitelist
[ ] validação de entrada em todos os endpoints
[ ] npm audit sem vulnérabilitades críticas
[ ] Build testado e funcionando
```

---

## Segurança de JavaScript e Node.js

### XSS Prevention
- Usar `textContent` em vez de `innerHTML`
- Escape HTML em dados introduzidos pelo usuário
- Não usar `eval()`, `Function()`, `setTimeout(string)`

### Input Validation
- Validar tipos de dados
- Validar formatos (regex para hex, emails, etc.)
- Limitar tamanhos máximos
- Whitelist de valores permitidos

### File System Access
- Sempre usar `nodeIntegration: false`
- Se necessário usar IPC com validação rígida
- Validar caminhos contra traversal (`../`, `..\\`)

---

## Segurança de Preload, IPC e ContextBridge

### Preload Best Practices
```javascript
// ✅ BOM
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  doThing: (arg) => ipcRenderer.invoke('do-thing', validate(arg))
});

// ❌ RUIM
contextBridge.exposeInMainWorld('electronAPI', {
  ipcRenderer: ipcRenderer,  // NUNCA expor ipcRenderer diretamente
  require: require           // NUNCA expor require
});
```

### IPC Validation Pattern
```javascript
ipcMain.handle('channel-name', async (event, ...args) => {
  // Validar canal e remetente
  if (event.sender.isPreloaded()) {
    // Validar argumentos
    const [arg1, arg2] = args;
    if (typeof arg1 !== 'string' || arg1.length > 100) {
      throw new Error('Invalid argument');
    }
    // Processar...
  }
  throw new Error('Unauthorized');
});
```

---

## Prevenção de XSS e Injeções

### innerHTML Seguro
```javascript
// ❌ RUIM
element.innerHTML = '<div>' + userInput + '</div>';

// ✅ BOM
const div = document.createElement('div');
div.textContent = userInput;
element.appendChild(div);
```

### Validação de Cores
```javascript
function isValidHexColor(color) {
  return typeof color === 'string' && 
         /^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/.test(color);
}
```

---

## Validação e Sanitização de Dados

### Padrão de Validação
```javascript
// Validação de entrada
function validateCharacter(char) {
  const validRoles = ['protagonist', 'npc', 'antagonist', 'party'];
  
  return {
    name: typeof char.name === 'string' && char.name.length <= 50
      ? escapeHtml(char.name.substring(0, 50))
      : 'NPC',
    role: validRoles.includes(char.role) ? char.role : 'npc',
    color: isValidHexColor(char.color) ? char.color : '#00aaff'
  };
}
```

---

## Segurança de Dependências

### npm audit
- Executar regularmente
- Não usar `--force` em `npm audit fix`
- Atualizar com base em impacto
- Usar `package-lock.json` para reprodutibilidade

### Verificação de Versões
```bash
# Ver vulnerabilidades
npm audit

# Ver versões instaladas
npm ls

# Ver atualizações disponíveis (sem forçar)
npm outdated
```

---

## Testes de Segurança

### Testes Recomendados
1. **Unitários:** Testar validação de entrada e sanitização
2. **Integração:** Testar IPC channels com argumentos inválidos
3. **E2E:** Testar navegação entre abas com dados maliciosos

### Comandos
```bash
# Testes unitários
npm test

# Build
npm run build

# Audit
npm audit --json
```

---

## Análise de Falsos Positivos

### Casos Comuns
1. **electron-negligence:** Pode detectar `sandbox: true` mas o projeto não usa APIs proibidas
2. **secure-browser-window:** Pode reclamar de `webSecurity: false` quando está usando CDN

### Prioridade de Correções
1. Críticas (exploit executável) — corrigir imediatamente
2. Altas (impacto significativo) — corrigir no próximo sprint
3. Médias (boas práticas) — corrigir conforme prioridade
4. Baixas (informativo) — monitorar

---

## Critérios para Aprovação e Reprovação

### APROVADO quando:
- [ ] Todos os critérios do checklist são atendidos
- [ ] npx electronegativity passa sem erros críticos
- [ ] npm audit sem vulnérabilitades críticas ou altas
- [ ] Testes de segurança passam
- [ ] Build produz sem warnings de segurança

### REPROVADO quando:
- [ ] `contextIsolation` ou `sandbox` estão desativados
- [ ] Preload expõe APIs privilegiadas inadequadamente
- [ ] XSS detectado em código produtivo
- [ ] Vulnérabilitades críticas em dependências
- [ ] IPC permite operações sem validação

---

## Referências Oficiais

- [Electron Security Checklist](https://www.electronjs.org/docs/latest/tutorial/security)
- [Electron Context Isolation](https://www.electronjs.org/docs/latest/tutorial/context-isolation)
- [Electron Sandbox](https://www.electronjs.org/docs/latest/tutorial/sandbox)
- [Electron Preload Scripts](https://www.electronjs.org/docs/latest/tutorial/preload-context)
- [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)

---

## Como Usar Esta Skill

Esta Skill é invocada automaticamente quando:
- O projeto menciona "segurança Electron"
- O projeto menciona "XSS"
- O projeto menciona "hardening"
- O projeto menciona "vulnerabilidade"

Para invocação manualmente:
```
/skill gzls-electron-security
```

O agente irá:
1. Analisar a configuração atual do Electron
2. Identificar vulnerabilidades conhecidas
3. Recomendar correções específicas
4. Gerar plano de implementação com prioridades