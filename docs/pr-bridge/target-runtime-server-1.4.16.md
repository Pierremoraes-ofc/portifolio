# Native target server runtime / Runtime servidor do target nativo — 1.4.16

Source / Fonte: [bridge/targets/native/runtime_server.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/targets/native/runtime_server.lua)

Blob SHA: `b6171de42d7f1027d42026c0836029f46dd04373`. Manifest SHA: `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## PT-BR

O manifesto executa este módulo no servidor, após bubble_server e antes de interface/server/config.lua. O guard inicial encerra a execução quando ActiveBridges.target não é native; nesse caso nenhum handler ou thread deste arquivo é registrado. Depende de ActiveBridges inicializado e das natives de entidade, rede, state bags e eventos do FiveM, sem dependência direta de ESX, QBCore ou QBX. Não declara exports nem aliases.

### NTS01 — `pr_bridge:target:setEntityHasOptions(netId)`
Evento de rede recebido no servidor. `netId`: identificador de rede numérico ou conversível por tonumber; rejeita nil e valores <= 0. Resolve a entidade e rejeita handle zero ou inexistente. Define `Entity(entity).state:set('prTargetOptions', true, true)` (replicado) e armazena o handle em `tracked[netId]`. Sem retorno explícito ou confirmação ao emissor. Não verifica distância, propriedade ou permissões do emissor neste handler; não constitui autorização de interação.

### NTS02 — `pr_bridge:target:toggleEntityDoor(netId, door)`
Evento de rede recebido no servidor. Ambos os parâmetros são convertidos com tonumber. Rejeita valores não conversíveis e door fora de 0–7; não exige inteiro explicitamente. Resolve e valida a entidade, obtém o ped do source implícito e rejeita ped zero ou distância superior a 8 unidades. Se o proprietário de rede for positivo, encaminha `pr_bridge:target:toggleEntityDoor` somente a esse cliente, com netId e door. Sem retorno explícito, confirmação ou garantia de abertura. Não verifica explicitamente tipo da entidade, autorização ou estado da porta.

### NTS03 — `CreateThread(function())`
Callback interno sem parâmetros. Loop contínuo com Wait(10000). Percorre tracked e remove entradas cuja entidade deixou de existir ou cujo state bag prTargetOptions não seja exatamente true. Se houver remoções, envia `pr_bridge:target:removeEntity` a todos os clientes (-1), com lista de net IDs removidos. Sem retorno normal; não limpa explicitamente o state bag. A limpeza é periódica, não imediata.

## EN-US

The manifest runs this server module after bubble_server and before interface/server/config.lua. The initial guard exits when ActiveBridges.target is not native; no handlers or thread from this file are registered in that case. It relies on initialized ActiveBridges and FiveM entity, networking, state bag and event natives, with no direct ESX, QBCore or QBX dependency. It declares no exports or aliases.

### NTS01 — `pr_bridge:target:setEntityHasOptions(netId)`
Server-received network event. `netId`: numeric network identifier or value convertible by tonumber; rejects nil and values <= 0. Resolves the entity and rejects zero or nonexistent handles. Sets `Entity(entity).state:set('prTargetOptions', true, true)` (replicated) and stores the handle in `tracked[netId]`. No explicit return or sender acknowledgement. This handler does not check sender distance, ownership or permissions; it is not interaction authorization.

### NTS02 — `pr_bridge:target:toggleEntityDoor(netId, door)`
Server-received network event. Both parameters are converted with tonumber. Rejects nonconvertible values and door outside 0–7; does not explicitly require an integer. Resolves and validates the entity, obtains the implicit source player's ped and rejects a zero ped or distance greater than 8 units. If the network owner is positive, forwards `pr_bridge:target:toggleEntityDoor` only to that client, with netId and door. No explicit return, acknowledgement or guarantee of opening. Does not explicitly validate entity type, authorization or door state.

### NTS03 — `CreateThread(function())`
Internal callback with no parameters. Continuous loop with Wait(10000). Iterates tracked and removes entries whose entity no longer exists or whose prTargetOptions state bag is not exactly true. If any entries were removed, sends `pr_bridge:target:removeEntity` to all clients (-1), with the list of removed network IDs. No normal return; does not explicitly clear the state bag. Cleanup is periodic, not immediate.

## Lua — server-side diagnostic / diagnóstico no servidor

Illustrative read-only example, not runtime-tested / Exemplo ilustrativo somente leitura, não executado no FiveM. Call with a known network ID / Chamar com um ID de rede conhecido.

```lua
local function hasTargetOptions(netId)
    local entity = NetworkGetEntityFromNetworkId(netId)
    return entity ~= 0 and DoesEntityExist(entity)
        and Entity(entity).state.prTargetOptions == true
end
```

## Persistent coverage / Cobertura persistente

| ID | Context | Kind | PT-BR | EN-US |
|---|---|---|---|---|
| NTS01 | server | inbound event | reviewed | reviewed |
| NTS02 | server | inbound event | reviewed | reviewed |
| NTS03 | server | internal thread | reviewed | reviewed |

Outbound event contracts are described under NTS02 and NTS03; their client receivers require separate source review. No public export added. These three contracts are not an additive count against the 1,341 catalog. Static review complete for this file; site integration, catalog reconciliation and runtime validation pending. / Os eventos de saída estão descritos em NTS02 e NTS03; os receptores client exigem revisão separada. Nenhum export público acrescentado. Os três contratos não incrementam o catálogo de 1.341. Revisão estática deste arquivo concluída; integração ao site, reconciliação do catálogo e validação em execução pendentes.
