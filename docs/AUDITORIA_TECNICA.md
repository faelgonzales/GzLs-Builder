# Auditoria técnica — GzLs Builder

- Data da revisão: 2026-12-09
- Branch de documentação: `docs/auditoria-e-skills-iniciais`
- Branch de código analisada: `master`
- Commit analisado: `757c1faefd83bb79367892c0d286d4d648a87944`
- Método: inspeção estática do repositório e configuração do GitHub.
- Status: auditoria estática aprofundada; execução local ainda pendente.

## 1. Objetivo do produto

O GzLs Builder pretende ser uma plataforma para conceber, construir, editar, testar e exportar jogos 2D originais para Super Nintendo, com geração assistida por IA. O fluxo desejado é: ideia e referências → documento de design → personagens, diálogos, mapas e assets → edição → preview jogável → compilação de ROM `.sfc` → validação em emulador.

A expansão para outras engines é uma etapa futura e não deve comprometer a prova técnica inicial para SNES.

## 2. Caminho de execução confirmado

### 2.1 Aplicação desktop ativa

Evidências:
- `package.json` declara `"main": "main.js"`.
- `main.js` da raiz cria a janela Electron e carrega `index.html` da raiz.
- `index.html` da raiz carrega `app.js`.
- O pacote electron-builder inclui `index.html`, `app.js`, `main.js`, `build/**/*` e `node_modules/**/*`.

Portanto, o fluxo desktop atualmente declarado é:

`package.json → main.js → index.html → app.js`

O `renderer.js` da raiz e a implementação em `src/` não fazem parte desse caminho declarado pelo entrypoint e pelos arquivos incluídos no pacote.

### 2.2 Código duplicado/alternativo

- `renderer.js` da raiz contém geradores de prompts para copiar e usar externamente.
- `src/index.html` carrega `src/renderer.js`, mas o `package.json` não aponta para `src/main.js`.
- `src/main.js` contém armazenamento em arquivos e IPC, mas não está identificado como entrypoint ativo.
- `vite.config.js` aponta `root: 'src/frontend'`, diretório que não aparece na árvore versionada examinada.
- O Vite, React, `@vitejs/plugin-react` e MUI não constam nas dependências do `package.json`; não há script npm que invoque Vite.

**Conclusão:** há pelo menos dois caminhos de implementação que não estão integrados. Não remover nem consolidar arquivos antes de mapear histórico, imports e intenção de produto.

## 3. Funcionalidades realmente observadas

### 3.1 Geração de conteúdo

O `app.js` ativo contém a classe `PromptBuilder`, que produz estruturas JSON fixas/predefinidas para narrativa, personagens e mecânicas. `processBuilderInput()` preenche os campos com esses modelos quando estão vazios.

Não foi encontrada integração operacional com API de IA, provedor de modelos, serviço backend ou chamada de rede para gerar conteúdo. O `renderer.js` alternativo cria objetos de prompt para o usuário copiar; isso também não equivale a uma chamada à IA.

**Status:** geração local por templates e processamento/importação de JSON existem; geração assistida por IA dentro do aplicativo não foi comprovada.

### 3.2 Preview e gameplay

O `renderGamePrototype()` monta HTML com narrativa, lista de personagens e resumo de mecânicas. O preview de personagem usa círculos coloridos com iniciais/nome, não sprites SNES convertidos para tiles e paletas. `generateGamePreview()` apenas chama novamente `renderGamePrototype()`.

Não foi identificado runtime jogável, loop de jogo, sistema de input de jogo, mapa executável, física, colisão, cenas ou lógica de gameplay em execução.

**Status:** preview informativo de dados e representação visual simples; não é preview jogável.

### 3.3 ROM e toolchain SNES

Na árvore versionada examinada não foram encontrados fonte SNES, assembler/compiler integrado, scripts de build de ROM, configuração de mapper, pipeline de conversão de assets, geração de ROM `.sfc`/`.smc` ou testes em emulador.

**Status:** compilação e validação de ROM não implementadas/comprovadas no estado analisado. É o principal risco técnico do produto.

### 3.4 Persistência

O fluxo ativo de `app.js` salva projeto no `localStorage` do navegador (`gzls-project-latest` e chaves por timestamp). Isso não é uma biblioteca de projetos em arquivos nem sincronização entre dispositivos.

O `src/main.js` contém handlers para arquivos JSON, mas esse caminho não é carregado pelo entrypoint da raiz e sua API de renderer está incorreta (detalhes na seção Electron).

## 4. Problemas técnicos confirmados

### 4.1 Segurança Electron — prioridade crítica

No `main.js` ativo, as preferências incluem:
- `contextIsolation: false`
- `webSecurity: false`
- `allowRunningInsecureContent: true`
- `experimentalFeatures: true`

Mesmo com `nodeIntegration: false`, desativar isolamento e segurança web amplia a superfície de ataque. A aplicação também carrega Bootstrap e ícones por CDN no HTML, criando dependência de conteúdo externo.

No `src/main.js` alternativo:
- tenta atribuir `window.electronAPI` no processo principal, onde `window` não é a ponte apropriada para o renderer;
- invoca `ipcMain.handle` dentro de funções apresentadas como API do renderer, embora `ipcMain.handle` registre handlers no processo principal;
- configura `enableRemoteModule: true` e as mesmas opções inseguras.

**Recomendação:** elaborar RFC de segurança Electron antes de qualquer migração: `contextIsolation: true`, `webSecurity: true`, sandbox habilitado, preload explícito com `contextBridge`, IPC mínimo e validação de remetente, argumentos e caminhos.

### 4.2 Testes não validam a aplicação ativa

