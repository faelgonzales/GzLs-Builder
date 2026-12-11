# Referência — Integridade, header, mapper e checksum

## Identificação do artefato

Registrar:
- nome e caminho;
- extensão e formato detectado;
- tamanho exato em bytes;
- SHA-256;
- commit/versão do projeto;
- comando e configuração que o geraram;
- toolchain, assembler, linker e conversores utilizados.

## Header e tamanho

Distinguir:
- cabeçalho interno da ROM/cartucho;
- copier header eventualmente anteposto por ferramentas antigas;
- metadados de container/arquivo;
- cabeçalhos de build ou pacote.

Não remover ou adicionar um bloco de bytes com base em uma suposição sobre tamanho. Identificar formato, offsets e ferramenta responsável.

## Mapper e bancos

Verificar:
- mapper declarado pela configuração e pela toolchain;
- mapper detectado por ferramentas de inspeção;
- organização de bancos e vetores;
- compatibilidade entre configuração, linker e saída;
- inconsistências entre metadados e conteúdo.

LoROM, HiROM e variantes não devem ser inferidos apenas pelo tamanho. Consultar documentação do formato/toolchain e registrar método de detecção.

## Checksum

- Identificar algoritmo e convenção usados pelo alvo/toolchain.
- Distinguir valor esperado, valor calculado e campos do cabeçalho.
- Registrar se a ferramenta calcula o checksum automaticamente.
- Guardar hash do arquivo antes e depois de qualquer operação de correção.
- Nunca alegar que checksum correto prova que a lógica do jogo está correta.

## Classificação de falhas

- build/toolchain;
- ausência ou tamanho anômalo;
- header/campos;
- mapper/bancos/vetores;
- checksum;
- boot;
- execução;
- regressão;
- ambiente/emulador.

Descrever sintomas e evidências antes de alterar o artefato.
