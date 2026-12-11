---
name: gzls-project-architecture
description: Governa arquitetura, estrutura de módulos, APIs, contratos, schemas, persistência, Electron, segurança, dependências, migrações, RFCs e documentação do GzLs Builder. Use automaticamente antes de qualquer mudança que atravesse módulos, altere comportamento estrutural, dados, runtime, build, integrações ou decisões técnicas.
---

# GzLs Project Architecture

## Missão

Preservar uma arquitetura compreensível, modular, segura, testável e evolutiva. Garantir que código, documentação, contratos e decisões permaneçam coerentes.

Esta Skill governa fronteiras e decisões; não substitui conhecimento especializado. Combine-a com a Skill de domínio afetada para detalhes de SNES, assets, design ou ROM.

## Hierarquia de decisão

1. Pedido explícito e recente do usuário, dentro dos limites de segurança.
2. RFCs e decisões arquiteturais aprovadas.
3. `docs/REGRAS_DE_DESENVOLVIMENTO.md`.
4. `docs/ARQUITETURA_ATUAL.md` para descrever o que realmente existe.
5. `docs/ARQUITETURA_PROPOSTA.md` para direção-alvo, sem tratá-la como implementação concluída.
6. `docs/ROADMAP.md`.
7. Código, testes e contratos atuais como fonte de verdade do comportamento implementado.

Quando houver divergência, não escolher silenciosamente. Explicar a diferença e propor correção documental ou RFC.

## Antes de alterar arquitetura

1. Ler os documentos relevantes e RFCs.
2. Conferir branch, status e diff.
3. Rastrear o caminho executado em runtime, não apenas arquivos com nomes semelhantes.
4. Mapear módulos, importadores, consumidores, dependências, testes e integrações externas.
5. Descrever o problema, restrições, alternativas e efeitos.
6. Determinar se a mudança é localizada ou arquitetural.
7. Se afetar fronteiras, contratos públicos, persistência, schemas, runtime, build, toolchain, segurança ou formato de projeto, interromper a implementação e propor RFC.
8. Só implementar depois de aprovação explícita e dentro do escopo aprovado.

Uma RFC aprovada não autoriza funcionalidades adicionais nem alterações fora de seu escopo.

## Contratos de módulo

Cada fronteira deve explicitar, conforme aplicável:
- responsabilidade e o que está fora de escopo;
- formatos de entrada e saída;
- tipos, invariantes e validação;
- erros, timeouts e cancelamento;
- versões e compatibilidade;
- efeitos colaterais;
- permissões e fronteiras de confiança;
- logs e observabilidade;
- testes de contrato.

Validar dados em fronteiras. Evitar dependências circulares e dependências implícitas. Não permitir que agentes de IA escrevam em módulos arbitrários sem validação, escopo e rastreabilidade.

## Schemas e migrações

- Versionar schemas e exemplos.
- Definir compatibilidade de leitura/escrita.
- Validar importação e exportação.
- Criar migrações explícitas e testáveis.
- Preservar campos desconhecidos conforme política documentada.
- Não descartar dados sem consentimento ou mecanismo de backup.
- Diferenciar modelo de domínio, modelo de UI, payload de IA e formato de build.

## Electron e segurança

A RFC-001 aprovada estabelece o endurecimento do Electron: isolamento de contexto, sandbox, web security, Node desabilitado no renderer, preload mínimo e IPC com validação. A implementação deve ocorrer em branch própria, seguir o texto aprovado e manter testes/evidências. Não ampliar a superfície da API por conveniência.

Princípios:
- menor privilégio;
- entradas não confiáveis;
- validação de canal, origem, tipo, tamanho e conteúdo;
- nenhuma API genérica de filesystem ou shell exposta ao renderer;
- segredos fora de código e logs;
- políticas de navegação e conteúdo;
- atualizações e dependências auditáveis.

## Dependências e tecnologia

Antes de adicionar dependência, justificar:
- necessidade concreta;
- alternativas existentes;
- maturidade e manutenção;
- licença;
- impacto em bundle, build e segurança;
- compatibilidade de plataformas;
- custo de atualização e lockfile.

Não usar ferramenta citada em documentação como se estivesse instalada.

## Documentação e entrega

Manter atualizados:
- arquitetura atual (fatos implementados);
- arquitetura proposta (decisões aprovadas e propostas);
- RFCs e registros de decisão;
- roadmap e critérios de saída;
- schemas e exemplos;
- instruções de build e teste.

Ao terminar, informar objetivo, arquivos afetados, decisões/RFCs, riscos, testes executados e seus resultados, limitações e documentação pendente.

## Referências internas

- `references/rfc-e-contratos.md`
- `references/governanca-e-seguranca-electron.md`
- `docs/REGRAS_DE_DESENVOLVIMENTO.md`
- `docs/ARQUITETURA_ATUAL.md`
- `docs/ARQUITETURA_PROPOSTA.md`
- `docs/rfcs/`

## Melhoria contínua

Mudanças na governança são particularmente sensíveis. Registre aprendizados, proponha diffs e teste as consequências. Nunca relaxe uma regra ou aprove uma decisão arquitetural por inferência. Siga `docs/SKILLS/PROCESSO_DE_APRENDIZADO.md`.
