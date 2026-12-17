# Native target runtime — PR Bridge 1.4.16

## Coverage / Cobertura

| Source | Blob SHA | Scope |
|---|---|---|
| bridge/targets/native/defaults.lua | 3eeb227550e2d02850126f85fd34c74e3883065d | 3 local functions, 1 event handler, 6 option pairs |
| bridge/targets/native/runtime_server.lua | b6171de42d7f1027d42026c0836029f46dd04373 | 2 event handlers, 1 maintenance thread |

Static review, 2026-12-17. IDs below are module-qualified; not yet reconciled with the 1,341-entry catalog. No new exports or aliases are declared by these files. Examples are illustrative, not runtime-tested. / Revisão estática; IDs qualificados por módulo, ainda não reconciliados com o catálogo de 1.341 entradas. Estes arquivos não declaram novos exports ou aliases. Exemplos ilustrativos, não executados.

## PT-BR

Ambos os módulos exigem ActiveBridges.target == "native". O cliente ainda exige convar pr_bridge:target:defaults igual a 1, com fallback ox_target:defaults e padrão 1. Carrega bridge.targets.native.api e registra opções via addGlobalVehicle(options). Não pressupõe ESX ou QBCore.

| ID / assinatura | Parâmetros e retorno | Contrato |
|---|---|---|
| defaults.validDoor(entity, coords, door, offset) | handle, vector3, índice numérico, boolean; boolean | Rejeita porta inválida, bloqueio >1, dano ou jogador dentro de veículo. offset verdadeiro dispensa teste de bones; caso contrário exige bone de porta a menos de 0,5 ou assento a menos de 0,72. |
| defaults.toggleDoor(entity, door) | handle, índice; sem retorno | Ignora bloqueio igual a 2; fecha se ângulo >0, abre caso contrário. |
| defaults.selectDoor(data, door) | tabela com entity, índice; sem retorno útil | Proprietário local alterna diretamente; demais enviam ID de rede ao servidor. |
| defaults.event:pr_bridge:target:toggleEntityDoor(netId, door) | ID de rede, índice; sem retorno | Cliente converte NetToVeh e alterna se handle não nulo/não zero. |
| defaults.option:door[0..3].canInteract(entity, _, coords) | handle, argumento ignorado, vector3; boolean | Chama validDoor com índice capturado e offset falso. |
| defaults.option:door[0..3].onSelect(data) | tabela com entity; sem retorno | Chama selectDoor com índice capturado. |
| defaults.option:hood.canInteract(entity, _, coords) | mesmos parâmetros; boolean | Índice 4, offset verdadeiro. |
| defaults.option:hood.onSelect(data) | tabela com entity; sem retorno | Alterna índice 4. |
| defaults.option:trunk.canInteract(entity, _, coords) | mesmos parâmetros; boolean | Índice 5, offset verdadeiro. |
| defaults.option:trunk.onSelect(data) | tabela com entity; sem retorno | Alterna índice 5. |
| runtime_server.event:pr_bridge:target:setEntityHasOptions(netId) | valor convertível em número positivo; sem retorno | Valida existência da entidade, replica state bag prTargetOptions=true e registra handle por ID. |
| runtime_server.event:pr_bridge:target:toggleEntityDoor(netId, door) | valores convertíveis em número; sem retorno | Índice entre 0 e 7, entidade existente, ped válido e distância até 8 unidades; encaminha ao proprietário de rede positivo. |
| runtime_server.thread() | sem parâmetros/retorno | A cada 10 s remove registros de entidades inexistentes ou sem flag true e transmite pr_bridge:target:removeEntity com array de IDs a todos os clientes. |

As quatro portas usam nomes pr_bridge:target:door:0 até :3; capô e porta-malas usam pr_bridge:target:hood e pr_bridge:target:trunk. Distância configurada 2.0. Offsets do capô (0.5,1.0,0.5) e porta-malas (0.5,0.0,0.5). Os índices 0–3 correspondem a motorista, passageiro, traseira esquerda e direita. Os callbacks locais não são API pública. O servidor não verifica tipo de entidade, integralidade do índice ou estado de bloqueio; não interpretar o encaminhamento como autorização completa.

