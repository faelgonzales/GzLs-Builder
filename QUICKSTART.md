# Guia Rápido de Uso - GzLs Builder

## 🚀 Como Começar

### Opção 1: Usar no Navegador (mais rápido)
1. Clique duas vezes no arquivo `index.html` na sua pasta GzLs-Builder
2. Ou abra no Chrome/Edge e cole: `file:///C:/Users/Admin/Desktop/GzLs-Builder/index.html`

### Opção 2: Usar o App instalado
1. Execute `GzLs Builder Setup 1.0.0.exe` da pasta `dist/`
2. Siga o instalador
3. Abra pelo menu Início ou atalho na área de trabalho

## 📋 Passo a Passo

### 1. Digite o nome do jogo
Ex: "My Adventure"

### 2. Selecione o gênero
- RPG
- Aventura
- Ação
- Plataforma
- Puzzle

### 3. Descreva o jogo (opcional)
Ex: "Um jogo de aventura com magia e dragões no mundo medieval"

### 4. Adicione uma referência (opcional)
Ex: "Chrono Trigger", "Zelda", "Final Fantasy"

### 5. Clique em "Gerar Prompts" ou individually:
- **Narrativa** - História completa
- **Personagens** - Design de personagens
- **Gameplay** - Mecânicas do jogo

## ✨ Exemplo Completo

**Nome:** "Chrono Guardians"
**Gênero:** RPG
**Descrição:** "Jogo de RPG com viagem no tempo e combate por turnos"
**Referência:** "Chrono Trigger"

Clique em "Gerar Todos os Prompts" e copie os resultados para seu projeto!

## 💡 Dicas

- Use referências de jogos SNES clássicos para resultados melhores
- Os prompts geram JSON estruturado
- Copie e cole os dados JSON diretamente no seu projeto
- Os prompts já estão otimizados para RPG/Aventura/etc

## 📁 Localização dos Arquivos

```
Desktop/
└── GzLs-Builder/
    ├── index.html          # Interface web
    ├── app.js              # Lógica do app
    ├── main.js             # Processo principal (Electron)
    ├── package.json        # Configuração
    ├── dist/               # Build do instalador
    │   └── GzLs Builder Setup 1.0.0.exe
    └── README.md           # Documentação
```

## 🎯 Próximos Passos

1. **Teste o app** - gere alguns prompts de teste
2. **Utilize o conteúdo** - Copie os prompts gerados
3. **Receba o conteúdo** - história, personagens, gameplay
4. **Edite no futuro** - versão 2.0 terá editor avançado

## 🆘 Problemas?

- Se os botões não funcionarem, verifique se `app.js` foi carregado
- Abra o console do navegador (F12) para ver erros
- Reinicie o navegador ou app