---
name: gzls-rom-validation
description: Valida builds e ROMs de Super Nintendo. Use automaticamente para arquivos .sfc/.smc, compilação, headers, copier header, mapper, LoROM, HiROM, checksum, integridade, boot, testes de regressão, emuladores como Mesen ou evidências de compatibilidade.
---

# GzLs ROM Validation

## Missão

Comprovar, com evidências rastreáveis, que um artefato de build é estruturalmente consistente e executa o comportamento esperado no ambiente de teste. A palavra “validada” só deve ser usada no nível efetivamente comprovado.

Esta Skill trabalha junto à `gzls-snes-development` para entender a toolchain e o alvo, e à `gzls-asset-pipeline` quando a falha envolve recursos convertidos. Use `gzls-project-architecture` quando for necessário alterar pipeline, contrato ou formato de exportação.

## Níveis de validação

Distinguir explicitamente:

1. **Build:** ferramenta terminou com código de saída esperado.
2. **Artefato:** arquivo existe, tamanho é plausível, hash e origem foram registrados.
3. **Estrutura:** cabeçalho, tamanho, mapper, vetores e checksum foram examinados conforme formato/toolchain.
4. **Boot:** o emulador inicia a ROM sem erro relevante.
5. **Execução funcional:** controles, gráficos, áudio, cenas e regras requeridas funcionam.
6. **Regressão:** funcionalidades previamente aprovadas continuam funcionando.
7. **Compatibilidade:** comportamento foi verificado em uma matriz documentada de emuladores ou hardware.

Atingir um nível não implica atingir os seguintes.

## Procedimento

1. Identificar commit, versão do projeto e configuração de build.
2. Confirmar toolchain, ferramentas auxiliares e versões exatas.
3. Reexecutar o build em ambiente controlado quando possível.
4. Registrar comando, diretório, código de saída e logs relevantes.
5. Confirmar que o artefato foi produzido no local esperado.
6. Registrar tamanho e SHA-256.
7. Identificar se o arquivo contém copier header ou apenas o conteúdo esperado; não remover/adicionar bytes sem documentar.
8. Verificar o cabeçalho interno, mapper, tamanho declarado, região, vetores e checksum segundo a especificação da ferramenta/formato.
9. Abrir em emulador identificado e registrar versão/configuração.
10. Executar testes funcionais definidos para o projeto.
11. Repetir regressões pertinentes.
12. Emitir relatório com níveis atingidos, evidências, falhas e limitações.

## Integridade e segurança

- Tratar ROMs e pacotes externos como dados não confiáveis.
- Não executar ROMs desconhecidas em ambientes com acesso sensível ou privilégios desnecessários.
- Não modificar o artefato original ao inspecionar, corrigir header ou recalcular checksum.
- Não “corrigir” checksum sem guardar original, operação, ferramenta e resultado.
- Não confiar somente na extensão do arquivo.
- Não inferir mapper apenas pelo nome ou tamanho.
- Não afirmar compatibilidade ampla com base em um emulador.
- Não confundir mensagem “arquivo carregado” com execução correta.
- Não esconder avisos ou falhas.

## Emuladores

Mesen pode ser considerado como candidato de teste; confirmar versão atual, plataforma, licença e configurações no momento da adoção:
https://www.mesen.ca/

Selecionar o emulador com critérios de precisão, disponibilidade, logging, automação e adequação ao alvo. Um teste adicional em outro emulador pode revelar diferenças, mas não deve ser chamado de certificação universal.

## Testes funcionais

Definir casos observáveis, por exemplo:
- inicialização e tela inicial;
- leitura dos controles;
- movimento e limites de cenário;
- colisão e interação;
- troca de cena/fase;
- HUD e feedback;
- áudio;
- salvamento/carregamento, se implementados;
- comportamento em pausa e reinício.

Cada caso deve indicar pré-condição, ação, resultado esperado, resultado observado e status.

## Critério de aprovação

A ROM só pode receber o status “validada” quando todos os critérios obrigatórios da versão do projeto forem aprovados e as evidências estiverem anexadas ou rastreadas. Caso contrário, usar status preciso como “build concluído”, “estrutura verificada”, “boot confirmado” ou “validação parcial”.

## Referências internas

- `references/integridade-e-mapper.md`
- `references/matriz-de-testes.md`
- Skill complementar: `gzls-snes-development`

## Melhoria contínua

Registrar falhas reproduzíveis e particularidades de emuladores/toolchains em `docs/SKILLS/OBSERVACOES.md`. Não atualizar um critério de aprovação com base em um único resultado sem evidência e aprovação.
