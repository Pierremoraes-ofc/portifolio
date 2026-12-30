# PR Bridge 1.4.16 — ESX consumer bootstrap / Inicialização do consumidor ESX

## Evidence / Evidências

- `fxmanifest.lua`: 16451bce0e7e07e370cc9c168fc015ce52aa99b4
- `imports.lua`: a3b1da33703c457e0d08e463877e0a1c00e15e1e
- `bridge/compat/esx/consumer.lua`: 0b9c1ce0b213fcb30b6538fead4e981a60fb7206

Static review / Revisão estática, 2026-12-30. Existing tested contracts remain unchanged / Contratos existentes testados permanecem inalterados.

## PT-BR

O ponto de entrada público `@es_extended/imports.lua` carrega o consumidor de `pr_bridge` no ambiente Lua do recurso importador. Não inicia outro core. O consumidor evita reinicialização quando ESX.__prESXConsumer já está presente; obtém a fachada pelo export getESXObject sem argumentos, exigindo retorno do tipo table. Falhas de carregamento ou fachada indisponível interrompem a inicialização por assert. ESX.currentResourceName identifica o recurso consumidor. PRCore é carregado somente quando ausente; o loader de arquivos recebe cache associado ao consumidor e o require original.

No cliente, PlayerData e PlayerLoaded são inicializados pelos métodos da fachada. Os eventos abaixo atualizam o estado local. Não são novos exports. O manifesto fornece a identidade es_extended; desabilite essa declaração quando iniciar o core es_extended original, conforme comentário da fonte. A fachada não exige que o backend seja ESX; preserve os exemplos já testados em QBCore.

## EN-US

The public entry point `@es_extended/imports.lua` loads the PR Bridge consumer in the importing resource's Lua environment. It does not start another core. The consumer skips initialization when ESX.__prESXConsumer is already present; it obtains the facade through the zero-argument getESXObject export and requires a table result. Loading failures or an unavailable facade abort initialization through assert. ESX.currentResourceName identifies the consuming resource. PRCore is loaded only when absent; the file loader receives a consumer-specific cache and the original require.

On the client, PlayerData and PlayerLoaded are initialized through facade methods. The events below update local state. They are not new exports. The manifest provides the es_extended identity; disable that declaration when starting the original es_extended core, as instructed by the source comment. The facade does not require an ESX backend; preserve existing examples tested on QBCore.

## Persistent coverage / Cobertura persistente

| ID | Signature / Assinatura | Context / Contexto | Contract PT-BR | Contract EN-US |
|---|---|---|---|---|
| ESXC01 | exports.pr_bridge:getESXObject() | consumer bootstrap, shared | Sem parâmetros; exige table; erro protegido por pcall seguido de assert. | No parameters; requires a table; error protected by pcall followed by assert. |
| ESXC02 | OnPlayerData(key,value,previous) | client callback | Callback opcional, padrão vazio; recebe chave, valor novo e anterior; retorno ignorado. | Optional callback, empty default; receives key, new and previous values; return ignored. |
| ESXC03 | esx:setPlayerData(key,value,previous) | client event handler | Aceita somente recurso invocador pr_bridge; atualiza chave e chama OnPlayerData; sem retorno útil. | Accepts only pr_bridge as invoking resource; updates key and calls OnPlayerData; no useful return. |
| ESXC04 | esx:playerLoaded(data) | client event handler | Aceita source 65535 ou invocador pr_bridge; substitui PlayerData e marca PlayerLoaded true; sem retorno útil. | Accepts source 65535 or pr_bridge invoker; replaces PlayerData and sets PlayerLoaded true; no useful return. |
| ESXC05 | esx:onPlayerLogout() | client event handler | Mesmo filtro do evento anterior; limpa PlayerData e marca PlayerLoaded false; sem retorno útil. | Same filter as preceding event; clears PlayerData and sets PlayerLoaded false; no useful return. |

Aliases / Aliases: ESX.load = files.load; ESX.loadJson = files.loadJson; ESX.require = files.require. Parameter and return contracts must be reconciled against the file loader implementation, not inferred from these assignments. / Parâmetros e retornos devem ser reconciliados com a implementação do loader, não inferidos das atribuições.

## Lua example / Exemplo Lua

Consumer manifest / Manifesto do consumidor:

```lua
shared_script '@es_extended/imports.lua'
```

Client script / Script cliente:

```lua
OnPlayerData = function(key, value, previous)
    print(key, value, previous)
end
```

Static example only; no new runtime test claimed. / Exemplo revisado estaticamente; sem alegação de novo teste em runtime.

Coverage status / Estado: five individually identified observed contracts; canonical catalog reconciliation pending (one referenced export, one callback, three event handlers). Do not add five to the 1341 total without deduplication. / Cinco contratos observados identificados individualmente; reconciliação pendente (um export referenciado, um callback e três handlers). Não somar cinco ao total de 1341 sem deduplicação.
