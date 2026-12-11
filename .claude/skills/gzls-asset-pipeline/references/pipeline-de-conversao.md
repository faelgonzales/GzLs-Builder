# Referência — Pipeline de conversão e validação de assets

## Entradas e saídas

Todo conversor deve declarar:
- formatos de entrada aceitos;
- formatos de saída produzidos;
- parâmetros e valores padrão;
- limites e pré-condições;
- transformações com e sem perdas;
- mensagens de erro;
- comportamento em arquivos inválidos;
- versão da ferramenta e determinismo.

## Validações por tipo

### Imagem e sprite
- assinatura real/formato;
- dimensões e número de pixels;
- canais e transparência;
- perfil e profundidade de cor;
- grid, margem e espaçamento;
- paleta e cores fora do limite;
- frames incompletos ou inconsistentes.

### Tile e tilemap
- dimensão do tile;
- quantidade de tiles;
- referências inexistentes;
- offsets e alinhamento;
- duplicatas e tiles não utilizados;
- índices e atributos incompatíveis com o formato de saída.

### Áudio
- formato real, duração, canais e taxa;
- loop e pontos de corte;
- tamanho final e resultado de compressão;
- presença de clipping, silêncio indevido ou artefato audível.

## Política de conversão

- Nunca sobrescrever a fonte.
- Tornar parâmetros importantes explícitos.
- Gerar saída em pasta controlada e evitar nomes colidentes.
- Interromper em erro fatal; avisos não devem parecer sucesso pleno.
- Gerar um relatório legível e dados estruturados para automação.
- Calcular hash do arquivo de entrada e saída quando o pipeline exigir rastreabilidade.
- Reexecutar a conversão em teste para verificar determinismo, quando aplicável.

## Relatório mínimo

- ID do asset e origem;
- ferramenta/versão;
- parâmetros;
- operações aplicadas;
- avisos e erros;
- perdas conhecidas;
- arquivos gerados e hashes;
- status: aprovado, aprovado com ressalvas ou reprovado;
- ambiente e data da conversão.
