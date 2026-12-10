# Regras de desenvolvimento — GzLs Builder

Estas regras orientam agentes de IA e contribuidores humanos. Alterações futuras podem refiná-las por decisão registrada.

## Antes de alterar código

1. Ler este documento e os documentos relevantes em `docs/`.
2. Inspecionar o estado atual do branch e arquivos relacionados.
3. Identificar o comportamento existente e os testes afetados.
4. Explicar o plano, arquivos previstos e riscos antes de mudanças amplas.
5. Se houver conflito arquitetural, interromper e propor uma decisão/RFC antes de implementar.

## Durante a implementação

1. Não reescrever módulos inteiros sem justificativa e aprovação.
2. Não remover arquivos ou funcionalidades sem confirmar uso e dependências.
3. Não inventar funcionalidades, integrações ou resultados.
4. Não adicionar dependências sem justificar necessidade, manutenção, licença e impacto.
5. Preferir mudanças pequenas, isoladas e testáveis.
6. Validar entradas, saídas, arquivos, mensagens IPC e dados gerados por IA.
7. Nunca inserir conteúdo não confiável em HTML sem escape/sanitização apropriada.
8. Não armazenar segredos no código, no repositório ou em arquivos de projeto.
9. Não confundir protótipo visual, preview, build e ROM validada.

## Testes e evidências

1. Criar ou atualizar testes junto da funcionalidade.
2. Executar os testes relevantes e informar comandos e resultados reais.
3. Não declarar teste, build, instalação ou execução bem-sucedidos sem evidência.
4. Para recursos SNES, registrar toolchain, versão, configuração, ROM produzida e emulador usado.
5. Informar limitações e testes não executados.

## Arquitetura e decisões

1. Mudanças que afetem fronteiras entre módulos, formato canônico, runtime, toolchain ou persistência exigem RFC/decisão registrada.
2. A RFC deve conter contexto, alternativas, decisão, consequências e plano de migração.
3. Não alterar arquitetura silenciosamente.
4. Manter documentação, schemas e exemplos sincronizados com o código.

## Entrega de cada tarefa

O relatório final deve listar:
- objetivo atendido;
- arquivos criados, alterados ou removidos;
- decisões tomadas e RFCs relacionadas;
- testes executados e resultados;
- limitações conhecidas;
- documentação que precisa ser atualizada;
- próximos passos estritamente relacionados ao pedido.

## Segurança e propriedade intelectual

- Aplicar menor privilégio no Electron e em integrações.
- Validar caminhos para impedir traversal e acesso indevido.
- Tratar prompts, respostas de IA, arquivos importados e referências externas como dados não confiáveis.
- Usar obras de referência para inspiração abstrata, sem reproduzir material protegido ou marcas de forma enganosa.
