# PR Bridge 1.4.16 — Native target server runtime

Source / Fonte: [bridge/targets/native/runtime_server.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/targets/native/runtime_server.lua), blob `b6171de42d7f1027d42026c0836029f46dd04373`; manifest blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## PT-BR

Carregado no servidor após bubble_server.lua. Se ActiveBridges.target não for native, encerra imediatamente, sem registrar eventos ou thread. Depende de ActiveBridges, natives Cfx de entidades em rede, state bags e scheduler. Não consulta diretamente ESX ou QBCore; a seleção do provider é a condição de portabilidade.

### TS01 — pr_bridge:target:setEntityHasOptions(netId)

Callback de rede no servidor. netId: número ou valor conversível por tonumber; exige valor positivo e entidade existente, com handle diferente de zero. Define a chave prTargetOptions como true no state bag com replicação habilitada e armazena a associação ID/handle na tabela privada tracked. Não retorna valor explícito nem confirma recebimento. Não declara export ou alias. Este handler não verifica propriedade ou distância do emissor.

### TS02 — pr_bridge:target:toggleEntityDoor(netId, door)

Callback de rede no servidor. Ambos os argumentos são convertidos por tonumber; door deve estar entre 0 e 7 inclusive (não há teste de integralidade). Exige entidade existente, ped do emissor diferente de zero e distância entre ped e entidade de até 8 unidades. Encaminha o evento homônimo ao proprietário de rede quando este é positivo, passando netId e door. Não há confirmação, retorno explícito, export ou alias. A operação física é executada no cliente; ver defaults.lua, TD04. Este handler não verifica explicitamente tipo de entidade ou estado da trava.

### TS03 — CreateThread(function())

Callback interno do scheduler, sem parâmetros nem retorno explícito. A cada 10000 ms percorre tracked; remove entradas quando a entidade deixa de existir ou prTargetOptions não é exatamente true. Envia a lista de IDs removidos a todos os clientes pelo evento pr_bridge:target:removeEntity somente quando não vazia. Não limpa state bags de entidades existentes nesta rotina. Não é API pública, export ou alias.

Exemplo Lua de diagnóstico no servidor, somente leitura, pressupõe um netId válido fornecido pelo consumidor; revisão estática, sem teste em runtime:

```lua
local function hasTargetOptions(netId)
    local entity = NetworkGetEntityFromNetworkId(netId)
    return entity ~= 0 and DoesEntityExist(entity)
        and Entity(entity).state.prTargetOptions == true
end
```

## EN-US

Loaded on the server after bubble_server.lua. If ActiveBridges.target is not native, exits immediately without registering events or a thread. Depends on ActiveBridges, Cfx network entity natives, state bags and the scheduler. Does not directly query ESX or QBCore; provider selection is the portability condition.

### TS01 — pr_bridge:target:setEntityHasOptions(netId)

Server network callback. netId: number or value convertible by tonumber; requires a positive value and an existing entity with a nonzero handle. Sets the prTargetOptions state bag key to true with replication enabled and stores the ID/handle association in the private tracked table. No explicit return or acknowledgment. No export or alias declared. This handler does not check sender ownership or distance.

### TS02 — pr_bridge:target:toggleEntityDoor(netId, door)

Server network callback. Both arguments are converted by tonumber; door must be between 0 and 7 inclusive (no integer check). Requires an existing entity, nonzero sender ped and distance between ped and entity of at most 8 units. Forwards the identically named event to the network owner when positive, passing netId and door. No acknowledgment, explicit return, export or alias. Physical operation occurs on the client; see defaults.lua, TD04. This handler does not explicitly check entity type or lock state.

### TS03 — CreateThread(function())

Internal scheduler callback, no parameters or explicit return. Every 10000 ms scans tracked; removes entries when the entity no longer exists or prTargetOptions is not exactly true. Sends the removed ID list to all clients through pr_bridge:target:removeEntity only when nonempty. Does not clear state bags of existing entities in this routine. Not a public API, export or alias.

The Lua example above is a read-only server diagnostic, assumes a valid netId supplied by the consumer, and is statically reviewed rather than runtime tested.

## Persistent coverage / Cobertura persistente

| ID | Declaration | Context | Kind | PT-BR | EN-US |
|---|---|---|---|---|---|
| TS01 | setEntityHasOptions(netId) | server | network callback | reviewed | reviewed |
| TS02 | toggleEntityDoor(netId, door) | server | network callback | reviewed | reviewed |
| TS03 | thread() | server | scheduler callback | reviewed | reviewed |

Three anonymous callback definitions; zero direct public exports. Outgoing event references are not additional declarations. Reconcile with the existing 1,341-signature catalog before changing its count. Public site integration, runtime tests and deployment remain unverified.

Três definições de callbacks anônimos; zero exports públicos diretos. Referências a eventos de saída não são declarações adicionais. Reconciliar com o catálogo existente de 1.341 assinaturas antes de alterar sua contagem. Integração ao site, testes em runtime e publicação ainda não verificados.
