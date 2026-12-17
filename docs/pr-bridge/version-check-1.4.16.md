# PR Bridge 1.4.16 — Version check / Verificação de versão

Source: [bridge/version.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/version.lua), blob `e83b659aa85d170a7673f01ebd3fb8ed3bfe8703`; manifest blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`. Reviewed 2026-12-17.

## PT-BR

O manifesto carrega este módulo no servidor, antes dos runtimes de notificações e targets. O próprio módulo confirma o contexto com `IsDuplicityVersion()`. Cria uma única thread que aguarda 5000 ms e então consulta `Config.VersionCheck`. Se habilitado e se `pr_lib` e `pr_lib.versionCheck` existirem, chama a função com `Pierremoraes-ofc/pr_bridge`. Não há loop, retry, tratamento local de erros nem atualização automática implementados neste arquivo. A lógica interna da função delegada não faz parte deste módulo.

```lua
-- Configuração existente; exemplo de ativação antes da execução da thread.
Config.VersionCheck = true
```

## EN-US

The manifest loads this module on the server before notification and target runtimes. The module itself checks the context using `IsDuplicityVersion()`. It creates one thread, waits 5000 ms and checks `Config.VersionCheck`. If enabled and both `pr_lib` and `pr_lib.versionCheck` exist, it invokes the function with `Pierremoraes-ofc/pr_bridge`. This file implements no loop, retry, local error handling or automatic update. The delegated function's internals are outside this module.

```lua
-- Existing configuration; example of enabling before the thread runs.
Config.VersionCheck = true
```

## Coverage / Cobertura

| Stable ID | Signature | Parameters / Parâmetros | Returns / Retornos | Context / Contexto | Exposure / Exposição |
|---|---|---|---|---|---|
| bridge/version.lua:thread | `function()` | None / Nenhum | No explicit return / Sem retorno explícito | Server | Anonymous thread; no export or alias / Thread anônima; sem export ou alias |
| bridge/version.lua:delegation | `pr_lib.versionCheck(repository)` | `repository`: string, fixed owner/name / owner/name fixo | Ignored by caller / Ignorado pelo chamador | Server | Delegated call, not a new declaration / Chamada delegada, não é nova declaração |

Module read in full; one anonymous runtime callback documented, one call-site reference recorded separately. Neither is asserted to be a new public signature in the 1,341-entry catalog. Static review only; example not executed. Website integration and global catalog reconciliation pending. / Módulo lido integralmente; um callback anônimo documentado e uma referência de chamada separada. Nenhum é contabilizado como nova assinatura pública do catálogo de 1.341. Revisão estática; exemplo não executado. Integração ao site e reconciliação global pendentes.
