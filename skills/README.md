# Skills do GzLs Builder

## Fonte oficial

A única fonte oficial das Skills para Claude Code é `.claude/skills/`.

As cinco Skills mantidas nessa pasta são:
- `.claude/skills/gzls-snes-development/`
- `.claude/skills/gzls-asset-pipeline/`
- `.claude/skills/gzls-game-design/`
- `.claude/skills/gzls-rom-validation/`
- `.claude/skills/gzls-project-architecture/`

As cópias antigas que ficavam em `skills/gzls-*/` foram removidas para evitar divergência. Esta pasta `skills/` permanece apenas como ponto de documentação/compatibilidade; não instale Skills a partir dela.

## Instalação e atualização local

1. Abra o diretório raiz do clone `GzLs-Builder`.
2. Verifique e preserve alterações locais antes de sincronizar.
3. Atualize a branch `master` com `git pull --ff-only origin master`.
4. Confirme que os cinco arquivos `.claude/skills/*/SKILL.md` existem.
5. Abra uma nova sessão do Claude Code com o diretório de trabalho na raiz do projeto.

Consulte `docs/SKILLS/INSTALACAO_E_SINCRONIZACAO.md` para o procedimento completo e o prompt de operação.
