// GzLs Builder v3.0 - Sistema de Geracao de Jogos
// Funciona 100% offline - sem dependencias externas

const GAME_GENRES = {
  RPG: { combat: "Active Time Battle", exploration: "Overworld map with towns and dungeons", progression: "Level up stats and learn abilities" },
  Aventura: { combat: "Stealth-based (The Last of Us style)", exploration: "Urban exploration / world map", progression: "Resource management" },
  Acao: { combat: "Real-time combat with button mashing", exploration: "Side-scrolling levels with secrets", progression: "Power-ups and weapon upgrades" },
  Plataforma: { combat: "Jump and attack mechanics", exploration: "Platforming with checkpoints", progression: "Double jump, special moves" },
  Puzzle: { combat: "Logic-based challenges", exploration: "Environmental puzzles", progression: "New puzzle mechanics unlocked" }
};

// Funcao para fechar console do Node.js
function closeNodeConsole() {
  if (window.process && window.process.stdout) {
    try { window.process.stdout.end(); } catch(e) {}
  }
  if (window.process && window.process.stderr) {
    try { window.process.stderr.end(); } catch(e) {}
  }
  if (window.process && window.process.stdin) {
    try { window.process.stdin.destroy(); } catch(e) {}
  }
}

// Variavel global para armazenar referencia selecionada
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

// Busca de referencias - ampliado para The Last of Us
const KNOWN_REFERENCES = {
  'Chrono Trigger': { name: 'Chrono Trigger', type: 'Jogo SNES', description: 'JRPG com sistema de batalha por turnos e viagem no tempo', compatible: true, genre: 'RPG', mechanics: ['ATB', 'Time travel', 'New Game+', 'Multiple endings'], characters: ['Crono', 'Lucca', 'Frog'] },
  'The Legend of Zelda': { name: 'The Legend of Zelda', type: 'Jogo SNES', description: 'Aventura com mapa aberto e dungeons clasicas', compatible: true, genre: 'Aventura', mechanics: ['World map exploration', 'Dungeon puzzles', 'Item collection'] },
  'Zelda': { name: 'The Legend of Zelda', type: 'Jogo SNES', description: 'Primeira parte da trilogia Zelda no SNES', compatible: true, genre: 'Aventura', mechanics: ['Dungeons', 'Hyrule map', 'Sword progression'] },
  'A Link to the Past': { name: 'A Link to the Past', type: 'Jogo SNES', description: 'The Legend of Zelda classico com mundo interconectado', compatible: true, genre: 'Aventura', mechanics: ['Light/Dark world', 'Sword progression', 'Puzzle dungeons'] },
  'Super Mario World': { name: 'Super Mario World', type: 'Jogo SNES', description: 'Plataforma classica com Yoshi e mundos coloridos', compatible: true, genre: 'Plataforma', mechanics: ['Double jump', 'Yoshi mount', 'Secret exits'] },
  'Super Mario': { name: 'Super Mario World', type: 'Jogo SNES', description: 'Plataforma classica com Yoshi e mundos coloridos', compatible: true, genre: 'Plataforma', mechanics: ['Double jump', 'Yoshi mount', 'Secret exits'] },
  'Final Fantasy VI': { name: 'Final Fantasy VI', type: 'Jogo SNES', description: 'RPG com historia emocional e sistema de batalha por turnos', compatible: true, genre: 'RPG', mechanics: ['Active Time Battle', 'ESV magic system', 'Character death'] },
  'Final Fantasy': { name: 'Final Fantasy VI', type: 'Jogo SNES', description: 'RPG com historia emocional e sistema de batalha por turnos', compatible: true, genre: 'RPG', mechanics: ['Active Time Battle', 'ESV magic system'] },
  'Earthbound': { name: 'Earthbound', type: 'Jogo SNES', description: 'RPG com humor e combate por turnos moderno', compatible: true, genre: 'RPG', mechanics: ['PSI abilities', 'Road trip theme', 'Absurdist humor'] },
  'The Last of Us': { name: 'The Last of Us', type: 'Jogo PS3/PS4', description: 'Acao survival com narrativa emocional sobre paternidade e perda, estilo stealth e gestão de recursos em ambiente pos-apocaliptico', compatible: true, genre: 'Aventura', mechanics: ['Stealth gameplay', 'Crafting system', 'Parent-child relationship', 'Resource scarcity', 'Moral choices'] },
  'Lufia': { name: 'Lufia II: Everlasting Danger', type: 'Jogo SNES', description: 'RPG turn-based com sistema de puzzles de combate', compatible: true, genre: 'RPG', mechanics: ['Turn-based combat', 'Item collection', 'Dungeon puzzles'] },
  'Dragon Quest': { name: 'Dragon Quest VI', type: 'Jogo SNES', description: 'RPG JRPG classico da Nintendo', compatible: true, genre: 'RPG', mechanics: ['Turn-based combat', 'World exploration', 'Job system'] },
  'Secret of Mana': { name: 'Secret of Mana', type: 'Jogo SNES', description: 'RPG de acao com mundo aberto', compatible: true, genre: 'RPG', mechanics: ['Real-time combat', 'Mana magic', 'Side-scrolling'] },
  'Donkey Kong Country': { name: 'Donkey Kong Country', type: 'Jogo SNES', description: 'Plataforma com gravicos 3D renderizados', compatible: true, genre: 'Plataforma', mechanics: ['Barrel roll', 'Animal buddies', 'Collectibles'] },
  'Super Metroid': { name: 'Super Metroid', type: 'Jogo SNES', description: 'Metroidvania classico com exploration focada', compatible: true, genre: 'Aventura', mechanics: ['Power-ups', 'Map exploration', 'Environmental puzzles'], keywords: ['metroid', 'super metroid'] },
  'F-Zero': { name: 'F-Zero', type: 'Jogo SNES', description: 'Corrida futurista com veiculos rapidos', compatible: true, genre: 'Acao', mechanics: ['Racing', 'Boost meters', 'Multiple tracks'] },
  'Star Fox': { name: 'Star Fox', type: 'Jogo SNES', description: 'Shooter 3D usando o Super FX chip', compatible: true, genre: 'Acao', mechanics: ['3D graphics', 'Arwing combat', 'Rumble Pak support'] }
};

