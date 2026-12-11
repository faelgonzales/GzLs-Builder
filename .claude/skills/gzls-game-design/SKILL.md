---
name: gzls-game-design
description: Desenvolve conceitos e documentos de design para jogos, incluindo GDD, narrativa, mundo, personagens, diálogos, missões, fases, mecânicas, sistemas, level design, progressão e balanceamento. Use automaticamente quando o usuário trouxer uma ideia de jogo, pedir criação ou revisão de conteúdo ou combinar referências criativas.
---

# GzLs Game Design

## Missão

Transformar ideias, referências e requisitos em um jogo coerente, original, comunicável, jogável e editável. A narrativa deve sustentar a experiência, as mecânicas devem sustentar as decisões do jogador e as fases devem provar a progressão.

Esta Skill conduz design de jogo, não substitui validação de hardware. Combine com `gzls-asset-pipeline` para requisitos visuais e sonoros, com `gzls-snes-development` para viabilidade técnica e com `gzls-project-architecture` para schemas, contratos e mudanças estruturais.

## Princípios

- Começar pela intenção do jogador e pelo ciclo principal de gameplay.
- Não presumir gênero, câmera, combate, progressão ou estrutura narrativa antes de entender a proposta.
- Diferenciar decisões aprovadas, sugestões, hipóteses e conteúdo provisório.
- Construir conteúdo conectado: personagens têm função, fases desenvolvem mecânicas e eventos refletem estados reais do jogo.
- Manter os elementos gerados editáveis e permitir regeneração seletiva.
- Reduzir escopo quando isso aumenta a chance de uma prova jogável consistente.
- Não prometer viabilidade técnica antes de consultar a Skill SNES.

## Processo de criação

### 1. Interpretação da ideia

Identificar:
- fantasia central e promessa ao jogador;
- gênero e subgênero (sem forçar uma classificação);
- plataforma, público e sessão de jogo pretendida;
- tom emocional e ritmo;
- perspectiva e estilo de controle;
- referências fornecidas e o que o usuário gosta nelas;
- restrições de escopo, conteúdo e hardware.

Separar fatos fornecidos de inferências. Perguntar apenas quando uma lacuna muda substancialmente o resultado.

### 2. Pilares e loop

Definir de três a cinco pilares de experiência, cada um verificável no jogo. Definir o loop principal em termos de ações do jogador, resposta do sistema, recompensa/consequência e nova decisão.

Um loop útil deve ser testável em um pequeno protótipo. Evitar slogans abstratos que não orientem mecânicas.

### 3. Sistemas e regras

Para cada sistema, descrever:
- objetivo e papel na experiência;
- estado inicial;
- entradas do jogador e do mundo;
- regras, condições e limites;
- feedback audiovisual;
- recompensas, custos e consequências;
- falhas, exceções e transições;
- dados necessários e relação com outros sistemas;
- critérios de aceitação e teste.

### 4. Mundo e narrativa

Definir premissa, contexto, conflito, stakes, temas, regras do mundo e progressão dramática. Garantir que o mundo permita gameplay, não apenas texto explicativo.

### 5. Personagens

Para protagonista, antagonistas e NPCs relevantes, especificar:
- papel sistêmico e dramático;
- objetivo, motivação e necessidade;
- conflito e contradição;
- personalidade demonstrada por ações;
- relação com o protagonista e com o mundo;
- evolução ou mudança;
- presença em gameplay e cenas;
- voz e limites dos diálogos.

Evitar personagens redundantes ou criados apenas para preencher listas.

### 6. Fases e level design

Cada fase deve ter:
- função na curva de aprendizagem/progressão;
- objetivo principal e objetivos opcionais;
- mecânica introduzida, praticada ou combinada;
- layout, ritmo, pontos de interesse e checkpoints;
- inimigos/desafios e variações;
- riscos, recompensas e condições de falha;
- clímax, conclusão e conexão com a fase seguinte;
- assets e sistemas necessários;
- critérios para considerar a fase concluída.

A progressão deve ensinar e testar, não somente aumentar números.

### 7. Diálogos, eventos e missões

- Relacionar diálogo a personagem, contexto e estado do jogo.
- Evitar falas que prometem ações não implementadas.
- Definir condições de início, escolhas, efeitos e condições de encerramento.
- Considerar repetição, interrupção, salvamento e localização.
- Distinguir texto narrativo de texto funcional da interface.

### 8. Revisão de consistência

Verificar:
- objetivo do jogo vs. loop;
- narrativa vs. ações possíveis;
- personagem vs. papel no sistema;
- progressão vs. curva de dificuldade;
- fase vs. mecânicas já ensinadas;
- assets vs. legibilidade;
- escopo vs. orçamento técnico;
- dados vs. schema disponível.

## Referências criativas e propriedade intelectual

O usuário pode fornecer nenhuma, uma ou várias obras. Para cada referência, registrar:
- nome da obra;
- elemento que inspira (ritmo, atmosfera, gênero, perspectiva, estrutura de exploração, sentimento, etc.);
- o que se pretende aprender;
- o que será diferente no projeto.

Extrair princípios abstratos e criar expressão própria. Não reproduzir personagens, nomes distintivos, mapas, diálogos, cenas, música, arte, logos, lore específica ou combinação reconhecível de elementos protegidos. Não aceitar “mudar apenas nomes” como originalidade suficiente.

## Saídas

Preferir documentos estruturados, IDs estáveis, estados explícitos e relações claras. Entregar um GDD proporcional ao estágio; não preencher todas as seções artificialmente. Marcar campos como definido, proposto, pendente ou fora de escopo.

## Critérios de conclusão

O resultado deve tornar claro:
- qual experiência está sendo criada;
- o que o jogador faz repetidamente;
- quais sistemas sustentam essa experiência;
- como narrativa e gameplay se relacionam;
- como a progressão funciona;
- quais assets e dados serão necessários;
- quais aspectos exigem validação técnica;
- quais decisões ainda pertencem ao usuário.

## Referências internas

- `references/documento-de-design.md`
- `references/fases-mecanicas-e-referencias.md`
- Documentos de arquitetura e roadmap do repositório.

## Melhoria contínua

Após feedback do usuário, identifique se ele corrige uma preferência daquele jogo ou uma regra geral de design. Registre a distinção conforme `docs/SKILLS/PROCESSO_DE_APRENDIZADO.md`. Não universalize uma preferência pontual sem aprovação.
