# GzLs Builder v3.2 - Motor Principal Reescrito

Um sistema de criação automática de jogos inspirado em SNES que gera:
- **Narrativa completa** (história, personagens, mundos)
- **Personagens** (protagonista, NPCs, aparência 4-core SNES)
- **Mecânicas** (sistemas de gameplay otimizados para retro)
- **Protótipos visuais** - renderização em tempo real dos jogos

---

## 🎯 Como Usar (Fluxo Correto)

### 1. Usar o Construtor (Motor Principal)
1. **Abra a aba "Construtor"** (primeira aba)
2. **Preencha o formulário**: nome do jogo, gênero, descrição
3. **Clique "Processar JSON"** - gera automaticamente Narrativa, Personagens e Mecânicas
4. **Edite os JSONs se necessário** nos campos Narrativa, Personagens e Mecânicas

### 2. Importar Arquivos JSON Reais
1. **Cole ou cole arquivos JSON** nos campos respectivos:
   - **Narrativa (JSON)**: deve conter `title`, `logline`, `acts[]`, `themes[]`
   - **Personagens (JSON)**: deve conter `protagonist`, `key_npcs[]`, `antagonist`
   - **Mecânicas (JSON)**: deve conter `combat_system.type`, `exploration`, `progression`

2. **Clique "Processar JSON"** - preview mostra:
   - 📖 **Narrativa** - título, logline, atos
   - 🎭 **Personagens** - nomes e papéis
   - 🎮 **Mecânicas** - sistema de combate e progressão

### 3. Salvar e Abrir Editor
1. **Clique "Salvar Projeto"** - salva automaticamente no localStorage
2. **Clique "Abrir Editor"** - o editor agora está liberado!

### 4. Editar Personagens (Aba Editor)
1. Carrega personagens do projeto salvo automaticamente
2. Edite nomes, papéis, motivações e cores
3. Clique "Gerar Preview SNES" para ver sprites
4. "Salvar" ou "Exportar Personagens" para baixar JSON

---

## 📋 Estrutura do Construtor

| Campo | O que colocar |
|-------|--------------|
| **Nome do Jogo** | Título do projeto |
| **Gênero** | RPG, Aventura, Ação, Plataforma, Puzzle |
| **Descrição** | Sinopse do jogo (opcional) |
| **Narrativa (JSON)** | JSON com story: title, logline, acts, themes |
| **Personagens (JSON)** | JSON com protagonist, key_npcs, antagonist |
| **Mecânica (JSON)** | JSON com combat_system.type, exploration, progression |

---

## 🧪 Testes Implementados

### ✅ Testes de Unidade
```javascript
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
  });
});

describe('PromptBuilder', () => {
  test('buildNarrative gera conteudo com referencia', () => {
    const builder = new PromptBuilder('Test', 'Desc', 'RPG', 'Reference');
    const output = builder.buildNarrative();
    expect(output).toHaveProperty('title');
    expect(output).toHaveProperty('logline');
    expect(output).toHaveProperty('acts');
  });

  test('buildMecanicas inclui referencia', () => {
    const builder = new PromptBuilder('Test', 'Desc', 'RPG', 'The Last of Us');
    const output = builder.buildMecanicas();
    expect(output).toHaveProperty('combat_system');
    expect(output.combat_system).toHaveProperty('type');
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

### ✅ Testes Manual
| Teste | Status | Como Verificar |
|-------|--------|----------------|
| Construtor → Preencher formulário | ✅ | Campos preenchidos |
| Construtor → Processar JSON | ✅ | 3 textareas preenchidas automaticamente |
| Importar JSONs reais | ✅ | Preview mostra cards com dados |
| Construtor → Salvar projeto | ✅ | LocalStorage atualizado |
| Projeto salvo → Editor habilitado | ✅ | Editor libera automaticamente |
| Editor → Carregar personagens | ✅ | Personagens aparecem editáveis |
| Editor → Gerar preview SNES | ✅ | Sprites gerados com cores |
| Editor → Exportar JSON | ✅ | Download do arquivo JSON |
| Buscar "The Last of Us" | ✅ | Resultado com imagem e botão "Usar Esta" |
| Buscar referencia desconhecida | ✅ | Placeholder com "Usar Esta" e "Entrada Manual" |
| Trocar abas | ✅ | Gerador ↔ Construtor ↔ Editor |
| CMD fechar | ✅ | Console do Node.js fecha automaticamente |

---

## 🎮 Como Testar AGORA

### Opção 1: Preview Web (mais rápido) - **ATALHO OFICIAL**
**Dê um duplo clique no `index.html`** no explorador de arquivos, ou acesse:
👉 http://localhost:3000

```bash
# Ou pelo terminal:
npx serve . -l 3000
```
✅ Funciona offline depois de abrir
✅ Console do Node.js fecha automaticamente

### Opção 2: App Desktop Instalável

1. Instale Node.js 18+ em: https://nodejs.org
2. No terminal, execute:
```bash
# Instalar dependencias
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

