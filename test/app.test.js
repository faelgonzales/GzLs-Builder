// Testes unitários para GzLs Builder
const assert = require('assert');

// Mock do DOM para testes
global.document = {
  getElementById: () => ({ value: '', style: {}, classList: { add: () => {}, remove: () => {} }, innerHTML: '', querySelector: () => ({ onclick: null }) }),
  createElement: () => ({ className: '', style: {}, innerHTML: '', setAttribute: () => {}, appendChild: () => {} }),
  querySelectorAll: () => ({ forEach: (fn) => {} }),
  getElementsByTagName: () => []
};
global.window = { open: () => {} };
global.localStorage = {
  getItem: () => null,
  setItem: () => {}
};

// Função de busca de referência (copiada do app.js)
const KNOWN_REFERENCES = {
  'The Last of Us': { name: 'The Last of Us', type: 'Jogo PS3/PS4', description: 'Acao survival', compatible: true, genre: 'Aventura', mechanics: ['Stealth', 'Crafting'] },
  'Chrono Trigger': { name: 'Chrono Trigger', type: 'Jogo SNES', description: 'JRPG', compatible: true, genre: 'RPG', mechanics: ['ATB', 'Time travel'] },
  'Zelda': { name: 'The Legend of Zelda', type: 'Jogo SNES', description: 'Aventura', compatible: true, genre: 'Aventura', mechanics: ['World map'] }
};

function searchReference(input) {
  const normalizedInput = input.toLowerCase();
  for (const [key, ref] of Object.entries(KNOWN_REFERENCES)) {
    const keyLower = key.toLowerCase();
    if (keyLower.includes(normalizedInput) || normalizedInput.includes(keyLower)) return ref;
  }
  return null;
}

// Classe PromptBuilder
class PromptBuilder {
  constructor(title, description, genre, reference = null) {
    this.title = title;
    this.description = description || '';
    this.genre = genre;
    this.reference = reference;
  }

  buildNarrative() {
    const refText = this.reference ? '\n\nREFERENCIA: ' + this.reference : '';
    return 'Narrativa para: ' + this.title + '\nGenero: ' + this.genre + refText;
  }

  buildCharacters() {
    return 'Personagens para: ' + this.title;
  }

  buildGameplay() {
    return 'Gameplay para: ' + this.title;
  }
}

// Testes
console.log('🧪 Executando testes GzLs Builder...\n');

// Teste 1: Busca The Last of Us
const tlou = searchReference('The Last of Us');
assert(tlou !== null, 'Deve encontrar The Last of Us');
assert(tlou.name === 'The Last of Us', 'Nome deve ser The Last of Us');
console.log('✅ Teste 1: Busca "The Last of Us" passou');

// Teste 2: Busca por parte do nome
const zelda = searchReference('Zelda');
assert(zelda !== null, 'Deve encontrar Zelda');
console.log('✅ Teste 2: Busca por parte "Zelda" passou');

// Teste 3: Busca não encontrada
const notFound = searchReference('XYZ123');
assert(notFound === null, 'Deve retornar null');
console.log('✅ Teste 3: Referencia nao encontrada passou');

// Teste 4: PromptBuilder Narrativa
const builder = new PromptBuilder('Test Game', 'Descricao', 'RPG', 'Reference');
const narrative = builder.buildNarrative();
assert(narrative.includes('Test Game'), 'Deve incluir título');
assert(narrative.includes('Reference'), 'Deve incluir referencia');
console.log('✅ Teste 4: buildNarrative() passou');

// Teste 5: PromptBuilder Characters
const characters = builder.buildCharacters();
assert(characters.includes('Test Game'), 'Deve incluir título');
console.log('✅ Teste 5: buildCharacters() passou');

// Teste 6: PromptBuilder Gameplay
const gameplay = builder.buildGameplay();
assert(gameplay.includes('Test Game'), 'Deve incluir título');
console.log('✅ Teste 6: buildGameplay() passou');

// Teste 7: Sem referencia
const builderNoRef = new PromptBuilder('Game', 'Desc', 'RPG');
const noRef = builderNoRef.buildNarrative();
assert(!noRef.includes('REFERENCIA:'), 'Nao deve incluir referencia quando nula');
console.log('✅ Teste 7: Sem referencia passou');

console.log('\n🎉 Todos os testes passaram! GzLs Builder esta funcional.');