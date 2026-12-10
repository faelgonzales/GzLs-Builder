# Arquitetura atual observada

## Status e referência

Documento baseado em inspeção estática da branch `master`, commit `757c1faefd83bb79367892c0d286d4d648a87944`, em 2026-12-09. Não representa diagrama de execução validado dinamicamente.

## Caminho desktop declarado

O fluxo declarado pelo manifesto e confirmado pela referência de arquivos é:

`package.json (main.js) → main.js → index.html → app.js`

- `main.js` da raiz cria a janela Electron.
- `index.html` da raiz carrega `app.js`.
- `app.js` contém templates JSON, processamento/importação, persistência local e renderização de previews informativos.
- `package.json` inclui no empacotamento os arquivos `index.html`, `app.js`, `main.js`, `build/**/*` e `node_modules/**/*`.

## Implementação alternativa / arquivos sem integração confirmada

- `renderer.js` da raiz contém outro gerador de prompts.
- `src/index.html` carrega `src/renderer.js`.
- `src/main.js` contém handlers IPC e persistência em arquivos, mas não é o entrypoint declarado pelo pacote.
- `vite.config.js` aponta para `src/frontend`, diretório não encontrado na árvore versionada consultada; o manifesto não declara Vite/React nem scripts que o executem.

Não assumir que `src/` ou `renderer.js` façam parte do aplicativo empacotado. Também não remover esses arquivos sem rastrear histórico e dependências.

## Camada de interface ativa

- Gerador: prepara prompts JSON para uso externo; não chama serviço de IA.
- Construtor: cria estruturas locais predefinidas ou processa JSON importado.
- Editor: permite alterações simples de personagens.
- Preview: renderiza cards HTML e representações gráficas simples; não executa gameplay.

## Processo principal e segurança

- `main.js` da raiz é o entrypoint declarado.
- A janela ativa tem `contextIsolation: false`, `webSecurity: false` e `allowRunningInsecureContent: true`.
- `src/main.js` alternativo usa `ipcMain.handle` incorretamente para tentar expor funções ao renderer e atribui `window.electronAPI` no processo principal.
- A estratégia futura deve adotar preload explícito, `contextBridge`, isolamento, sandbox e IPC validado, após RFC.

## Dados e persistência

- O caminho ativo salva os projetos em `localStorage`.
- O armazenamento em arquivos JSON está apenas no caminho alternativo de `src/main.js`, sem integração comprovada com a aplicação ativa.
- Não foi identificado schema canônico versionado de projeto nem mecanismo de migração.

## Testes e automação

- Jest está configurado para executar somente `test/app.test.js`.
- Esse arquivo testa implementações/mocks locais e não importa `app.js`.
- `test/integration.test.js` fica fora do padrão configurado.
- O workflow está em `github/workflows/build.yml`, fora do caminho convencional `.github/workflows/`; seus gatilhos apontam para `main/develop`, não para `master`.
- Nenhum workflow run/status foi encontrado para o commit do PR de documentação.

## Fluxo observado

```mermaid
flowchart TD
  PKG[package.json] --> MAIN[main.js raiz]
  MAIN --> HTML[index.html raiz]
  HTML --> APP[app.js]
  APP --> JSON[Templates / JSON importado]
  APP --> PREVIEW[Cards e resumo visual]
  APP --> LS[localStorage]
  RENDERER[renderer.js alternativo] -. não carregado no index raiz .-> PROMPT[Prompts para copiar]
  SRC[src/ implementação alternativa] -. integração não comprovada .-> VITE[vite.config.js]
  SRC --> IPC[IPC/armazenamento alternativo]
```

## Questões em aberto

1. Executar a aplicação e confirmar comportamento real no Windows.
2. Confirmar dependências e estado do lockfile por instalação limpa.
3. Definir se `src/` será aproveitado, arquivado ou removido após análise histórica.
4. Definir estratégia segura de Electron e persistência.
5. Definir runtime, toolchain e pipeline SNES por prova técnica.
6. Corrigir e executar CI/testes com gatilhos adequados.