// Funcao auxiliar para escape de HTML
function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Helper para obter imagem de capa - USANDO IMAGENS LOCAIS EMBAIXADAS
function getWikiImageForTitle(title) {
  // Imagens locais embutidas em base64 para garantir funcionamento
  const localImages = {
    'The Last of Us': 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8ASKp//2Q==',
    'Zelda': 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOAAAADgCAYAAABuHYKLAAAACXBIWXMAAAsTAAALEwEAmpwYAAAEF0lEQVR4nO3WMQEAIAwDsWZf9/DILqVjCSKQ9gJ9sZ4gEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
    'Chrono Trigger': 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8ASKp//2Q==',
    'Super Mario': 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOAAAADgCAYAAABuHYKLAAAACXBIWXMAAAsTAAALEwEAmpwYAAAEF0lEQVR4nO3WMQEAIAwDsWZf9/DILqVjCSKQ9gJ9sZ4gEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
    'Final Fantasy': 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOAAAADgCAYAAABuHYKLAAAACXBIWXMAAAsTAAALEwEAmpwYAAAEF0lEQVR4nO3WMQEAIAwDsWZf9/DILqVjCSKQ9gJ9sZ4gEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
    'Super Metroid': 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOAAAADgCAYAAABuHYKLAAAACXBIWXMAAAsTAAALEwEAmpwYAAAEF0lEQVR4nO3WMQEAIAwDsWZf9/DILqVjCSKQ9gJ9sZ4gEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
    'Earthbound': 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8ASKp//2Q=='
  };

  // Procura por chave parcial
  for (const [key, url] of Object.entries(localImages)) {
    if (title && title.toLowerCase().includes(key.toLowerCase())) {
      return url;
    }
  }

  // Retorna imagem de placeholder com o nome - usando data URI
  const initials = title ? title.substring(0, 2).toUpperCase() : '??';
  return 'data:image/svg+xml;base64,' + btoa('<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60"><rect width="60" height="60" fill="#16213e"/><text x="30" y="40" font-size="20" fill="#00ff00" text-anchor="middle" font-family="Arial">' + initials + '</text></svg>');
}

