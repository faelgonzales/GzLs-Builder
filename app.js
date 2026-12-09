// GzLs Builder v3.0 - Sistema de Geracao de Jogos
// Construtor como motor principal

let currentReference = null;

// Notificacoes
function showNotification(message, type = 'info') {
  const Toast = document.createElement('div');
  Toast.className = 'alert alert-' + type + ' alert-dismissible fade show position-fixed';
  Toast.style.top = '20px';
  Toast.style.right = '20px';
  Toast.style.zIndex = '9999';
  Toast.style.maxWidth = '400px';
  Toast.style.animation = 'fadeInDown 0.3s';
  Toast.innerHTML = '<div><span>' + (type === 'error' ? 'WARN; ' : 'OK; ') + message + '</span><button onclick="this.parentElement.parentElement.remove()" style="background:none;border:none;color:white;cursor:pointer;font-size:1.2rem;">X</button></div>';
  document.body.appendChild(Toast);
  setTimeout(function() { Toast.remove(); }, 5000);
}

// Helper para obter imagem de capa
function getWikiImageForTitle(title) {
  const initials = title ? title.substring(0, 2).toUpperCase() : '??';
  return 'data:image/svg+xml;base64,' + btoa('<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60"><rect width="60" height="60" fill="#16213e"/><text x="30" y="40" font-size="20" fill="#00ff00" text-anchor="middle" font-family="Arial">' + initials + '</text></svg>');
}

// Funcao auxiliar para escape de HTML
function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Construtor de Prompts - Motor Principal
class PromptBuilder {
  constructor(title, description, genre, reference = null) {
    this.title = title;
    this.description = description || '';
    this.genre = genre;
    this.reference = reference;
  }

  buildNarrative() {
    const refText = this.reference ? '\n\nREFERENCIA: ' + this.reference : '';
    return 'Voce e um roteirista de jogos para SNES. Crie uma narrativa completa para o jogo "' + this.title + '".\n\nINSTRUCAOES:\n1. Crie umahistoria envolvente com inicio, meio e fim\n2. Defina universo, conflitos e temas principais\n3. Forneca detalhamento de eventos-chave\n4. Inclua ganchos para gameplay\n5. Use referencia de jogos clasicos como inspiracao\n\nIDEA DO JOGO: ' + this.title + '\nDescricao: ' + this.description + '\nGenero: ' + (this.genre || 'action-adventure') + refText + '\n\nFORMATO: JSON';
  }

  buildCharacters() {
    const refText = this.reference ? '\nREFERENCIA: ' + this.reference : '';
    return 'Voce e um designer de personagens para jogos SNES. Crie personagens para o jogo "' + this.title + '".\n\nINSTRUCAOES:\n1. Crie 1 protagonista com motivacao clara\n2. Crie 3-5 NPCs com personalidades distintas\n3. Defina apariancia com paleta de 4 cores\n4. Inclua historia e motivacoes\n\nIDEA DO JOGO: ' + this.title + '\nDescricao: ' + this.description + '\nGenero: ' + (this.genre || 'RPG') + refText + '\n\nFORMATO: JSON';
  }

  buildMecanicas() {
    const refText = this.reference ? '\nREFERENCIA: ' + this.reference : '';
    return 'Voce e um designer de jogos para SNES. Crie mecanicas de jogo para o jogo "' + this.title + '".\n\nINSTRUCAOES:\n1. Defina sistema de combate (turnos ou tempo real)\n2. Crie sistemas de progressao\n3. Inclua puzzles e desafios\n4. Defina controles SNES padrao\n\nIDEA: ' + this.title + '\nGENERO: ' + (this.genre || 'RPG') + '\nDescricao: ' + this.description + refText + '\n\nFORMATO: JSON';
  }
}

// Processa JSON do Construtor - Motor Principal
function processBuilderInput() {
  const title = document.getElementById('gameTitle').value.trim();
  const description = document.getElementById('gameDescription').value.trim();
  const genre = document.getElementById('gameGenre').value;
  const reference = currentReference;
  const narrativeText = document.getElementById('importedNarrative').value.trim();
  const charactersText = document.getElementById('importedCharacters').value.trim();
  const gameplayText = document.getElementById('importedGameplay').value.trim();

  if (!title) {
    showNotification('Insira o nome do jogo primeiro', 'error');
    return;
  }

  const builder = new PromptBuilder(title, description, genre, reference);

  // Gerar prompts automaticamente ou usar JSON importado
  if (!narrativeText) {
    document.getElementById('importedNarrative').value = builder.buildNarrative();
  }

  if (!charactersText) {
    document.getElementById('importedCharacters').value = builder.buildCharacters();
  }

  if (!gameplayText) {
    document.getElementById('importedGameplay').value = builder.buildMecanicas();
  }

  // Processar todos os JSONs
  processImportedJSON();
}

