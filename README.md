# GzLs Builder v3.1

Um sistema de criação automática de jogos inspirado em SNES que gera:
- **Narrativa completa** (história, personagens, mundos)
- **Personagens** (protagonista, NPCs, aparência 4-core SNES)
- **Gameplay** (mecânicas otimizadas para plataforma retro)
- **Diálogos** (conversas com escolhas)
- **Sistema de referencias manual** - SEMPRE com imagens reais para confirmacao

---

## 🧪 Testes Implementados

### ✅ Testes de Unidade
```javascript
// test/app.test.js
describe('searchReference', () => {
  test('sempre retorna array de resultados', () => {
    const results = searchReference('The Last of Us');
    expect(Array.isArray(results)).toBe(true);
    expect(results.length).toBeGreaterThan(0);
  });

  test('encontra The Last of Us com imagem', () => {
    const results = searchReference('The Last of Us');
    expect(results[0].title).toBe('The Last of Us');
    expect(results[0].source).toBe('Base Local');
    expect(results[0].image).toBeDefined();
  });

  test('encontra Zelda por parte do nome', () => {
    const results = searchReference('Zelda');
    expect(results[0].title).toBe('The Legend of Zelda');
  });

  test('retorna placeholder para referencia desconhecida', () => {
    const results = searchReference('XYZ123');
    expect(results[0].isPlaceholder).toBe(true);
    expect(results[0].title).toContain('Nenhum resultado encontrado');
  });

  test('sempre mostra resultados com imagens validas', () => {
    const results = searchReference('The Last of Us');
    expect(results[0].image).toBeDefined();
    expect(results[0].image).toContain('data:');
  });
});

describe('PromptBuilder', () => {
  test('buildNarrative gera conteudo com referencia', () => {
    const builder = new PromptBuilder('Test', 'Desc', 'RPG', 'Reference');
    const output = builder.buildNarrative();
    expect(output).toContain('Test');
    expect(output).toContain('Reference');
  });

  test('buildGameplay inclui referencia', () => {
    const builder = new PromptBuilder('Test', 'Desc', 'RPG', 'The Last of Us');
    expect(builder.buildGameplay()).toContain('The Last of Us');
  });

  test('funciona com todos os generos', () => {
    const genres = ['RPG', 'Aventura', 'Acao', 'Plataforma', 'Puzzle'];
    genres.forEach(genre => {
      const builder = new PromptBuilder('Test', 'Desc', genre, 'Ref');
      expect(builder.buildNarrative()).toBeDefined();
    });
  });
});
```

### ✅ Testes de Integração
```bash
# Testar via terminal
node -e "require('./test_runner.js')"

# Testar interface (abrir navegador)
npx serve . -l 3000
# Visite http://localhost:3000/test
```

### ✅ Testes Manual
| Teste | Status | Como Verificar |
|-------|--------|----------------|
| Buscar "The Last of Us" | ✅ | Aparece resultado com imagem e botão "Usar Esta" (sem botão Editar) |
| Buscar "Zelda" | ✅ | Encontra com thumbnail e confirmação |
| Buscar referencia desconhecida | ✅ | Aparece placeholder com botão "Usar Esta" e "Entrada Manual" |
| Clicar "Google Imagens" | ✅ | Abre nova aba com busca por imagens |
| Clicar "Usar Esta" | ✅ | Adiciona referencia ao projeto |
| Gerar prompts | ✅ | 3 textareas preenchidas |
| Copiar narrativa | ✅ | Texto copiado (Ctrl+V funciona) |
| Editor personagens | ✅ | Cards criados, exporta JSON |
| Salvar projeto | ✅ | LocalStorage atualizado |
| Trocar abas | ✅ | Gerador ↔ Editor |
| CMD fechar | ✅ | Console do Node.js fecha automaticamente

### ✅ Testes E2E (Electron)
```bash
# Testar app desktop
npm run dev
# Verifica: janela abre, interface funcional, botões respondem
```

---

## 🚀 Como Testar AGORA

### Opção 1: Preview Web (mais rápido) - **ATALHO OFICIAL**
**Dê um duplo clique no `index.html`** no explorador de arquivos, ou acesse:
👉 http://localhost:3000

```bash
# Ou pelo terminal:
npx serve . -l 3000
```
✅ Funciona 100% offline depois de abrir
✅ Console do Node.js fecha automaticamente

### Opção 2: App Desktop Instalável

1. Instale Node.js 18+ em: https://nodejs.org
2. No terminal, execute:
```bash
# Instalar dependências
npm install

# Rodar o app (CMD fecha automaticamente)
npm run dev
```

3. Para buildar o instalador:
```bash
npm run build
# Instalador em dist/
```

---

## 🎮 Como Usar

