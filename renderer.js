// GzLs Builder - Frontend Renderer v2
// Handles UI interactions and prompt generation

// Notification system
function showNotification(message, type = 'info') {
  const Toast = document.createElement('div');
  Toast.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
  Toast.style.top = '20px';
  Toast.style.right = '20px';
  Toast.style.zIndex = '9999';
  Toast.style.maxWidth = '400px';
  Toast.style.animation = 'fadeInDown 0.3s';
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

  // Show prompts section
  document.getElementById('promptsSection').classList.remove('d-none');
  showNotification('Prompt de narrativa gerado! Copie para sua IA:', 'success');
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
  const title = document.getElementById('gameTitle').value.trim();
  if (!title) {
    showNotification('Insira o nome do jogo primeiro', 'error');
    return;
  }

  // Clear previous outputs
  document.getElementById('narrativePrompt').value = '';
  document.getElementById('characterPrompt').value = '';
  document.getElementById('gameplayPrompt').value = '';

  // Show prompts section
  document.getElementById('promptsSection').classList.remove('d-none');

  // Generate all
  generateNarrative();

  setTimeout(() => {
    generateCharacters();
    showNotification('Gerando personagens...', 'info');
  }, 500);

  setTimeout(() => {
    generateGameplay();
    showNotification('Todos os prompts gerados! Copie para suas IAs.', 'success');
  }, 1000);

  // Show game concept
  document.getElementById('gameConceptSection').classList.remove('d-none');
  const concept = document.getElementById('gameConcept');
  concept.innerHTML = `
    <div class="row">
      <div class="col-md-4 text-center">
        <i class="bi bi-journal-text fs-1 text-success mb-2"></i>
        <h6>Narrativa</h6>
        <p class="text-muted small">História envolvente com conflitos e temas</p>
      </div>
      <div class="col-md-4 text-center">
        <i class="bi bi-person-badge fs-1 text-info mb-2"></i>
        <h6>Personagens</h6>
        <p class="text-muted small">Protagonista, NPCs e antagonista com design</p>
      </div>
      <div class="col-md-4 text-center">
        <i class="bi bi-controller fs-1 text-warning mb-2"></i>
        <h6>Gameplay</h6>
        <p class="text-muted small">Mecânicas otimizadas para SNES</p>
      </div>
    </div>
    <div class="mt-3 text-center">
      <button class="snes-btn btn" onclick="exportProject()">
        <i class="bi bi-download"></i> Exportar para .SFC
      </button>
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

// Export project (placeholder)
function exportProject() {
  const title = document.getElementById('gameTitle').value.trim() || 'Novo Jogo';
  const genre = document.getElementById('gameGenre').value;
  const description = document.getElementById('gameDescription').value.trim();

  showNotification('Exportação para .SFC em desenvolvimento...', 'info');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  console.log('GzLs Builder Renderer Loaded');
});