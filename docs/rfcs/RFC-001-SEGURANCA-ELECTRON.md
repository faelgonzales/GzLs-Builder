# RFC-001 — Endurecimento de segurança do Electron

- Status: **Aprovada**
- Data: 2026-12-09
- Branch: `rfc/electron-security-hardening`
- Escopo: processo principal, renderer, preload e IPC da aplicação desktop.
- Referência: auditoria técnica em `docs/AUDITORIA_TECNICA.md` e arquitetura proposta em `docs/ARQUITETURA_PROPOSTA.md`.

## 1. Resumo

A implementação ativa do GzLs Builder cria a janela Electron com opções que reduzem proteções importantes. A RFC propõe migrar para isolamento de contexto, segurança web habilitada, sandbox e uma ponte explícita e mínima entre renderer e processo principal.

Esta RFC não altera código e não autoriza uma refatoração imediata. A implementação só deve começar após aprovação da decisão e inspeção dos fluxos que realmente dependem de APIs Electron.

## 2. Contexto e problema

A auditoria estática identificou no `main.js` da raiz, que é o entrypoint declarado pelo `package.json`:

- `contextIsolation: false`;
- `webSecurity: false`;
- `allowRunningInsecureContent: true`;
- `experimentalFeatures: true`.

A implementação alternativa em `src/main.js` também contém opções inseguras e uma tentativa incorreta de expor `window.electronAPI` a partir do processo principal. Ela não é o entrypoint declarado atualmente, mas não deve ser reutilizada sem correção.

O renderer ativo é `index.html` + `app.js`. A aplicação utiliza `localStorage` para persistência. Não foi confirmada necessidade atual de acesso direto do renderer ao filesystem, shell ou APIs privilegiadas.

## 3. Objetivos

1. Reduzir a superfície de ataque do renderer.
2. Separar o contexto web do contexto privilegiado do Electron.
3. Expor somente operações explicitamente necessárias por uma API de preload.
4. Validar todos os argumentos e caminhos no processo principal.
5. Manter os fluxos funcionais existentes, ou documentar claramente qualquer mudança necessária.
6. Criar testes que cubram os contratos IPC e as restrições de segurança.

## 4. Fora de escopo

- Consolidar raiz e `src/` ou escolher framework de interface.
- Criar backend, integração com IA ou sincronização em nuvem.
- Implementar runtime SNES, pipeline de ROM ou preview jogável.
- Alterar o modelo de persistência, exceto se a implementação segura exigir uma decisão posterior.
- Reescrever a interface inteira.

## 5. Alternativas consideradas

### A. Manter a configuração atual

Vantagem: nenhuma mudança imediata e menor risco de regressão funcional.

Desvantagem: mantém proteções desativadas e não é aceitável como direção de produto para uma aplicação que poderá importar projetos e conteúdo gerado por IA.

### B. Migrar para configuração segura com preload explícito — recomendada

- `contextIsolation: true`;
- `sandbox: true`;
- `webSecurity: true`;
- `nodeIntegration: false`;
- `allowRunningInsecureContent: false` ou remoção da opção, usando o padrão seguro;
- preload dedicado usando `contextBridge.exposeInMainWorld`;
- API IPC restrita a métodos específicos;
- validação de canal, remetente, esquema, tamanho e caminhos no processo principal.

Vantagem: adota o modelo recomendado de menor privilégio e cria uma fronteira clara.

Desvantagem: exige rastrear e adaptar qualquer dependência de APIs Electron no renderer. Alguns recursos podem precisar de implementação via IPC.

### C. Migrar para renderer web externo e backend local

Vantagem: separação mais forte entre interface e serviços.

Desvantagem: complexidade desnecessária neste estágio, amplia o escopo e não resolve por si só os contratos IPC. Não recomendada agora.

## 6. Decisão proposta

Adotar a alternativa B.

A aplicação deve iniciar com as proteções Electron habilitadas. O renderer não deve receber acesso genérico a Node.js, filesystem, shell, processos ou IPC irrestrito. Toda capacidade privilegiada deve ser publicada por uma função específica no preload, validada novamente no processo principal.

O uso de `localStorage` pode permanecer no renderer enquanto atender aos requisitos atuais; não deve ser substituído por persistência em arquivos nesta RFC.

