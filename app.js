// GzLs Builder v3.2 - Motor Principal Reescrito
// Permite importar arquivos JSON e gerar prototipos de jogos SNES reais

let currentReference = null;
let currentProject = null;

// Notificacoes - RFC-001: innerHTML seguro usando DOM APIs
function showNotification(message, type = 'info') {
  const Toast = document.createElement('div');
  Toast.className = 'alert alert-' + type + ' alert-dismissible fade show position-fixed';
  Toast.style.top = '20px';
  Toast.style.right = '20px';
  Toast.style.zIndex = '9999';
  Toast.style.maxWidth = '400px';
  Toast.style.animation = 'fadeInDown 0.3s';

  // Construir conteudo usando DOM APIs seguro
  const wrapperDiv = document.createElement('div');

  const prefixSpan = document.createElement('span');
  prefixSpan.textContent = (type === 'error' ? 'WARN; ' : 'OK; ');
  wrapperDiv.appendChild(prefixSpan);

  const messageSpan = document.createElement('span');
  messageSpan.textContent = ' ' + message;
  wrapperDiv.appendChild(messageSpan);

  const closeButton = document.createElement('button');
  closeButton.textContent = 'X';
  closeButton.style.cssText = 'background:none;border:none;color:white;cursor:pointer;font-size:1.2rem;';
  closeButton.onclick = function() { Toast.remove(); };
  wrapperDiv.appendChild(closeButton);

  Toast.appendChild(wrapperDiv);
  document.body.appendChild(Toast);
  setTimeout(function() { Toast.remove(); }, 5000);
}

// Helper para obter imagem de capa
function getWikiImageForTitle(title) {
  const initials = title && typeof title === 'string' ? title.substring(0, 2).toUpperCase() : '??';
  return 'data:image/svg+xml;base64,' + btoa('<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60"><rect width="60" height="60" fill="#16213e"/><text x="30" y="40" font-size="20" fill="#00ff00" text-anchor="middle" font-family="Arial">' + initials + '</text></svg>');
}

// Escape HTML
function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Validar cor hexadecimal
function isValidHexColor(color) {
  if (typeof color !== 'string') return false;
  return /^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/.test(color);
}

// Sanitizar cor - retorna cor valida ou padrao
function sanitizeColor(color, fallback = '#00aaff') {
  return isValidHexColor(color) ? color : fallback;
}

