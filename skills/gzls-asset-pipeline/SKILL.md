---
name: gzls-asset-pipeline
description: Define como criar, importar, validar e converter sprites, animações, tilesets, mapas, paletas e áudio para os alvos suportados pelo GzLs Builder.
---

# GzLs Asset Pipeline

## Objetivo
Transformar assets criados/importados em recursos consistentes, editáveis, rastreáveis e compatíveis com a toolchain de destino.

## Procedimento
1. Identificar o tipo de asset e o destino (preview, projeto-fonte ou SNES).
2. Consultar os limites do hardware e os formatos aceitos pela toolchain.
3. Preservar o arquivo-fonte editável sempre que possível.
4. Validar dimensões, transparência, paleta, tiles, alinhamento, animação e metadados.
5. Converter em etapa explícita e reproduzível.
6. Produzir relatório de avisos/erros sem descartar silenciosamente informação.
7. Testar o asset no contexto real do jogo.

## Metadados recomendados
- Identificador estável e nome legível.
- Tipo, origem, licença e atribuição quando aplicável.
- Dimensões, formato, perfil de cor e transparência.
- Paleta e restrições de hardware.
- Frames, duração, pivô e pontos de ancoragem.
- Relações com personagens, cenas e mapas.
- Histórico de conversão e ferramenta/versão usada.

## Regras
- Não presumir que uma imagem PNG possa ser usada diretamente na ROM.
- Não reduzir cores ou dimensões sem relatar a transformação.
- Não sobrescrever o original durante conversão.
- Não usar assets protegidos sem autorização/licença adequada.
- Distinguir asset de referência, asset editável e asset compilado.

## Validação
Cada conversor deve ter testes com entradas válidas, inválidas e limites. O resultado deve ser determinístico sempre que possível e conter relatório de conversão.
