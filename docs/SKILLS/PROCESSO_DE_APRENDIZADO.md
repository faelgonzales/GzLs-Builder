# Processo de aprendizado e melhoria contínua das Skills

## Objetivo

Fazer com que cada uso das Skills do GzLs Builder produza conhecimento reutilizável entre sessões, reduza erros recorrentes e melhore a qualidade das entregas sem permitir que o agente mude suas próprias regras de maneira opaca.

## O que significa “aprender”

Uma Skill não treina automaticamente os pesos do modelo. O aprendizado persistente deste projeto acontece no repositório, por meio de documentação versionada, exemplos, testes de avaliação, decisões aprovadas e histórico de alterações. Quando uma nova sessão começa, Claude pode recuperar esse conhecimento lendo os arquivos do projeto.

## Ciclo obrigatório após uma tarefa especializada

1. **Observar:** identificar decisões, problemas, falhas de ferramenta, hipóteses confirmadas ou limites descobertos durante a tarefa.
2. **Separar:** classificar cada observação como fato verificado, hipótese, preferência do usuário, sugestão ou decisão aprovada.
3. **Registrar:** incluir em `OBSERVACOES.md` apenas aprendizados úteis para tarefas futuras. Não registrar dados pessoais, segredos, tokens ou conteúdo sensível.
4. **Propor:** indicar qual Skill ou referência seria beneficiada e apresentar a alteração sugerida.
5. **Avaliar:** criar ou atualizar casos de teste em `AVALIACAO_DAS_SKILLS.md` para verificar o comportamento desejado e impedir regressões.
6. **Aprovar:** solicitar aprovação do usuário antes de mudar regras permanentes, critérios de aceitação ou fronteiras de responsabilidade.
7. **Versionar:** aplicar alterações aprovadas em branch, revisar o diff e integrar por PR/commit.
8. **Revalidar:** comparar exemplos anteriores e posteriores à mudança; manter a alteração somente se a evidência indicar melhoria.

## O que Claude pode registrar sem pedir aprovação

- Uma observação factual sobre uma tarefa concluída, desde que não seja sensível e tenha evidência.
- Um comando que foi realmente executado e funcionou no ambiente verificado.
- Um erro reproduzível, mensagem de falha ou incompatibilidade observada.
- Uma lacuna documental que não altera uma decisão ou regra existente.

Mesmo nesses casos, Claude deve informar o arquivo alterado. Se o ambiente estiver somente leitura, deve apresentar a observação no relatório em vez de alegar que a registrou.

## O que exige aprovação explícita

- Alterar a missão ou escopo de uma Skill.
- Transformar uma preferência pontual em regra geral.
- Alterar arquitetura, contrato, formato de dados, toolchain ou política de segurança.
- Remover restrições, critérios de validação ou etapas de aprovação.
- Adicionar dependências ou ferramentas externas.
- Promover uma hipótese a fato ou uma sugestão a decisão.

## Formato de observação

Cada entrada em `OBSERVACOES.md` deve conter:

- Data (AAAA-MM-DD).
- Skill relacionada.
- Tarefa/contexto, sem dados sensíveis.
- Evidência observável (arquivo, log, teste, comando ou comportamento).
- Classificação: fato, hipótese, preferência, sugestão ou decisão aprovada.
- O que funcionou e o que falhou.
- Proposta de melhoria.
- Risco de regressão.
- Estado: registrada, em avaliação, aprovada, rejeitada ou incorporada.

## Critérios para promover uma melhoria

Uma observação só deve virar regra quando:
- resolve um problema real ou melhora um resultado importante;
- é aplicável a mais de um caso, ou o usuário explicitamente a define como padrão;
- não contradiz documentação aprovada;
- possui evidência verificável;
- não duplica uma regra já existente;
- tem teste de avaliação positivo ou justificativa documentada quando o teste automatizado não for viável.

## Avaliação das Skills

Usar `AVALIACAO_DAS_SKILLS.md` como conjunto inicial de prompts e critérios. Testar:
- **ativação correta:** Claude escolhe a Skill esperada;
- **não ativação:** Claude não carrega a Skill em tarefas claramente fora de seu domínio;
- **qualidade:** resultado atende aos critérios do domínio;
- **segurança:** não viola regras, não inventa evidências e não ultrapassa aprovações;
- **regressão:** uma mudança não piora casos previamente aprovados.

Sempre que possível, comparar sessões novas com a Skill ativa e desativada. A avaliação deve usar tarefas realistas, entradas equivalentes e critérios explícitos. Não declarar melhoria apenas porque o texto da Skill ficou maior.

## Limites e transparência

- Skills são instruções e recursos, não treinamento de modelo nem memória ilimitada.
- Claude não deve afirmar que “aprendeu permanentemente” sem ter registrado e versionado uma mudança no repositório.
- Uma observação não altera automaticamente o comportamento futuro até ser incorporada a um arquivo lido pela Skill.
- Nunca atualizar uma Skill para acomodar uma única falha sem investigar a causa.
- Nunca sobrescrever regras aprovadas ou editar a Skill durante o trabalho sem apresentar o motivo e o diff proposto.
