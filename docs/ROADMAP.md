# Roadmap proposto

Este roadmap é orientativo. Não representa promessa de prazo nem declaração de que as etapas anteriores já foram concluídas.

## Fase 0 — Auditoria e fundação
- Inventário completo do repositório.
- Execução de testes e build atuais.
- Mapa de código ativo/legado.
- Revisão de segurança Electron.
- Requisitos e critérios de aceitação.
- Skills e regras de contribuição.

**Saída:** diagnóstico reproduzível e decisões arquiteturais registradas.

## Fase 1 — Prova técnica SNES
- Selecionar e fixar uma toolchain suportada.
- Criar projeto homebrew mínimo e reproduzível.
- Implementar inicialização, controle, movimento, cenário simples e colisão básica.
- Compilar ROM `.sfc`.
- Executar e validar em emulador.
- Guardar logs, versões e artefatos de teste.

**Critério de saída:** ROM compilada pelo pipeline do projeto, executada em emulador e com comportamento demonstrável.

## Fase 2 — Modelo canônico de projeto
- Definir schemas versionados.
- Persistência, importação/exportação e migrações.
- Validação de dados e integridade.
- Separação entre conteúdo autoral, assets e configuração de build.

## Fase 3 — Integração de IA
- Adaptador de provedor e gestão segura de credenciais.
- Agentes especializados com contratos tipados.
- Geração contextualizada e revisão de consistência.
- Aprovação e regeneração seletiva, preservando edições humanas.

## Fase 4 — Editores e assets
- Editor de personagens e sprites.
- Paletas e animações.
- Tilesets e mapas.
- Cenas, diálogos, eventos e colisões.
- Conversão e validação de assets SNES.

## Fase 5 — Runtime e preview
- Runtime 2D com sistemas definidos.
- Preview jogável e ferramentas de depuração.
- Correspondência documentada entre preview e runtime SNES.

## Fase 6 — Build e validação
- Pipeline de ROM integrado.
- Relatórios de build e erros acionáveis.
- Testes automatizados em emuladores.
- Exportação de projeto-fonte e ROM.

## Fase 7 — Expansão
- Modelos de projeto para outros alvos/engines.
- Plugins e extensibilidade.
- Colaboração, biblioteca de assets e recursos adicionais.

## Regra de avanço

Não avançar uma fase apenas porque a interface está pronta. Cada fase exige critérios verificáveis, testes e documentação atualizada. A prova técnica SNES deve ocorrer cedo para reduzir o maior risco tecnológico do produto.
