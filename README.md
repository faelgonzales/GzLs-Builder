# GzLs Builder

Um sistema de criação automática de jogos para SNES que gera:
- **Narrativa completa** (história, personagens, mundos)
- **Personagens** (protagonista, NPCs, aparência 4-core SNES)
- **Gameplay** (mecânicas otimizadas para plataforma retro)
- **Diálogos** (conversas com escolhas)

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

## 🎮 Como Usar

1. **Abra o app** - interface clean estilo SNES
2. **Preencha o formulário**: nome do jogo, gênero, descrição
3. **Adicione referências** - digite o nome de jogos/filmes/livros
4. **Clique "Gerar Prompts"** - sistema cria prompts otimizados
5. **Copie para sua IA** - ChatGPT, Claude, Bard, etc.
6. **Receba o conteúdo gerado** - história, personagens, gameplay
7. **Salve o projeto** - dados salvos localmente

## 📦 Estrutura do Projeto

```
GzLs-Builder/
├── index.html          # Interface web (funciona offline!)
├── app.js              # Lógica principal
├── main.js             # Processo principal Electron
├── package.json        # Configuração npm
├── build/
│   └── icon.ico        # Ícone do app
└── assets/             # Recursos
```

## ✨ Funcionalidades

### Gerador de Prompts
- ✅ Narrativa: história completa com eventos e temas
- ✅ Personagens: design SNES 4-core, personalidades
- ✅ Gameplay: mecânicas otimizadas para o gênero escolhido

### Sistema de Referências Inteligente
- Pesquisa automática de referências conhecidas
- Pergunta se a referência está correta
- Permite uso manual se não encontrar

### Design SNES-style
- Interface inspirada em jogos de 1990
- Paleta de cores retro
- Controles fictícios (ATB, turns, etc.)

### Exportação
- JSON estruturado para importação
- Salvamento local automático
- Compatível com qualquer IA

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

## 🤝 Próximos Passos

1. **Teste o preview web** - abra index.html
2. **Copie os prompts** para sua IA favorita
3. **Receba o conteúdo** gerado
4. **Edite personagens** no editor
5. **Exporte para ROM SNES** (futuro)

## 📝 Notas Técnicas

- Funciona **offline** - todo o app é estático
- Não requer internet após instalação
- Dados salvos em localStorage/APPDATA
- Pronto para customização

---

*Gerado com ❤️ por Claude Code*