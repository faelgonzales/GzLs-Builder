# Instruções do Claude — GzLs Builder

Este arquivo contém as regras globais e o roteamento das Skills do projeto. A fonte de verdade para o Claude Code fica em `.claude/skills/`; a pasta preexistente `skills/` é mantida como material portátil/original e deve ser reconciliada quando houver mudanças nas Skills.

## Missão do projeto

Construir uma plataforma para conceber, criar, editar, testar, executar em preview e exportar jogos originais, com foco inicial em jogos 2D para Super Nintendo. Não confundir protótipo de interface, modelo de dados, preview web, build de código e ROM executável.

## Leitura obrigatória antes de mudanças

1. Leia `docs/REGRAS_DE_DESENVOLVIMENTO.md`.
2. Leia `docs/ARQUITETURA_ATUAL.md` e `docs/ARQUITETURA_PROPOSTA.md` quando a tarefa tocar arquitetura, runtime, build, persistência ou integração.
3. Leia `docs/ROADMAP.md` para entender a fase atual e seus critérios de saída.
4. Leia a RFC pertinente em `docs/rfcs/`. Uma RFC aprovada autoriza somente o escopo que ela descreve.
5. Inspecione o estado real do branch, o código, os testes e os consumidores antes de concluir qualquer coisa.

## Roteamento automático de Skills

Use as descrições das Skills para decidir automaticamente quais carregar. Não espere o usuário citar o nome da Skill.

| Tipo de tarefa | Skill principal | Skills complementares |
|---|---|---|
| CPU 65C816, PPU, VRAM, SNES, PVSnesLib, toolchain, compilação, runtime | `gzls-snes-development` | `gzls-project-architecture`, `gzls-rom-validation` |
| Sprites, tilesets, paletas, animações, conversão, importação de mídia | `gzls-asset-pipeline` | `gzls-snes-development`, `gzls-rom-validation` |
| Ideia de jogo, GDD, narrativa, personagens, diálogos, fases, mecânicas, progressão | `gzls-game-design` | `gzls-asset-pipeline`, `gzls-project-architecture` |
| ROM .sfc/.smc, headers, mapper, checksum, build, emulador, regressão | `gzls-rom-validation` | `gzls-snes-development`, `gzls-asset-pipeline` |
| Módulos, APIs, schemas, persistência, Electron, contratos, RFC, roadmap, segurança | `gzls-project-architecture` | `gzls-electron-security` |
| Segurança Electron, hardening, XSS, vulnerabilidades | `gzls-electron-security` | `gzls-project-architecture` |

Quando uma tarefa atravessar domínios, carregue as Skills relevantes em conjunto. Evite carregar todas sem necessidade. A Skill de arquitetura tem precedência para governança e limites entre módulos; a Skill técnica do domínio tem precedência para os detalhes daquele domínio. Em caso de conflito, pare, descreva o conflito e proponha uma decisão/RFC.

## Regras inegociáveis

- Não altere arquitetura, contratos, persistência, runtime, formato canônico ou toolchain sem RFC/decisão aprovada.
- Não amplie uma RFC aprovada para além do escopo nela descrito.
- Não reescreva módulos inteiros para corrigir um problema localizado.
- Não crie funcionalidades, integrações, ferramentas ou resultados que não foram pedidos ou aprovados.
- Não descarte alterações humanas ao regenerar conteúdo de IA. Diferencie conteúdo aprovado, sugestão e conteúdo gerado.
- Não copie personagens, mapas, músicas, diálogos, arte ou outros elementos protegidos de obras usadas como referência.
- Não exponha segredos, APIs genéricas de filesystem/shell ou capacidades desnecessárias no renderer.
- Não afirme que um comando, teste, build, ROM, instalação ou execução ocorreu sem evidência observável.
- Declare explicitamente o que não foi possível executar e quais limitações permanecem.

## Rotina de trabalho

1. Entenda a solicitação e os critérios de aceitação.
2. Escolha e carregue as Skills aplicáveis automaticamente.
3. Inspecione arquivos, histórico, dependências e estado do repositório.
4. Proponha um plano proporcional ao risco; para alterações amplas, apresente arquivos previstos e riscos antes de editar.
5. Faça mudanças pequenas, coerentes e testáveis.
6. Execute verificações disponíveis; se não houver ambiente para executá-las, não simule resultados.
7. Revise o diff e a documentação.
8. Conclua com objetivo, arquivos alterados, decisões/RFCs, testes e resultados, limitações e próximos passos relevantes.

## Aprendizado contínuo

Ao terminar uma tarefa especializada, consulte `docs/SKILLS/PROCESSO_DE_APRENDIZADO.md`. Registre lições reproduzíveis e lacunas em `docs/SKILLS/OBSERVACOES.md`. Não modifique silenciosamente as regras das Skills: melhorias permanentes precisam de evidência, avaliação de regressão e aprovação do usuário. As Skills podem evoluir por commits versionados, não por alteração invisível da memória do modelo.
