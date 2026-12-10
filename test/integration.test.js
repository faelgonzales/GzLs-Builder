const puppeteer = require("puppeteer");
const fs = require("fs");

describe('GzLs Builder - Integration Tests', () => {
  let browser;
  let page;

  beforeAll(async () => {
    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 860 });
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });
  });

  afterAll(async () => {
    await browser.close();
  });

  const validNarrativeJSON = JSON.stringify({
    title: "Sobreviventes de Santos",
    logline: "Uma história de sobrevivência em um mundo pós-apocalíptico",
    events: [
      { act: 1, description: "Introdução ao mundo" },
      { act: 2, description: "Conflito emerge" },
      { act: 3, description: "Resolução" }
    ]
  });

  const validCharactersJSON = JSON.stringify({
    protagonist: {
      name: "Nico Santos",
      motivation: "Salvar sua família",
      personality: "Corajoso e determinado"
    },
    key_npcs: [
      { name: "Isis Costa", relationship: "Amiga de infância" },
      { name: "Marcos Lima", relationship: "Aliado" }
    ],
    antagonist: {
      name: "Dr. Ferreira",
      motivation: "Domínio absoluto"
    }
  });

  const validMecanicasJSON = JSON.stringify({
    combat_system: { type: "turn_based", description: "Combate por turnos" },
    exploration: { mechanic: "open_world", description: "Exploração livre" },
    progression: { level_up: true, items: true }
  });

  test('Construtor -> Preencher formulário básico', async () => {
    await page.type('#gameTitle', 'Teste Jogo Automatizado');
    await page.select('#gameGenre', 'RPG');
    await page.type('#gameDescription', 'Jogo de teste automatizado com Jest e Puppeteer');
    
    const title = await page.$eval('#gameTitle', el => el.value);
    expect(title).toBe('Teste Jogo Automatizado');
  });

  test('Processar JSON -> Gerar automaticamente', async () => {
    await page.click('button[onclick="processBuilderInput()"]');
    await page.waitForSelector('#builderPreview', { timeout: 5000 });
    
    const isPreviewVisible = await page.$eval('#builderPreview', el => !el.classList.contains('d-none'));
    expect(isPreviewVisible).toBe(true);
  });

  test('Importar JSON Narrativa -> Preview', async () => {
    await page.type('#importedNarrative', validNarrativeJSON);
    await page.click('button[onclick="processImportedJSON()"]');
    await page.waitForTimeout(1000);
    
    const content = await page.$eval('#builderContent', el => el.innerHTML);
    expect(content).toContain('Narrativa');
    expect(content).toContain('Sobreviventes de Santos');
  });

  test('Importar JSON Personagens -> Preview', async () => {
    await page.type('#importedCharacters', validCharactersJSON);
    await page.click('button[onclick="processImportedJSON()"]');
    await page.waitForTimeout(1000);
    
    const content = await page.$eval('#builderContent', el => el.innerHTML);
    expect(content).toContain('Personagens');
    expect(content).toContain('Nico Santos');
  });

  test('Importar JSON Mecanicas -> Preview', async () => {
    await page.type('#importedGameplay', validMecanicasJSON);
    await page.click('button[onclick="processImportedJSON()"]');
    await page.waitForTimeout(1000);
    
    const content = await page.$eval('#builderContent', el => el.innerHTML);
    expect(content).toContain('Mecanicas');
    expect(content).toContain('turn_based');
  });

  test('Salvar Projeto -> localStorage', async () => {
    await page.click('button[onclick="saveProject()"]');
    await page.waitForTimeout(500);
    
    const projectData = await page.evaluate(() => {
      const data = localStorage.getItem('gzls-project-latest');
      return data ? JSON.parse(data) : null;
    });
    
    expect(projectData).not.toBeNull();
    expect(projectData.game.title).toBe('Teste Jogo Automatizado');
    expect(projectData.prompts.narrative).toBeDefined();
  });

  test('Carregar Projeto Salvo', async () => {
    await page.click('button[onclick="loadLatestProject()"]');
    await page.waitForTimeout(500);
    
    const title = await page.$eval('#gameTitle', el => el.value);
    expect(title).toBe('Teste Jogo Automatizado');
  });

  test('Abrir Editor -> Personagens', async () => {
    await page.click('button[onclick="showTab(\'editor\')"]');
    await page.waitForSelector('#characterEditorSection', { timeout: 3000 });
    
    const isEditorVisible = await page.$eval('#characterEditorSection', el => !el.classList.contains('d-none'));
    expect(isEditorVisible).toBe(true);
  });

  test('Exportar Personagens JSON', async () => {
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.click('button[onclick="exportCharacters()"]'),
    ]);
    
    const path = await download.path();
    const content = await fs.promises.readFile(path, 'utf-8');
    expect(() => JSON.parse(content)).not.toThrow();
  });

  test('JSON inválido -> Mensagem de erro', async () => {
    await page.type('#importedNarrative', 'JSON invalido {{{');
    await page.click('button[onclick="processImportedJSON()"]');
    await page.waitForTimeout(500);
    
    const content = await page.$eval('#builderContent', el => el.innerHTML);
    expect(content).toContain('invalido');
  });
});