// Processa JSONs importados pelo construtor
function processImportedJSON() {
  const narrativeText = document.getElementById('importedNarrative').value.trim();
  const charactersText = document.getElementById('importedCharacters').value.trim();
  const gameplayText = document.getElementById('importedGameplay').value.trim();

  let hasJSON = narrativeText || charactersText || gameplayText;
  if (!hasJSON) {
    showNotification('Cole os JSONs gerados pela IA nos campos acima', 'warning');
    return;
  }

  const previewDiv = document.getElementById('builderPreview');
  const contentDiv = document.getElementById('builderContent');
  let html = '<div class="row g-3">';

  // Processa narrativa
  if (narrativeText) {
    try {
      const data = JSON.parse(narrativeText);
      html += '<div class="col-12 col-md-4"><div class="snes-card"><h6 class="mb-2 text-success">✓ Narrativa</h6><p class="text-muted small mb-1"><strong>' + escapeHtml(data.title || 'Título') + '</strong></p>';
      html += '<p class="text-muted small">' + escapeHtml(data.logline || data.intro || 'Descricao disponivel...').substring(0, 100) + '...</p></div></div>';
    } catch(e) {
      html += '<div class="col-12 col-md-4"><div class="snes-card"><h6 class="mb-2 text-warning">Narrativa</h6><p class="text-muted small">JSON invalido</p></div></div>';
    }
  }

  // Processa personagens
  if (charactersText) {
    try {
      const data = JSON.parse(charactersText);
      const chars = [];
      if (data.protagonist) chars.push(data.protagonist.name || 'Protagonista');
      if (data.key_npcs) chars.push(...data.key_npcs.map(n => n.name));
      html += '<div class="col-12 col-md-4"><div class="snes-card"><h6 class="mb-2 text-success">✓ Personagens</h6><p class="text-muted small">' + chars.join(', ') + '</p></div></div>';
    } catch(e) {
      html += '<div class="col-12 col-md-4"><div class="snes-card"><h6 class="mb-2 text-warning">Personagens</h6><p class="text-muted small">JSON invalido</p></div></div>';
    }
  }

  // Processa mecanicas
  if (gameplayText) {
    try {
      const data = JSON.parse(gameplayText);
      const mechanicType = data.combat_system?.type || data.mechanics?.type || 'turn_based';
      html += '<div class="col-12 col-md-4"><div class="snes-card"><h6 class="mb-2 text-success">✓ Mecanicas</h6><p class="text-muted small">' + escapeHtml(mechanicType) + '</p></div></div>';
    } catch(e) {
      html += '<div class="col-12 col-md-4"><div class="snes-card"><h6 class="mb-2 text-warning">Mecanicas</h6><p class="text-muted small">JSON invalido</p></div></div>';
    }
  }

  html += '</div>';
  contentDiv.innerHTML = html;
  previewDiv.classList.remove('d-none');
  showNotification('JSONs processados com sucesso!', 'success');
}

// Salvar projeto
function saveProject() {
  const title = document.getElementById('gameTitle').value.trim() || 'Novo Jogo';
  const genre = document.getElementById('gameGenre').value || 'RPG';
  const description = document.getElementById('gameDescription').value.trim();
  const narrativePrompt = document.getElementById('importedNarrative').value;
  const characterPrompt = document.getElementById('importedCharacters').value;
  const gameplayPrompt = document.getElementById('importedGameplay').value;

  const project = {
    metadata: { name: title + '-' + Date.now(), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), reference: currentReference },
    game: { title: title, description: description, genre: genre, reference: currentReference },
    prompts: { narrative: narrativePrompt, characters: characterPrompt, gameplay: gameplayPrompt },
    gameplay_suggestions: document.getElementById('gameplaySuggestions')?.value || ''
  };

  localStorage.setItem('gzls-project-latest', JSON.stringify(project));
  localStorage.setItem('gzls-project-' + Date.now(), JSON.stringify(project));
  document.getElementById('gameConcept').innerHTML = '<div class="snes-card"><h5 class="mb-3 text-success">✓ Projeto Salvo!</h5><p class="text-muted">Referencia: <strong>' + (currentReference || 'Nenhuma') + '</strong></p><div class="row mt-3"><div class="col-4 text-center"><div style="font-size: 1.5rem;">📖</div><small>Narrativa</small></div><div class="col-4 text-center"><div style="font-size: 1.5rem;">🎭</div><small>Personagens</small></div><div class="col-4 text-center"><div style="font-size: 1.5rem;">🎮</div><small>Mecanicas</small></div></div></div>';
  showNotification('Projeto salvo com sucesso!', 'success');
}

