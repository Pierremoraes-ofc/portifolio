# PR Bridge 1.4.16 — Native target server / Target nativo servidor

Source / Fonte: [runtime_server.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/targets/native/runtime_server.lua), blob `b6171de42d7f1027d42026c0836029f46dd04373`; manifest blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## Coverage / Cobertura

| ID | Signature | Context | Classification | Status |
|---|---|---|---|---|
| native-target-server:1 | `pr_bridge:target:setEntityHasOptions(netId)` | Server receiver | Network event | Static PT/EN |
| native-target-server:2 | `pr_bridge:target:toggleEntityDoor(netId, door)` | Server receiver | Network event | Static PT/EN |
| native-target-server:3 | `pr_bridge:target:toggleEntityDoor(netId, door)` | Client owner destination | Outbound event | Static PT/EN (dispatch only) |
| native-target-server:4 | `pr_bridge:target:removeEntity(removed)` | Client broadcast destination | Outbound event | Static PT/EN (dispatch only) |
| native-target-server:5 | `CreateThread(function())` | Server | Internal maintenance | Static PT/EN |

No callable public export or alias declared here. Events and internal thread are not added to the 1,341 callable catalog until reconciled. / Nenhum export público invocável ou alias declarado aqui. Eventos e thread interna não são somados ao catálogo de 1.341 até reconciliação.

## Activation / Ativação

PT-BR: O script é carregado pelo manifest no servidor e retorna imediatamente se `ActiveBridges["target"]` não for `native`. Depende da seleção anterior do provider e das natives de rede, entidades e state bags do FiveM. A tabela local `tracked` mapeia ID de rede para handle da entidade.

EN-US: The manifest loads this server script; it immediately returns unless `ActiveBridges["target"]` equals `native`. Depends on prior provider selection and FiveM network, entity and state bag natives. Local `tracked` maps network IDs to entity handles.

## 1 — setEntityHasOptions(netId)

PT-BR: `netId` é convertido por `tonumber`; valores não convertíveis ou não positivos são ignorados. Resolve a entidade de rede e exige handle existente e diferente de zero. Define `prTargetOptions=true` no state bag com replicação habilitada e registra a entidade em `tracked`. Não retorna valor nem confirma sucesso. Não há verificação explícita de propriedade ou distância neste handler.

EN-US: `netId` is converted with `tonumber`; nonconvertible or nonpositive values are ignored. Resolves the network entity and requires a nonzero existing handle. Sets replicated state bag key `prTargetOptions=true` and records the entity in `tracked`. No return or acknowledgement. This handler has no explicit ownership or distance check.

```lua
-- Client, with an existing networked entity / Cliente, com entidade de rede existente
local function markTarget(entity)
    TriggerServerEvent('pr_bridge:target:setEntityHasOptions', NetworkGetNetworkIdFromEntity(entity))
end
```

## 2–3 — toggleEntityDoor(netId, door)

PT-BR: Ambos os argumentos passam por `tonumber`. `door` deve estar entre 0 e 7 inclusive; não há teste explícito de integralidade. A entidade deve existir, o ped do emissor deve ser diferente de zero e a distância entre ped e entidade não pode exceder 8 unidades. Se o proprietário de rede for positivo, o servidor encaminha o mesmo nome de evento ao cliente proprietário com `netId` e `door`. Não retorna valor, não confirma alteração e não verifica explicitamente o tipo da entidade. A implementação receptora cliente deve ser auditada separadamente.

EN-US: Both arguments pass through `tonumber`. `door` must be between 0 and 7 inclusive; there is no explicit integer check. The entity must exist, the sender's ped must be nonzero, and the distance between ped and entity must not exceed 8 units. If the network owner is positive, the server forwards the same event name to the owning client with `netId` and `door`. No return or acknowledgement, and no explicit entity type check. The client receiver implementation requires separate audit.

```lua
-- Client / Cliente: request a door toggle on a nearby networked vehicle
local function requestDoor(vehicle, doorIndex)
    TriggerServerEvent('pr_bridge:target:toggleEntityDoor', NetworkGetNetworkIdFromEntity(vehicle), doorIndex)
end
```

## 4–5 — Cleanup / Limpeza

PT-BR: A thread interna aguarda 10000 ms por iteração e percorre `tracked`. Remove registros de entidades inexistentes ou cujo estado `prTargetOptions` não seja exatamente `true`. Se houver remoções, envia `pr_bridge:target:removeEntity` para todos os clientes (`-1`) com uma tabela sequencial de IDs de rede removidos. Não há retorno público nem garantia de ordem da lista. A thread não expõe método de parada neste arquivo.

EN-US: The internal thread waits 10000 ms per iteration and traverses `tracked`. Removes entries for nonexistent entities or whose `prTargetOptions` state is not exactly `true`. If entries were removed, broadcasts `pr_bridge:target:removeEntity` to all clients (`-1`) with a sequential table of removed network IDs. No public return or ordering guarantee. The thread exposes no stop method in this file.

```lua
-- Server-side illustration / Ilustração no servidor: clearing a tracked entity flag
local function clearTargetFlag(entity)
    Entity(entity).state:set('prTargetOptions', false, true)
end
-- The existing maintenance thread observes this on its next scan.
```

## Validation / Validação

Static source review only; examples are new illustrative wrappers, not runtime-tested. Client handlers, catalog integration, translations in the website, build and Pages deployment remain to be reconciled. Existing tested examples and functional files unchanged. / Revisão estática; exemplos são wrappers ilustrativos novos, sem teste em runtime. Handlers cliente, integração ao catálogo, traduções no site, build e publicação ainda exigem reconciliação. Exemplos testados existentes e arquivos funcionais preservados.