## 📦 Estrutura do Projeto

```
GzLs-Builder/
├── index.html          # Interface web (funciona offline!)
├── app.js              # Lógica principal COMPLETA
├── main.js             # Processo principal Electron
├── package.json        # Configuração npm
├── test/
│   ├── app.test.js     # Testes de unidade
│   └── e2e.test.js     # Testes end-to-end
├── build/
│   └── icon.ico        # Ícone do app
├── exemplo_narrativa.json     # Exemplo de JSON de narrativa válido
├── exemplo_personagens.json   # Exemplo de JSON de personagens válido
├── exemplo_mecanicas.json     # Exemplo de JSON de mecânicas válido
└── assets/             # Recursos
```

---

## ✨ Funcionalidades COMPLETAS

### Construtor (Motor Principal)
- ✅ **Preencher formulário**: nome, gênero, descrição
- ✅ **Processar JSON**: gera automaticamente Narrativa, Personagens e Mecânicas
- ✅ **Importar JSONs reais**: cole arquivos JSON validados
- ✅ **Salvar projeto**: LocalStorage automático
- ✅ **Preview instantâneo**: visualizacao dos JSONs processados com estrutura real

### Editor de Personagens
- ✅ **Carrega personagens do projeto salvo** automaticamente
- ✅ **Suporta múltiplos formatos de JSON**: array simples ou estrutura complexa
- ✅ **Edição avançada**: nome, papel, motivação, cor
- ✅ **Gerar Preview SNES**: sprites com paletas 4-core
- ✅ **Exportar/Importar JSON** de personagens
- ✅ **Botão "Preview Jogo Completo"**: mostra narrativa, personagens e mecânicas

### Sistema de Protótipos
- ✅ **Renderização visual real** - cards mostram dados estruturados
- ✅ **Preview de narrativa** - atos, logline, temas
- ✅ **Preview de personagens** - nomes, papéis, cores
- ✅ **Preview de mecânicas** - sistema de combate, progressão

---

## 🧪 Testes com Arquivos de Exemplo

O projeto inclui arquivos de exemplo prontos para teste:

- **exemplo_narrativa.json** - Narrativa completa com título, logline e 3 atos
- **exemplo_personagens.json** - Personagens com protagonista, NPCs e antagonista
- **exemplo_mecanicas.json** - Sistema de combate turn-based

### Como testar com arquivos de exemplo:

1. **Abra a aba "Construtor"**
2. **Clique nos botões "Importar arquivo"** para cada tipo
3. **Selecione os arquivos da pasta** (exemplo_narrativa.json, exemplo_personagens.json, exemplo_mecanicas.json)
4. **Clique "Processar JSON"** - preview aparecerá com os dados reais
5. **Clique "Salvar Projeto"** - o projeto será salvo
6. **Clique "Abrir Editor"** - personagens carregarão automaticamente

---

## 🚀 Como Testar com Arquivos JSON Reais

### Exemplo de JSON de Narrativa válido:
```json
{
  "title": "Sobreviventes de Santos",
  "logline": "Uma história de sobrevivência em um mundo pós-apocalíptico",
  "acts": [
    { "act": 1, "title": "Início", "description": "Introdução ao mundo" },
    { "act": 2, "title": "Meio", "description": "Conflito central" },
    { "act": 3, "title": "Fim", "description": "Resolução" }
  ],
  "themes": ["sobrevivência", "redenção"]
}
```