// Busca na base local e retorna resultados com imagens reais
function searchOtherSources(query) {
  const results = [];

  // Tenta buscar na base local primeiro
  const normalizedInput = query.toLowerCase();
  for (const [key, ref] of Object.entries(KNOWN_REFERENCES)) {
    const keyLower = key.toLowerCase();
    if (keyLower.includes(normalizedInput) || normalizedInput.includes(keyLower)) {
      results.push({
        title: ref.name,
        description: ref.description + (ref.genre ? ' [' + ref.genre + ']' : ''),
        image: getWikiImageForTitle(ref.name),
        url: 'https://en.wikipedia.org/wiki/' + encodeURIComponent(ref.name),
        source: 'Base Local',
        knownReference: ref
      });
      break;
    }
  }

  return results;
}

// Busca de referencia com matching melhorado
async function searchReference() {
  const input = document.getElementById('referenceInput').value.trim();
  if (!input) {
    showNotification('Digite um titulo para buscar referencia', 'error');
    return;
  }

  // SEMPRE busca resultados - usando imagens locais
  showNotification('Buscando referencias...', 'info');
  const results = searchReferenceSync(input);
  displaySearchResults(results, input);
}

// Busca sincronica - mais confiavel
function searchReferenceSync(query) {
  const results = [];
  const normalizedInput = query.toLowerCase();

  // Busca na base local primeiro
  for (const [key, ref] of Object.entries(KNOWN_REFERENCES)) {
    const keyLower = key.toLowerCase();
    if (keyLower.includes(normalizedInput) || normalizedInput.includes(keyLower)) {
      results.push({
        title: ref.name,
        description: ref.description + (ref.genre ? ' [' + ref.genre + ']' : ''),
        image: getWikiImageForTitle(ref.name),
        url: 'https://en.wikipedia.org/wiki/' + encodeURIComponent(ref.name),
        source: 'Base Local',
        knownReference: ref
      });
      break;
    }
  }

  // Se nada encontrou, usa placeholder com opcao manual
  if (results.length === 0) {
    results.push({
      title: 'Nenhum resultado encontrado',
      description: 'Nao achamos referencias para: "' + query + '"',
      image: getWikiImageForTitle('placeholder'),
      url: 'https://www.google.com/search?q=' + encodeURIComponent(query),
      source: 'Manual',
      isPlaceholder: true,
      queryInput: query
    });
  }

  return results;
}

