# Referência — Hardware e arquitetura SNES

Este documento é um mapa de investigação, não substitui manuais técnicos da plataforma nem a documentação da toolchain fixada.

## CPU 65C816 / 5A22

Investigar e documentar para cada projeto:
- largura efetiva dos acumuladores e registradores de índice;
- modo nativo/emulação e transições;
- bancos de programa e dados;
- endereçamento, pilha, interrupções e vetores;
- calling convention adotada pelo compilador;
- custo e limites de rotinas chamadas por frame.

Nunca presumir que um trecho assembly funciona em qualquer modo de registrador. Identificar o estado esperado e documentar convenções.

## PPU e pipeline gráfico

Para cada cena, definir:
- modo gráfico utilizado;
- quantidade e disposição dos backgrounds;
- fonte e organização dos tiles;
- formato do tilemap;
- tratamento de prioridades e transparência;
- uso de sprites/OBJs e composição de metasprites;
- modo de atualização da VRAM/OAM/CGRAM;
- uso de DMA/HDMA e sincronização;
- efeito de janelas, mosaic ou outros recursos quando necessários.

O SNES possui características gráficas específicas, mas os limites efetivos disponíveis ao jogo variam conforme modo, tamanho de sprite, prioridades, paletas, memória e distribuição dos dados. Não converter números isolados em garantias universais.

## Memória e orçamento

Manter um mapa explícito das regiões relevantes:
- ROM e bancos de código/dados;
- WRAM e estruturas temporárias;
- VRAM para gráficos e tilemaps;
- CGRAM para cores;
- OAM para objetos;
- memória e recursos de áudio/SPC700.

Para cada subsistema, registrar:
- estimativa inicial;
- medição/contagem obtida;
- pico de uso;
- margem reservada;
- estratégia de compressão/streaming, se aplicável.

Não inventar tamanho disponível ou distribuição de memória: confirmar endereços, reservas e limites no material técnico usado pelo projeto.

## Sincronização e desempenho

- Definir o trabalho feito por frame e por interrupção.
- Evitar transferências gráficas fora da janela ou condição permitida.
- Separar atualização lógica e submissão de recursos gráficos.
- Medir gargalos com ferramentas adequadas; não usar apenas a sensação de fluidez no preview.
- Testar comportamento em emulador e, quando disponível e relevante, hardware real.

## Decisões mínimas por projeto

Antes de avançar para arquitetura de runtime, registrar:
1. modo(s) gráficos previstos;
2. política de sprites e animação;
3. orçamento de memória;
4. arquitetura de cenas e atualização;
5. estratégia de áudio;
6. estratégia de input;
7. mapeamento de ROM suportado;
8. toolchain, compilador, linker e versão;
9. emuladores-alvo e critérios de validação.