// Sanitizar string - normaliza texto nao-confivel para armazenamento
function sanitizeString(str, maxLength = 50, fallback = '') {
  if (typeof str !== 'string') return fallback;
  // Remove caracteres de controle e limita tamanho
  return str.replace(/[\x00-\x1F\x7F]/g, '').substring(0, maxLength);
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
    return {
      title: this.title,
      logline: this.description || 'Historia de um jogo SNES',
      acts: [
        { act: 1, title: 'Inicio', description: 'Introducao ao mundo e personagem principal' },
        { act: 2, title: 'Meio', description: 'Conflito central e desenvolvo' },
        { act: 3, title: 'Fim', description: 'Resolucao e conclusao' }
      ],
      themes: ['aventura', 'sobrevivencia'],
      reference: this.reference
    };
  }

  buildCharacters() {
    return {
      protagonist: {
        name: this.title + ' Hero',
        motivation: 'Salvar o mundo',
        personality: 'Corajoso e determinado',
        appearance: {
          primary: '#ff0000',
          colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00']
        }
      },
      key_npcs: [
        { name: 'Mentor', relationship: 'Guia sabio', motivation: 'Ajudar o herói' },
        { name: 'Aliado 1', relationship: 'Companheiro de jornada', motivation: 'Conquistar o reino' },
        { name: 'Vilao', relationship: 'Oponente principal', motivation: 'Dominar o mundo' }
      ],
      antagonist: {
        name: this.title + ' Tyrant',
        motivation: 'Vingança contra o reino antigo'
      }
    };
  }

  buildMecanicas() {
    const combatTypes = ['turn_based', 'real_time', 'action_rpg'];
    return {
      combat_system: {
        type: combatTypes[0],
        description: 'Combate por turnos com 4 personagens',
        actions: ['ataque', 'defesa', 'magia', 'item'],
        timing: 'ATB-style'
      },
      exploration: {
        mechanic: 'overworld',
        features: ['mapa', 'npcs', 'tesouros', 'inimigos'],
        traversal: ['caminho_principal', 'ativos_laterais']
      },
      progression: {
        level_up: true,
        experience: true,
        items: true,
        equipment: true
      }
    };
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
    const narrative = builder.buildNarrative();
    document.getElementById('importedNarrative').value = JSON.stringify(narrative, null, 2);
  }

  if (!charactersText) {
    const characters = builder.buildCharacters();
    document.getElementById('importedCharacters').value = JSON.stringify(characters, null, 2);
  }

  if (!gameplayText) {
    const mechanics = builder.buildMecanicas();
    document.getElementById('importedGameplay').value = JSON.stringify(mechanics, null, 2);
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

  // Limpa conteudo anterior antes de renderizar
  contentDiv.innerHTML = '';
  let html = '<div class="row g-3">';

  // Processa narrativa
  if (narrativeText) {
    try {
      const data = JSON.parse(narrativeText);
      html += '<div class="col-12 col-md-4"><div class="snes-card"><h6 class="mb-2 text-success">✓ Narrativa</h6>';
      html += '<p class="text-muted small mb-1"><strong>' + escapeHtml(data.title || 'Título') + '</strong></p>';
      const logline = data.logline || data.intro || 'Descricao disponivel...';
      html += '<p class="text-muted small">' + escapeHtml(logline).substring(0, 100) + (logline.length > 100 ? '...' : '') + '</p>';
      if (data.acts && Array.isArray(data.acts)) {
        html += '<small class="text-info">Atos: ' + data.acts.length + '</small>';
      }
      html += '</div></div>';
    } catch(e) {
      html += '<div class="col-12 col-md-4"><div class="snes-card"><h6 class="mb-2 text-warning">Narrativa</h6><p class="text-muted small">JSON invalido</p></div></div>';
    }
  }

  // Processa personagens
  if (charactersText) {
    try {
      const data = JSON.parse(charactersText);
      const chars = [];

      // Detecta se é um array de personagens simples (do editor)
      if (Array.isArray(data)) {
        data.forEach(char => {
          chars.push({
            name: sanitizeString(char.name),
            role: (char.role || 'npc') + '',
            color: sanitizeColor(char.color, '#00aaff')
          });
        });
      } else {
        // Formato estruturado com protagonist, key_npcs, antagonist
        if (data.protagonist) {
          chars.push({
            name: sanitizeString(data.protagonist.name, 50, 'Protagonista'),
            role: 'protagonist',
            color: sanitizeColor(data.protagonist.appearance?.primary || data.protagonist.appearance?.colors?.[0] || data.protagonist.color, '#ff0000')
          });
        }
        if (data.key_npcs && Array.isArray(data.key_npcs)) {
          data.key_npcs.forEach(npc => {
            chars.push({
              name: sanitizeString(npc.name, 50, 'NPC'),
              role: 'npc',
              color: sanitizeColor(npc.color, '#00aaff')
            });
          });
        }
        if (data.antagonist) {
          chars.push({
            name: sanitizeString(data.antagonist.name, 50, 'Antagonista'),
            role: 'antagonist',
            color: sanitizeColor(data.antagonist.color, '#ff0000')
          });
        }
        // Também verifica array padrão de personagens
        if (data.characters && Array.isArray(data.characters)) {
          data.characters.forEach(char => {
            chars.push({
              name: sanitizeString(char.name),
              role: (char.role || 'npc') + '',
              color: sanitizeColor(char.color, '#00aaff')
            });
          });
        }
      }

      html += '<div class="col-12 col-md-4"><div class="snes-card"><h6 class="mb-2 text-success">✓ Personagens (' + chars.length + ')</h6>';
      const charList = chars.map(c => '<span style="color:' + c.color + '">' + escapeHtml(c.name) + '</span>').join(', ');
      html += '<p class="text-muted small">' + charList + '</p></div></div>';
    } catch(e) {
      html += '<div class="col-12 col-md-4"><div class="snes-card"><h6 class="mb-2 text-danger">✗ Personagens</h6><p class="text-muted small">Erro: ' + escapeHtml(e.message) + '</p></div></div>';
    }
  }

  // Processa mecanicas
  if (gameplayText) {
    try {
      const data = JSON.parse(gameplayText);
      const mechanicType = data.combat_system?.type || data.mechanics?.type || 'turn_based';
      const combatDesc = data.combat_system?.description || data.combat_system?.type || 'Sistema de combate';
      html += '<div class="col-12 col-md-4"><div class="snes-card"><h6 class="mb-2 text-success">✓ Mecanicas</h6>';
      html += '<p class="text-muted small mb-1">' + escapeHtml(mechanicType.replace('_', ' ').toUpperCase()) + '</p>';
      html += '<small class="text-info">' + escapeHtml(combatDesc) + '</small></div></div>';
    } catch(e) {
      html += '<div class="col-12 col-md-4"><div class="snes-card"><h6 class="mb-2 text-warning">Mecanicas</h6><p class="text-muted small">JSON invalido</p></div></div>';
    }
  }

  html += '</div>';
  // Renderiza preview mais detalhado
  if (narrativeText || charactersText || gameplayText) {
    html += '<div class="mt-4 snes-card"><h6 class="mb-3 text-success">Preview Detalhado</h6>';
    if (narrativeText) {
      try {
        const data = JSON.parse(narrativeText);
        html += '<div class="mb-3"><strong class="text-success">📖 Narrativa:</strong><br>' + escapeHtml(data.title || 'Título') + '</div>';
        if (data.logline) html += '<p class="text-muted small mb-2">' + escapeHtml(data.logline.substring(0, 150)) + '</p>';
        if (data.acts && Array.isArray(data.acts) && data.acts.length > 0) {
          html += '<div class="ms-3"><strong>Atos:</strong><br>';
          data.acts.slice(0, 3).forEach(act => {
            html += '<div class="text-muted">• ' + escapeHtml(act.title || 'Atos sem título') + '</div>';
          });
          if (data.acts.length > 3) html += '<div class="text-muted">... e mais ' + (data.acts.length - 3) + ' atos</div>';
          html += '</div>';
        }
      } catch(e) {}
    }
    if (charactersText) {
      try {
        const data = JSON.parse(charactersText);
        const isArray = Array.isArray(data);
        const charsList = [];
        if (isArray) {
          data.slice(0, 5).forEach(c => charsList.push(escapeHtml(c.name || 'NPC')));
        } else {
          if (data.protagonist) charsList.push('⚔️ ' + escapeHtml(data.protagonist.name || 'Protagonista'));
          if (data.key_npcs && Array.isArray(data.key_npcs)) {
            data.key_npcs.slice(0, 4).forEach(npc => charsList.push('🎭 ' + escapeHtml(npc.name || 'NPC')));
          }
          if (data.antagonist) charsList.push('👹 ' + escapeHtml(data.antagonist.name || 'Antagonista'));
        }
        if (charsList.length > 0) {
          html += '<div class="mb-3"><strong class="text-warning">🎭 Personagens:</strong><br>' + charsList.join('<br>') + '</div>';
          const total = isArray ? data.length : ((data.protagonist ? 1 : 0) + (data.key_npcs?.length || 0) + (data.antagonist ? 1 : 0));
          html += '<p class="text-muted small">Total: ' + total + ' personagens</p>';
        }
      } catch(e) {}
    }
    if (gameplayText) {
      try {
        const data = JSON.parse(gameplayText);
        const type = data.combat_system?.type || data.mechanics?.type || 'turn_based';
        html += '<div class="mb-3"><strong class="text-info">🎮 Mecanicas:</strong><br>' + escapeHtml(type.replace(/_/g, ' ').toUpperCase()) + '</div>';
        if (data.combat_system?.description) {
          html += '<p class="text-muted small mb-2">' + escapeHtml(data.combat_system.description) + '</p>';
        }
        const elements = [];
        if (data.exploration) elements.push('Exploracao');
        if (data.progression) elements.push('Progressao');
        if (elements.length > 0) html += '<p class="text-muted small">Elementos: ' + elements.join(', ') + '</p>';
      } catch(e) {}
    }
    html += '</div>';
  }
  contentDiv.innerHTML = html;
  previewDiv.classList.remove('d-none');

  // Atualiza preview do Editor com os dados reais
  renderGamePrototype();
  showNotification('JSONs processados com sucesso!', 'success');
}