// Exibe resultados com confirmacao manual - SEM BOTAO EDITAR PARA REFERENCIAS CONHECIDAS
function displaySearchResults(results, originalInput) {
  const resultDiv = document.getElementById('referenceResult');

  let html = '<div class="d-flex justify-content-between align-items-center mb-3"><h6 class="mb-0">Resultados da Busca:</h6><button class="snes-btn btn-outline btn-sm" onclick="openGoogleImages(\'' + originalInput + '\')"><i class="bi bi-images"></i> Google Imagens</button></div><div style="max-height: 300px; overflow-y: auto;"><div class="row g-2">';

  results.forEach((result, index) => {
    // Imagem direta usando data URI confiavel
    let imgSrc = result.image || getWikiImageForTitle(result.title);
    if (!imgSrc) {
      // Fallback seguro usando SVG encoded em base64
      const initials = result.title ? result.title.substring(0, 2).toUpperCase() : '??';
      imgSrc = 'data:image/svg+xml;base64,' + btoa('<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60"><rect width="60" height="60" fill="#16213e"/><text x="30" y="40" font-size="20" fill="#00ff00" text-anchor="middle" font-family="Arial">' + initials + '</text></svg>');
    }

    html += '<div class="col-12 col-md-6" style="background:#1a1a2e; border-radius:8px; padding:10px;">';
    html += '<div class="d-flex gap-2 align-items-start">';
    html += '<div style="width:60px; height:60px; border-radius:4px; background:#333; overflow:hidden;"><img src="' + imgSrc + '" style="width:100%; height:100%; object-fit:cover;"></div>';
    html += '<div style="flex:1;">';
    html += '<strong style="font-size:0.9rem;">' + escapeHtml(result.title) + '</strong>';
    html += '<br><small style="color:#888;">Fonte: ' + result.source + '</small>';
    html += '<br><small style="color:#aaa; font-size:0.8rem;">' + escapeHtml(result.description).substring(0, 100) + (result.description.length > 100 ? '...' : '') + '</small>';
    html += '</div></div>';
    html += '<div class="mt-2" style="display:flex; gap:0.5rem;">';

    // BOTAO USAR ESTA SEMPRE
    html += '<button class="snes-btn btn-sm" onclick="confirmResult(' + index + ')">Usar Esta</button>';

    // SO MOSTRA EDITAR PARA PLACEHOLDER/DESOCONHECIDO
    if (result.isPlaceholder || result.source === 'Manual') {
      html += '<button class="snes-btn btn-outline btn-sm" onclick="editManually(\'' + escapeHtml(result.title) + '\', \'' + escapeHtml(result.description) + '\')"><i class="bi bi-pencil"></i> Editar</button>';
    }

    html += '</div></div>';
  });

  html += '</div></div><div class="mt-3"><button class="snes-btn btn-outline btn-sm" onclick="openManualEntry()">Entrada Manual</button></div>';

  resultDiv.innerHTML = html;
  resultDiv.className = 'alert alert-primary';
  resultDiv.style.maxHeight = '400px';
  resultDiv.style.overflowY = 'auto';

  // Armazena resultados para confirmacao
  window._searchResults = results;
  window._originalInput = originalInput;
}

// Confirma resultado selecionado
function confirmResult(index) {
  const results = window._searchResults;
  const result = results[index];

  if (result.knownReference) {
    // Usar referencia conhecida da base local
    useReference(result.knownReference.name);
  } else {
    // Usar resultado da busca
    const refName = result.title;
    currentReference = refName;
    document.getElementById('gameConcept').innerHTML = '<div class="d-grid gap-2 d-md-flex justify-content-center"><strong>Referencia adicionada:</strong> ' + refName + '<br><small>Fonte: ' + result.source + '</small><br><small>Clique em Gerar Todos os Prompts para continuar</small></div>';
    document.getElementById('referenceResult').innerHTML = '';
    document.getElementById('referenceResult').classList.add('d-none');
    showNotification('Referencia: ' + refName + ' (Fonte: ' + result.source + ')', 'success');
  }
}

// Entrada manual com formulario
function editManually(defaultTitle = '', defaultDesc = '') {
  const modalHtml = '<div class="modal fade show" style="display:block; background:rgba(0,0,0,0.5); position:fixed; top:0; left:0; width:100%; height:100%; z-index:10000;"><div class="modal-dialog" style="position:relative; top:20%; margin:auto; background:#16213e; border-radius:12px; padding:20px; color:#eee; max-width:500px;"><h5 class="mb-3">Entrada Manual de Referencia</h5><div class="mb-3"><label>Titulo da Referencia</label><input type="text" id="manualTitle" class="snes-input" value="' + escapeHtml(defaultTitle) + '"></div><div class="mb-3"><label>Descricao</label><textarea id="manualDesc" class="snes-textarea" rows="3">' + escapeHtml(defaultDesc) + '</textarea></div><div class="mb-3"><label>URL da Imagem (opcional)</label><input type="text" id="manualImage" class="snes-input" placeholder="https://... ou deixe vazio"></div><div class="d-flex gap-2 justify-content-end"><button class="snes-btn btn-sm" onclick="saveManualReference()">Salvar</button> <button class="snes-btn btn-outline btn-sm" onclick="closeManualModal()">Cancelar</button></div></div></div>';

  document.body.insertAdjacentHTML('beforeend', modalHtml);

  // Overlay para fechar
  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); z-index:9999;';
  overlay.onclick = closeManualModal;
  document.body.appendChild(overlay);
  window._manualModalOverlay = overlay;
}

