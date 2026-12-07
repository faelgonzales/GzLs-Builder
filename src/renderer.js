// GzLs Builder - Frontend Renderer
// Handles UI interactions and API calls

const API_BASE = 'http://localhost:3001';

// Show notification
function showNotification(message, type = 'info') {
  const Toast = document.createElement('div');
  Toast.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
  Toast.style.top = '20px';
  Toast.style.right = '20px';
  Toast.style.zIndex = '9999';
  Toast.style.maxWidth = '400px';
  Toast.role = 'alert';
  Toast.innerHTML = `
    ${type === 'error' ? '<i class="bi bi-exclamation-triangle me-2"></i>' : '<i class="bi bi-check-circle me-2"></i>'}
    ${message}
    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
  `;
  document.body.appendChild(Toast);
  setTimeout(() => Toast.remove(), 5000);
}

// Generate Narrative Prompt
function generateNarrative() {
  const title = document.getElementById('gameTitle').value.trim();
  const genre = document.getElementById('gameGenre').value;
  const description = document.getElementById('gameDescription').value.trim();
  const referenceGame = document.getElementById('referenceGame').value.trim();

  if (!title) {
    showNotification('Por favor, insira o nome do jogo', 'error');
    return;
  }

  const prompt = {
    system: `Você é um roteirista de jogos para SNES. Crie uma narrativa completa para o jogo "${title}".

INSTRUÇÕES:
1. Crie uma história envolvente com início, meio e fim
2. Defina universo, conflitos e temas principais
3. Forneça detalhamento de eventos-chave
4. Inclua ganchos para gameplay
5. Use referência de jogos SNES clássicos como inspiração`,
    user: `

IDEIA DO JOGO: ${title}
Descrição: ${description || 'Não fornecida'}
Gênero: ${genre || 'action-adventure'}
${referenceGame ? `Referência de jogo: ${referenceGame}` : ''}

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

  const textarea = document.getElementById('narrativePrompt');
  textarea.value = JSON.stringify(prompt, null, 2);

  document.getElementById('promptsSection').classList.remove('d-none');
  showNotification('Prompt de narrativa gerado! Copie e cole em sua IA de preferência.', 'success');
}

// Generate Characters Prompt
function generateCharacters() {
  const title = document.getElementById('gameTitle').value.trim();
  const genre = document.getElementById('gameGenre').value;
  const description = document.getElementById('gameDescription').value.trim();
  const referenceGame = document.getElementById('referenceGame').value.trim();

  const prompt = {
    system: `Você é um designer de personagens para jogos SNES. Crie personagens para o jogo "${title}".

INSTRUÇÕES:
1. Crie 1 protagonista com motivação clara
2. Crie 3-5 NPCs com personalidades distintas
3. Defina aparência (baseado na paleta SNES de 4 cores por sprite)
4. Inclua história, motivações e arcos de personagem
5. Use referência de personagens clássicos de SNES como inspiração`,
    user: `

IDEIA DO JOGO: ${title}
Descrição: ${description || 'Não fornecida'}
Gênero: ${genre || 'action-adventure'}
${referenceGame ? `Referência: ${referenceGame}` : ''}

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
    "appearance": { ... }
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

  const textarea = document.getElementById('characterPrompt');
  textarea.value = JSON.stringify(prompt, null, 2);

  showNotification('Prompt de personagens gerado!', 'success');
}

// Generate Gameplay Prompt
function generateGameplay() {
  const title = document.getElementById('gameTitle').value.trim();
  const genre = document.getElementById('gameGenre').value;
  const description = document.getElementById('gameDescription').value.trim();
  const referenceGame = document.getElementById('referenceGame').value.trim();

  const prompt = {
    system: `Você é um designer de jogos para SNES. Crie mecânicas de gameplay para o jogo "${title}".

INSTRUÇÕES:
1. Defina sistema de combate (turn-based, ATB, etc)
2. Crie sistemas de progressão
3. Inclua puzzles, desafios e QTEs
4. Defina controles e mecânicas SNES padrão
5. Use referência de jogos SNES clássicos como inspiração`,
    user: `

IDEIA: ${title}
GÊNERO: ${genre || 'action-adventure'}
Descrição: ${description || 'Não fornecida'}
${referenceGame ? `Referência de mecânicas: ${referenceGame}` : ''}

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

  const textarea = document.getElementById('gameplayPrompt');
  textarea.value = JSON.stringify(prompt, null, 2);

  showNotification('Prompt de gameplay gerado!', 'success');
}

// Generate All Prompts
function generateAll() {
  generateNarrative();
  setTimeout(() => {
    const charArea = document.getElementById('characterPrompt');
    if (charArea.value) charArea.value = '';
    const gameplayArea = document.getElementById('gameplayPrompt');
    if (gameplayArea.value) gameplayArea.value = '';

    generateCharacters();
    showNotification('Gerando personagens...', 'info');
  }, 500);

  setTimeout(() => {
    generateGameplay();
    showNotification('Todos os prompts gerados! Copie para suas IAs.', 'success');
  }, 1000);

  document.getElementById('gameConceptSection').classList.remove('d-none');
  const concept = document.getElementById('gameConcept');
  concept.innerHTML = `
    <div class="row">
      <div class="col-md-4">
        <h6>Narrativa</h6>
        <p class="text-muted">História envolvente com conflitos e temas</p>
      </div>
      <div class="col-md-4">
        <h6>Personagens</h6>
        <p class="text-muted">Protagonista, NPCs e antagonista com design</p>
      </div>
      <div class="col-md-4">
        <h6>Gameplay</h6>
        <p class="text-muted">Mecânicas otimizadas para SNES</p>
      </div>
    </div>
  `;
}

// Copy to Clipboard
function copyPrompt(type) {
  const textarea = document.getElementById(`${type}Prompt`);
  textarea.select();
  document.execCommand('copy');
  showNotification(`${type.charAt(0).toUpperCase() + type.slice(1)} copiado!`, 'success');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  console.log('GzLs Builder Renderer Loaded');
});