// Salvar projeto - agora persiste os dados reais
function saveProject() {
  const title = document.getElementById('gameTitle').value.trim() || 'Novo Jogo';
  const genre = document.getElementById('gameGenre').value || 'RPG';
  const description = document.getElementById('gameDescription').value.trim();
  const narrativePrompt = document.getElementById('importedNarrative').value;
  const characterPrompt = document.getElementById('importedCharacters').value;
  const gameplayPrompt = document.getElementById('importedGameplay').value;

  // Parseia os JSONs para validar e extrair dados estruturados
  let narrativeData = {}, charactersData = {}, mecanicasData = {};
  try { narrativeData = JSON.parse(narrativePrompt); } catch(e) {}
  try { charactersData = JSON.parse(characterPrompt); } catch(e) {}
  try { mecanicasData = JSON.parse(gameplayPrompt); } catch(e) {}

  const project = {
    metadata: {
      name: title + '-' + Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      reference: currentReference
    },
    game: {
      title: escapeHtml(title),
      description: escapeHtml(description),
      genre: escapeHtml(genre),
      reference: escapeHtml(currentReference || '')
    },
    prompts: {
      narrative: narrativePrompt,
      characters: characterPrompt,
      gameplay: gameplayPrompt
    },
    narrative_data: narrativeData,
    characters_data: charactersData,
    mecanicas_data: mecanicasData,
    gameplay_suggestions: escapeHtml(document.getElementById('gameplaySuggestions')?.value || '')
  };

  currentProject = project;
  localStorage.setItem('gzls-project-latest', JSON.stringify(project));
  localStorage.setItem('gzls-project-' + Date.now(), JSON.stringify(project));

  // Atualiza a visualizacao com dados estruturados (RFC-001: innerHTML seguro)
  const gameConcept = document.getElementById('gameConcept');
  if (gameConcept) {
    // Limpar conteudo anterior
    gameConcept.innerHTML = '';

    // Construir usando DOM APIs
    const cardDiv = document.createElement('div');
    cardDiv.className = 'snes-card mb-3';

    const titleH5 = document.createElement('h5');
    titleH5.className = 'mb-3 text-success';
    titleH5.textContent = '✓ Projeto Salvo!';
    cardDiv.appendChild(titleH5);

    const refP = document.createElement('p');
    refP.className = 'text-muted';
    const refStrong = document.createElement('strong');
    refStrong.textContent = escapeHtml(currentReference || 'Nenhuma');
    refP.textContent = 'Referencia: ';
    refP.appendChild(refStrong);
    cardDiv.appendChild(refP);

    const rowDiv = document.createElement('div');
    rowDiv.className = 'row mt-3';

    const colNarrativa = document.createElement('div');
    colNarrativa.className = 'col-4 text-center';
    const icon1 = document.createElement('div');
    icon1.style.cssText = 'font-size:1.5rem;';
    icon1.textContent = '📖';
    const small1 = document.createElement('small');
    small1.textContent = 'Narrativa | ' + escapeHtml(narrativeData?.title || title);
    const muted1 = document.createElement('small');
    muted1.className = 'text-muted';
    muted1.appendChild(small1);
    colNarrativa.appendChild(icon1);
    colNarrativa.appendChild(muted1);
    rowDiv.appendChild(colNarrativa);

    const colPersonagens = document.createElement('div');
    colPersonagens.className = 'col-4 text-center';
    const icon2 = document.createElement('div');
    icon2.style.cssText = 'font-size:1.5rem;';
    icon2.textContent = '🎭';
    const small2 = document.createElement('small');
    small2.textContent = 'Personagens | ' + escapeHtml(charactersData?.protagonist?.name || '3-5 personagens');
    const muted2 = document.createElement('small');
    muted2.className = 'text-muted';
    muted2.appendChild(small2);
    colPersonagens.appendChild(icon2);
    colPersonagens.appendChild(muted2);
    rowDiv.appendChild(colPersonagens);

    const colMecanicas = document.createElement('div');
    colMecanicas.className = 'col-4 text-center';
    const icon3 = document.createElement('div');
    icon3.style.cssText = 'font-size:1.5rem;';
    icon3.textContent = '🎮';
    const small3 = document.createElement('small');
    small3.textContent = 'Mecanicas | ' + escapeHtml(mecanicasData?.combat_system?.type || 'Combate SNES');
    const muted3 = document.createElement('small');
    muted3.className = 'text-muted';
    muted3.appendChild(small3);
    colMecanicas.appendChild(icon3);
    colMecanicas.appendChild(muted3);
    rowDiv.appendChild(colMecanicas);

    cardDiv.appendChild(rowDiv);
    gameConcept.appendChild(cardDiv);
  }
  // Atualiza o preview do Construtor com os dados reais
  renderGamePrototype();
  showNotification('Projeto salvo com sucesso!', 'success');
}

