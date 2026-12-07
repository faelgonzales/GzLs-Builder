// GzLs Builder v2.0 - Sistema de Geração de Jogos
// Funciona 100% offline - sem dependências externas

const GAME_GENRES = {
  RPG: {
    combat: "Active Time Battle",
    exploration: "Overworld map with towns and dungeons",
    progression: "Level up stats and learn abilities"
  },
  Aventura: {
    combat: "Turn-based simple combat",
    exploration: "Puzzle-solving and story choices",
    progression: "Item collection and story branches"
  },
  Acao: {
    combat: "Real-time combat with button mashing",
    exploration: "Side-scrolling levels with secrets",
    progression: "Power-ups and weapon upgrades"
  },
  Plataforma: {
    combat: "Jump and attack mechanics",
    exploration: "Platforming with checkpoints",
    progression: "Double jump, special moves"
  },
  Puzzle: {
    combat: "Logic-based challenges",
    exploration: "Environmental puzzles",
    progression: "New puzzle mechanics unlocked"
  }
};

// Notificações
function showNotification(message, type = 'info') {
  const Toast = document.createElement('div');
  Toast.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
  Toast.style.top = '20px';
  Toast.style.right = '20px';
  Toast.style.zIndex = '9999';
  Toast.style.maxWidth = '400px';
  Toast.style.animation = 'fadeInDown 0.3s';
  Toast.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: space-between;">
      <span>${type === 'error' ? '⚠️' : '✅'} ${message}</span>
      <button type="button" onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; color: white; cursor: pointer; font-size: 1.2rem;">×</button>
    </div>
  `;
  document.body.appendChild(Toast);
  setTimeout(() => Toast.remove(), 5000);
}

// Busca de referências (base de dados local)
const KNOWN_REFERENCES = {
  'Chrono Trigger': {
    name: 'Chrono Trigger',
    type: 'Jogo SNES',
    description: 'JRPG clássico da Nintendo com sistema de batalha por turnos e viagem no tempo',
    compatible: true,
    genre: 'RPG',
    mechanics: ['ATB', 'Time travel', 'New Game+', 'Multiple endings'],
    characters: ['Crono (Protagonista)', 'Lucca (Mágico)', 'Frog (Cavaleiro)']
  },
  'Zelda': {
    name: 'The Legend of Zelda',
    type: 'Jogo SNES',
    description: 'Aventura épica com mapa aberto e dungeons cheias de mistério',
    compatible: true,
    genre: 'Aventura',
    mechanics: ['World map exploration', 'Dungeon puzzles', 'Item collection']
  },
  'Super Mario': {
    name: 'Super Mario World',
    type: 'Jogo SNES',
    description: 'Plataforma clássica com Yoshi e mundos coloridos',
    compatible: true,
    genre: 'Plataforma',
    mechanics: ['Double jump', 'Yoshi mount', 'Secret exits']
  },
  'Final Fantasy': {
    name: 'Final Fantasy VI',
    type: 'Jogo SNES',
    description: 'RPG com história emocional e sistema de batalha por turnos',
    compatible: true,
    genre: 'RPG',
    mechanics: ['Active Time Battle', 'ESV magic system', 'Character death']
  },
  'Earthbound': {
    name: 'Earthbound',
    type: 'Jogo SNES',
    description: 'RPG com humor e combate por turnos moderno',
    compatible: true,
    genre: 'RPG',
    mechanics: ['PSI abilities', 'Road trip theme', 'Absurdist humor']
  },
  'Link to the Past': {
    name: 'A Link to the Past',
    type: 'Jogo SNES',
    description: 'The Legend of Zelda clássico com mundo interconectado',
    compatible: true,
    genre: 'Aventura',
    mechanics: ['Light/Dark world', 'Sword progression', 'Puzzle dungeons']
  },
  'Donkey Kong': {
    name: 'Donkey Kong Country',
    type: 'Jogo SNES',
    description: 'Plataforma com gráficos 3D renderizados',
    compatible: true,
    genre: 'Plataforma',
    mechanics: ['Barrel roll', 'Animal buddies', 'Collectibles']
  }
};

// Busca de referência
function searchReference() {
  const input = document.getElementById('referenceInput').value.trim();

  if (!input) {
    showNotification('Digite um título para buscar referência', 'error');
    return;
  }

  const resultDiv = document.getElementById('referenceResult');

  // Normaliza a busca
  const normalizedInput = input.toLowerCase();
  let found = null;

  // Busca na base local
  for (const [key, ref] of Object.entries(KNOWN_REFERENCES)) {
    if (key.toLowerCase().includes(normalizedInput) || normalizedInput.includes(key.toLowerCase())) {
      found = ref;
      break;
    }
  }

  if (found) {
    resultDiv.innerHTML = `
      <div class="d-flex justify-content-between align-items-start">
        <div>
          <strong>✓ Referência detectada:</strong><br>
          ${found.description}<br>
          <small class="text-muted">Tipo: ${found.type} | Gênero: ${found.genre}</small><br>
          <small class="text-muted">Mecânicas: ${found.mechanics.slice(0, 3).join(', ')}...</small>
        </div>
        <button class="snes-btn btn" onclick="useReference('${found.name}')">
          Usar Referência
        </button>
      </div>
    `;
  } else {
    resultDiv.innerHTML = `
      <div class="d-flex justify-content-between align-items-start">
        <div>
          <strong>❓ Referência não mapeada:</strong><br>
          "${input}"<br>
          <small class="text-muted">Vou usar como referência geral</small>
        </div>
        <button class="snes-btn btn" onclick="useReference('${input}')">
          Usar Mesmo Assim
        </button>
      </div>
    `;
  }

  resultDiv.classList.remove('d-none', 'alert-info');
  resultDiv.classList.add('alert-success');
}

function useReference(name) {
  document.getElementById('gameConcept').innerHTML = `
    <div class="mb-3">
      <strong>Referência adicionada:</strong> ${name}
    </div>
    <button class="snes-btn btn" onclick="generateAll()">Continuar</button>
  `;
  document.getElementById('referenceResult').innerHTML = '';
  document.getElementById('referenceResult').classList.add('d-none');
  showNotification('✅ Referência usada!', 'success');
}

// Construtor de Prompts
class PromptBuilder {
  constructor(title, description, genre, reference = null) {
    this.title = title;
    this.description = description || '';
    this.genre = genre;
    this.reference = reference;
  }

  buildNarrative() {
    const genreInfo = GAME_GENRES[this.genre] || GAME_GENRES.RPG;
    const refText = this.reference ? `\n\nREFERÊNCIA: ${this.reference}` : '';

    return {
      system: `Você é um roteirista de jogos para SNES. Crie uma narrativa completa para o jogo "${this.title}".

INSTRUÇÕES:
1. Crie uma história envolvente com início, meio e fim
2. Defina universo, conflitos e temas principais
3. Forneça detalhamento de eventos-chave
4. Inclua ganchos para gameplay
5. Use referência de jogos SNES clássicos como inspiração`,
      user: `

IDEIA DO JOGO: ${this.title}
Descrição: ${this.description}
Gênero: ${this.genre || 'action-adventure'}
${refText}

FORMATO: JSON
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

Responda APENAS com o JSON acima, sem explicações adicionais.`,
      format: 'json',
      temperature: 0.7,
      max_tokens: 1500
    };
  }

  buildCharacters() {
    const genreInfo = GAME_GENRES[this.genre] || GAME_GENRES.RPG;
    const refText = this.reference ? `\nREFERÊNCIA: ${this.reference}` : '';

    return {
      system: `Você é um designer de personagens para jogos SNES. Crie personagens para o jogo "${this.title}".

INSTRUÇÕES:
1. Crie 1 protagonista com motivação clara
2. Crie 3-5 NPCs com personalidades distintas
3. Defina aparência (baseado na paleta SNES de 4 cores por sprite)
4. Inclua história, motivações e arcos de personagem
5. Use referência de personagens clássicos de SNES como inspiração`,
      user: `

IDEIA DO JOGO: ${this.title}
Descrição: ${this.description}
Gênero: ${this.genre || 'action-adventure'}
${refText}

FORMATO: JSON
```json
{
  "protagonist": {
    "name": "...",
    "role": "Protagonista principal",
    "age": 25,
    "appearance": { "primary": "hex", "secondary": "hex", "accent": "hex", "description": "..." },
    "personality": "...",
    "background": "...",
    "motivation": "...",
    "visual_style": "..."
  },
  "party_members": [
    {
      "name": "...",
      "role": "...",
      "appearance": { "colors": ["hex", "hex", "hex", "hex"] },
      "personality": "...",
      "secret": "..."
    }
  ],
  "antagonist": {
    "name": "...",
    "motivation": "...",
    "appearance": { "primary": "hex", "secondary": "hex" }
  },
  "key_npcs": [
    { "name": "...", "role": "...", "relationship": "..." }
  ]
}
```

Responda APENAS com o JSON acima.`,
      format: 'json',
      temperature: 0.8,
      max_tokens: 1200
    };
  }

  buildGameplay() {
    const genreInfo = GAME_GENRES[this.genre] || GAME_GENRES.RPG;
    const refText = this.reference ? `\nREFERÊNCIA: ${this.reference}` : '';

    return {
      system: `Você é um designer de jogos para SNES. Crie mecânicas de gameplay para o jogo "${this.title}".

INSTRUÇÕES:
1. Defina sistema de combate (${genreInfo.combat})
2. Crie sistemas de progressão
3. Inclua puzzles, desafios e QTEs
4. Defina controles e mecânicas SNES padrão
5. Use referência de jogos SNES clássicos como inspiração`,
      user: `

IDEIA: ${this.title}
GÊNERO: ${this.genre || 'action-adventure'}
Descrição: ${this.description}
${refText}

FORMATO: JSON
```json
{
  "title": "Nome do jogo",
  "genre": "Gênero",
  "core_mechanics": ["movimento", "interação", "combate"],
  "combat_system": {
    "type": "turn_based|active_time_battle|real_time",
    "commands": ["ataque", "magia", "item", "fuga"],
    "damage_formula": "Formula física",
    "status_effects": ["veneno", "paralisia"]
  },
  "exploration": {
    "world_map": true,
    "movement": "4_directions|8_directions",
    "interactables": ["chest", "npc", "sign", "door", "switch", "lever"]
  },
  "progression": {
    "xp_system": true,
    "level_curve": "curva de XP",
    "abilities": ["...", "..."],
    "item_system": true
  },
  "puzzle_mechanics": ["...", "..."],
  "enemies": ["...", "..."],
  "game_over_conditions": ["morte do protagonista", "fracasso"]
}
```

Responda APENAS com o JSON acima.`,
      format: 'json',
      temperature: 0.7,
      max_tokens: 1500
    };
  }
}

// Funções globais chamadas pelos botões
function generateNarrative() {
  const title = document.getElementById('gameTitle').value.trim();
  const description = document.getElementById('gameDescription').value.trim();
  const genre = document.getElementById('gameGenre').value;

  if (!title) {
    showNotification('Insira o nome do jogo primeiro', 'error');
    return;
  }

  const builder = new PromptBuilder(title, description, genre);
  const prompt = builder.buildNarrative();

  const textarea = document.getElementById('narrativePrompt');
  textarea.value = JSON.stringify(prompt, null, 2);

  document.getElementById('promptsSection').classList.remove('d-none');
  showNotification('✅ Prompt de narrativa gerado! Copie para sua IA:', 'success');
}

function generateCharacters() {
  const title = document.getElementById('gameTitle').value.trim();
  const description = document.getElementById('gameDescription').value.trim();
  const genre = document.getElementById('gameGenre').value;

  if (!title) {
    showNotification('Insira o nome do jogo primeiro', 'error');
    return;
  }

  const builder = new PromptBuilder(title, description, genre);
  const prompt = builder.buildCharacters();

  const textarea = document.getElementById('characterPrompt');
  textarea.value = JSON.stringify(prompt, null, 2);

  showNotification('✅ Prompt de personagens gerado!', 'success');
}

function generateGameplay() {
  const title = document.getElementById('gameTitle').value.trim();
  const description = document.getElementById('gameDescription').value.trim();
  const genre = document.getElementById('gameGenre').value;

  if (!title) {
    showNotification('Insira o nome do jogo primeiro', 'error');
    return;
  }

  const builder = new PromptBuilder(title, description, genre);
  const prompt = builder.buildGameplay();

  const textarea = document.getElementById('gameplayPrompt');
  textarea.value = JSON.stringify(prompt, null, 2);

  showNotification('✅ Prompt de gameplay gerado!', 'success');
}

function generateAll() {
  const title = document.getElementById('gameTitle').value.trim();
  const description = document.getElementById('gameDescription').value.trim();
  const genre = document.getElementById('gameGenre').value;
  const reference = document.getElementById('referenceResult').innerHTML.includes('Usar') ? 'Detectado' : null;

  if (!title) {
    showNotification('Insira o nome do jogo primeiro', 'error');
    return;
  }

  const builder = new PromptBuilder(title, description, genre, reference);

  // Generate all prompts
  document.getElementById('narrativePrompt').value = JSON.stringify(builder.buildNarrative(), null, 2);
  document.getElementById('characterPrompt').value = JSON.stringify(builder.buildCharacters(), null, 2);
  document.getElementById('gameplayPrompt').value = JSON.stringify(builder.buildGameplay(), null, 2);

  document.getElementById('promptsSection').classList.remove('d-none');
  document.getElementById('gameConceptSection').classList.remove('d-none');

  showNotification('🎉 Todos os prompts gerados! Copie para sua IA.', 'success');
}

function copyPrompt(type) {
  const textarea = document.getElementById(`${type}Prompt`);
  textarea.select();
  document.execCommand('copy');
  showNotification(`✅ ${type.charAt(0).toUpperCase() + type.slice(1)} copiado!`, 'success');
}

function saveProject() {
  const title = document.getElementById('gameTitle').value.trim() || 'Novo Jogo';
  const genre = document.getElementById('gameGenre').value || 'RPG';
  const description = document.getElementById('gameDescription').value.trim();

  const project = {
    metadata: {
      name: title + '-' + Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    game: {
      title: title,
      description: description,
      genre: genre
    },
    prompts: {
      narrative: document.getElementById('narrativePrompt').value,
      characters: document.getElementById('characterPrompt').value,
      gameplay: document.getElementById('gameplayPrompt').value
    }
  };

  // Salvar em localStorage
  localStorage.setItem('gzls-project-' + Date.now(), JSON.stringify(project));

  document.getElementById('gameConcept').innerHTML = `
    <div class="row">
      <div class="col-md-4 text-center">
        <div style="font-size: 2rem; color: var(--snes-red);">🏰</div>
        <h6>Narrativa</h6>
        <p class="text-muted small">História envolvente</p>
      </div>
      <div class="col-md-4 text-center">
        <div style="font-size: 2rem; color: var(--snes-red);">🎭</div>
        <h6>Personagens</h6>
        <p class="text-muted small">Design SNES 4-core</p>
      </div>
      <div class="col-md-4 text-center">
        <div style="font-size: 2rem; color: var(--snes-red);">🎮</div>
        <h6>Gameplay</h6>
        <p class="text-muted small">Mecânicas para SNES</p>
      </div>
    </div>
    <div class="mt-3 text-center">
      <small class="text-muted">✅ Projeto salvo! Exporte os dados JSON para usar com sua IA preferida.</small>
    </div>
  `;

  showNotification(`✅ Projeto "${title}" salvo localmente!`, 'success');
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  console.log('GzLs Builder v2.0 carregado com sucesso!');
});