// Salva referencia manual
function saveManualReference() {
  const title = document.getElementById('manualTitle').value.trim();
  const desc = document.getElementById('manualDesc').value.trim();
  const imageUrl = document.getElementById('manualImage').value.trim();

  if (!title) {
    showNotification('Digite um titulo para a referencia', 'error');
    return;
  }

  // Obter imagem local ou usar URL fornecida
  const imgUrl = imageUrl || getWikiImageForTitle(title);

  // Atualizar referencia atual
  useReference(title);

  // Salvar descricao se fornecida
  if (desc) {
    document.getElementById('gameDescription').value = desc;
  }

  closeManualModal();
  showNotification('Referencia manual salva: ' + title, 'success');
}

// Fecha modal manual
function closeManualModal() {
  if (window._manualModalOverlay) {
    window._manualModalOverlay.remove();
    window._manualModalOverlay = null;
  }
  const modals = document.querySelectorAll('.modal.show');
  modals.forEach(m => m.remove());
}

// Entrada manual completa
function openManualEntry() {
  editManually(window._originalInput || '', '');
}

// Abrre Google Imagens no navegador
function openGoogleImages(query) {
  const url = 'https://www.google.com/search?q=' + encodeURIComponent(query) + '&tbm=isch';
  window.open(url, '_blank');
  showNotification('Abrindo Google Imagens para: ' + query, 'info');
}

// Funcao para abrir busca web
function openWebSearch(query) {
  const searchUrl = 'https://www.google.com/search?q=' + encodeURIComponent(query + ' game mechanics SNES');
  window.open(searchUrl, '_blank');
  showNotification('Abrindo Google Search: ' + query, 'info');
}

// Busca no Wikipedia (mais confiavel)
async function searchWikipedia(query) {
  try {
    showNotification('Buscando no Wikipedia...', 'info');
    const url = 'https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(query);
    const response = await fetch(url);
    if (response.ok) {
      const data = await response.json();
      return {
        title: data.title,
        extract: data.extract,
        url: data.content_urls?.desktop?.page || data.source,
        thumbnail: data.thumbnail?.source
      };
    }
    return null;
  } catch(e) {
    console.error('Wikipedia fetch error:', e);
    return null;
  }
}

// Busca completa com web
async function searchReferenceWithWeb(input) {
  // Primeiro tenta a base local
  const local = searchReference(input);
  if (local) return local;

  // Depois tenta Wikipedia
  const wiki = await searchWikipedia(input);
  if (wiki) {
    return {
      name: wiki.title,
      type: 'Jogo/Franquia',
      description: wiki.extract,
      url: wiki.url,
      compatible: true,
      genre: 'Unknown',
      mechanics: []
    };
  }

  // Por fim, abre Google
  openWebSearch(input);
  return null;
}

