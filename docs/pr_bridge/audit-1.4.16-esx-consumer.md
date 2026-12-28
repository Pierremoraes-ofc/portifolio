# PR Bridge 1.4.16 — ESX consumer bootstrap / Inicialização do consumidor ESX

Sources / Fontes: [imports.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/imports.lua) blob `a3b1da33703c457e0d08e463877e0a1c00e15e1e`; [bridge/compat/esx/consumer.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/compat/esx/consumer.lua) blob `0b9c1ce0b213fcb30b6538fead4e981a60fb7206`; manifest blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## PT-BR

O caminho público `@es_extended/imports.lua` executa o bootstrap textual no `_ENV` do recurso consumidor, não no host. A leitura e compilação são protegidas por assert; o wrapper retorna o resultado da execução, que nesta implementação não possui retorno explícito. A identidade estática `provide("es_extended")` deve ser desativada ao iniciar o ESX original. A fachada não importa outro core: obtém o objeto via `exports.pr_bridge:getESXObject()` em pcall e exige uma tabela. Se ESX já possui __prESXConsumer truthy, encerra imediatamente. Define ESX, marca a inicialização e registra currentResourceName. Carrega PRCore se ausente, cria contexto de arquivos com cache.resource igual ao consumidor e originalRequire igual ao require corrente, e vincula ESX.load, ESX.loadJson e ESX.require às funções do loader. Esses aliases não são novos exports Cfx; seus parâmetros e retornos devem ser reconciliados com bridge/files/loader.lua.

No cliente, inicializa PlayerData e PlayerLoaded pelos métodos da fachada. Preserva OnPlayerData existente ou instala callback vazio. O evento setPlayerData aceita apenas invocação de pr_bridge; atualiza a chave e chama OnPlayerData com os três argumentos. Os eventos playerLoaded e onPlayerLogout aceitam source 65535 ou invocação de pr_bridge; o primeiro substitui PlayerData e marca carregado, o segundo limpa os dados e marca descarregado. Não há registro desses handlers no servidor. Não se deve substituir contratos existentes por APIs específicas do framework subjacente; o mantenedor confirmou uso das fachadas ESX também sobre QBCore.

## EN-US

The public `@es_extended/imports.lua` path executes the text bootstrap in the importing resource's `_ENV`, not the host. File read and compilation are asserted; the wrapper returns the execution result, which has no explicit return in this implementation. Disable the static `provide("es_extended")` identity when starting original ESX. The facade does not import another core: it obtains the object through `exports.pr_bridge:getESXObject()` inside pcall and requires a table. If ESX already has a truthy __prESXConsumer, it exits immediately. It assigns ESX, marks initialization and records currentResourceName. It loads PRCore if absent, creates a file context with cache.resource set to the consumer and originalRequire set to the current require, and binds ESX.load, ESX.loadJson and ESX.require to loader functions. These aliases are not new Cfx exports; their parameters and returns must be reconciled with bridge/files/loader.lua.

On the client, it initializes PlayerData and PlayerLoaded using facade methods. It preserves an existing OnPlayerData or installs an empty callback. The setPlayerData event accepts only invocations from pr_bridge; it updates the key and calls OnPlayerData with all three arguments. The playerLoaded and onPlayerLogout events accept source 65535 or invocation from pr_bridge; the former replaces PlayerData and marks loaded, the latter clears data and marks unloaded. These handlers are not registered on the server. Existing contracts must not be replaced with underlying framework-specific APIs; the maintainer confirmed ESX facade usage over QBCore as well.

## Coverage / Cobertura

| ID | Signature | Context / Contexto | Contract PT-BR / EN-US |
|---|---|---|---|
| ESXC01 | imports.lua (chunk) | consumer | Sem argumentos; sem retorno explícito do bootstrap / No arguments; no explicit bootstrap return |
| ESXC02 | ESX.load | consumer | Alias de files.load; contrato delegado / Alias of files.load; delegated contract |
| ESXC03 | ESX.loadJson | consumer | Alias de files.loadJson; contrato delegado / Alias of files.loadJson; delegated contract |
| ESXC04 | ESX.require | consumer | Alias de files.require; contrato delegado / Alias of files.require; delegated contract |
| ESXC05 | OnPlayerData(key,value,previous) | client | Callback substituível; chave, valor novo e anterior; retorno ignorado / Replaceable callback; key, new and previous value; return ignored |
| ESXC06 | esx:setPlayerData(key,value,previous) | client | Handler sem retorno explícito; atualiza chave / Handler with no explicit return; updates key |
| ESXC07 | esx:playerLoaded(data) | client | Handler sem retorno explícito; data é snapshot / Handler with no explicit return; data is snapshot |
| ESXC08 | esx:onPlayerLogout() | client | Handler sem argumentos ou retorno explícito / Handler with no arguments or explicit return |

## Lua example / Exemplo Lua

After the existing ESX import, client-side read only / Após o import ESX existente, leitura no cliente:

```lua
if ESX.PlayerLoaded then
    local data = ESX.PlayerData
    print(type(data))
end
```

Static review only / Revisão estática. Eight module-local records, not eight new public signatures. Three delegated alias contracts remain pending loader reconciliation. No runtime test, catalog integration or deployment claimed. / Oito registros locais, não oito novas assinaturas públicas. Três contratos delegados aguardam reconciliação com loader. Sem declaração de teste em runtime, integração ao catálogo ou publicação.