// Carregar projeto salvo
function loadLatestProject() {
  const data = localStorage.getItem('gzls-project-latest');
  if (data) {
    try {
      const project = JSON.parse(data);
      currentProject = project;
      document.getElementById('gameTitle').value = project.game.title;
      document.getElementById('gameDescription').value = project.game.description;
      document.getElementById('gameGenre').value = project.game.genre;
      currentReference = project.game.reference || null;
      document.getElementById('importedNarrative').value = project.prompts?.narrative || JSON.stringify(project.narrative_data || {}, null, 2);
      document.getElementById('importedCharacters').value = project.prompts?.characters || JSON.stringify(project.characters_data || {}, null, 2);
      document.getElementById('importedGameplay').value = project.prompts?.gameplay || JSON.stringify(project.mecanicas_data || {}, null, 2);
      document.getElementById('gameplaySuggestions').value = project.gameplay_suggestions || '';
      document.getElementById('builderPreview').classList.remove('d-none');
      // Atualiza o preview com os dados reais
      renderGamePrototype();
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
      // Carrega os personagens do projeto
      if (currentProject) {
        renderGamePrototype();
      }
    }
  }
}

// Renderiza o prototipo do jogo completo
function renderGamePrototype() {
  const narrativa = currentProject?.narrative_data || {};
  const personagens = currentProject?.characters_data || {};
  const mecanicas = currentProject?.mecanicas_data || {};

  let previewHTML = '<div class="row g-4">';

  // Prototipo da Narrativa
  const narrativaTitle = narrativa.title || currentProject?.game?.title || 'Título Não Definido';
  const narrativaLogline = narrativa.logline || currentProject?.game?.description || 'Descrição não disponível';
  previewHTML += '<div class="col-12"><div class="snes-card"><h5 class="mb-3 text-success">📖 Prototipo: ' + escapeHtml(narrativaTitle) + '</h5>';
  previewHTML += '<p class="text-muted small"><strong>Logline:</strong> ' + escapeHtml(narrativaLogline) + '</p>';
  if (narrativa.acts && Array.isArray(narrativa.acts)) {
    previewHTML += '<div class="mt-2"><strong>Atos:</strong><br>';
    narrativa.acts.forEach(act => {
      previewHTML += '<div style="margin-left:1rem; color:#00ff00;">🏰 ' + escapeHtml(act.title || 'Atos sem título') + ': ' + escapeHtml(act.description || 'Sem descrição') + '</div>';
    });
    previewHTML += '</div>';
  }
  previewHTML += '</div></div>';

  // Prototipo de Personagens
  previewHTML += '<div class="col-12"><div class="snes-card"><h5 class="mb-3 text-success">🎭 Prototipo de Personagens</h5>';

  // Detecta formato de personagens (array simples ou estrutura complexa)
  let chars = [];
  if (Array.isArray(personagens) && personagens.length > 0) {
    // Array simples de personagens
    chars = personagens;
  } else {
    // Formato estruturado
    if (personagens.protagonist) {
      chars.push({ ...personagens.protagonist, role: 'protagonist' });
    }
    if (personagens.key_npcs && Array.isArray(personagens.key_npcs)) {
      personagens.key_npcs.forEach(npc => chars.push({ ...npc, role: 'npc' }));
    }
    if (personagens.antagonist) {
      chars.push({ ...personagens.antagonist, role: 'antagonist' });
    }
    if (personagens.characters && Array.isArray(personagens.characters)) {
      personagens.characters.forEach(char => chars.push({ ...char, role: char.role || 'npc' }));
    }
  }

  let charsHTML = '';
  let characterCount = 0;

  // Renderiza cada personagem
  chars.forEach(char => {
    characterCount++;
    const role = (char.role || '').toLowerCase();
    const isProtagonist = role === 'protagonist';
    const isAntagonist = role === 'antagonist';
    const bgColor = isAntagonist ? '#ff0000' : isProtagonist ? '#ff6600' : '#00aaff';
    const label = isProtagonist ? 'Protagonista' : isAntagonist ? 'Antagonista' : 'NPC';
    const labelClass = isProtagonist ? 'text-success' : isAntagonist ? 'text-warning' : 'text-info';

    charsHTML += '<div style="display:flex; gap:0.5rem; margin-bottom:0.5rem;"><div style="width:30px;height:30px;background:' + bgColor + ';border:2px solid #fff;border-radius:50%; display:flex; align-items:center; justify-content:center; color:white; font-weight:bold; font-size:0.8rem;">' + label.substring(0, 1).toUpperCase() + '</div>';
    charsHTML += '<span style="color:' + labelClass.replace('text-', '#') + '">' + escapeHtml(char.name || label) + '</span></div>';
  });

  if (characterCount === 0) {
    charsHTML = '<div class="text-muted">⚠ Nenhum personagem definido ainda. Adicione personagens no Construtor.</div>';
  }

  previewHTML += charsHTML;
  previewHTML += '</div></div>';

  // Prototipo de Mecanicas
  const combatType = mecanicas.combat_system?.type || 'turn_based';
  const combatDesc = mecanicas.combat_system?.description || 'Sistema de combate';
  const displayType = combatType.replace(/_/g, ' ').toUpperCase();
  previewHTML += '<div class="col-12"><div class="snes-card"><h5 class="mb-3 text-success">🎮 Prototipo de Mecanicas</h5>';
  previewHTML += '<div style="display:flex; gap:2rem; flex-wrap:wrap;"><div style="text-align:center;"><div style="font-size:2rem;">⚔️</div><strong class="text-success">' + escapeHtml(displayType) + '</strong><br><small class="text-muted">' + escapeHtml(combatDesc) + '</small></div>';
  if (mecanicas.exploration) {
    previewHTML += '<div style="text-align:center;"><div style="font-size:2rem;">🗺️</div><strong class="text-info">Exploracao</strong><br><small class="text-muted">' + escapeHtml(mecanicas.exploration.mechanic || 'Overworld') + '</small></div>';
  }
  if (mecanicas.progression) {
    previewHTML += '<div style="text-align:center;"><div style="font-size:2rem;">📈</div><strong class="text-warning">Progressao</strong><br><small class="text-muted">Level Up</small></div>';
  }
  previewHTML += '</div></div></div>';

  previewHTML += '</div>';
  // No Editor, usa o preview específico
  const gamePrototypePreview = document.getElementById('gamePrototypePreview');
  if (gamePrototypePreview) {
    gamePrototypePreview.innerHTML = previewHTML;
  } else {
    document.getElementById('gameplayPreview').innerHTML = previewHTML;
  }
}

