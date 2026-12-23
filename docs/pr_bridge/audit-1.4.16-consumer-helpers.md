# Consumer bootstrap helpers / Auxiliares do bootstrap consumidor — 1.4.16

Source / Fonte: `init.lua` (blob `93347688b6d2b14ca415e99d46f1d36675fc4e74`); manifest `16451bce0e7e07e370cc9c168fc015ce52aa99b4`. Static review only / Revisão estática, sem teste em runtime. IDs below are source-local, not additions to the global 1341 count until reconciled / IDs locais, sem incremento do total global até reconciliação.

## PT-BR

Todos os contratos abaixo pertencem ao ambiente consumidor de `@pr_bridge/init.lua`, cliente e servidor salvo indicação. Não são exports Cfx do próprio PR Bridge.

| ID | Assinatura | Contrato |
|---|---|---|
| C01 | `pr_lib.addExports(name, callback)` | Nome string e função; aceita mapa nome→função, função com nome opcional ou nome de função global. Retorna true ou false e motivo; mapa retorna true e lista ordenada ou false, motivo, nome que falhou. Registro parcial não é revertido. |
| C02 | `pr_lib.addExport(name, callback)` | Alias C01. |
| C03 | `pr_lib.AddExport(name, callback)` | Alias C01. |
| C04 | `pr_lib.AddExports(name, callback)` | Alias C01. |
| C05 | `inferExportName(callback)` | Privada; procura identidade da função em _G e depois debug.getinfo; nome ou nil. |
| C06 | `registerExport(name, callback)` | Privada; valida nome e função, registra export no recurso consumidor via pcall. Retorna false com invalid_name, invalid_callback, already_registered ou erro capturado; true no sucesso. Repetição da mesma função retorna true (o segundo retorno pode ser already_registered devido à expressão Lua usada). |
| C07 | `pr_lib.setInterval(callback, interval, ...)` | Função, atraso numérico padrão 0 ms, argumentos; retorna ID numérico. Se callback for ID existente, atualiza atraso e não retorna valor. Tipos inválidos ou ID inexistente geram erro. A thread aguarda antes de chamar; atraso negativo encerra após Wait. |
| C08 | `pr_lib.clearInterval(id)` | ID numérico existente; marca inativo, sem retorno explícito. Tipo inválido ou ID inexistente gera erro. |
| C09 | `pr_lib.array:new(...)` | Retorna tabela de valores com método includes e índice de presença inicial. |
| C10 | `values:includes(value)` | Retorna booleano de presença no índice inicial; alterações posteriores na tabela não atualizam o índice. |
| C11 | `pr_lib.logger(source, event, message, tag)` | Imprime recurso, evento (padrão log), mensagem (padrão vazia), tag opcional. source não é usado; sem retorno explícito. |
| C12 | `pr_lib.setClipboard(value)` | Cliente: exige string, emite pr_bridge:ui:send com setClipboard e valor, retorna true; não confirma escrita efetiva. Servidor: false, client_only. |

Exemplo Lua ilustrativo, não substitui exemplos testados:
```lua
local ok, reason = pr_lib.addExport('Echo', function(value) return value end)
local id = pr_lib.setInterval(function() print('tick') end, 1000)
pr_lib.clearInterval(id)
local values = pr_lib.array:new('a', 'b')
assert(values:includes('a'))
```

## EN-US

All contracts below belong to the consumer environment of `@pr_bridge/init.lua`, on client and server unless stated otherwise. They are not Cfx exports of PR Bridge itself.

| ID | Signature | Contract |
|---|---|---|
| C01 | `pr_lib.addExports(name, callback)` | String name and function; accepts a name-to-function map, a function with optional name, or a global function name. Returns true or false and reason; map returns true and sorted names or false, reason, failing name. Partial registration is not rolled back. |
| C02 | `pr_lib.addExport(name, callback)` | C01 alias. |
| C03 | `pr_lib.AddExport(name, callback)` | C01 alias. |
| C04 | `pr_lib.AddExports(name, callback)` | C01 alias. |
| C05 | `inferExportName(callback)` | Private; searches function identity in _G, then debug.getinfo; name or nil. |
| C06 | `registerExport(name, callback)` | Private; validates name and function, registers consumer export through pcall. Returns false with invalid_name, invalid_callback, already_registered or caught error; true on success. Repeating the same function returns true (second return may be already_registered due to the Lua expression used). |
| C07 | `pr_lib.setInterval(callback, interval, ...)` | Function, numeric delay default 0 ms, arguments; returns numeric ID. Existing numeric ID instead of callback updates delay without returning a value. Invalid types or missing ID raise errors. Thread waits before invoking; negative delay exits after Wait. |
| C08 | `pr_lib.clearInterval(id)` | Existing numeric ID; marks inactive, no explicit return. Invalid type or missing ID raises error. |
| C09 | `pr_lib.array:new(...)` | Returns values table with includes method and initial membership index. |
| C10 | `values:includes(value)` | Boolean membership in initial index; subsequent table mutations do not update index. |
| C11 | `pr_lib.logger(source, event, message, tag)` | Prints resource, event (default log), message (default empty), optional tag. source is unused; no explicit return. |
| C12 | `pr_lib.setClipboard(value)` | Client: requires string, emits pr_bridge:ui:send with setClipboard and value, returns true; does not confirm actual clipboard write. Server: false, client_only. |

The Lua example above applies unchanged in EN-US. Global SetInterval and ClearInterval are installed only when absent; these are conditional aliases of C07 and C08, not independent implementations. / Os globais SetInterval e ClearInterval são instalados apenas quando ausentes; aliases condicionais de C07 e C08.

Coverage / Cobertura: 12 local records (2 private, 3 explicit aliases, 7 other callable contracts); public catalog integration, individual provider validation, build and publication remain unverified / integração ao catálogo público, validação de providers, build e publicação ainda não verificados.
