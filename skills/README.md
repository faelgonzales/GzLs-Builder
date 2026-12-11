# Skills do GzLs Builder

## Fonte de verdade

- Para Claude Code, incluindo sessões iniciadas pela pasta do projeto no Claude Desktop/Code, a fonte de verdade é `.claude/skills/`.
- A pasta `.claude/skills/` contém as cinco Skills especializadas e suas referências.
- A pasta `skills/` preserva as definições portáteis/originais criadas antes da integração nativa com Claude Code. Ela não é o local de descoberta automática do Claude Code.
- Ao alterar uma Skill, atualize a versão canônica em `.claude/skills/` e revise se a definição portátil desta pasta também precisa ser sincronizada. Não deixe divergências sem registrar.

## Instalação

Para usar no Claude Code, clone/atualize o repositório e inicie uma sessão com o diretório de trabalho na raiz do projeto. As Skills de projeto são descobertas a partir de `.claude/skills/`; não é necessário instalar cada uma globalmente.

Consulte `CLAUDE.md` e `docs/SKILLS/PROCESSO_DE_APRENDIZADO.md`.