- `jest.config.js` limita a execução a `test/app.test.js`.
- `test/app.test.js` define mocks e implementações próprias de `searchReference` e `PromptBuilder`; não importa `app.js` nem testa o código de produção.
- `test/integration.test.js` não corresponde ao padrão configurado no Jest e não é incluído nessa suíte.
- O teste de integração espera um servidor em `http://localhost:3000`, mas não há configuração observada para iniciar esse servidor como parte do teste.
- A suíte configurada não demonstra comportamento de runtime SNES, compilação ROM ou integração de IA.

**Status:** existem arquivos de teste, mas a cobertura real do código ativo é insuficiente e os testes E2E não estão conectados ao comando configurado.

### 4.3 Dependências e build

- `package.json` declara Jest e Puppeteer, mas a seção raiz de dependências do `package-lock.json` examinado não os lista.
- `vite.config.js` referencia dependências e diretório que não aparecem no manifesto/árvore versionada.
- `electron-builder` aponta o ícone para `build/icon.ico`, mas não foi encontrado diretório `build/` nem esse arquivo na árvore versionada examinada; `.gitignore` também ignora `build/`.
- O pacote inclui `node_modules/**/*`, o que é desnecessário como regra explícita de empacotamento e merece revisão do padrão do electron-builder.

**Status:** build não foi executado. Há inconsistências estáticas que devem ser corrigidas/confirmadas antes de considerar o empacotamento reproduzível.

### 4.4 GitHub Actions

O workflow está em `github/workflows/build.yml`, mas GitHub Actions reconhece workflows versionados em `.github/workflows/`. Além disso, o YAML configura gatilhos para branches `main` e `develop`, enquanto a branch padrão do repositório é `master` e o PR #1 tem base `master`.

A consulta ao commit do PR retornou zero workflow runs e nenhum status registrado. Isso é consistente com o workflow não estar sendo acionado, mas não substitui a validação da configuração na interface do GitHub.

**Status:** CI não comprovado; o caminho e os gatilhos atuais não cobrem a branch padrão/PR em análise.

### 4.5 Integridade de conteúdo renderizado

Há pontos no `app.js` em que conteúdo dinâmico é concatenado diretamente em `innerHTML`, inclusive notificações e representação de nomes/cores de personagens. Como os dados podem vir de JSON importado, é necessário revisar escaping/sanitização em todos os pontos de renderização, não apenas em alguns campos.

**Status:** risco de injeção no renderer a ser tratado no plano de segurança.

## 5. Matriz de capacidades

| Capacidade | Evidência no estado analisado | Status |
|---|---|---|
| Formulário de conceito | Campos de título, gênero e descrição | Implementado |
| Templates JSON locais | `PromptBuilder` em `app.js` | Implementado de forma básica |
| Integração real com IA | Nenhum adaptador/chamada operacional encontrado | Não comprovado |
| Importação/processamento JSON | Funções no `app.js` | Implementado de forma básica |
| Edição de personagens | Campos e operações simples no renderer | Parcial |
| Preview de dados | Cards HTML de narrativa/personagens/mecânicas | Implementado |
| Preview jogável | Nenhum runtime de jogo identificado | Não implementado |
| Assets SNES reais | Nenhum pipeline identificado | Não comprovado |
| Compilação ROM | Nenhuma toolchain/pipeline identificado | Não implementado |
| Validação em emulador | Nenhuma automação/evidência encontrada | Não comprovado |
| Persistência de projetos | localStorage no fluxo ativo | Parcial/local |
| Build desktop | Configuração electron-builder presente | Não executado |
| Testes da aplicação real | Jest usa mocks locais, não importa app.js | Insuficiente |

## 6. Git e PR de documentação

- PR #1: `docs: adicionar auditoria inicial, arquitetura e skills do projeto`.
- Head: `docs/auditoria-e-skills-iniciais`.
- Base: `master`.
- Estado consultado: aberto, não mesclado, 10 arquivos adicionados.
- No momento da consulta, GitHub retornou `mergeable: true`.
- Nenhum workflow run/status foi encontrado para o commit do PR.
- O PR contém documentação e skills; não altera código de produção.

O PR pode ser integrado como documentação inicial, mas isso não representa aprovação técnica da implementação nem substitui esta auditoria.

## 7. Limitações desta revisão

- A análise foi estática, baseada nos arquivos versionados e nas respostas da API do GitHub.
- Não foram executados `npm install`, `npm ci`, `npm test`, lint, Vite, Electron, build, instalador ou testes em navegador.
- Não foi executado o aplicativo em Windows.
- Não foi compilada nem testada uma ROM.
- Não foram validados todos os comportamentos dos botões manualmente.
- Não foi feita auditoria dinâmica completa nem teste de penetração.

## 8. Próximas ações recomendadas

1. Encerrar a auditoria estática com inventário e rastreabilidade de arquivos ativos/alternativos.
2. Executar instalação limpa e comandos de teste/build em ambiente controlado; registrar falhas sem mascará-las.
3. Criar RFC de segurança Electron e definir a estratégia para consolidar o caminho raiz versus `src/`.
4. Corrigir a CI para o caminho e branches reais, após decisão e validação.
5. Escolher a toolchain SNES por critérios técnicos/licença/manutenção.
6. Criar prova mínima independente: ROM homebrew com controle e movimento, compilada e executada em emulador.
7. Só então definir o contrato canônico de projeto e a integração com IA.

## 9. Critério de conclusão

A auditoria será concluída quando houver:
- comandos de instalação, testes e build executados e registrados;
- mapa definitivo do código ativo;
- matriz requisito × implementação × teste × status;
- RFCs necessárias;
- riscos de segurança priorizados;
- lista explícita de componentes preserváveis;
- prova técnica SNES separada e reproduzível.

Nenhuma conclusão deste documento autoriza, por si só, refatoração ampla ou remoção de código.