// Carregar projeto salvo
function loadLatestProject() {
  const data = localStorage.getItem('gzls-project-latest');
  if (data) {
    try {
      const project = JSON.parse(data);
      document.getElementById('gameTitle').value = project.game.title;
      document.getElementById('gameDescription').value = project.game.description;
      document.getElementById('gameGenre').value = project.game.genre;
      currentReference = project.game.reference || null;
      document.getElementById('importedNarrative').value = project.prompts.narrative;
      document.getElementById('importedCharacters').value = project.prompts.characters;
      document.getElementById('importedGameplay').value = project.prompts.gameplay;
      document.getElementById('gameplaySuggestions').value = project.gameplay_suggestions || '';
      document.getElementById('builderPreview').classList.remove('d-none');
      showNotification('Projeto carregado: ' + project.game.title, 'success');
    } catch(e) {
      showNotification('Erro ao carregar projeto', 'error');
    }
  } else {
    showNotification('Nenhum projeto salvo encontrado', 'info');
  }
}

// Navegacao entre abas
function showTab(tabName, clickedBtn) {
  document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active'));
  if (clickedBtn) {
    clickedBtn.classList.add('active');
  } else {
    document.querySelector('[onclick*="' + tabName + '"]').classList.add('active');
  }
  document.querySelectorAll('.tab-pane').forEach(el => el.classList.remove('active'));
  document.getElementById(tabName).classList.add('active');

  // Editor soh libera com projeto salvo
  if (tabName === 'editor') {
    const savedData = localStorage.getItem('gzls-project-latest');
    const lockedSection = document.getElementById('editorLocked');
    const unlockedSection = document.getElementById('characterEditorSection');

    if (!savedData && lockedSection) {
      lockedSection.classList.remove('d-none');
      if (unlockedSection) unlockedSection.classList.add('d-none');
    } else if (savedData && lockedSection) {
      lockedSection.classList.add('d-none');
      if (unlockedSection) unlockedSection.classList.remove('d-none');
    }
  }
}

// Character Editor Functions
function addCharacter() {
  const list = document.getElementById('characterList');
  const count = list.children.length;
  const card = document.createElement('div');
  card.className = 'snes-card mb-2';
  card.innerHTML = '<div style="display: flex; gap: 1rem; align-items: center;"><input type="text" placeholder="Nome" class="snes-input flex-grow-1" value="Personagem ' + (count + 1) + '"><input type="color" value="#ff0000" class="form-control"><button class="snes-btn btn-sm">Salvar</button></div>';
  list.appendChild(card);
}

function openCharacterEditor() {
  const savedData = localStorage.getItem('gzls-project-latest');
  if (!savedData) {
    showNotification('Nenhum projeto salvo! Crie um no Construtor primeiro', 'warning');
    showTab('builder');
    return;
  }

  const response = document.getElementById('aiResponseText')?.value.trim();
  if (!response) {
    showNotification('Cole a resposta da IA primeiro', 'error');
    return;
  }

  let characters = [];
  try {
    const data = JSON.parse(response);
    if (data.protagonist) characters.push({role: 'protagonist', name: data.protagonist.name || 'Protagonista', motivation: data.protagonist.motivation || data.protagonist.personality || '', color: data.protagonist.appearance?.primary || data.protagonist.appearance?.colors?.[0] || '#ff0000'});
    if (data.key_npcs) characters.push(...data.key_npcs.map(c => ({role: 'npc', name: c.name, motivation: c.relationship, color: '#00aaff'})));
  } catch(e) {
    showNotification('Formato JSON invalido', 'error');
    return;
  }

  let editorHTML = '<div style="display: flex; flex-wrap: wrap; gap: 15px;">';
  characters.forEach((char, idx) => {
    const id = 'char-' + idx;
    editorHTML += '<div class="snes-card" style="width: 280px;">' +
      '<h6 style="margin:0 0 0.5rem 0; color:var(--snes-red);">' + char.name + '</h6>' +
      '<input type="text" id="' + id + '-name" class="snes-input mb-2" value="' + char.name + '" placeholder="Nome">' +
      '<select id="' + id + '-role" class="snes-input mb-2">' +
        '<option value="protagonist" ' + (char.role === 'protagonist' ? 'selected' : '') + '>Protagonista</option>' +
        '<option value="party" ' + (char.role === 'party' ? 'selected' : '') + '>Participante</option>' +
        '<option value="antagonist" ' + (char.role === 'antagonist' ? 'selected' : '') + '>Antagonista</option>' +
        '<option value="npc" ' + (char.role === 'npc' || !char.role ? 'selected' : '') + '>NPC</option>' +
      '</select>' +
      '<input type="text" id="' + id + '-motivation" class="snes-input mb-2" value="' + char.motivation + '" placeholder="Motivacao">' +
      '<label style="font-size:0.8rem; color:#888;">Cor:</label><input type="color" id="' + id + '-color" value="' + char.color + '" style="width:100%;"></div>';
  });
  editorHTML += '</div>';

  document.getElementById('characterEditorArea').innerHTML = editorHTML + '<div class="mt-3"><button class="snes-btn btn" onclick="generateCharacterPreview()">Gerar Preview</button> <button class="snes-btn btn" onclick="saveEditedCharacters()">Salvar</button></div>';
}

