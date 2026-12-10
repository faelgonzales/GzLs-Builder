# Auditoria técnica inicial — GzLs Builder

- Data: 2026-12-09
- Branch: `docs/auditoria-e-skills-iniciais`
- Escopo: inspeção estática dos arquivos disponíveis no repositório.
- Status: preliminar; não equivale a execução funcional ou auditoria de segurança completa.

## 1. Objetivo do produto

O GzLs Builder pretende ser uma plataforma para conceber, construir, editar, testar e exportar jogos 2D originais para Super Nintendo, com geração assistida por IA. O fluxo desejado é: ideia e referências → documento de design → personagens, diálogos, mapas e assets → edição → preview jogável → compilação de ROM `.sfc` → validação em emulador.

O produto também poderá futuramente auxiliar na criação de projetos para outras engines. Essa capacidade não deve ser confundida com a primeira entrega SNES.

## 2. Evidências observadas

Arquivos inspecionados nesta revisão: `README.md`, `package.json`, `index.html`, `app.js`, `main.js`, `renderer.js`, `src/main.js`, `src/renderer.js`, `src/index.html`, `QUICKSTART.md`, `vite.config.js` e arquivos de testes disponíveis na árvore do repositório.

### 2.1 Estrutura duplicada

Há implementações na raiz e sob `src/`. O `package.json` declara `main.js` na raiz como entrada do Electron e o empacotamento inclui os arquivos da raiz. A existência de código alternativo em `src/` exige determinar se é legado, experimento ou caminho ainda utilizado antes de removê-lo ou consolidá-lo.

### 2.2 Geração de conteúdo

O código contém construtores de estruturas e prompts para narrativa, personagens e mecânicas. A geração observada é baseada em modelos/valores predefinidos e na preparação de prompts para uso externo. Não foi identificada, nos arquivos inspecionados, uma chamada funcional a provedor de IA que complete o fluxo de geração dentro do aplicativo.

### 2.3 Preview e edição

O preview atual representa dados estruturados em elementos de interface. O editor permite operações básicas sobre personagens e dados. Não foi demonstrado um runtime de jogo interativo com ciclo de jogo, entrada, colisão, cenas e execução de fases.

### 2.4 ROM e toolchain

Não foi identificada integração comprovada com compilador/assembler SNES, runtime de jogo para hardware SNES, geração de imagem ROM `.sfc`, configuração de mapper, cálculo de checksum ou teste automatizado em emulador. A existência de protótipos ou menções no README não prova esses recursos.

### 2.5 Persistência e Electron

A implementação da raiz utiliza armazenamento no navegador em partes do fluxo. Há também código em `src/main.js` para armazenamento em arquivos e IPC, mas esse arquivo apresenta uma configuração de preload/IPC que precisa ser revista: o processo principal não deve atribuir APIs diretamente a `window`, e handlers `ipcMain.handle` não devem ser invocados como se fossem funções de renderer.

A configuração de segurança observada em `src/main.js` desativa proteções relevantes (`contextIsolation: false`, `webSecurity: false`, `allowRunningInsecureContent: true`) e habilita uma opção remota antiga. A configuração efetivamente usada pela entrada da raiz ainda deve ser confirmada separadamente em execução.

### 2.6 Testes e dependências

O manifesto declara Electron, Jest, Puppeteer, ESLint, electron-builder e serve. A presença de uma dependência não comprova que ela esteja integrada ao fluxo. Os testes precisam ser avaliados quanto à execução real contra módulos de produção, cobertura e confiabilidade.

## 3. Riscos e prioridades

| Prioridade | Risco | Próxima verificação |
|---|---|---|
| Crítica | Não há prova de compilação de ROM SNES | Inventariar toolchains e executar prova técnica mínima |
| Crítica | Configuração Electron insegura em código inspecionado | Confirmar entrypoint e desenhar migração segura |
| Alta | Código duplicado/ambíguo entre raiz e src | Mapear referências, scripts e arquivos efetivamente carregados |
| Alta | Prompts e templates podem ser confundidos com geração por IA | Identificar contratos e definir integração real |
| Alta | Preview não equivale a jogo executável | Definir runtime e critério de preview jogável |
| Alta | Testes podem não cobrir módulos de produção | Executar suíte e mapear cobertura |
| Média | Persistência distribuída entre localStorage e IPC proposto | Definir modelo único de projeto e migração |

## 4. Limitações desta auditoria

- Não foi executado o aplicativo nem o instalador.
- Não foram executados `npm test`, build Electron ou testes E2E.
- Não foram inspecionados todos os arquivos em profundidade; a árvore completa deve ser inventariada.
- Não foi verificado o comportamento em Windows, Linux ou macOS.
- Não foi validada a existência de uma ROM produzida pelo projeto.
- A inspeção é um retrato do branch-base no momento desta revisão e deve ser atualizada após novos commits.

## 5. Plano de auditoria complementar

1. Inventariar todos os arquivos e classificar código ativo, legado, testes, assets e documentação.
2. Ler integralmente README, QUICKSTART, documentação e scripts.
3. Executar instalação limpa, testes, lint, preview e build em ambiente controlado.
4. Rastrear o entrypoint Electron, preload, IPC e superfícies de entrada de dados.
5. Mapear cada botão da interface ao comportamento real.
6. Identificar dependências externas, endpoints, chaves e integração com IA.
7. Criar uma matriz requisito × implementação × teste × status.
8. Registrar decisões arquiteturais antes de propor refatorações.

## 6. Critério para encerrar a auditoria

A auditoria será considerada concluída somente quando houver evidência reproduzível para os comandos de execução/teste/build, inventário de funcionalidades, mapa de arquitetura atual, riscos priorizados e uma lista explícita do que pode ser preservado. Nenhuma conclusão deste documento autoriza, por si só, alteração de arquitetura ou remoção de código.
