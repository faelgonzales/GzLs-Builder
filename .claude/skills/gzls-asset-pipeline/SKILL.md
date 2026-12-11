---
name: gzls-asset-pipeline
description: Importa, cria, organiza, valida, otimiza e converte assets de jogos. Use automaticamente para sprites, pixel art, spritesheets, animações, tiles, tilesets, tilemaps, paletas, fontes, efeitos, áudio, PNG, BMP, metadados, atlas e exportação para preview ou ROM SNES.
---

# GzLs Asset Pipeline

## Missão

Transformar material visual e sonoro em recursos rastreáveis, editáveis, compatíveis com o destino e reproduzíveis. Preservar a fonte original e separar claramente referência, fonte editável, recurso intermediário e recurso compilado.

Combine com `gzls-game-design` para intenção visual e legibilidade de gameplay; com `gzls-snes-development` para limites do hardware e formatos SNES; com `gzls-rom-validation` para comprovar que os recursos chegaram à ROM final.

## Identificação inicial

Para cada asset, identificar:
- papel no jogo (personagem, cenário, interface, item, efeito, áudio etc.);
- destino: conceito, editor, preview, projeto-fonte, build de PC ou ROM SNES;
- origem e autor;
- licença, permissão e atribuição;
- arquivo-fonte e formato;
- dimensões, proporção, resolução, profundidade de cor, transparência;
- quadriculado, pivô, âncoras, frames e duração;
- paletas, grupos de tiles, colisão e relações com objetos do jogo;
- requisitos de qualidade, estilo e desempenho.

Se faltarem informações que alterem o formato de saída, declare a suposição ou pergunte somente o dado essencial.

## Pipeline padrão

1. **Receber:** copiar/importar sem sobrescrever o original.
2. **Inspecionar:** ler formato, dimensões, canais, frames, metadados e possíveis anomalias.
3. **Classificar:** determinar função, destino, origem, licença e versão.
4. **Validar:** verificar dimensões, transparência, paleta, grid, frames, pivô e limites do destino.
5. **Preparar:** aplicar recorte, limpeza, indexação, deduplicação, quantização ou otimização como operações declaradas.
6. **Converter:** gerar saída para o destino com parâmetros fixados.
7. **Testar:** reabrir o resultado, visualizar no contexto, executar conversor inverso quando útil e comparar com a fonte.
8. **Registrar:** gerar relatório com avisos, perdas, comandos, versões, hashes e arquivos produzidos.
9. **Integrar:** associar o asset a IDs estáveis no projeto, sem acoplar caminhos temporários.

## Sprites e animação

- Confirmar se a imagem é um sprite individual, sheet, atlas ou sequência.
- Identificar dimensões de célula, número de colunas/linhas, margem e espaçamento.
- Validar transparência, pivô, pontos de ancoragem e orientação.
- Definir nomes estáveis para animação, estado e frame.
- Registrar duração por frame, loop, transições e eventos.
- Conferir alinhamento visual e colisão separadamente.
- Não misturar frames de animações incompatíveis sem uma regra explícita.
- Criar preview que mostre a animação real, não apenas uma grade estática.

## Tiles, tilesets e mapas

- Distinguir tile, metatile, tileset, tilemap e mapa lógico.
- Identificar dimensões de tile exigidas pelo formato-alvo. Para SNES, 8×8 é a unidade básica comum de tile gráfico, mas o pipeline precisa confirmar o formato final e como a ferramenta representa agrupamentos.
- Detectar duplicatas, flips possíveis, tiles transparentes e tiles não utilizados.
- Validar índice de paleta e relações entre tile, mapa e camada.
- Confirmar ordem de leitura, alinhamento e endianess do formato de saída.
- Verificar se mapa e tileset continuam consistentes depois da conversão.

## Paletas e cor

- Separar cor da imagem-fonte, paleta de edição e paleta final do alvo.
- Registrar espaço de cor e conversão utilizada.
- Detectar cores duplicadas, cores quase idênticas e entradas fora do limite do destino.
- Não reduzir cores, alterar transparência ou quantizar silenciosamente.
- Quando uma conversão for com perdas, apresentar comparação visual e relatório.

## Áudio

- Registrar codec/formato, taxa de amostragem, canais, duração, loop e licença.
- Separar master, edição intermediária e versão adaptada à plataforma.
- Medir memória, compressão e qualidade da conversão.
- Confirmar suporte real da toolchain SNES antes de prometer inclusão em ROM.

## Segurança e propriedade intelectual

- Tratar arquivos importados como dados não confiáveis.
- Validar tipo real do arquivo, tamanho, dimensões e caminhos; não confiar apenas na extensão.
- Evitar path traversal e decompression bombs em pacotes.
- Não executar metadados, macros ou conteúdo embutido de origem desconhecida.
- Não copiar arte ou áudio protegido sem licença/autorização adequada.
- Preservar atribuições e termos de licença.

## Critérios de conclusão

Um asset está pronto para integração quando possui fonte preservada, ID estável, destino definido, metadados mínimos, validação, saída reproduzível e relatório. Um asset SNES só está tecnicamente aprovado após confirmar o formato com a toolchain fixada e testá-lo no jogo/ROM.

## Referências internas

- `references/especificacao-de-assets.md`
- `references/pipeline-de-conversao.md`
- Skill complementar: `gzls-snes-development`

## Melhoria contínua

Registrar conversões, ferramentas e limites efetivamente verificados conforme `docs/SKILLS/PROCESSO_DE_APRENDIZADO.md`. Não alterar fontes ou regras de conversão sem deixar rastreabilidade.
