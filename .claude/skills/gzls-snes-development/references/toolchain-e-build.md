# Referência — Toolchain e build SNES

## Avaliação de toolchain

Comparar, no mínimo:
- estado de manutenção e releases;
- licença e possibilidade de redistribuição;
- sistemas operacionais suportados;
- compilador C e suporte a assembly;
- assembler, linker e scripts de linkedição;
- bibliotecas/runtime e exemplos;
- conversão de tiles, mapas, paletas e áudio;
- documentação, comunidade e depuração;
- suporte a formatos e mappers necessários;
- facilidade de reproduzir o ambiente em CI.

PVSnesLib pode ser avaliada como candidata inicial:
- Repositório: https://github.com/alekmaul/pvsneslib
- Documentação: https://alekmaul.github.io/pvsneslib/

A avaliação deve registrar data, versão/release e evidência. Não declarar que a ferramenta é a escolhida até que os critérios sejam aprovados.

## Inventário do ambiente

Registrar:
- sistema operacional e arquitetura;
- versões de compilador, assembler, linker, SDK e utilitários;
- variáveis de ambiente e caminhos;
- dependências e licenças;
- hashes de pacotes/binários quando a cadeia de suprimento exigir;
- comandos de instalação e build;
- ferramentas opcionais de depuração.

Não incluir tokens, chaves ou dados privados no repositório.

## Build reproduzível

Um build deve:
1. começar de fontes rastreadas;
2. usar versões fixadas;
3. consumir assets com metadados;
4. aplicar conversões declaradas;
5. compilar e linkar com parâmetros registrados;
6. produzir artefatos em diretório de saída separado;
7. registrar logs e código de saída;
8. calcular tamanho e SHA-256;
9. permitir repetir a operação com o mesmo resultado, sempre que a toolchain permitir.

Se houver timestamps, compressão não determinística ou metadados variáveis, documentar a origem da diferença.

## Prova técnica incremental

Ordem sugerida:
1. boot e tela de cor/estado conhecido;
2. background estático;
3. sprite;
4. leitura de controle;
5. movimento;
6. animação;
7. colisão;
8. áudio;
9. múltiplas cenas e transições.

Cada etapa precisa de critério observável. Não iniciar uma implementação extensa antes que a ferramenta selecionada prove seu fluxo essencial.