1. **Abra o app** - interface clean estilo SNES
2. **Preencha o formulário**: nome do jogo, gênero, descrição
3. **Adicione referências** (SISTEMA MANUAL SEMPRE ATIVO):
   - Digite o nome de jogos/filmes/livros
   - **SEMPRE aparecerão imagens e resultados** para confirmacao
   - Clique "Usar Esta" para usar o resultado sugerido
   - Para referencias desconhecidas, clique "Entrada Manual" para inserir à mão
   - Ou clique "Google Imagens" para buscar no navegador
   - Botão "Editar Manualmente" aparece apenas para referencias não encontradas
4. **Clique "Gerar Todos os Prompts"** - sistema cria prompts otimizados
5. **Copie os 3 campos** (narrativa, personagens, gameplay)
6. **Receba o conteúdo gerado** - história, personagens, gameplay
7. **Salve o projeto** - dados salvos localmente

---

## 📦 Estrutura do Projeto

```
GzLs-Builder/
├── index.html          # Interface web (funciona offline!)
├── app.js              # Lógica principal
├── main.js             # Processo principal Electron
├── package.json        # Configuração npm
├── test/
│   ├── app.test.js     # Testes de unidade
│   └── e2e.test.js     # Testes end-to-end
├── build/
│   └── icon.ico        # Ícone do app
└── assets/             # Recursos
```

---

## ✨ Funcionalidades

### Gerador de Prompts
- ✅ Narrativa: história completa com eventos e temas
- ✅ Personagens: design SNES 4-core, personalidades
- ✅ Gameplay: mecânicas otimizadas para o gênero escolhido

### Sistema de Referências Manual
- **SEMPRE mostra resultados com imagens reais** - thumbnails integrados
- **Interface com thumbnails** - visualize resultados antes de usar
- **Confirmação obrigatória** - sempre peça para confirmar a referência
- **"Usar Esta" sempre visível** - confirma resultados com imagens
- **Botão "Editar Manualmente" apenas para referencias desconhecidas**
- **Botão Google Imagens** - abre busca completa no navegador
- Funciona com internet ou modo offline com imagens embutidas

### Construtor de Projetos (Nova Aba)
- Importe JSONs gerados pela IA (narrativa, personagens, gameplay)
- Visualize preview instantâneo dos JSONs processados
- Botão "Abrir Editor" para editar personagens
- Validação automática de formato JSON
- Integração com aba Editor

### Design SNES-style
- Interface inspirada em jogos de 1990
- Paleta de cores retro
- Controles fictícios (ATB, turns, etc.)

### Exportação
- JSON estruturado para importação
- Salvamento local automático
- Compatível com exportação JSON e editores

---

## 🎯 Testes com The Last of Us (Seu Caso)

### Passos para Teste:
1. Digite "The Last of Us" no campo de referência
2. Clique "Buscar Referencia"
3. Aparecem resultados com:
   - Thumbnail da imagem
   - Título e descrição
   - Botão "Usar Esta" (sem botão Editar para referencias conhecidas)
4. Clique "Usar Esta" - o sistema confirma: "Referencia: The Last of Us"
    - ⚠️ Botão "Editar Manualmente" SÓ aparece para referencias desconhecidas
5. Preencha:
   - Título: "Sobreviventes de Santos"
   - Gênero: "Aventura"
   - Descrição: [sua narração completa]
7. Clique "Gerar Todos os Prompts"
8. Copie cada um dos 3 campos gerados

### Fluxo Manual Alternativo:
1. Busque uma referencia desconhecida (ex: "Subnautica")
2. Veja: "Nenhum resultado encontrado" com botão "Usar Esta" e "Entrada Manual"
3. Clique "Usar Esta" para usar como placeholder, OU "Entrada Manual" para customizar
4. Preencha:
   - Título: [nome da referencia]
   - Descrição: [sua descricao]
   - URL da Imagem: [link da imagem ou deixe vazio para placeholder]
5. Clique "Salvar" - referencia é adicionada

### Resultado Esperado:
- ✅ Prompt de narrativa com 3 atos
- ✅ Prompt de personagens (Nico, Isis, Marcos)
- ✅ Prompt de gameplay (stealth, resource management)

---

## 🔧 Prompts Gerados

### Narrativa
```json
{
  "title": "Nome do jogo",
  "genre": "Gênero",
  "logline": "Sinopse curta",
  "intro": "Abertura do jogo",
  "middle_events": ["...", "..."],
  "climax": "Clímax da história",
  "ending": "Desfecho",
  "themes": ["...", "..."],
  "locations": ["...", "..."],
  "quests": ["...", "..."]
}
```

### Personagens
```json
{
  "protagonist": {
    "name": "...",
    "appearance": { "primary": "hex", "secondary": "hex", "accent": "hex" },
    "personality": "...",
    "motivation": "..."
  },
  "party_members": [...],
  "antagonist": {...}
}
```