function generateCharacterPreview() {
  showNotification('Preview em desenvolvimento...', 'info');
}

function saveEditedCharacters() {
  const characters = [];
  document.querySelectorAll('.snes-card').forEach(card => {
    const name = card.querySelector('input[type="text"]').value;
    const role = card.querySelector('select').value;
    const motivation = card.querySelector('#' + card.id + '-motivation')?.value || '';
    const color = card.querySelector('input[type="color"]').value;
    characters.push({ name, role, motivation, color });
  });
  const blob = new Blob([JSON.stringify(characters, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'characters.json';
  a.click();
  URL.revokeObjectURL(url);
  showNotification('Personagens exportados!', 'success');
}

function exportCharacters() {
  const characters = [];
  document.querySelectorAll('.snes-card').forEach(card => {
    const name = card.querySelector('input[type="text"]').value;
    const role = card.querySelector('select')?.value || 'NPC';
    const motivation = '';
    const color = card.querySelector('input[type="color"]')?.value || '#ff0000';
    characters.push({ name, role, motivation, color });
  });
  if (characters.length === 0) {
    showNotification('Nenhum personagem para exportar', 'warning');
    return;
  }
  const blob = new Blob([JSON.stringify(characters, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'characters.json';
  a.click();
  URL.revokeObjectURL(url);
  showNotification('Personagens exportados!', 'success');
}

function importCharacters() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json,application/json';
  input.onchange = function(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(event) {
      try {
        const characters = JSON.parse(event.target.result);
        const list = document.getElementById('characterList');
        list.innerHTML = '';
        characters.forEach((char) => {
          const card = document.createElement('div');
          card.className = 'snes-card mb-2';
          card.innerHTML = '<div style="display: flex; gap: 1rem; align-items: center;"><input type="text" placeholder="Nome" class="snes-input flex-grow-1" value="' + (char.name || 'Personagem') + '"><input type="color" value="' + (char.color || '#ff0000') + '" class="form-control"><button class="snes-btn btn-sm">Salvar</button></div>';
          list.appendChild(card);
        });
        showNotification('Importados ' + characters.length + ' personagens!', 'success');
      } catch(e) {
        showNotification('Erro ao importar: formato invalido', 'error');
      }
    };
    reader.readAsText(file);
  };
  input.click();
}

function saveGameplaySuggestions() {
  const suggestions = document.getElementById('gameplaySuggestions').value;
  if (!suggestions.trim()) {
    showNotification('Digite sugestoes primeiro', 'error');
    return;
  }

  let project = JSON.parse(localStorage.getItem('gzls-project-latest') || '{}');
  project.gameplay_suggestions = suggestions;
  localStorage.setItem('gzls-project-latest', JSON.stringify(project));

  document.getElementById('gameplayPreview').innerHTML = '<div style="padding: 1rem; background: #1a1a2e; border-radius: 8px;"><pre style="color: #00ff00; margin: 0;">' + suggestions.substring(0, 200) + (suggestions.length > 200 ? '...' : '') + '</pre></div>';
  showNotification('Sugestoes salvas!', 'success');
}

// Abrre Google Imagens no navegador
function openGoogleImages(query) {
  const url = 'https://www.google.com/search?q=' + encodeURIComponent(query) + '&tbm=isch';
  window.open(url, '_blank');
  showNotification('Abrindo Google Imagens para: ' + query, 'info');
}

document.addEventListener('DOMContentLoaded', function() {
  if (window.process) {
    try { window.process.stdout.end(); } catch(e) {}
    try { window.process.stderr.end(); } catch(e) {}
    try { window.process.stdin.destroy(); } catch(e) {}
  }
});