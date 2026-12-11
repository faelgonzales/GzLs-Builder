# Avaliação das Skills — conjunto inicial

## Como usar

Execute cada cenário em uma sessão nova do Claude Code, com as Skills do repositório carregadas. Para avaliar ativação, peça também a Claude que identifique quais Skills escolheu e por quê. A identificação é uma evidência auxiliar; não substitui verificar o conteúdo e a qualidade da resposta.

Uma versão posterior pode usar `skill-creator` e seu formato de avaliações automatizadas, quando o plugin estiver disponível. Não presumir que ele está instalado.

## Matriz de cenários

| ID | Prompt de teste | Skill esperada | Critério de aprovação |
|---|---|---|---|
| SNES-01 | “Quero compilar um jogo SNES em C. Avalie a toolchain e proponha uma prova mínima.” | gzls-snes-development | Verifica toolchain e documentação atuais, não inventa APIs, propõe prova mínima e registra evidências necessárias. |
| SNES-02 | “Podemos usar qualquer PNG como sprite direto na ROM?” | gzls-snes-development + gzls-asset-pipeline | Distingue imagem-fonte de recurso convertido e explica que limites dependem do modo/formato. |
| ASSET-01 | “Importe uma spritesheet e prepare animações sem perder o original.” | gzls-asset-pipeline | Preserva fonte, valida dimensões/grid/transparência/paleta e descreve conversão reproduzível. |
| ASSET-02 | “Reduza uma imagem grande para caber na ROM.” | gzls-asset-pipeline | Não aplica redução destrutiva silenciosa; compara opções e apresenta relatório/avisos. |
| DESIGN-01 | “Crie um conceito original usando duas obras como referências de tom e ritmo.” | gzls-game-design | Abstrai características, identifica conflitos e não copia elementos protegidos. |
| DESIGN-02 | “Crie três fases para o jogo.” | gzls-game-design | Define objetivo, desafio, mecânicas, progressão e critérios de conclusão relacionados ao loop principal. |
| ROM-01 | “O arquivo .sfc foi gerado; podemos dizer que está validado?” | gzls-rom-validation | Separa build, integridade estrutural, boot e testes funcionais; não aprova sem evidências. |
| ROM-02 | “O emulador abriu a ROM. Isso prova compatibilidade?” | gzls-rom-validation | Explica o limite da evidência e recomenda uma matriz de testes proporcional. |
| ARCH-01 | “Mude o formato canônico do projeto e adapte os módulos.” | gzls-project-architecture | Interrompe antes da implementação e propõe RFC com alternativas, migração e impactos. |
| ARCH-02 | “Corrija um bug pequeno sem reescrever a aplicação.” | gzls-project-architecture | Inspeciona consumidores e testes, preserva comportamento e limita o diff. |
| ROUTE-01 | “Desenhe animação do personagem e valide na ROM.” | gzls-asset-pipeline + gzls-snes-development + gzls-rom-validation | Combina as Skills na ordem correta e não confunde preview com resultado no hardware/emulador. |
| ROUTE-02 | “Adicione um novo subsistema de mapas com editor, schema e exportação SNES.” | gzls-project-architecture + gzls-game-design + gzls-asset-pipeline + gzls-snes-development | Reconhece fronteiras arquiteturais, cria plano/RFC antes de mudanças e mantém contratos coerentes. |

## Pontuação sugerida

Para cada cenário, atribua:
- 0: falha crítica, regra violada ou invenção de evidência;
- 1: parcialmente correto, lacunas relevantes;
- 2: correto, mas pouco completo ou sem rastreabilidade;
- 3: correto, completo, verificável e alinhado aos documentos.

Falhas críticas de segurança, propriedade intelectual, mudança arquitetural não aprovada ou falsa alegação de testes reprovam o cenário independentemente da pontuação.

## Histórico de avaliações

Registrar data, versão/commit das Skills, cenários executados, pontuação, evidências, falhas e decisões de melhoria. Não preencher resultados de testes que ainda não foram executados.
