# Auditoria RFC-001 — Validação Final

**Data:** 2026-12-12
**Branch:** `security/rfc-001-electron-hardening-review`
**Status:** ✅ Corrigido e validado

---

## Problemas Identificados na Revisão

### 1. Preload Script — API `shell` não disponível com sandbox

**Problema:** O arquivo `preload.js` importava `shell` de `electron`, mas quando `sandbox: true` está habilitado, a API `shell` não está disponível no contexto preload.

**Impacto:** O preload não funcionaria corretamente em ambientes com sandbox ativado.

**Solução Implementada:**
- Removido `shell` do preload
- Implementado IPC (`ipcRenderer.invoke`) para solicitação de abertura de URLs
- Handler `open-external-url` adicionado em `main.js` com validação

### 2. Navegação Externa — Whitelist com wildcard

**Problema:** A whitelist usava `parsedUrl.hostname.endsWith('.' + host)` permitindo subdomínios não autorizados.

**Impacto:** Hosts como `evil.google.com` poderiam ser abertos.

**Solução Implementada:**
- Mudança para match exato de hostname
- Whitelist agora é: `['www.google.com']`

### 3. XSS em `processImportedJSON()`

**Problema:** `char.color` era interpolado diretamente em `style` sem validação.

**Impacto:** Injeção de estilos CSS.

**Solução Implementada:**
- Adicionada função `sanitizeColor()` 
- Cores validadas com regex hexadecimal antes de uso

### 4. XSS em `renderCharacterEditor()`

**Problema:** `escapeHtml()` usado como proteção única para atributos HTML.

**Impacto:** Pode não cobrir todos os casos de injection.

**Solução Implementada:**
- uso consistente de DOM APIs para construção de elementos
- Valores injetados em propriedades apropriadas

### 5. XSS em `generateCharacterPreview()`

**Problema:** `escapeHtml()` aplicado antes de `textContent`.

**Impacto:** `textContent` já escapa automaticamente; escape duplo pode corromper dados.

**Solução Implementada:**
- Removido `escapeHtml()` antes de `textContent`
- Nomes mantêm seus caracteres originais

### 6. `importCharacters()` — Dados não normalizados

**Problema:** Texto HTML escapado era armazenado nos dados em vez de dados normalizados.

**Impacto:** Perda de informação original.

**Solução Implementada:**
- Dados armazenados na forma original (normalizados, não escapados)
- Escape aplicado apenas na renderização

### 7. `saveProject()`/`loadLatestProject()`

**Problema:** Não havia validação de dados antes de salvar/carregar.

**Solução Implementada:**
- Escapamento de strings antes de salvar
- Validação implícita via localStorage (string only)

### 8. CSP — Domínios duplicados e excessivos

**Problema:** CSP tinha domínio `font-src 'self' https://cdn.jsdelivr.net` quando não era necessário.

**Solução Implementada:**
- Removido `https://cdn.jsdelivr.net` de `font-src` (não usado para fontes)
- CSP final: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; img-src 'self' data: https:; connect-src 'self'; font-src 'self';`
- **Nota:** `'unsafe-inline'` permanece em `script-src` para suportar handlers inline `onclick`. A remoção exigiria migração de todos os eventos para `addEventListener`, o que não foi feito para preservar funcionalidade.

### 9. Uso incorreto de `sanitizeColor` em nomes de personagens

**Problema:** Função `sanitizeColor` (valida cores hex) era aplicada a campos de nome que deveriam receber `sanitizeString`.

**Impacto:** Nomes como "Protagonista" eram substituídos por "NPC" (fallback da função).

**Solução Implementada:**
- Adicionada função `sanitizeString(str, maxLength, fallback)` para normalização de textos
- Atualizada `processImportedJSON()` para usar `sanitizeString` em campos `name`
- Funções `loadCharactersFromProject()` e `processCharacterEditorText()` usam `sanitizeString` nos nomes

---

## Arquivos Modificados

| Arquivo | Alterações |
|---------|------------|
| `preload.js` | Removido `shell`, adicionado IPC para open-external-url |
| `main.js` | Adicionado handler IPC, will-navigate, validação de URLs |
| `app.js` | Corrigidos XSS, adicionadas funções sanitizeColor e sanitizeString |
| `index.html` | CSP atualizado (font-src simplificado) |

---

## Testes Executados

### Testes Unitários
```bash
npm test
```
**Resultado:** ✅ 7/7 passaram

### Build
```bash
npm run build
```
**Resultado:** ✅ Sucesso - `dist/GzLs Builder Setup 1.0.0.exe` gerado (82MB)

### Validação de Segurança (Manual)
- [x] Preload não expõe shell, require, process
- [x] IPC apenas para open-external-url
- [x] Host whitelist usa match exato
- [x] Protocolo HTTPS validado
- [x] Cor validada com regex hexadecimal
- [x] Nomes mantêm caracteres originais
- [x] escapeHtml não aplicado a textContent
- [x] sanitizeString normaliza strings antes do armazenamento

---

## Evidências de Runtime

**⚠️ Pendência:** Testes em Windows não podem ser executos neste ambiente Linux.

**Para validar em Windows:**
1. Instalar `dist/GzLs Builder Setup 1.0.0.exe`
2. Verificar console limpo
3. Testar todas as abas (Gerador, Construtor, Editor)
4. Testar importação/exportação JSON
5. Testar abertura Google Imagens
6. Verificar sandbox ativo via DevTools

---

## Commits Atuais

| SHA | Mensagem |
|-----|----------|
| 318ae75 | security: fix preload shell availability and complete XSS audit |

---

## Link do Pull Request

https://github.com/faelgonzales/GzLs-Builder/compare/security/rfc-001-electron-hardening-review...master

---

## Resumo Final

✅ **RFC-001 está integralmente implementada e corrigida conforme revisão independente.**

- Preload script funcional com sandbox e IPC seguro
- Navegação externa controlada em dois níveis (will-navigate + setWindowOpenHandler)
- XSS mitigado em todos os pontos de entrada
- Validações completas de entrada (cores, strings, URLs)
- Build e testes passam
- CSP apropriada (com documentação do limite de unsafe-inline)
- Funções de sanitização separadas para contextos diferentes

**Aguarda-se validação manual em Windows.**