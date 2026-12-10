---
name: gzls-rom-validation
description: Planeja e executa validações de build e ROM SNES, incluindo integridade, configuração de mapper e testes em emuladores.
---

# GzLs ROM Validation

## Objetivo
Garantir que uma ROM produzida pelo pipeline seja rastreável, estruturalmente consistente e executável no ambiente-alvo.

## Pipeline de validação
1. Confirmar que o build terminou com código de saída de sucesso.
2. Confirmar existência e tamanho plausível do arquivo de saída.
3. Registrar SHA-256, toolchain e versões.
4. Verificar header, mapper, tamanho e checksum conforme especificação da ferramenta/formato.
5. Confirmar que o ponto de entrada e os recursos esperados foram incluídos.
6. Executar em emulador compatível, registrando versão, configuração e resultado.
7. Executar testes funcionais definidos para o projeto.
8. Gerar relatório com artefatos, logs, avisos e falhas.

## Segurança e confiabilidade
- Tratar ROMs e arquivos importados como dados não confiáveis.
- Não executar binários desconhecidos fora de ambiente controlado.
- Não corrigir automaticamente cabeçalho/checksum sem registrar a transformação.
- Não inferir sucesso de execução apenas porque o emulador abriu o arquivo.
- Distinguir validação estrutural, boot, teste funcional e compatibilidade ampla.

## Relatório mínimo
- Identificador e versão do projeto.
- Hash e tamanho da ROM.
- Toolchain e configuração.
- Mapper/formato declarado e detectado.
- Resultado das verificações estruturais.
- Emulador e versão.
- Casos de teste e resultados.
- Limitações e falhas conhecidas.

## Critério de aprovação
A ROM só pode ser chamada de validada quando os testes exigidos pelo projeto passarem e as evidências forem registradas. Compatibilidade com todos os emuladores não deve ser alegada com base em um único teste.