### Exemplo de JSON de Personagens válido (Formato Estruturado):
```json
{
  "protagonist": {
    "name": "Nico Santos",
    "motivation": "Salvar sua família",
    "personality": "Corajoso e determinado",
    "appearance": { "primary": "#ff0000", "colors": ["#ff0000", "#00ff00", "#0000ff", "#ffff00"] }
  },
  "key_npcs": [
    { "name": "Isis Costa", "relationship": "Amiga de infância" },
    { "name": "Marcos Lima", "relationship": "Aliado" }
  ],
  "antagonist": { "name": "Dr. Ferreira", "motivation": "Domínio absoluto" }
}
```

### Exemplo de JSON de Personagens válido (Formato Simples/Array):
```json
[
  { "name": "Nico Santos", "role": "protagonist", "motivation": "Salvar sua família", "color": "#ff0000" },
  { "name": "Isis Costa", "role": "npc", "motivation": "Amiga de infância", "color": "#00aaff" },
  { "name": "Dr. Ferreira", "role": "antagonist", "motivation": "Domínio absoluto", "color": "#ff0000" }
]
```

### Exemplo de JSON de Mecânicas válido:
```json
{
  "combat_system": {
    "type": "turn_based",
    "description": "Combate por turnos com 4 personagens"
  },
  "exploration": { "mechanic": "overworld" },
  "progression": { "level_up": true, "items": true }
}
```

---

## 🧑‍💻 Próximos Passos

1. **Teste o preview web** - acesse http://localhost:3000
2. **Use a aba Construtor** como ponto principal de trabalho
3. **Cole ou cole seus JSONs** - Narrativa, Personagens, Mecânicas
4. **Clique "Processar JSON"** - preview aparece com cards estruturados
5. **Clique "Salvar Projeto"** - o projeto é salvo automaticamente
6. **Clique "Abrir Editor"** - editor libera automaticamente com personagens!
7. **Edite personagens** e exporte como JSON
8. **Salve ou exporte** o projeto


---

## 🤝 Colaboração entre Agentes de IA

Este projeto utiliza um protocolo de colaboração entre ChatGPT e Claude Desktop. Consulte `docs/AUDITORIA_COLABORACAO_ENTRE_AGENTES.md` para:
- Estado atual das integrações
- Protocolo de comunicação recomendado
- Fluxo de trabalho entre agentes
- Modelo de estados das tarefas

---

## 📜 Changelog

### v3.2 - 2026-12-09
- ✅ **Importação de arquivos JSON real** - aceita estrutura completa
- ✅ **Preview de protótipo implementado** - cards mostram dados estruturados
- ✅ **Editor carrega personagens automático** - do projeto salvo
- ✅ **Gerar Preview SNES** - sprites com paletas 4-core
- ✅ **Campo "Mecanicas"** substitui "Gameplay"
- ✅ **Processar JSON** - gera e validaestrutura real
- ✅ **Editor só libera com projeto salvo**
- ✅ **Sistema de busca MANUAL com imagens reais** - SEMPRE mostra resultados
- ✅ **Thumbnails de imagens reais** (capas Wikipedia, placeholders customizados)
- ✅ **Confirmação obrigatória** - sempre peça para confirmar a referencia
- ✅ **Botão "Usar Esta" sempre visível** - confirma resultados com imagens
- ✅ **Removido botão "Editar" para referencias conhecidas** - apenas para placeholders
- ✅ **Fechamento automatico do console Node.js** - limpa CMD ao iniciar
- ✅ Atualizado para Bootstrap Icons
- ✅ Testes atualizados para novo fluxo de busca
- ✅ Corrigido: imagens agora carregam corretamente (sem onerror problemático)

### v3.1 - 2026-12-08
- ✅ **Construtor como motor principal** - gera prompts automaticamente
- ✅ **Campo "Mecanicas"** substitui "Gameplay"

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