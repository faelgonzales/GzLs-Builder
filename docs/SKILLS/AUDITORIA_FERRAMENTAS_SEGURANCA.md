# Auditoria de Ferramentas de Segurança — GzLs Builder

**Data:** 2026-12-11  
**Status:** Análise concluída, decisões propostas

---

## Ferramentas Existentes no Projeto

### Inventário Atual

| Ferramenta | Versão | Tipo | Uso |
|------------|--------|------|-----|
| **Node.js** | v26.14.0 | Runtime | Desenvolvimento e build |
| **npm** | 12.2.3 | Gerenciador de pacotes | Instalação de dependências |
| **Electron** | 28.3.3 | Framework Desktop | Aplicação principal |
| **electron-builder** | 26.18.0 | Build tool | Empacotamento Windows |
| **electron-updater** | 6.8.11 | Atualização automática | Atualizações do app |
| **Jest** | 30.5.2 | Framework de testes | Testes unitários |
| **ESLint** | 10.16.0 | Linter | Análise estática de JavaScript |
| **Puppeteer** | 22.15.0 | Testes E2E | Testes de integração |
| **serve** | 14.2.8 | Servidor HTTP | Preview local |

---

## Ferramentas de Segurança Avaliadas

### 1. npm audit

**O que detecta:**
- Vulnerabilidades conhecidas em dependências (CVE)
- Níveis de severidade (low, moderate, high, critical)
- Informações de patch disponível

**O que não detecta:**
- Vulnerabilidades lógicas no código
- Problemas de configuração
- XSS e injeções
- Problemas de segurança do Electron específicos

**Compatibilidade:** ✅ Totalmente compatível - já integrado ao ecossistema npm

**Requisitos de instalação:** Nenhum (já incluído no npm)

**Custo/limitações:** 
- Genera muitos falsos positivos
- Não detecta vulnerabilidades zero-day
- Requer análise manual dos resultados

**Integração GitHub Actions:** ✅ `actions/setup-node` + `npm audit`

**Vale a pena adotar:** ✅ **SIM** — Ferramenta obrigatória, deve ser executada em CI

**Status:** ADOTADA (já configurada no workflow `security.yml`)

---

### 2. Electronegativity

**O que detecta:**
- Configurações inseguras de Electron (webPreferences)
- Uso de APIs perigosas (webviewTag, nodeIntegration)
- Falta de preload scripts
- Problemas de CSP

**O que não detecta:**
- Vulnerabilidades em dependências
- Problemas de lógica de negócio
- XSS em código renderizado
- Ataques de phishing em links externos

**Compatibilidade:** ✅ Alta - foca em Electron

**Requisitos de instalação:**
```bash
npm install --save-dev electronegativity
```

**Custo/limitações:**
- Requer Node.js 14+
- Pode detectar padrões válidos como falsos positivos
- Foco exclusivo em Electron (não cobertura total)

**Integração GitHub Actions:** ✅ Sim, como etapa adicional

**Vale a pena adotar:** ✅ **SIM** — Verifica especificamente as regras que implementamos

**Status:** RECOMENDADO PARA ADOTAR

**Referência:** https://github.com/Polytone/electronegativity

---

### 3. GitHub CodeQL

**O que detecta:**
- XSS, SQL injection, command injection
- Uso de APIs perigosas
- Problemas de memory safety
- Hardcoded secrets (em alguns casos)
- Problemas de segurança de JavaScript

**O que não detecta:**
- Configurações específicas do Electron
- Vulnerabilidades em dependências externas
- Problemas de CSP mal configurados
- Falhas de design de segurança

**Compatibilidade:** ✅ Alta - suporta JavaScript/TypeScript

**Requisitos de instalação:**
- GitHub Actions nativo
- Configuração em `.github/codeql/codeql.yml` (opcional)

**Custo/limitações:**
- Gratuito para repositórios públicos
- Pode gerar falsos positivos complexos
- Requer tempo para análise (alguns minutos)
- Não detecta problemas de runtime Electron

**Integração GitHub Actions:** ✅ Nativo via `github/codeql-action`

**Vale a penas adotar:** ✅ **SIM** — Ferramenta oficial da GitHub

**Status:** ADOTADA (já configurada no workflow `security.yml`)