## 7. Contrato de segurança proposto

### BrowserWindow

Configuração-alvo:

```js
webPreferences: {
  preload: path.join(__dirname, "preload.js"),
  nodeIntegration: false,
  contextIsolation: true,
  sandbox: true,
  webSecurity: true
}
```

A configuração real deve ser compatível com a versão de Electron fixada pelo projeto. Não copiar o exemplo sem conferir a versão e a localização do preload.

### Preload

- Expor apenas funções nomeadas e necessárias.
- Não expor `ipcRenderer`, `require`, `process`, filesystem, shell ou objetos Electron completos.
- Não aceitar nomes arbitrários de canais.
- Não retornar referências privilegiadas ao renderer.

### IPC

- Definir lista explícita de canais.
- Validar tipo, formato, tamanho e limites de cada argumento.
- Validar o frame/remetente e a origem esperada.
- Validar caminhos com base em diretório permitido; impedir traversal e links simbólicos que escapem da área autorizada.
- Retornar erros estruturados sem stack trace ou detalhes internos sensíveis.
- Aplicar limites de tamanho e tempo para operações de arquivo.

### Conteúdo web

- Preferir recursos locais empacotados e remover dependências CDN quando viável.
- Evitar `innerHTML` com dados importados ou gerados; usar `textContent` e criação segura de elementos.
- Se HTML dinâmico for indispensável, aplicar sanitização com política explícita e testes.
- Não habilitar conteúdo misto/inseguro para contornar problemas de recursos externos.

## 8. Plano de migração

1. Inventariar APIs Electron e globals usados por `app.js`, `index.html` e scripts efetivamente carregados.
2. Confirmar versão Electron, plataforma-alvo e políticas de carregamento de recursos.
3. Criar testes de unidade para validação de argumentos e caminhos.
4. Implementar preload mínimo e lista de canais necessária, se houver operações privilegiadas comprovadas.
5. Ativar isolamento, sandbox e segurança web no entrypoint ativo.
6. Adaptar apenas os pontos que realmente dependem de APIs privilegiadas.
7. Revisar conteúdo dinâmico renderizado e recursos externos.
8. Executar testes, abrir a aplicação em ambiente de desenvolvimento e validar o pacote de produção.
9. Documentar permissões, canais IPC e evidências dos testes.

## 9. Critérios de aceitação

- [ ] Renderer não possui acesso a Node.js nem APIs privilegiadas diretas.
- [ ] `contextIsolation`, `sandbox` e `webSecurity` estão habilitados no entrypoint ativo.
- [ ] Toda operação privilegiada usa API específica de preload e IPC validado.
- [ ] Não existem canais IPC genéricos nem exposição direta de `ipcRenderer`.
- [ ] Argumentos inválidos, caminhos fora da área permitida e remetentes inesperados são rejeitados.
- [ ] Dados importados/gerados não são interpolados sem proteção em HTML.
- [ ] Fluxos existentes de criação, edição, preview informativo e persistência local continuam funcionando.
- [ ] Testes automatizados e validação manual do pacote são registrados com comandos e resultados reais.

## 10. Riscos e questões abertas

- A versão atual do Electron e suas restrições específicas de sandbox precisam ser confirmadas no lockfile e em execução.
- O uso de CDNs pode falhar com políticas de segurança mais estritas; os recursos devem ser empacotados localmente ou ter estratégia explícita.
- A auditoria dinâmica pode revelar APIs privilegiadas não identificadas na inspeção estática.
- A consolidação entre raiz e `src/` deve ser tratada em decisão separada para não misturar duas mudanças arquiteturais.

## 11. Plano de rollback

A migração deve ocorrer em commits pequenos. Se houver regressão, reverter o commit específico responsável, mantendo os testes e a documentação da RFC. Não reativar globalmente `webSecurity: false`, `contextIsolation: false` ou acesso irrestrito ao Node como solução de contorno.

## 12. Aprovação

- Decisão: **aprovada pelo mantenedor em 2026-12-11**.
- Implementação: **não iniciada; deve seguir o escopo e os critérios desta RFC**.
- Responsável pela aprovação: mantenedor do projeto.
