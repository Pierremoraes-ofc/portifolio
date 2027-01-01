# PR Bridge 1.4.16 — Consumer bootstrap / Inicialização do consumidor

Source / Fonte: [init.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/init.lua), blob `93347688b6d2b14ca415e99d46f1d36675fc4e74`; [imports.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/imports.lua), blob `a3b1da33703c457e0d08e463877e0a1c00e15e1e`; manifest blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

PT-BR: O bootstrap executa no ambiente do recurso consumidor, exige Lua 5.4 e pr_bridge iniciado, carrega PRCore quando ausente e publica pr_lib. A importação legada ox possui tratamento próprio, inclusive Forge kernel e verificação de compatOx_lib. Os provides do manifesto são estáticos e devem ser desabilitados quando os recursos originais correspondentes forem usados. A entrada ESX imports.lua carrega consumer.lua no _ENV do consumidor e propaga seu retorno; falhas de leitura ou compilação geram erro. Não implica que ESX original seja necessário em QBCore.

EN-US: The bootstrap runs in the consuming resource environment, requires Lua 5.4 and a started pr_bridge, loads PRCore when absent and publishes pr_lib. Legacy ox imports have a dedicated path including Forge kernel and compatOx_lib checks. Manifest provides are static and must be disabled when the corresponding original resources are used. The ESX imports.lua entry loads consumer.lua in the consumer's _ENV and propagates its return; read or compilation failures raise errors. This does not imply original ESX is required on QBCore.

## Individual coverage / Cobertura individual

All entries below are statically reviewed, not runtime tested. Shared means consumer client and server unless specified. IDs are local audit identifiers, not additions to the 1,341 total until reconciled. / Todos os registros abaixo foram revisados estaticamente, sem teste em execução. Shared significa cliente e servidor consumidores salvo indicação. IDs locais não incrementam o total de 1.341 até reconciliação.

| ID | Signature | Context / kind | PT-BR | EN-US |
|---|---|---|---|---|
| CB01 | inferExportName(callback) | shared/private | Função; procura identidade em _G, depois debug.getinfo; retorna nome ou nil. | Function; searches identity in _G, then debug.getinfo; returns name or nil. |
| CB02 | registerExport(name, callback) | shared/private | Nome não vazio e função; registra export Cfx no consumidor; true ou false e motivo. Repetição da mesma função retorna true, nil; outra função retorna false, already_registered. | Nonempty name and function; registers Cfx export on consumer; true or false and reason. Same function returns true, nil; different function returns false, already_registered. |
| CB03 | pr_lib.addExports(name, callback) | shared/public | Aceita nome e função, mapa nome→função, função e nome, função isolada ou nome global. Mapa retorna true e nomes ordenados, ou false, motivo e nome que falhou; registro parcial não é revertido. Demais formas retornam boolean e motivo opcional. | Accepts name and function, name→function map, function and name, function alone or global name. Map returns true and sorted names, or false, reason and failed name; partial registration is not rolled back. Other forms return boolean and optional reason. |
| CB04 | pr_lib.addExport(name, callback) | shared/alias | Alias CB03, mesmo contrato. | Alias of CB03, same contract. |
| CB05 | pr_lib.AddExport(name, callback) | shared/alias | Alias CB03, mesmo contrato. | Alias of CB03, same contract. |
| CB06 | pr_lib.AddExports(name, callback) | shared/alias | Alias CB03, mesmo contrato. | Alias of CB03, same contract. |
| CB07 | pr_lib.setInterval(callback, interval, ...) | shared/public | Função, atraso numérico em ms (padrão 0), argumentos adicionais; retorna ID numérico. Se callback for ID existente, atualiza atraso sem retorno. Tipos inválidos ou ID inexistente geram erro. Atraso negativo encerra após Wait. | Function, numeric delay in ms (default 0), extra arguments; returns numeric ID. If callback is existing ID, updates delay without return. Invalid types or missing ID raise errors. Negative delay ends after Wait. |
| CB08 | pr_lib.clearInterval(id) | shared/public | ID numérico existente; marca inativo, sem retorno. ID inválido ou inexistente gera erro. | Existing numeric ID; marks inactive, no return. Invalid or missing ID raises error. |
| CB09 | pr_lib.array:new(...) | shared/public method | Cria tabela de valores e índice de pertencimento inicial; retorna tabela. | Creates value table and initial membership index; returns table. |
| CB10 | values:includes(value) | shared/method | Retorna boolean conforme índice inicial, não recalculado após mutações. | Returns boolean based on initial index, not recomputed after mutations. |
| CB11 | pr_lib.setClipboard(value) | client/public | String obrigatória; dispara pr_bridge:ui:send com setClipboard; retorna true, sem confirmação da escrita efetiva. | Required string; emits pr_bridge:ui:send with setClipboard; returns true, without confirmation of actual clipboard write. |
| CB12 | pr_lib.setClipboard() | server/public | Retorna false, client_only. | Returns false, client_only. |
| CB13 | pr_lib.callback.getMode() | shared/public | Retorna secure se módulo seguro foi carregado, senão legacy. | Returns secure if secure module loaded, otherwise legacy. |
| CB14 | pr_lib.logger(source, event, message, tag) | shared/public | Imprime recurso, evento (log por padrão), tag opcional e mensagem; source não é utilizado; sem retorno. | Prints resource, event (log by default), optional tag and message; source is unused; no return. |

## Lua examples / Exemplos Lua

Consumer manifest / Manifesto consumidor:
```lua
shared_script '@pr_bridge/init.lua'
dependency 'pr_bridge'
```

Explicit consumer export / Export explícito do consumidor:
```lua
local ok, reason = pr_lib.addExports('ExamplePing', function()
    return 'pong'
end)
assert(ok, reason)
```

Intervals and membership / Intervalos e pertencimento:
```lua
local id = pr_lib.setInterval(function(message)
    print(message)
end, 1000, 'tick')
pr_lib.setInterval(id, 2000)
pr_lib.clearInterval(id)
local values = pr_lib.array:new('a', 'b')
assert(values:includes('a'))
print(pr_lib.callback.getMode())
```

Client only / Apenas cliente:
```lua
pr_lib.setClipboard('example')
```

PT-BR: SetInterval e ClearInterval globais são instalados apenas se ausentes. addExports registra no recurso consumidor, não automaticamente no pr_bridge. Motivos explícitos incluem invalid_name, invalid_callback, already_registered e name_required; falhas do pcall retornam o motivo original. Os exemplos existentes não foram substituídos.

EN-US: Global SetInterval and ClearInterval are installed only if absent. addExports registers on the consuming resource, not automatically on pr_bridge. Explicit reasons include invalid_name, invalid_callback, already_registered and name_required; pcall failures return the original reason. Existing examples were not replaced.

## Remaining / Pendências

Reconcile CB01–CB14 against the public catalog, audit remaining bootstrap aliases and provider selection, integrate bilingual content into site and validate build/deployment. / Reconciliar CB01–CB14 com catálogo público, auditar demais aliases e seleção de providers, integrar conteúdo bilíngue ao site e validar build/publicação.
