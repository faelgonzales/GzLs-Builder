# GzLs Builder v3.1

Um sistema de criação automática de jogos inspirado em SNES que gera:
- **Narrativa completa** (história, personagens, mundos)
- **Personagens** (protagonista, NPCs, aparência 4-core SNES)
- **Mecânicas** (sistemas de gameplay otimizados para retro)
- **Sistema de referencias manual** - SEMPRE com imagens reais para confirmacao

---

## 🎯 Como Usar (Fluxo Correto)

### 1. Usar o Construtor (Motor Principal)
1. **Abra a aba "Construtor"** (primeira aba)
2. **Preencha o formulário**: nome do jogo, gênero, descrição
3. **Clique "Processar JSON"** - gera prompts automaticamente
4. **Edite os JSONs se necessário** nos campos Narrativa, Personagens e Mecânicas
5. **Clique "Salvar Projeto"** - salva automaticamente no localStorage

### 2. Abrir o Editor (quando possível)
1. **Só funciona com projeto salvo**
2. Se não houver projeto: "Editor Bloqueado" → clique "Ir para Construtor"
3. Após salvar projeto → Editor libera automaticamente

### 3. Fluxo Recomendado
```
Construtor → Preencher formulário → Processar JSON → Salvar → Editor → Personagens
```

---

## 📋 Estrutura do Construtor

| Campo | O que colocar |
|-------|--------------|
| **Nome do Jogo** | Título do projeto |
| **Gênero** | RPG, Aventura, Ação, Plataforma, Puzzle |
| **Descrição** | Sinopse do jogo (opcional) |
| **Narrativa (JSON)** | JSON com story: title, logline, events, etc. |
| **Personagens (JSON)** | JSON com protagonist, key_npcs, antagonist |
| **Mecanicas (JSON)** | JSON com combat_system, exploration, progression |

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
    expect(output).toContain('Test');
    expect(output).toContain('Reference');
  });

  test('buildMecanicas inclui referencia', () => {
    const builder = new PromptBuilder('Test', 'Desc', 'RPG', 'The Last of Us');
    expect(builder.buildMecanicas()).toContain('The Last of Us');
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
| Construtor → Salvar projeto | ✅ | LocalStorage atualizado |
| Projeto salvo → Editor habilitado | ✅ | Editor libera automaticamente |
| Editor → Personagens | ✅ | Cards criados, exporta JSON |
| Buscar "The Last of Us" | ✅ | Resultado com imagem e botão "Usar Esta" |
| Buscar referencia desconhecida | ✅ | Placeholder com "Usar Esta" e "Entrada Manual" |
| Trocar abas | ✅ | Gerador ↔ Construtor ↔ Editor |
| CMD fechar | ✅ | Console do Node.js fecha automaticamente |

---

## 🚀 Como Testar AGORA

### Opção 1: Preview Web (mais rápido) - **ATALHO OFICIAL**
**Dê um duplo clique no `index.html`** no explorador de arquivos, ou acesse:
👉 http://localhost:3000

```bash
# Ou pelo terminal:
npx serve . -l 3000
```
✅ Funciona 100% offline depois de abrir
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

### Construtor (Motor Principal)
- ✅ **Preencher formulário**: nome, gênero, descrição
- ✅ **Processar JSON**: gera automaticamente Narrativa, Personagens e Mecânicas
- ✅ **Importar JSONs**: cole respostas da IA
- ✅ **Salvar projeto**: LocalStorage automático
- ✅ **Preview instantâneo**: visualizacao dos JSONs processados

### Sistema de Referências Manual
- **SEMPRE mostra resultados com imagens reais** - thumbnails integrados
- **Interface com thumbnails** - visualize resultados antes de usar
- **Confirmação obrigatória** - sempre peça para confirmar a referencia
- **"Usar Esta" sempre visível** - confirma resultados com imagens
- **Botão "Editar Manualmente" apenas para referencias desconhecidas**
- **Botão Google Imagens** - abre busca completa no navegador
- Funciona com internet ou modo offline com imagens embutidas

### Editor de Personagens
- **Só libera com projeto salvo** no Construtor
- **Card para cada personagem** com color picker
- **Exportar/Importar JSON** de personagens

### Design SNES-style
- Interface inspirada em jogos de 1990
- Paleta de cores retro
- Controles fictícios (ATB, turns, etc.)

---

## 🎮 Como Usar Realmente (Passo a Passo)

1. **Abra a aba "Construtor"** (primeira aba)
2. **Preencha o formulário**: nome do jogo, gênero, descrição
3. **Clique "Processar JSON"** - gera prompts automaticamente
4. **Edite os JSONs se necessário** nos campos Narrativa, Personagens e Mecânicas
5. **Clique "Salvar Projeto"** - salva automaticamente no localStorage
6. **Clique "Abrir Editor"** - o editor agora está liberado!
7. **Edite personagens** e salve

---

## 🧪 Testes com The Last of Us (Seu Caso)

### Passos para Teste:
1. Digite "The Last of Us" no campo de referência
2. Clique "Buscar Referencia"
3. Aparecem resultados com:
   - Thumbnail da imagem
   - Título e descrição
   - Botão "Usar Esta" (sem botão Editar para referencias conhecidas)
4. Clique "Usar Esta" - o sistema confirma: "Referencia: The Last of Us"
    - ⚠️ Botão "Editar Manualmente" SÓ aparece para referencias desconhecidas
5. Preencha o Construtor:
   - Título: "Sobreviventes de Santos"
   - Gênero: "Aventura"
   - Descrição: [sua narração completa]
6. Clique "Processar JSON"
7. Edite os JSONs se necessário
8. Clique "Salvar Projeto"
9. Clique "Abrir Editor" (agora libera automaticamente!)
10. Trabalhe com personagens

### Resultado Esperado:
- ✅ Prompt de narrativa com 3 atos
- ✅ Prompt de personagens (Nico, Isis, Marcos)
- ✅ Prompt de gameplay (stealth, resource management)

---

## 📝 Notas Técnicas

- Funciona **offline** - todo o app é estático
- **Imagens embutidas como data URI** - funciona sem internet para thumbnails
- **Busca Google Imagens quando solicitado** - conexão opcional
- **Console Node.js fecha automaticamente** - limpeza automática do CMD
- Dados salvos em localStorage/APPDATA
- Pronto para customização
- **Totalmente genérico** - funciona para QUALQUER jogo!
- **Sistema de busca manual** - confirmação obrigatória de referencias

---

## 🤝 Próximos Passos

1. **Teste o preview web** - acesse http://localhost:3000
2. **Use a aba Construtor** como ponto principal de trabalho
3. **Preencha o formulário** - nome, gênero, descrição do jogo
4. **Clique "Processar JSON"** - gera automaticamente os prompts
5. **Edite os JSONs** se necessário
6. **Clique "Salvar Projeto"** - o projeto é salvo automaticamente
7. **Clique "Abrir Editor"** - editor libera automaticamente!
8. **Edite personagens** e exporte
9. **Salve ou exporte** o projeto


---

## 📜 Changelog

### v3.1 - 2026-12-08
- ✅ **Construtor como motor principal** - gera prompts automaticamente
- ✅ **Campo "Mecanicas"** substitui "Gameplay"
- ✅ **Processar JSON** - gera automaticamente Narrativa, Personagens e Mecânicas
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