// Character Editor Functions
function addCharacter() {
  const list = document.getElementById('characterList');
  const count = list.children.length;
  const card = document.createElement('div');
  card.className = 'snes-card mb-2';
  card.id = 'edit-char-' + count;
  card.innerHTML = '<div style="display: flex; gap: 1rem; align-items: center; flex-wrap: wrap;"><input type="text" placeholder="Nome" class="snes-input flex-grow-1 character-name" value="Personagem ' + (count + 1) + '"><input type="color" value="#ff0000" class="character-color"><select class="snes-input character-role" style="width:auto;"><option value="protagonist">Protagonista</option><option value="npc">NPC</option><option value="antagonist">Antagonista</option></select><button class="snes-btn btn-sm character-save" onclick="saveSingleCharacter(this)">Salvar</button></div>';
  list.appendChild(card);
}

function saveSingleCharacter(btn) {
  const card = btn.closest('.snes-card');
  const name = card.querySelector('.character-name').value || 'Personagem';
  const role = card.querySelector('.character-role').value || 'npc';
  const color = card.querySelector('.character-color').value || '#ff0000';
  showNotification('Salvo: ' + name + ' (' + role + ')', 'success');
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
    // Carrega personagens do projeto salvo
    loadCharactersFromProject();
    return;
  }

  let characters = [];
  try {
    const data = JSON.parse(response);

    // Detecta se é um array direto de personagens
    if (Array.isArray(data)) {
      characters = data.map(c => ({
        role: c.role || 'npc',
        name: c.name || 'NPC',
        motivation: c.motivation || c.relationship || '',
        color: sanitizeColor(c.color, '#00aaff')
      }));
    } else if (data.characters && Array.isArray(data.characters)) {
      characters = data.characters.map(c => ({
        role: c.role || 'npc',
        name: c.name || 'NPC',
        motivation: c.motivation || c.relationship || '',
        color: sanitizeColor(c.color, '#00aaff')
      }));
    } else {
      if (data.protagonist) {
        characters.push({
          role: 'protagonist',
          name: data.protagonist.name || 'Protagonista',
          motivation: data.protagonist.motivation || data.protagonist.personality || '',
          color: sanitizeColor(data.protagonist.appearance?.primary || data.protagonist.appearance?.colors?.[0] || data.protagonist.color, '#ff0000')
        });
      }
      if (data.key_npcs && Array.isArray(data.key_npcs)) {
        characters.push(...data.key_npcs.map(c => ({
          role: 'npc',
          name: c.name || 'NPC',
          motivation: c.relationship || c.motivation || '',
          color: sanitizeColor(c.color, '#00aaff')
        })));
      }
      if (data.antagonist) {
        characters.push({
          role: 'antagonist',
          name: data.antagonist.name || 'Antagonista',
          motivation: '',
          color: sanitizeColor(data.antagonist.color, '#ff0000')
        });
      }
    }

    if (characters.length === 0) {
      showNotification('Nenhum personagem encontrado no JSON', 'warning');
      return;
    }

    renderCharacterEditor(characters);
    showNotification('✓ Processados ' + characters.length + ' personagens', 'success');

  } catch(e) {
    showNotification('Formato JSON invalido: ' + e.message, 'error');
  }
}

