# Referência — RFCs, decisões e contratos

## Quando uma RFC é necessária

Abrir RFC antes da implementação quando uma mudança:
- altera fronteiras ou responsabilidades de módulos;
- introduz/remodela runtime, toolchain ou pipeline de build;
- altera formato canônico, schema persistido ou protocolo de importação/exportação;
- modifica persistência, autenticação ou modelo de dados;
- introduz integração externa ou dependência estrutural;
- muda arquitetura de segurança, IPC, permissões ou execução de código;
- afeta compatibilidade significativa entre versões.

Correção interna localizada que preserva contrato não exige RFC automaticamente. Justificar a classificação.

## Estrutura recomendada de RFC

1. Identificador e título.
2. Status: rascunho, proposta, aprovada, rejeitada, substituída.
3. Contexto e problema.
4. Objetivos e não objetivos.
5. Restrições e requisitos.
6. Alternativas consideradas.
7. Decisão proposta e justificativa.
8. Arquitetura/contratos afetados.
9. Plano de migração e compatibilidade.
10. Segurança, privacidade e riscos.
11. Testes e critérios de aceitação.
12. Observabilidade e operação.
13. Rollback.
14. Consequências e dúvidas em aberto.
15. Registro explícito de aprovação.

## Regras de estado

- “Proposta” não significa autorização para implementar.
- “Aprovada” autoriza somente o escopo descrito.
- Mudança de escopo material exige adendo ou nova RFC.
- Decisão rejeitada ou substituída deve permanecer rastreável.
- Não alterar a decisão aprovada no histórico para fazê-la parecer diferente.

## Contrato mínimo entre módulos

Documentar:
- proprietário do contrato;
- consumidores;
- versão;
- input/output;
- validação e erros;
- invariantes;
- política de compatibilidade;
- migração;
- logs/telemetria;
- testes de contrato.

## Checklist de revisão

- Todos os consumidores foram identificados?
- Existe caminho ativo e caminho legado?
- A mudança duplica fonte de verdade?
- Há dependência circular ou acoplamento escondido?
- Dados antigos permanecem legíveis?
- Falhas são explícitas?
- Segurança e permissões foram consideradas?
- Testes cobrem comportamento e contrato?
- Documentação corresponde ao código real?
