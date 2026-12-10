---
name: gzls-snes-development
description: Orienta decisões e implementação de jogos homebrew para Super Nintendo, incluindo limitações de hardware, toolchain, runtime e compilação. Use ao projetar ou alterar qualquer recurso SNES.
---

# GzLs SNES Development

## Objetivo
Ajudar a desenvolver jogos homebrew SNES reais e reproduzíveis. Não tratar conceitos, JSON ou previews web como ROMs.

## Procedimento obrigatório
1. Identificar o alvo SNES e as restrições relevantes antes de propor código.
2. Consultar documentação oficial/primária da toolchain escolhida e registrar links e versão.
3. Verificar capacidades, sintaxe e limitações na documentação; nunca inventar APIs.
4. Manter código de jogo, assets e configuração de build separados.
5. Criar a menor prova técnica compilável antes de generalizar uma abstração.
6. Registrar comandos, versões, logs, tamanho e hash da ROM.
7. Validar o comportamento em emulador; distinguir compilação bem-sucedida de execução correta.

## Domínios técnicos a considerar
- CPU 65C816 e modelo de execução.
- PPU, backgrounds, tiles, sprites/OBJs, paletas e prioridades.
- VRAM, CGRAM, OAM e DMA/HDMA.
- Modos gráficos, resolução e limites de sprites.
- Áudio/APU e formatos de recursos.
- Controles, sincronização e ciclo principal.
- Mapeamento de ROM, cabeçalho e checksum conforme toolchain/configuração.

## Toolchain
Avaliar PVSnesLib como candidata inicial, sem assumir que já esteja instalada, integrada ou aprovada. Comparar manutenção, documentação, licença, compatibilidade e fluxo de build. Não criar compilador próprio enquanto uma toolchain existente atender aos requisitos.

## Regras
- Não assumir que todos os jogos podem compartilhar as mesmas mecânicas ou limites.
- Não assumir que cores/quantidade de cores são uma regra universal por sprite sem considerar formatos e contexto.
- Não afirmar compatibilidade com LoROM/HiROM sem evidência do build.
- Não gerar ROM por renomear JSON ou arquivo arbitrário.
- Não alterar a arquitetura do projeto sem decisão/RFC.

## Critérios de validação
Uma entrega SNES deve incluir código-fonte, configuração de build, versão da toolchain, comandos reproduzíveis, ROM resultante e evidência de execução em emulador. Se algum item faltar, declarar explicitamente a limitação.