// Carrega personagens do projeto salvo
function loadCharactersFromProject() {
  if (!currentProject) {
    showNotification('Nenhum projeto carregado', 'warning');
    return;
  }

  const chars = [];
  const personagens = currentProject.characters_data || {};

  // Detecta se é um array direto de personagens
  if (Array.isArray(personagens)) {
    personagens.forEach(char => {
      chars.push({
        name: char.name || 'NPC',
        role: char.role || 'npc',
        motivation: char.motivation || '',
        color: sanitizeColor(char.color, '#00aaff')
      });
    });
  } else {
    if (personagens.protagonist) {
      chars.push({
        name: personagens.protagonist.name || 'Protagonista',
        role: 'protagonist',
        motivation: personagens.protagonist.motivation || personagens.protagonist.personality || '',
        color: sanitizeColor(personagens.protagonist.appearance?.primary || personagens.protagonist.appearance?.colors?.[0] || personagens.protagonist.color, '#ff0000')
      });
    }
    if (personagens.key_npcs && Array.isArray(personagens.key_npcs)) {
      personagens.key_npcs.forEach(npc => {
        chars.push({
          name: npc.name || 'NPC',
          role: 'npc',
          motivation: npc.relationship || npc.motivation || '',
          color: sanitizeColor(npc.color, '#00aaff')
        });
      });
    }
    if (personagens.antagonist) {
      chars.push({
        name: personagens.antagonist.name || 'Antagonista',
        role: 'antagonist',
        motivation: '',
        color: sanitizeColor(personagens.antagonist.color, '#ff0000')
      });
    }
  }

  renderCharacterEditor(chars);
}

// Renderiza o editor de personagens
function renderCharacterEditor(characters) {
  let editorHTML = '<div style="display: flex; flex-wrap: wrap; gap: 15px; justify-content: center;">';
  characters.forEach((char, idx) => {
    const id = 'char-' + idx;

    editorHTML += '<div class="snes-card" style="width: 280px;">' +
      '<h6 style="margin:0 0 0.5rem 0; color:var(--snes-red);">' + escapeHtml(char.name) + '</h6>' +
      '<input type="text" id="' + id + '-name" class="snes-input mb-2" value="' + escapeHtml(char.name) + '" placeholder="Nome">' +
      '<select id="' + id + '-role" class="snes-input mb-2" style="width:auto;">' +
        '<option value="protagonist" ' + (char.role === 'protagonist' ? 'selected' : '') + '>Protagonista</option>' +
        '<option value="party" ' + (char.role === 'party' ? 'selected' : '') + '>Participante</option>' +
        '<option value="antagonist" ' + (char.role === 'antagonist' ? 'selected' : '') + '>Antagonista</option>' +
        '<option value="npc" ' + (char.role === 'npc' || !char.role ? 'selected' : '') + '>NPC</option>' +
      '</select>' +
      '<input type="text" id="' + id + '-motivation" class="snes-input mb-2" value="' + escapeHtml(char.motivation) + '" placeholder="Motivacao">' +
      '<label style="font-size:0.8rem; color:#888;">Cor:</label><input type="color" id="' + id + '-color" value="' + escapeHtml(char.color) + '" style="width:100%;"></div>';
  });
  editorHTML += '</div>';

  const footerDiv = document.createElement('div');
  footerDiv.className = 'mt-3 text-center';
  footerDiv.innerHTML =
    '<button class="snes-btn btn" onclick="generateCharacterPreview()">Gerar Preview SNES</button> ' +
    '<button class="snes-btn btn" onclick="saveEditedCharacters()">Salvar</button>';

  const container = document.getElementById('characterEditorArea');
  container.innerHTML = '';
  container.innerHTML = editorHTML;
  container.appendChild(footerDiv);
}

function generateCharacterPreview() {
  const characters = [];
  document.querySelectorAll('.snes-card:has(.character-name)').forEach(card => {
    const name = card.querySelector('.character-name').value || 'NPC';
    const role = card.querySelector('.character-role').value || 'npc';
    const color = card.querySelector('.character-color').value || '#ff0000';
    characters.push({ name, role, color });
  });

  if (characters.length === 0) {
    showNotification('Adicione personagens primeiro', 'warning');
    return;
  }

  // Gera preview SNES estilo sprite (RFC-001: innerHTML seguro)
  const previewContainer = document.getElementById('gameplayPreview');
  previewContainer.innerHTML = '';

  // Construir usando DOM APIs
  const titleH5 = document.createElement('h5');
  titleH5.className = 'mb-3 text-success';
  titleH5.textContent = '🎮 Preview SNES Style';

  const cardDiv = document.createElement('div');
  cardDiv.className = 'snes-card';
  cardDiv.appendChild(titleH5);

  const wrapperDiv = document.createElement('div');
  wrapperDiv.style.cssText = 'display:flex; gap:15px; flex-wrap:wrap; justify-content:center;';

  characters.forEach(char => {
    // Validar dados do personagem - NO USAR escapeHtml no texto
    const safeColor = isValidHexColor(char.color) ? char.color : '#ff0000';
    const safeName = char.name || 'NPC'; // preservar caracteres originais
    const initials = safeName.substring(0, 2).toUpperCase();

    const charDiv = document.createElement('div');
    charDiv.style.cssText = 'text-align:center;';

    const spriteDiv = document.createElement('div');
    spriteDiv.style.cssText = 'width:80px;height:80px;background:' + safeColor + ';border:2px solid #fff;border-radius:50%; display:flex; align-items:center; justify-content:center; color:white; font-weight:bold; font-size:0.8rem; box-shadow:0 0 10px rgba(255,255,255,0.5);';
    spriteDiv.style.fontFamily = 'Arial, sans-serif';
    spriteDiv.textContent = initials; // textContent preserva caracteres originais
    charDiv.appendChild(spriteDiv);

    const nameDiv = document.createElement('div');
    nameDiv.style.cssText = 'color:#888;font-size:0.8rem;margin-top:0.5rem;';
    nameDiv.textContent = safeName; // textContent preserva caracteres originais
    charDiv.appendChild(nameDiv);

    wrapperDiv.appendChild(charDiv);
  });

  cardDiv.appendChild(wrapperDiv);
  previewContainer.appendChild(cardDiv);
  showNotification('Preview generado!', 'success');
}

