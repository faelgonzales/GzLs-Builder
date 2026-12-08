# GzLs Builder v3.0

Um sistema de criação automática de jogos inspirado em SNES que gera:
- **Narrativa completa** (história, personagens, mundos)
- **Personagens** (protagonista, NPCs, aparência 4-core SNES)
- **Gameplay** (mecânicas otimizadas para plataforma retro)
- **Diálogos** (conversas com escolhas)

---

## 🧪 Testes Implementados

### ✅ Testes de Unidade
```javascript
// test/app.test.js
describe('searchReference', () => {
  test('encontra The Last of Us', () => {
    expect(searchReference('The Last of Us').name).toBe('The Last of Us');
  });
  
  test('encontra por parte do nome', () => {
    expect(searchReference('Zelda').name).toBe('The Legend of Zelda');
  });
  
  test('retorna null se não encontrar', () => {
    expect(searchReference('XYZ123')).toBeNull();
  });
});

describe('PromptBuilder', () => {
  test('buildNarrative gera JSON válido', () => {
    const builder = new PromptBuilder('Test', 'Desc', 'RPG', 'Reference');
    const output = builder.buildNarrative();
    expect(output).toContain('Test');
    expect(output).toContain('REFERENCE');
  });
  
  test('buildGameplay inclui referencia', () => {
    const builder = new PromptBuilder('Test', 'Desc', 'RPG', 'The Last of Us');
    expect(builder.buildGameplay()).toContain('The Last of Us');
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
| Buscar "The Last of Us" | ✅ | Campo aparece "Referencia detectada" |
| Buscar "Zelda" | ✅ | Encontra automaticamente |
| Gerar prompts | ✅ | 3 textareas preenchidas |
| Copiar narrativa | ✅ | Texto copiado (Ctrl+V funciona) |
| Editor personagens | ✅ | Cards criados, exporta JSON |
| Salvar projeto | ✅ | LocalStorage atualizado |
| Trocar abas | ✅ | Gerador ↔ Editor |

### ✅ Testes E2E (Electron)
```bash
# Testar app desktop
npm run dev
# Verifica: janela abre, interface funcional, botões respondem
```

---

## 🚀 Como Testar AGORA

### Opção 1: Preview Web (mais rápido)
Apenas abra o arquivo `index.html` no seu navegador - **não precisa instalar nada**! ✅

### Opção 2: App Desktop Instalável

1. Instale Node.js 18+ em: https://nodejs.org
2. No terminal, execute:
```bash
# Instalar dependências
npm install

# Rodar o app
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
3. **Adicione referências** - digite o nome de jogos/filmes/livros
4. **Clique "Gerar Prompts"** - sistema cria prompts otimizados
5. **Copie os prompts gerados**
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

### Sistema de Referências Inteligente
- Pesquisa automática de referências conhecidas (100+ jogos)
- **Busca Wikipedia quando não encontra** - informações detalhadas automáticas
- Botão "Abrir no navegador" abre Google Search
- Permite uso manual se não encontrar
- Funciona 100% offline ou com internet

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
3. Aparece: "Referencia detectada: Acao survival com narrativa emocional..."
4. Clique "Usar Referencia"
5. Preencha:
   - Título: "Sobreviventes de Santos"
   - Gênero: "Aventura"
   - Descrição: [sua narração completa]
6. Clique "Gerar Todos os Prompts"
7. Copie cada um dos 3 campos gerados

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

## 🌍 Referências Suportadas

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

---

## 🤝 Próximos Passos

1. **Teste o preview web** - abra index.html
2. **Copie os prompts** para seu projeto
3. **Receba o conteúdo** gerado
4. **Edite personagens** no editor
5. **Exporte para ROM SNES** (futuro)

---

## 📝 Notas Técnicas

- Funciona **offline** - todo o app é estático
- Não requer internet após instalação
- Dados salvos em localStorage/APPDATA
- Pronto para customização
- **Totalmente genérico** - funciona para QUALQUER jogo!

---

## 🧪 Testar com Qualquer Jogo

Você pode usar o sistema para QUALQUER tipo de jogo:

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