---

### 4. Semgrep

**O que detecta:**
- Padrões de segurança personalizados
- Vulnerabilidades conhecidas
- Código duplicado e caótico
- Violções de estilo e boas práticas

**O que não detecta:**
- Configurações específicas do Electron
- Problemas de build e empacotamento
- Dependências com vulnerabilidades CVE

**Compatibilidade:** ✅ Alta - suporta JavaScript/TypeScript

**Requisitos de instalação:**
```bash
pip install semgrep
# ou via GitHub Action
```

**Custo/limitações:**
- Gratuito para uso pessoal/Open Source
- Regras podem precisar de manutenção
- Pode ser lento em grandes codebases

**Integração GitHub Actions:** ✅ Via `returntocorp/semgrep`

**Vale a penas adotar:** ✅ **SIM** — Excelente para regras personalizadas

**Status:** ADOTADA (já configurada no workflow `security.yml`)

---

## Análise de Código QR

**Status:** NÃO HABILITADO no repositório atual

GitHub não permite verificar a habilitação do CodeQL via API pública. Para habilitar:

1. Acesse: `https://github.com/faelgonzales/GzLs-Builder/settings/security-and-analysis`
2. Ative:
   - ✅ "Code scanning code analysis"
   - ✅ "Dependabot security updates"

**Recomendação:** Ativar para habilitar o scanner automático.

---

## Ferramentas Rejeitadas

| Ferramenta | Justificativa |
|------------|---------------|
| OWASP ZAP | Overkill para um app desktop Electron; foco em web apps |
| Bandit | Python-specific, não aplicável ao projeto |
| Snyk | Requer conta paga para recursos completos; npm audit é gratuito |
| sonarqube | Complexidade excessiva para o escopo atual |

---

## Decisões Architectureais

### Ferramentas Aprovadas

| Ferramenta | Configuração | Frequência |
|------------|--------------|------------|
| npm audit | `--audit-level=moderate` | A cada push/PR |
| CodeQL | security-and-quality queries | A cada push/PR |
| Semgrep | security-audit + javascript | A cada push/PR |
| ESLint | 10.16.0 (já instalado) | A cada push/PR |

### Integração com o Fluxo

```
PR criado → 
  npm audit (vuln dependências) →
  ESLint (code quality/security) →
  CodeQL (análise estática) →
  Semgrep (regras personalizadas) →
  npm test (testes unitários) →
  npm run build (build de produção)
```

---

## Como Executar Localmente

### Verificar dependências
```bash
# Auditoria de dependências
npm audit

# Ver vulnerabilidades específicas
npm audit --json | jq '.vulnerabilities | to_entries[] | select(.value.severity >= "high")'
```

### Executar CodeQL localmente
```bash
# Instalar CodeQL CLI
codeql database create ./codeql-db --language=javascript --command="npm install"

# Executar análise
codeql database analyze ./codeql-db javascript-security-extended.qls
```

### Executar Semgrep localmente
```bash
# Instalar
pip install semgrep

# Executar escaneamento
semgrep --config=p/security-audit --config=p/javascript .
```

### Executar Electronegativity localmente
```bash
# Instalar
npm install --save-dev electronegativity

# Executar
npx electronegativity .
```

---

## Limitações Conhecidas

1. **Electron Security:** CodeQL e Semgrep não detectam problemas específicos de `webPreferences` do Electron. Electronegativity é necessário para isso.

2. **CSP:** Não há ferramenta automática para validar CSP dinamicamente. Requer testes manuais e revisão de código.

3. **Sandbox:** A funcionalidade do sandbox do Electron pode variar por versão e plataforma. Requer testes em múltiplos sistemas operacionais.

4. **Dependências transitivas:** `npm audit` pode não detectar todas as vulnerabilidades em dependências profundas da árvore.

---

## Próximos Passos

1. **ETAPA:** Habilitar CodeQL no repositório GitHub
2. **ETAPA:** Instalar e configurar Electronegativity como dependência dev
3. **ETAPA:** Criar script de CI local para desenvolvimento
4. **ETAPA:** Documentar como interpretar resultados de cada ferramenta
5. **ETAPA:** Treinar equipe na leitura de relatórios de segurança