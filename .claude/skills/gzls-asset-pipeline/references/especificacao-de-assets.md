# Referência — Especificação e metadados de assets

## Modelo mínimo sugerido

Cada asset deve ter identificador estável e metadados suficientes para que o projeto saiba o que ele é, de onde veio e como utilizá-lo. O schema definitivo ainda precisa ser decidido e versionado pelo projeto; este documento não o aprova automaticamente.

Campos conceituais:
- `id`: identificador estável.
- `name`: nome legível.
- `kind`: sprite, spritesheet, tileset, tilemap, palette, font, audio, effect ou outro tipo definido.
- `source.uri`: referência ao arquivo-fonte.
- `source.format`: formato detectado.
- `source.license`: licença, permissão, atribuição ou estado desconhecido.
- `dimensions`: largura, altura e unidades quando aplicável.
- `color`: canais, profundidade, perfil e transparência.
- `layout`: grid, colunas, linhas, margens, espaçamento.
- `animation`: estados, frames, duração, loop e eventos.
- `anchors`: pivô, pontos de ancoragem e referências de colisão.
- `target`: preview, formato intermediário, PC ou plataforma SNES.
- `conversion`: ferramenta, versão, parâmetros, data e relatório.
- `outputs`: arquivos derivados e hashes.
- `relations`: personagem, fase, cena, item ou sistema consumidor.

## Convenções

- Não usar nome de arquivo como único identificador.
- Não reutilizar ID para conteúdo semanticamente diferente.
- Preservar caminho de origem e histórico de transformação.
- Distinguir metadados conhecidos de inferidos.
- Usar `null`/estado explícito para informação desconhecida, conforme o schema adotado.
- Evitar armazenar dados redundantes quando uma relação tipada puder ser referenciada.

## Organização de arquivos

A estrutura final do projeto deverá seguir a arquitetura e o schema aprovados. Como princípio, manter separados:
- fontes originais;
- fontes editáveis de trabalho;
- recursos intermediários;
- recursos compilados por alvo;
- relatórios e artefatos de validação.

Não introduzir uma nova estrutura de pastas sem verificar a existente e os contratos de importação/exportação.
