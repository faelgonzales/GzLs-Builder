---
name: gzls-project-architecture
description: Preserva a arquitetura e a integridade do GzLs Builder ao planejar alterações, contratos entre módulos, schemas e decisões técnicas.
---

# GzLs Project Architecture

## Objetivo
Manter o projeto modular, compreensível, seguro e evolutivo, preservando código útil e evitando mudanças arquiteturais implícitas.

## Antes de agir
1. Ler README, regras de desenvolvimento e documentos relacionados.
2. Inspecionar o branch e o estado atual dos arquivos envolvidos.
3. Mapear dependências, consumidores, testes e compatibilidade.
4. Descrever o problema e comparar alternativas.
5. Solicitar/registrar RFC quando a mudança alterar fronteiras, contratos, persistência, runtime, toolchain ou formato de projeto.

## Contratos
- Definir entradas, saídas, erros, versões e invariantes.
- Validar dados em fronteiras entre módulos.
- Evitar dependências circulares.
- Não permitir que agentes de IA escrevam diretamente em módulos arbitrários.
- Separar domínio, interface, infraestrutura e compilação.

## Schemas e migrações
- Versionar schemas e exemplos.
- Validar importação e exportação.
- Fornecer migrações explícitas para versões antigas.
- Nunca descartar campos desconhecidos silenciosamente sem política documentada.

## Regras
- Não reescrever tudo para resolver um problema localizado.
- Não duplicar fontes de verdade.
- Não adicionar dependência sem justificativa.
- Não alterar arquitetura sem RFC aprovada.
- Não afirmar que o projeto compila/testa sem executar os comandos correspondentes.

## Entrega
Registrar arquivos afetados, decisões, testes, riscos residuais e documentação a atualizar. Manter os documentos coerentes com o código efetivamente implementado.
