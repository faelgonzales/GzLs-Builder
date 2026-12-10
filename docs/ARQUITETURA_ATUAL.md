# Arquitetura atual observada

## Status

Documento de reconhecimento inicial, não diagrama definitivo. Baseado em inspeção estática dos arquivos do branch `master` em 2026-12-09.

## Aplicação desktop

O manifesto declara Electron como plataforma desktop e aponta `main.js` da raiz como entrada. O pacote de build inclui `index.html`, `app.js`, `main.js`, recursos de `build/` e `node_modules/`.

## Camada de interface

- `index.html`: interface HTML com abas Gerador, Construtor e Editor.
- `app.js`: lógica principal encontrada na raiz; inclui construção de dados, processamento de JSON, persistência no navegador, renderização e edição.
- `renderer.js`: contém outra implementação de geração de prompts e notificações. Sua relação com a aplicação empacotada precisa ser rastreada.
- `src/index.html`, `src/renderer.js`: segunda estrutura de interface/renderer.

## Processo principal

- `main.js` na raiz é declarado como entrypoint pelo `package.json`.
- `src/main.js` contém configuração alternativa de janela e handlers IPC, mas apresenta uso incorreto de `window` no processo principal.
- Não presumir que a implementação em `src/` esteja ativa sem rastrear imports, scripts e configuração de build.

## Dados e persistência

- Há persistência em `localStorage` na lógica da raiz.
- Há proposta/implementação parcial de persistência em arquivos JSON no processo principal de `src/main.js`.
- Ainda não existe um contrato canônico versionado de projeto identificado nesta inspeção.

## Integrações

- O código inspecionado constrói prompts e processa respostas JSON.
- Nenhuma integração operacional com provedor de IA foi confirmada.
- Nenhuma toolchain SNES ou runtime de jogo foi confirmada.

## Fluxo observado simplificado

```mermaid
flowchart TD
  UI[HTML: Gerador / Construtor / Editor] --> APP[app.js]
  APP --> JSON[JSON de narrativa, personagens e mecânicas]
  APP --> PREVIEW[Preview de dados em HTML]
  APP --> LS[localStorage]
  RENDERER[renderer.js alternativo] --> PROMPTS[Prompts para copiar]
  MAIN[main.js da raiz] --> ELECTRON[Electron]
  SRC[src/ implementação alternativa] -. relação pendente .-> MAIN
```

## Questões em aberto

1. Qual renderer é carregado em produção e em desenvolvimento?
2. Por que há duas estruturas e qual delas é fonte de verdade?
3. Os testes importam módulos reais da aplicação?
4. Quais recursos do README já estão implementados e quais são apenas planejados?
5. Qual é o contrato de persistência esperado?
6. Qual a configuração de segurança do entrypoint efetivo?
