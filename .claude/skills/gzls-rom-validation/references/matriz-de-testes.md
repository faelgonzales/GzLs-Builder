# Referência — Matriz de testes de ROM

## Matriz mínima

| Grupo | Exemplo de teste | Evidência |
|---|---|---|
| Inicialização | ROM inicia e apresenta tela esperada | Captura/log e versão do emulador |
| Vídeo | Backgrounds, sprites, paletas e prioridade | Captura e comparação com referência |
| Input | Cada botão produz a ação prevista | Caso de teste e resultado |
| Gameplay | Movimento, colisão e estados | Roteiro reproduzível |
| Fases | Transição e reinício | Resultado por fase |
| Áudio | Música e efeitos | Observação/arquivo de log quando disponível |
| Robustez | Pausa, reset e estados extremos | Resultado e limitações |
| Regressão | Casos aprovados anteriormente | Comparativo por versão |

## Template por caso

- ID do teste:
- Build/commit:
- Pré-condições:
- Passos:
- Resultado esperado:
- Resultado observado:
- Emulador/hardware e versão:
- Status: passou / falhou / bloqueado / não executado.
- Evidência:
- Observações:

## Regra de cobertura

A matriz deve refletir funcionalidades existentes. Não marcar como “não aplicável” para esconder um recurso que deveria existir e não foi implementado. Diferenciar explicitamente bloqueado de não executado.

## Compatibilidade

Manter lista de ambientes realmente testados, incluindo versões. Não generalizar para todos os emuladores ou consoles. Quando houver diferença entre ambientes, documentar e investigar se é divergência de implementação, recurso não suportado ou configuração incorreta.