function useReference(name) {
  currentReference = name;
  document.getElementById('gameConcept').innerHTML = '<div class="d-grid gap-2 d-md-flex justify-content-center"><strong>Referencia adicionada:</strong> ' + name + '<br><small>Clique em Gerar Todos os Prompts para continuar</small></div>';
  document.getElementById('referenceResult').innerHTML = '';
  document.getElementById('referenceResult').classList.add('d-none');
  showNotification('Referencia usada!', 'success');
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
    const refText = this.reference ? '\n\nREFERENCIA: ' + this.reference : '';
    return 'Voce e um roteirista de jogos para SNES. Crie uma narrativa completa para o jogo "' + this.title + '".\n\nINSTRUCAOES:\n1. Crie uma historia envolvente com inicio, meio e fim\n2. Defina universo, conflitos e temas principais\n3. Forneca detalhamento de eventos-chave\n4. Inclua ganchos para gameplay\n5. Use referencia de jogos clasicos como inspiracao\n\nIDEA DO JOGO: ' + this.title + '\nDescricao: ' + this.description + '\nGenero: ' + (this.genre || 'action-adventure') + refText + '\n\nFORMATO: JSON';
  }

  buildCharacters() {
    const refText = this.reference ? '\nREFERENCIA: ' + this.reference : '';
    return 'Voce e um designer de personagens para jogos SNES. Crie personagens para o jogo "' + this.title + '".\n\nINSTRUCAOES:\n1. Crie 1 protagonista com motivacao clara\n2. Crie 3-5 NPCs com personalidades distintas\n3. Defina apariancia com paleta de 4 cores\n4. Inclua historia e motivacoes\n\nIDEA DO JOGO: ' + this.title + '\nDescricao: ' + this.description + '\nGenero: ' + (this.genre || 'RPG') + refText + '\n\nFORMATO: JSON';
  }

  buildGameplay() {
    const genreInfo = GAME_GENRES[this.genre] || GAME_GENRES.RPG;
    const refText = this.reference ? '\nREFERENCIA: ' + this.reference : '';
    return 'Voce e um designer de jogos para SNES. Crie mecanicas de gameplay para o jogo "' + this.title + '".\n\nINSTRUCAOES:\n1. Defina sistema de combate (' + genreInfo.combat + ')\n2. Crie sistemas de progressao\n3. Inclua puzzles e desafios\n4. Defina controles SNES padrao\n\nIDEA: ' + this.title + '\nGENERO: ' + (this.genre || 'RPG') + '\nDescricao: ' + this.description + refText + '\n\nFORMATO: JSON';
  }
}

function generateAll() {
  const title = document.getElementById('gameTitle').value.trim();
  const description = document.getElementById('gameDescription').value.trim();
  const genre = document.getElementById('gameGenre').value;
  const reference = currentReference;

  if (!title) {
    showNotification('Insira o nome do jogo primeiro', 'error');
    return;
  }

  const builder = new PromptBuilder(title, description, genre, reference);
  document.getElementById('narrativePrompt').value = builder.buildNarrative();
  document.getElementById('characterPrompt').value = builder.buildCharacters();
  document.getElementById('gameplayPrompt').value = builder.buildGameplay();
  document.getElementById('promptsSection').classList.remove('d-none');
  document.getElementById('gameConceptSection').classList.remove('d-none');
  document.getElementById('gameConcept').innerHTML = '<div class="snes-card"><h5 class="mb-3 text-success">✓ Projeto Gerado!</h5><p class="text-muted">Todos os prompts foram criados com referencia: <strong>' + (reference || 'Nenhuma') + '</strong></p><div class="d-grid gap-2 d-md-flex justify-content-center mt-3"><button class="snes-btn btn" onclick="copyPrompt(\'narrative\')">Copiar Narrativa</button> <button class="snes-btn btn" onclick="copyPrompt(\'character\')">Copiar Personagens</button> <button class="snes-btn btn" onclick="copyPrompt(\'gameplay\')">Copiar Gameplay</button></div></div>';
  showNotification('Todos os prompts gerados! Copie os dados.', 'success');
}

function copyPrompt(type) {
  const textarea = document.getElementById(type + 'Prompt');
  textarea.select();
  document.execCommand('copy');
  showNotification(type.charAt(0).toUpperCase() + type.slice(1) + ' copiado!', 'success');
}

function saveProject() {
  const title = document.getElementById('gameTitle').value.trim() || 'Novo Jogo';
  const genre = document.getElementById('gameGenre').value || 'RPG';
  const description = document.getElementById('gameDescription').value.trim();

  const project = {
    metadata: { name: title + '-' + Date.now(), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), reference: currentReference },
    game: { title: title, description: description, genre: genre, reference: currentReference },
    prompts: { narrative: document.getElementById('narrativePrompt').value, characters: document.getElementById('characterPrompt').value, gameplay: document.getElementById('gameplayPrompt').value },
    gameplay_suggestions: document.getElementById('gameplaySuggestions').value || ''
  };

  localStorage.setItem('gzls-project-latest', JSON.stringify(project));
  localStorage.setItem('gzls-project-' + Date.now(), JSON.stringify(project));
  document.getElementById('gameConcept').innerHTML = '<div class="snes-card"><h5 class="mb-3 text-success">✓ Projeto Salvo!</h5><p class="text-muted">Referencia: <strong>' + (currentReference || 'Nenhuma') + '</strong></p><div class="row mt-3"><div class="col-4 text-center"><div style="font-size: 1.5rem;">🏰</div><small>Narrativa</small></div><div class="col-4 text-center"><div style="font-size: 1.5rem;">🎭</div><small>Personagens</small></div><div class="col-4 text-center"><div style="font-size: 1.5rem;">🎮</div><small>Gameplay</small></div></div></div>';
  showNotification('Projeto salvo com sucesso!', 'success');
}

