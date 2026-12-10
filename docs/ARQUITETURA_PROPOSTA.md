# Arquitetura proposta — visão-alvo

## Princípios

1. Preservar funcionalidades úteis antes de reescrever.
2. Separar interface, domínio, infraestrutura e toolchain SNES.
3. Usar formatos de dados explícitos, versionados e validados.
4. Tornar builds reproduzíveis e registrar versões das ferramentas.
5. Exigir aprovação do usuário antes de substituir conteúdo criativo.
6. Manter geração por IA desacoplada do runtime e do compilador.
7. Não afirmar que um preview ou JSON é uma ROM executável.
8. Adotar segurança por padrão no Electron.

## Módulos lógicos

### 1. Studio UI
Gerenciamento de projetos, criação guiada, navegação, editores, preview, logs e exportação.

### 2. AI Creation Engine
Orquestração de agentes especializados: direção de jogo, narrativa, personagens, diálogos, gameplay, mundo e revisão de consistência. Cada agente deve receber contexto tipado e produzir saída validável.

### 3. Game Design Data
Modelo canônico do projeto: identidade, referências, documento de design, cenas, mapas, personagens, diálogos, regras, assets e configurações de build. Os schemas devem ser versionados e migráveis.

### 4. Game Creation Engine
Editores e sistemas de criação: personagens, sprites, animações, tilesets, mapas, cenas, diálogos, colisões, eventos e recursos.

### 5. SNES Runtime
Runtime 2D com ciclo principal, entrada do controle, renderização, cenas, colisão e sistemas de jogo compatíveis com as limitações do SNES. Deve depender de uma toolchain comprovada, não de um compilador inventado.

### 6. Preview & Testing
Preview interativo do projeto, validação de dados e assets, testes automatizados e execução da ROM em emuladores compatíveis.

### 7. ROM Build Pipeline
Conversão de assets, compilação/assembly, linkedição, montagem da ROM, cabeçalho/mapper quando aplicável, checksum e relatório de build.

## Fluxo de dados

```mermaid
flowchart TD
  IDEA[Ideia e referências] --> AI[AI Creation Engine]
  AI --> DESIGN[Game Design Data validado]
  DESIGN --> EDIT[Editores e Game Creation Engine]
  EDIT --> ASSETS[Assets e dados de jogo]
  ASSETS --> PREVIEW[Preview jogável]
  ASSETS --> BUILD[ROM Build Pipeline]
  BUILD --> ROM[ROM .sfc]
  ROM --> TEST[Emulador e validação]
  TEST --> REPORT[Relatório e artefatos]
```

## Limites de responsabilidade

- Agentes de IA não escrevem diretamente em arquivos arbitrários do projeto sem validação.
- Editores não devem manipular binários SNES sem passar pelos serviços responsáveis.
- O compilador não deve interpretar prompts; recebe dados/assets já validados.
- O preview deve usar o mesmo modelo de dados e regras relevantes do runtime-alvo.
- Referências criativas devem orientar características gerais; não autorizar cópia de personagens, arte, diálogos, música ou conteúdo protegido.

## Segurança Electron

A arquitetura final deve usar `contextIsolation: true`, `sandbox: true`, `webSecurity: true`, Node desabilitado no renderer e uma API mínima via preload. IPC deve validar origem, canal, tipo, tamanho e conteúdo dos argumentos. Nunca expor APIs genéricas de filesystem ou shell ao renderer.

## Decisões ainda não aprovadas

Esta visão é uma proposta para discussão, não autorização para implementação. Permanecem pendentes decisões sobre framework de UI, estratégia de runtime/preview, formato canônico, provedor(es) de IA, toolchain SNES, suporte multiplataforma e distribuição.
