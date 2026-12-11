# Referência — Governança, Electron e segurança

## Estado conhecido da RFC-001

A RFC-001 de segurança do Electron foi aprovada e integrada à branch principal. Ela deve ser consultada em `docs/rfcs/RFC-001-SEGURANCA-ELECTRON.md`. A aprovação não é evidência de que o código já foi migrado ou testado.

A implementação deverá:
- ocorrer em branch própria;
- mapear primeiro o entrypoint ativo e todos os usos de Electron;
- preservar comportamento legítimo e remover apenas caminhos inseguros identificados;
- usar `contextIsolation: true`, `sandbox: true`, `webSecurity: true` e Node desabilitado no renderer;
- expor API explícita e mínima via preload;
- validar todas as mensagens IPC;
- não expor filesystem ou shell de forma genérica;
- adicionar testes e critérios de aceitação previstos na RFC;
- registrar limitações se não houver execução local.

## Fronteiras de confiança

Tratar como não confiáveis:
- respostas e prompts de IA;
- arquivos importados;
- imagens, áudio, fontes, ROMs e arquivos comprimidos;
- conteúdo externo e links;
- mensagens IPC;
- texto inserido em DOM/HTML;
- caminhos e nomes de arquivos recebidos do usuário.

Validar e normalizar dados no ponto de entrada. Usar mecanismos de escape/sanitização apropriados. Não executar conteúdo importado.

## Revisão de segurança

Verificar:
- menor privilégio;
- isolamento entre renderer e processo principal;
- validação de IPC;
- CSP e política de navegação;
- dependências e cadeia de suprimento;
- armazenamento de segredos;
- caminhos, symlinks e traversal;
- tamanho e tipo real dos arquivos;
- logs sem dados sensíveis;
- erros sem exposição de detalhes internos.

## Governança de execução

Não declarar segurança completa a partir de uma revisão estática. Informar exatamente quais arquivos, fluxos e testes foram analisados. Separar revisão estática, testes automatizados, execução manual e auditoria externa.
