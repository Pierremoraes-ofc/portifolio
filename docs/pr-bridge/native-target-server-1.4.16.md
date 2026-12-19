# Native target — server runtime (1.4.16)

Source: [bridge/targets/native/runtime_server.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/targets/native/runtime_server.lua)
Blob SHA: `b6171de42d7f1027d42026c0836029f46dd04373`.

Coverage ledger: NT-S01–NT-S04 are source-reviewed event contracts (2 inbound, 2 outbound); NT-S05 is internal lifecycle behavior, not a public signature. No exports or function aliases are declared in this file. These IDs are module-local, not a verified reconciliation with the global 1,341-signature catalog. Examples are illustrative and statically reviewed, not runtime-tested.

## PT-BR

O módulo roda no servidor somente quando `ActiveBridges["target"] == "native"`. Caso contrário, retorna antes de registrar eventos ou iniciar a thread.

| ID | Evento / assinatura | Contexto e retorno |
|---|---|---|
| NT-S01 | `pr_bridge:target:setEntityHasOptions(netId)` | Cliente → servidor; sem retorno RPC. |
| NT-S02 | `pr_bridge:target:toggleEntityDoor(netId, door)` | Cliente → servidor; sem retorno RPC. |
| NT-S03 | `pr_bridge:target:toggleEntityDoor(netId, door)` | Servidor → cliente proprietário da entidade; sem retorno esperado. |
| NT-S04 | `pr_bridge:target:removeEntity(removed)` | Servidor → todos os clientes; sem retorno esperado. |

**NT-S01:** `netId` é convertido por `tonumber`; deve ser positivo e resolver uma entidade existente. Define a state bag replicada `prTargetOptions = true` e armazena a entidade por ID de rede. Não há verificação explícita de distância ou propriedade nesse handler. Entradas inválidas são ignoradas.

**NT-S02:** ambos os argumentos passam por `tonumber`. `door` deve estar entre 0 e 7 (não há teste explícito de integralidade). A entidade deve existir e o ped do remetente deve estar a até 8 unidades dela. Se houver proprietário de rede positivo, encaminha NT-S03 exclusivamente a ele. Não confirma que a entidade seja veículo nem retorna confirmação de execução.

**NT-S03:** recebe o ID de rede e o índice de porta encaminhados pelo servidor. O efeito no cliente depende do handler correspondente; este arquivo não executa a operação física.

**NT-S04:** `removed` é uma lista Lua de IDs de rede removidos do rastreamento. O destino -1 representa todos os clientes.

**NT-S05:** thread interna verifica a tabela de rastreamento a cada 10.000 ms. Remove entradas cuja entidade não existe ou cuja state bag deixou de ser exatamente `true`. Emite NT-S04 somente se a lista não estiver vazia.

Exemplo client-side, supondo uma entidade de rede válida e o provider native ativo:

```lua
local netId = NetworkGetNetworkIdFromEntity(vehicle)
TriggerServerEvent('pr_bridge:target:setEntityHasOptions', netId)
TriggerServerEvent('pr_bridge:target:toggleEntityDoor', netId, 0)
```

Não confunda envio do evento com confirmação de sucesso. Para integração externa, prefira a API pública de target quando disponível; estes eventos são contratos de transporte do runtime.

## EN-US

This module runs server-side only when `ActiveBridges["target"] == "native"`. Otherwise it returns before registering events or starting the thread.

| ID | Event / signature | Context and return |
|---|---|---|
| NT-S01 | `pr_bridge:target:setEntityHasOptions(netId)` | Client → server; no RPC return. |
| NT-S02 | `pr_bridge:target:toggleEntityDoor(netId, door)` | Client → server; no RPC return. |
| NT-S03 | `pr_bridge:target:toggleEntityDoor(netId, door)` | Server → entity owner client; no expected return. |
| NT-S04 | `pr_bridge:target:removeEntity(removed)` | Server → all clients; no expected return. |

**NT-S01:** `netId` is converted using `tonumber`; it must be positive and resolve to an existing entity. Sets the replicated state bag `prTargetOptions = true` and tracks the entity by network ID. This handler has no explicit distance or ownership check. Invalid inputs are ignored.

**NT-S02:** both arguments pass through `tonumber`. `door` must be between 0 and 7 (no explicit integer check). The entity must exist and the sender's ped must be within 8 units of it. If a positive network owner exists, forwards NT-S03 exclusively to that owner. It does not verify that the entity is a vehicle or acknowledge execution.

**NT-S03:** receives the network ID and door index forwarded by the server. Client behavior depends on the corresponding handler; this file does not perform the physical operation.

**NT-S04:** `removed` is a Lua list of network IDs removed from tracking. Destination -1 denotes all clients.

**NT-S05:** an internal thread checks the tracking table every 10,000 ms. It removes entries whose entity no longer exists or whose state bag is no longer exactly `true`. Emits NT-S04 only when the list is nonempty.

Client-side example, assuming a valid networked entity and active native provider:

```lua
local netId = NetworkGetNetworkIdFromEntity(vehicle)
TriggerServerEvent('pr_bridge:target:setEntityHasOptions', netId)
TriggerServerEvent('pr_bridge:target:toggleEntityDoor', netId, 0)
```

Sending an event is not confirmation of success. For external integrations, prefer the public target API where available; these events are runtime transport contracts.
