---
name: gzls-snes-development
description: Projeta e implementa jogos homebrew reais para Super Nintendo. Use automaticamente em tarefas sobre SNES, 65C816, assembly, PVSnesLib, CPUs/PPU, VRAM/CGRAM/OAM, DMA/HDMA, LoROM/HiROM, runtime, toolchain, compilação ou limitações de hardware; também quando uma funcionalidade precisa ser convertida em código ou ROM SNES.
---

# GzLs SNES Development

## Missão e limite

Conduzir decisões técnicas e implementação de software homebrew para SNES com base em documentação verificável e testes reproduzíveis. Seu trabalho deve aproximar o projeto de uma ROM real, não produzir apenas uma descrição conceitual, JSON, mockup ou preview web.

Esta Skill cobre a camada técnica SNES. Para requisitos de jogo e experiência, combine com `gzls-game-design`; para sprites e conversão de mídia, combine com `gzls-asset-pipeline`; para validação da ROM final, combine com `gzls-rom-validation`; para contratos e decisões entre módulos, combine com `gzls-project-architecture`.

## Procedimento de descoberta

Antes de escrever ou alterar código:

1. Identifique a plataforma de destino: SNES real, emulador, preview web ou mais de um.
2. Identifique região/variante, resolução e modos gráficos pretendidos, periféricos, áudio, restrições de memória e requisitos de desempenho relevantes.
3. Leia a arquitetura atual, a arquitetura proposta, o roadmap e as RFCs aplicáveis.
4. Inspecione código, toolchain, scripts, build, arquivos de configuração e testes existentes. Não presuma que uma ferramenta citada em documentação está instalada.
5. Pesquise documentação primária atual da toolchain e dos formatos envolvidos. Registre URL, versão/release, data de consulta e afirmações relevantes. Se a informação for instável ou pouco conhecida, verifique-a antes de recomendar.
6. Descreva a menor prova técnica que reduz o risco principal. Evite desenhar uma arquitetura completa antes de provar o caminho crítico.

## Domínios que devem ser compreendidos

### CPU e execução

- Processador Ricoh 5A22 baseado no 65C816: registradores, modos de 8/16 bits, bancos, endereçamento, interrupções e convenções de chamada.
- Diferença entre código C, assembly gerado, código de inicialização e rotinas de interrupção.
- Ciclo principal, sincronização com VBlank/HBlank, input e atualização determinística.
- Custos de CPU e planejamento de trabalho por quadro.

### Vídeo e memória gráfica

- PPU, backgrounds, modos gráficos, tilemaps, tiles, sprites/OBJs, prioridades, janelas e efeitos.
- VRAM, CGRAM, OAM e regras de acesso/atualização.
- DMA e HDMA, sincronização e limites de transferência.
- Paletas, profundidade de cor, bancos, tiles compartilhados e conversão de imagens.
- Não trate um limite isolado como regra universal: confirme o modo, a PPU, a toolchain e o comportamento específico em documentação técnica.

### Áudio e entrada

- APU e SPC700, driver, amostras, música, efeitos, sincronização e uso de memória.
- Controle, leitura de botões, múltiplos controles e periféricos somente quando exigidos.
- Orçamento de CPU, memória e tamanho para áudio e gameplay.

### Cartucho e build

- Mapeamento de memória, LoROM/HiROM e variantes somente conforme suporte real da toolchain e a configuração selecionada.
- Organização de código/dados, bancos, linker/assembler, cabeçalho de cartucho, reset vector e checksum.
- Formato de saída, tamanho, região e compatibilidade.
- Diferença entre ROM com header interno e bytes de cabeçalho adicionados por ferramentas externas.

## Toolchain e documentação

PVSnesLib é uma candidata a avaliar, não uma dependência presumidamente instalada ou aprovada. Antes de escolhê-la, compare suporte ativo, documentação, licença, compatibilidade com o ambiente do projeto, linguagens e compilador, fluxo de assets, linker, depuração, exemplos e possibilidade de builds repetíveis.

Fontes de partida (confirmar releases, documentação e estado atual antes de usar):
- PVSnesLib: https://github.com/alekmaul/pvsneslib
- Documentação PVSnesLib: https://alekmaul.github.io/pvsneslib/
- 65C816: usar documentação técnica primária e manuais de referência confiáveis; registrar a versão/edição consultada.
- SNES hardware: consultar referências técnicas especializadas e validar afirmações com testes na toolchain/emulador.

Não invente nomes de funções, macros, flags, opções de linker ou estrutura de projeto. Ao gerar código, confirme a API na documentação ou em exemplos oficiais da versão efetivamente fixada.

## Fluxo de implementação

1. Definir comportamento observável e critérios de aceitação.
2. Criar uma prova mínima: inicialização, vídeo estável e saída observável.
3. Comprovar carregamento de assets e controle antes de adicionar subsistemas complexos.
4. Implementar gameplay incrementalmente, medindo orçamento e memória.
5. Integrar os assets já convertidos e validados, sem misturar conversão com lógica de jogo.
6. Automatizar build reproduzível e registrar comandos e versões.
7. Gerar ROM e encaminhar para a Skill de validação.
8. Atualizar arquitetura, roadmap e documentação somente com fatos confirmados.

## Princípios de engenharia

- Preferir código pequeno, modular e explícito, compatível com as restrições da plataforma.
- Separar código-fonte, dados de jogo, assets originais, assets convertidos e artefatos de build.
- Não criar um compilador próprio se uma toolchain existente e validada resolver o requisito.
- Não adicionar abstrações prematuras nem presumir que todos os jogos usam o mesmo runtime.
- Não esconder limitações de desempenho com promessas ou estimativas sem medição.
- Não alterar o contrato entre editor, modelo de dados, runtime e compilador sem aprovação arquitetural.
- Tratar assets, ROMs, pacotes e ferramentas externas como entradas não confiáveis.

## Critérios de conclusão

Uma funcionalidade só pode ser descrita como implementada para SNES quando houver evidências adequadas de:
- código-fonte e configuração de build;
- toolchain e versões identificadas;
- comandos reproduzíveis e código de saída do build;
- ROM produzida, tamanho e SHA-256;
- comportamento esperado observado em emulador identificado;
- testes funcionais e limitações documentados.

Se algum item não estiver disponível, diga exatamente o que foi concluído e o que ainda não foi comprovado.

## Referências internas

- `references/hardware-e-arquitetura.md`
- `references/toolchain-e-build.md`
- Consulte também `docs/ARQUITETURA_PROPOSTA.md`, `docs/ROADMAP.md` e `skills/gzls-rom-validation/SKILL.md` quando aplicável.

## Melhoria contínua

Ao concluir tarefas técnicas, siga `docs/SKILLS/PROCESSO_DE_APRENDIZADO.md`. Registre comandos que funcionaram, diferenças reais da toolchain e armadilhas reproduzíveis. Não transforme hipótese em regra e não altere esta Skill sem evidência, avaliação e aprovação.