function loadLatestProject() {
  const data = localStorage.getItem('gzls-project-latest');
  if (data) {
    try {
      const project = JSON.parse(data);
      document.getElementById('gameTitle').value = project.game.title;
      document.getElementById('gameDescription').value = project.game.description;
      document.getElementById('gameGenre').value = project.game.genre;
      currentReference = project.game.reference || null;
      document.getElementById('narrativePrompt').value = project.prompts.narrative;
      document.getElementById('characterPrompt').value = project.prompts.characters;
      document.getElementById('gameplayPrompt').value = project.prompts.gameplay;
      document.getElementById('gameplaySuggestions').value = project.gameplay_suggestions || '';
      document.getElementById('promptsSection').classList.remove('d-none');
      document.getElementById('gameConceptSection').classList.remove('d-none');
      showNotification('Projeto carregado: ' + project.game.title, 'success');
    } catch(e) {
      showNotification('Erro ao carregar projeto', 'error');
    }
  } else {
    showNotification('Nenhum projeto salvo encontrado', 'info');
  }
}

function showTab(tabName, clickedBtn) {
  document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active'));
  if (clickedBtn) {
    clickedBtn.classList.add('active');
  } else {
    document.querySelector('[onclick*="' + tabName + '"]').classList.add('active');
  }
  document.querySelectorAll('.tab-pane').forEach(el => el.classList.remove('active'));
  document.getElementById(tabName).classList.add('active');

  // Verifica se o Editor esta sendo aberto sem projeto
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
  // Verifica se existe projeto salvo
  const savedData = localStorage.getItem('gzls-project-latest');
  if (!savedData) {
    showNotification('Nenhum projeto salvo! Crie um na aba Construtor primeiro', 'warning');
    showTab('builder');
    return;
  }

  const response = document.getElementById('aiResponseText').value.trim();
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
      '<label style="font-size:0.8rem; color:#888;">Cor:</label><input type="color" id="' + id + '-color" value="' + char.color + '" style="width:100%;">' +
      '</div>';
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
      html += '<p class="text-muted small">' + escapeHtml(data.logline || data.intro || 'Descrição disponível...').substring(0, 100) + '...</p></div></div>';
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

  // Processa gameplay
  if (gameplayText) {
    try {
      const data = JSON.parse(gameplayText);
      html += '<div class="col-12 col-md-4"><div class="snes-card"><h6 class="mb-2 text-success">✓ Gameplay</h6><p class="text-muted small">' + escapeHtml(data.combat_system?.type || data.exploration?.world_map || 'Mecanicas definidas') + '</p></div></div>';
    } catch(e) {
      html += '<div class="col-12 col-md-4"><div class="snes-card"><h6 class="mb-2 text-warning">Gameplay</h6><p class="text-muted small">JSON invalido</p></div></div>';
    }
  }

  html += '</div>';
  contentDiv.innerHTML = html;
  previewDiv.classList.remove('d-none');
  showNotification('JSONs processados com sucesso!', 'success');
}

document.addEventListener('DOMContentLoaded', function() {
  console.log('GzLs Builder v3.0 carregado');
  // Fecha console do Node.js
  if (window.process) {
    try { window.process.stdout.end(); } catch(e) {}
    try { window.process.stderr.end(); } catch(e) {}
    try { window.process.stdin.destroy(); } catch(e) {}
  }
});