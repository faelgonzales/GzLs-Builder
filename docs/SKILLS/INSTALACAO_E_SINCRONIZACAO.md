# Instalação e sincronização das Skills no Claude Code

## Fonte única de verdade

A fonte oficial e versionada das cinco Skills é `.claude/skills/`. Não instalar nem editar cópias em `skills/gzls-*/`; essas cópias antigas foram removidas do GitHub.

Skills oficiais:
1. `.claude/skills/gzls-snes-development/SKILL.md`
2. `.claude/skills/gzls-asset-pipeline/SKILL.md`
3. `.claude/skills/gzls-game-design/SKILL.md`
4. `.claude/skills/gzls-rom-validation/SKILL.md`
5. `.claude/skills/gzls-project-architecture/SKILL.md`

As instruções gerais ficam em `CLAUDE.md`; o processo de aprendizado e avaliação fica em `docs/SKILLS/`.

## Sincronização local

O script `scripts/instalar-skills-claude.ps1`:
- confirma que está dentro do clone correto;
- confirma que o remote `origin` é o repositório esperado;
- interrompe se houver alterações locais não commitadas;
- atualiza a branch `master` com fast-forward;
- remove apenas as cinco pastas legadas com nomes exatos dentro de `skills/`;
- verifica os cinco `SKILL.md` oficiais e seus nomes no frontmatter.

O script NÃO apaga o clone, código do aplicativo, assets, documentos, arquivos pessoais, outras Skills, configurações globais do Claude ou qualquer pasta fora de `<repo>/skills/gzls-*/`.

Executar no PowerShell, a partir da raiz do clone:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\instalar-skills-claude.ps1
```

Se o Git informar alterações locais, não force reset nem descarte arquivos. Revise, faça commit ou guarde as alterações antes de executar novamente.

## Prompt para Claude Desktop / Claude Code

Cole o prompt abaixo em uma sessão do Claude Code aberta com o conector GitHub habilitado. O diretório de trabalho deve ser o clone local do GzLs Builder.

```text
Você é responsável por sincronizar e instalar no meu computador a versão oficial das Skills do repositório faelgonzales/GzLs-Builder.

OBJETIVO
Deixar o clone local atualizado com a branch master do GitHub e garantir que somente as versões oficiais das cinco Skills do GzLs Builder permaneçam nos locais de instalação do projeto. Remover as cópias antigas/duplicadas dessas mesmas cinco Skills, sem apagar qualquer outro conteúdo.

FONTE DE VERDADE
GitHub: https://github.com/faelgonzales/GzLs-Builder
Branch: master
Skills oficiais:
- .claude/skills/gzls-snes-development/SKILL.md
- .claude/skills/gzls-asset-pipeline/SKILL.md
- .claude/skills/gzls-game-design/SKILL.md
- .claude/skills/gzls-rom-validation/SKILL.md
- .claude/skills/gzls-project-architecture/SKILL.md

Arquivos de suporte:
- CLAUDE.md
- docs/SKILLS/PROCESSO_DE_APRENDIZADO.md
- docs/SKILLS/OBSERVACOES.md
- docs/SKILLS/AVALIACAO_DAS_SKILLS.md
- docs/SKILLS/INSTALACAO_E_SINCRONIZACAO.md

PROCEDIMENTO OBRIGATÓRIO

1. Use o conector GitHub para consultar a branch master e confirmar que os caminhos acima existem. Leia integralmente CLAUDE.md, os cinco SKILL.md e os documentos de processo de aprendizado, observações, avaliação e instalação. Não use versões de branches antigas, PRs não mesclados, caches ou arquivos locais como fonte de verdade.

2. Identifique a raiz do clone local. Confirme que o remote origin aponta para faelgonzales/GzLs-Builder. Se o diretório local não for esse repositório, pare e peça o caminho correto. Não clone uma segunda cópia sem necessidade.

3. Inspecione git status --short. Se houver modificações locais, arquivos não rastreados ou conflitos, NÃO descarte nada. Informe os caminhos encontrados e peça autorização/instrução para preservá-los. Não execute reset --hard, clean -fd, checkout forçado ou comandos equivalentes.

4. Quando o clone estiver seguro para atualizar, sincronize master com GitHub usando fetch e pull --ff-only. Se não for possível fazer fast-forward, pare e explique o conflito. Não resolva descartando commits locais.

5. Execute o script oficial:
   powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\instalar-skills-claude.ps1
   Se o script já tiver sido executado pelo usuário, valide os resultados em vez de repetir ações desnecessárias.

6. LIMPEZA AUTORIZADA E LIMITADA:
   Remova as versões antigas somente destas cinco Skills, se existirem, dentro da pasta legada <raiz-do-repositorio>\skills\:
   - gzls-snes-development
   - gzls-asset-pipeline
   - gzls-game-design
   - gzls-rom-validation
   - gzls-project-architecture

   Se encontrar cópias dessas cinco Skills em outro caminho local, liste os caminhos e compare o conteúdo com a versão oficial. Não apague automaticamente arquivos fora da pasta legada do repositório. Apresente esses caminhos e peça confirmação antes de removê-los.

   NÃO apague:
   - o repositório ou qualquer diretório raiz;
   - arquivos do aplicativo, src, assets, ROMs, projetos, testes ou documentação;
   - outras Skills do usuário ou de terceiros;
   - ~/.claude/CLAUDE.md, ~/.claude/settings.json, MCPs, plugins, credenciais ou configurações globais;
   - arquivos locais não relacionados às cinco Skills.

7. VALIDAÇÃO:
   - Confirme que os cinco SKILL.md existem no clone local em .claude/skills/.
   - Compare seus conteúdos com os arquivos da branch master do GitHub (hash SHA-256 local e conteúdo remoto, quando possível).
   - Confirme que CLAUDE.md e docs/SKILLS estão atualizados.
   - Confirme que não restaram as cinco pastas legadas em skills/.
   - Verifique que o git status final não contém exclusões ou alterações inesperadas.
   - Não declare que Claude carregou as Skills só porque os arquivos existem. Abra/solicite uma nova sessão com a raiz do projeto como diretório de trabalho e verifique a descoberta usando o comando /skills ou invocando cada Skill.

8. Se a sessão atual não tiver acesso ao terminal local, NÃO finja que instalou. Use o GitHub connector para concluir a inspeção remota, depois me informe exatamente o que não pôde executar localmente e forneça os comandos necessários.

9. Ao terminar, apresente:
   - caminho absoluto do clone atualizado;
   - commit/branch sincronizados;
   - cinco Skills verificadas;
   - arquivos antigos removidos e seus caminhos;
   - arquivos preservados;
   - resultado dos hashes e do git status;
   - se a descoberta automática no Claude Code foi realmente testada;
   - qualquer etapa pendente.

REGRAS
- Não editar o conteúdo das Skills durante a instalação.
- Não criar cópias paralelas ou instalar globalmente sem eu pedir.
- Não remover arquivos por semelhança de nome: somente os cinco diretórios exatos autorizados.
- Não afirmar sucesso sem evidência de execução.
- Em caso de dúvida sobre o alvo da exclusão, pare e pergunte.
```

## Escopo da limpeza

A limpeza é intencionalmente restrita às cinco cópias legadas dentro do clone. Não é seguro apagar indiscriminadamente tudo que pareça antigo no computador: isso poderia remover Skills de outros projetos, configurações do Claude, MCPs, credenciais ou arquivos de trabalho.

A instalação de projeto é suficiente para o Claude Code descobrir as Skills quando a sessão é aberta com a raiz do GzLs Builder como diretório de trabalho. Não é necessário duplicá-las na pasta global do usuário.