function generateGamePreview() {
  // Gera preview completo do jogo com personagens, narrativa e mecanicas
  renderGamePrototype();
  showNotification('Preview do jogo atualizado!', 'success');
}

function saveEditedCharacters() {
  const characters = [];
  document.querySelectorAll('.snes-card:has(.character-name)').forEach(card => {
    const name = card.querySelector('.character-name').value;
    const role = card.querySelector('.character-role').value;
    const motivation = card.querySelector('#' + card.id + '-motivation')?.value || '';
    const color = card.querySelector('.character-color')?.value || '#ff0000';
    if (name) {
      characters.push({ name: char.name || 'NPC', role: role, motivation: motivation, color: sanitizeColor(color) });
    }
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
  showNotification('Personagens exportados! (' + characters.length + ' personagens)', 'success');
}

function exportCharacters() {
  const characters = [];
  document.querySelectorAll('.snes-card').forEach(card => {
    const nameInput = card.querySelector('.character-name') || card.querySelector('input[type="text"]');
    const roleSelect = card.querySelector('.character-role') || card.querySelector('select');
    if (nameInput && nameInput.value) {
      const name = nameInput.value;
      const role = roleSelect?.value || 'NPC';
      const motivation = '';
      const color = card.querySelector('.character-color')?.value || '#ff0000';
      characters.push({ name, role, motivation, color: sanitizeColor(color) });
    }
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
  showNotification('Personagens exportados! (' + characters.length + ' personagens)', 'success');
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
        const rawCharacters = JSON.parse(event.target.result);

        // RFC-001: Validacao completa dos dados importados
        if (!Array.isArray(rawCharacters)) {
          showNotification('Formato invalido: esperado um array de personagens', 'error');
          return;
        }

        // Limite de personagens (maximo 50)
        const MAX_CHARACTERS = 50;
        if (rawCharacters.length > MAX_CHARACTERS) {
          showNotification('Limite de ' + MAX_CHARACTERS + ' personagens excedido', 'error');
          return;
        }

        // Validar e normalizar cada personagem
        const validRoles = ['protagonist', 'npc', 'antagonist', 'party'];
        const characters = rawCharacters
          .slice(0, MAX_CHARACTERS)
          .map(char => {
            // Validar nome (string, max 50 chars) - NÃO escapar HTML
            let safeName = '';
            if (typeof char.name === 'string') {
              safeName = char.name.substring(0, 50);
            } else {
              safeName = 'NPC';
            }

            // Validar role (whitelist)
            const safeRole = validRoles.includes(char.role) ? char.role : 'npc';

            // Validar cor (hexadecimal)
            const safeColor = isValidHexColor(char.color) ? char.color : '#00aaff';

            return { name: safeName, role: safeRole, color: safeColor };
          })
          .filter(char => char.name !== '');

        if (characters.length === 0) {
          showNotification('Nenhum personagem valido encontrado', 'warning');
          return;
        }

        const list = document.getElementById('characterList');
        list.innerHTML = '';

        // Construir cards usando DOM APIs seguro
        characters.forEach((char) => {
          const card = document.createElement('div');
          card.className = 'snes-card mb-2';

          const wrapper = document.createElement('div');
          wrapper.style.cssText = 'display: flex; gap: 1rem; align-items: center; flex-wrap: wrap;';

          const nameInput = document.createElement('input');
          nameInput.type = 'text';
          nameInput.placeholder = 'Nome';
          nameInput.className = 'snes-input flex-grow-1 character-name';
          nameInput.value = char.name;

          const colorInput = document.createElement('input');
          colorInput.type = 'color';
          colorInput.className = 'character-color';
          colorInput.value = char.color;

          const roleSelect = document.createElement('select');
          roleSelect.className = 'snes-input character-role';
          roleSelect.style.cssText = 'width:auto;';
          ['protagonist', 'npc', 'antagonist', 'party'].forEach(role => {
            const opt = document.createElement('option');
            opt.value = role;
            opt.textContent = role.charAt(0).toUpperCase() + role.slice(1);
            if (char.role === role) opt.selected = true;
            roleSelect.appendChild(opt);
          });

          const saveBtn = document.createElement('button');
          saveBtn.className = 'snes-btn btn-sm';
          saveBtn.textContent = 'Salvar';
          saveBtn.onclick = () => saveSingleCharacter(saveBtn);

          wrapper.appendChild(nameInput);
          wrapper.appendChild(colorInput);
          wrapper.appendChild(roleSelect);
          wrapper.appendChild(saveBtn);
          card.appendChild(wrapper);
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

  // RFC-001: innerHTML seguro
  const preview = document.getElementById('gameplayPreview');
  preview.innerHTML = '';

  // Construir usando DOM APIs
  const wrapperDiv = document.createElement('div');
  wrapperDiv.style.cssText = 'padding: 1rem; background: #1a1a2e; border-radius: 8px;';

  const pre = document.createElement('pre');
  pre.style.cssText = 'color: #00ff00; margin: 0; overflow-x: auto;';
  pre.textContent = escapeHtml(suggestions).substring(0, 200) + (suggestions.length > 200 ? '...' : '');

  wrapperDiv.appendChild(pre);
  preview.appendChild(wrapperDiv);
  showNotification('Sugestoes salvas!', 'success');
}

// Abre Google Imagens no navegador (com controle de navegacao)
// RFC-001: Navegacao externa controlada - apenas destinos autorizados
function openGoogleImages(query) {
  const allowedHosts = ['www.google.com'];
  const url = 'https://www.google.com/search?q=' + encodeURIComponent(query) + '&tbm=isch';

  try {
    const parsedUrl = new URL(url);
    const isAllowedHost = allowedHosts.some(host =>
      parsedUrl.hostname === host
    );

    if (!isAllowedHost) {
      showNotification('Navegacao bloqueada: host nao autorizado', 'error');
      return;
    }

    // Validar protocolo
    if (parsedUrl.protocol !== 'https:') {
      showNotification('Navegacao bloqueada: protocolo nao autorizado', 'error');
      return;
    }

    // Abrir URL externa - usar electronAPI se disponivel, senao window.open seguro
    if (window.electronAPI && typeof window.electronAPI.openExternalUrl === 'function') {
      window.electronAPI.openExternalUrl(url);
    } else {
      // Fallback seguro usando window.open com noreferrer
      const newWindow = window.open(url, '_blank', 'noopener,noreferrer');
      if (!newWindow) {
        showNotification('Navegacao bloqueada pelo popup blocker', 'warning');
      }
    }
    showNotification('Abrindo Google Imagens para: ' + escapeHtml(query), 'info');
  } catch(e) {
    showNotification('Erro ao abrir URL externa: ' + e.message, 'error');
  }
}

// Processa texto JSON do editor de personagens
function processCharacterEditorText() {
  const response = document.getElementById('aiResponseText')?.value.trim();
  if (!response) {
    showNotification('Cole o JSON do personagem gerado pela IA', 'warning');
    return;
  }

  let characters = [];
  try {
    const data = JSON.parse(response);

    // Detecta se é um array direto de personagens
    if (Array.isArray(data)) {
      characters = data.map(c => ({
        role: c.role || 'npc',
        name: c.name || 'NPC',
        motivation: c.motivation || c.relationship || '',
        color: sanitizeColor(c.color, '#00aaff')
      }));
    } else if (data.characters && Array.isArray(data.characters)) {
      characters = data.characters.map(c => ({
        role: c.role || 'npc',
        name: c.name || 'NPC',
        motivation: c.motivation || c.relationship || '',
        color: sanitizeColor(c.color, '#00aaff')
      }));
    } else {
      if (data.protagonist) {
        characters.push({
          role: 'protagonist',
          name: data.protagonist.name || 'Protagonista',
          motivation: data.protagonist.motivation || data.protagonist.personality || '',
          color: sanitizeColor(data.protagonist.appearance?.primary || data.protagonist.appearance?.colors?.[0] || data.protagonist.color, '#ff0000')
        });
      }
      if (data.key_npcs && Array.isArray(data.key_npcs)) {
        characters.push(...data.key_npcs.map(c => ({
          role: 'npc',
          name: c.name || 'NPC',
          motivation: c.relationship || c.motivation || '',
          color: sanitizeColor(c.color, '#00aaff')
        })));
      }
      if (data.antagonist) {
        characters.push({
          role: 'antagonist',
          name: data.antagonist.name || 'Antagonista',
          motivation: '',
          color: sanitizeColor(data.antagonist.color, '#ff0000')
        });
      }
    }

    if (characters.length === 0) {
      showNotification('Nenhum personagem encontrado no JSON', 'warning');
      return;
    }

    renderCharacterEditor(characters);
    showNotification('✓ Processados ' + characters.length + ' personagens', 'success');

  } catch(e) {
    showNotification('Formato JSON invalido: ' + e.message, 'error');
  }
}

// Handler para arquivos JSON importados
function handleFileUpload(event, targetId) {
  const file = event.target.files[0];
  if (!file) return;

  // Verifica tipo de arquivo
  if (!file.name.endsWith('.json')) {
    showNotification('Arquivo precisa ser .json', 'error');
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      let content = e.target.result;

      // Remove BOM se existir (UTF-8 Byte Order Mark)
      if (content.charCodeAt(0) === 0xFEFF) {
        content = content.slice(1);
      }

      // Valida JSON
      const parsed = JSON.parse(content);

      // Formata bonito
      const formatted = JSON.stringify(parsed, null, 2);
      document.getElementById(targetId).value = formatted;
      showNotification('Arquivo carregado: ' + file.name, 'success');

    } catch(err) {
      showNotification('Arquivo invalido: ' + err.message, 'error');
    }
  };
  reader.readAsText(file, 'UTF-8');
}

// Fechar console do navegador quando carregar (removido - requer process/nodeIntegration)
// Com contextIsolation e sandbox habilitados, não há acesso a process no renderer

document.addEventListener('DOMContentLoaded', function() {
  // Listeners para arquivos JSON
  const importNarrativeFile = document.getElementById('importNarrativeFile');
  const importCharactersFile = document.getElementById('importCharactersFile');
  const importGameplayFile = document.getElementById('importGameplayFile');

  if (importNarrativeFile) importNarrativeFile.addEventListener('change', (e) => handleFileUpload(e, 'importedNarrative'));
  if (importCharactersFile) importCharactersFile.addEventListener('change', (e) => handleFileUpload(e, 'importedCharacters'));
  if (importGameplayFile) importGameplayFile.addEventListener('change', (e) => handleFileUpload(e, 'importedGameplay'));
});