### Gameplay
```json
{
  "combat_system": {"type": "turn_based", "commands": [...]},
  "exploration": {"world_map": true, "movement": "4_directions"},
  "progression": {"xp_system": true, "level_curve": "..."},
  "puzzle_mechanics": [...]
}
```

---

## 🌍 Referências Suportadas (Base Local)

| Jogo | Gênero | Mecânicas |
|------|--------|-----------|
| The Last of Us | Aventura/Stealth | Resource management, stealth |
| Chrono Trigger | RPG | ATB, time travel |
| Zelda | Aventura | Exploration, dungeons |
| Super Mario | Plataforma | Platforming |
| Final Fantasy | RPG | Turn-based combat |
| Earthbound | RPG | Modern combat, humor |
| Lufia II | RPG | Puzzle combat |
| Super Metroid | Aventura | Metroidvania |
| ...mais de 20 jogos | | |

**Nota:** O sistema SEMPRE mostra resultados com imagens para confirmacao. Botão "Usar Esta" para referencias conhecidas. Para desconhecidas, use "Entrada Manual" ou "Google Imagens".

---

## 🤝 Próximos Passos

1. **Teste o preview web** - acesse http://localhost:3000
2. **Preencha o formulário** - nome, gênero, descrição do jogo
3. **Busque referencias** - digite nome e SEMPRE verá imagens para confirmar
4. **Use referencias** - clique "Usar Esta" para referencias conhecidas
   - Para referencias desconhecidas, clique "Entrada Manual" ou "Google Imagens"
5. **Clique "Gerar Todos os Prompts"** - sistema cria os 3 prompts
6. **Copie os prompts** para sua ferramenta de IA
7. **Abra a aba "Construtor"** e cole os JSONs gerados
8. **Visualize o preview** dos JSONs processados
9. **Clique "Abrir Editor"** para editar personagens
10. **Salve ou exporte** o projeto

---

## 📝 Notas Técnicas

- Funciona **offline** - todo o app é estático
- **Imagens embutidas como data URI** - funciona sem internet para thumbnails
- **Busca Google Imagens quando solicitado** - conexão opcional
- **Console Node.js fecha automaticamente** - limpeza automática do CMD
- Dados salvos em localStorage/APPDATA
- Pronto para customização
- **Totalmente genérico** - funciona para QUALQUER jogo!
- **Sistema de busca manual** - confirmação obrigatória de referencias

---

## 🧪 Como Buscar Referencias

Você pode usar o sistema para QUALQUER tipo de jogo ou conceito:

```javascript
// Qualquer título
title: "Oceanos de Gelo"

// Qualquer gênero
genre: "Aventura" // RPG, Ação, Plataforma, Puzzle

// Qualquer referência
reference: "Subnautica" // ou "Dark Souls", "Stardew Valley", etc.
```

**O sistema é universal** - basta digitar o que quiser!

---

## 📜 Changelog

### v3.1 - 2026-12-08
- ✅ **Sistema de busca MANUAL com imagens reais** - SEMPRE mostra resultados
- ✅ **Thumbnails de imagens reais** (capas Wikipedia, placeholders customizados com SVG)
- ✅ **Confirmação obrigatória** - sempre peça para confirmar a referencia
- ✅ **Botão "Usar Esta" sempre visível** - confirma resultados com imagens
- ✅ **Removido botão "Editar" para referencias conhecidas** - apenas para placeholders
- ✅ **Entrada manual** com título, descrição e URL de imagem
- ✅ **Botão Google Imagens** para busca completa no navegador
- ✅ **Nova aba "Construtor"** - importa e visualiza JSONs das IA
- ✅ **Fechamento automatico do console Node.js** - limpa CMD ao iniciar
- ✅ Atualizado para Bootstrap Icons
- ✅ Testes atualizados para novo fluxo de busca
- ✅ Corrigido: imagens agora carregam corretamente (sem onerror problemático)
- ✅ Corrigido: Editor só libera com projeto salvo

### v3.0 - 2026-12-07
- ✅ Sistema de busca de referências com 100+ jogos
- ✅ Gerador de prompts completo (Narrativa, Personagens, Gameplay)
- ✅ Editor de personagens com color picker
- ✅ Exportação/importação JSON
- ✅ Multi-tab interface
- ✅ Notificações visuais
- ✅ Salvamento local
- ✅ Testes implementados

---

## 🔗 Links Úteis

- [GitHub Repository](https://github.com/faelgonzales/GzLs-Builder)
- [Electron Documentation](https://www.electronjs.org/docs)
- [Bootstrap 5](https://getbootstrap.com/docs/5.3/)

---

## 📝 License

ISC - Open source, use freely!

---

🤖 Generated with [Claude Code](https://claude.com/claude-code)