## EN-US

Both modules require ActiveBridges.target == "native". The client also requires pr_bridge:target:defaults equal to 1, falling back to ox_target:defaults and then 1. It loads bridge.targets.native.api and registers options through addGlobalVehicle(options). Neither module assumes ESX or QBCore.

| ID / signature | Parameters and return | Contract |
|---|---|---|
| defaults.validDoor(entity, coords, door, offset) | handle, vector3, numeric index, boolean; boolean | Rejects invalid or damaged doors, lock status >1, or player inside a vehicle. True offset skips bone checks; otherwise door bone distance must be below 0.5 or seat bone distance below 0.72. |
| defaults.toggleDoor(entity, door) | handle, index; no return | Ignores lock status 2; shuts when angle >0, opens otherwise. |
| defaults.selectDoor(data, door) | table with entity, index; no useful return | Local owner toggles directly; others send network ID to server. |
| defaults.event:pr_bridge:target:toggleEntityDoor(netId, door) | network ID, index; no return | Client converts NetToVeh and toggles if handle is nonnil/nonzero. |
| defaults.option:door[0..3].canInteract(entity, _, coords) | handle, ignored argument, vector3; boolean | Calls validDoor with captured index and false offset. |
| defaults.option:door[0..3].onSelect(data) | table with entity; no return | Calls selectDoor with captured index. |
| defaults.option:hood.canInteract(entity, _, coords) | same parameters; boolean | Index 4, true offset. |
| defaults.option:hood.onSelect(data) | table with entity; no return | Toggles index 4. |
| defaults.option:trunk.canInteract(entity, _, coords) | same parameters; boolean | Index 5, true offset. |
| defaults.option:trunk.onSelect(data) | table with entity; no return | Toggles index 5. |
| runtime_server.event:pr_bridge:target:setEntityHasOptions(netId) | positive numeric-convertible value; no return | Validates entity existence, replicates prTargetOptions=true state bag and tracks handle by ID. |
| runtime_server.event:pr_bridge:target:toggleEntityDoor(netId, door) | numeric-convertible values; no return | Index 0–7, existing entity, valid ped within 8 units; forwards to positive network owner. |
| runtime_server.thread() | no parameters/return | Every 10 s removes missing entities or entries without true flag and broadcasts pr_bridge:target:removeEntity with array of IDs. |

Four door names are pr_bridge:target:door:0 through :3; hood and trunk use pr_bridge:target:hood and pr_bridge:target:trunk. Configured distance is 2.0. Hood offset (0.5,1.0,0.5), trunk offset (0.5,0.0,0.5). Indices 0–3 correspond to driver, passenger, rear left and rear right. Local callbacks are not public API. Server does not check entity type, integer index or lock state; forwarding is not complete authorization.

## Lua — client / cliente

Internal event contract illustration / Ilustração do contrato interno de eventos:

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId(), true)
if vehicle ~= 0 and NetworkGetEntityIsNetworked(vehicle) then
    local netId = VehToNet(vehicle)
    -- Mark an entity that already has target options / marcar entidade com opções
    TriggerServerEvent("pr_bridge:target:setEntityHasOptions", netId)
end
```

Normal door interaction should use the registered target options, preserving their eligibility checks. / A interação normal deve usar as opções registradas, preservando as verificações de elegibilidade.

## Reconciliation / Reconciliação

13 grouped contract rows; expanding the four door callback pairs yields 19 distinct runtime entries (including the maintenance thread). This is not a claim of 19 new catalog signatures. Module documentation is recorded; site integration, global catalog deduplication and runtime validation remain pending. / 13 linhas agrupadas; expandir os quatro pares de callbacks das portas resulta em 19 entradas de runtime (incluindo thread). Não equivale a 19 novas assinaturas no catálogo. Documentação registrada; integração ao site, deduplicação global e validação de runtime pendentes.
