# Native target defaults and server runtime — 1.4.16

Source blobs: `bridge/targets/native/defaults.lua` (3eeb227550e2d02850126f85fd34c74e3883065d), `bridge/targets/native/runtime_server.lua` (b6171de42d7f1027d42026c0836029f46dd04373), `fxmanifest.lua` (16451bce0e7e07e370cc9c168fc015ce52aa99b4).

## PT-BR

O manifesto carrega defaults no cliente após runtime_client e runtime_server no servidor. Ambos exigem ActiveBridges["target"] == "native". Defaults também exige convar pr_bridge:target:defaults igual a 1, com fallback ox_target:defaults e padrão 1. Registra seis opções globais de veículo via api.addGlobalVehicle: quatro portas (0–3), capô (4), porta-malas (5), todas com distância 2.0. Não declara exports próprios.

| ID | Assinatura / contexto | Contrato |
|---|---|---|
| NT-D01 | validDoor(entity, coords, door, offset), cliente privado | Handle, coordenadas, índice e booleano. Retorna booleano; rejeita porta inválida, trancada ou danificada e jogador dentro de veículo. Offset verdadeiro ignora teste de ossos; demais exigem proximidade de 0.5 ou 0.72. |
| NT-D02 | toggleDoor(entity, door), cliente privado | Handle e índice; sem retorno útil. Ignora status de trava 2; alterna abertura conforme ângulo. |
| NT-D03 | selectDoor(data, door), cliente privado | Tabela com entity e índice; sem retorno útil. Executa localmente se proprietário da rede, senão encaminha evento ao servidor. |
| NT-D04 | pr_bridge:target:toggleEntityDoor(netId, door), evento cliente | Converte ID de rede em veículo; chama toggleDoor se handle não nulo e diferente de zero; sem retorno. |
| NT-D05 | canInteract(entity, _, coords), callback cliente | Retorna validDoor com índice capturado; segundo argumento ignorado. Portas usam offset falso, capô e porta-malas verdadeiro. |
| NT-D06 | onSelect(data), callback cliente | Encaminha data e índice capturado a selectDoor; sem retorno. |
| NT-S01 | pr_bridge:target:setEntityHasOptions(netId), evento servidor | Converte ID numérico positivo, valida existência, replica state bag prTargetOptions=true e registra entidade; sem retorno. |
| NT-S02 | pr_bridge:target:toggleEntityDoor(netId, door), evento servidor | Converte argumentos em números, exige índice entre 0 e 7, entidade existente e ped do remetente a até 8 unidades; encaminha ao proprietário positivo; sem retorno. |
| NT-S03 | thread de limpeza(), servidor privado | A cada 10000 ms remove entradas inexistentes ou sem prTargetOptions=true e transmite pr_bridge:target:removeEntity com lista de IDs removidos; sem retorno. |

Exemplo Lua ilustrativo de configuração server.cfg (não é chamada de função privada): `setr pr_bridge:target:defaults 1`. Exemplo Lua de leitura cliente de estado replicado: `local hasOptions = Entity(vehicle).state.prTargetOptions == true` (vehicle deve ser handle válido). Não há aliases de função declarados neste lote; ox_target:defaults é fallback de configuração, não alias de API. Eventos internos não são recomendações de integração pública.

## EN-US

The manifest loads defaults on the client after runtime_client and runtime_server on the server. Both require ActiveBridges["target"] == "native". Defaults additionally requires pr_bridge:target:defaults to equal 1, falling back to ox_target:defaults and then 1. It registers six global vehicle options through api.addGlobalVehicle: four doors (0–3), hood (4), trunk (5), all with distance 2.0. Neither file declares its own exports.

| ID | Signature / context | Contract |
|---|---|---|
| NT-D01 | validDoor(entity, coords, door, offset), private client | Handle, coordinates, index and boolean. Returns boolean; rejects invalid, locked or damaged doors and players inside vehicles. True offset bypasses bone test; otherwise requires proximity of 0.5 or 0.72. |
| NT-D02 | toggleDoor(entity, door), private client | Handle and index; no useful return. Ignores lock status 2; toggles according to door angle. |
| NT-D03 | selectDoor(data, door), private client | Table containing entity and index; no useful return. Executes locally for network owner, otherwise forwards server event. |
| NT-D04 | pr_bridge:target:toggleEntityDoor(netId, door), client event | Converts network ID to vehicle; calls toggleDoor for a non-nil, nonzero handle; no return. |
| NT-D05 | canInteract(entity, _, coords), client callback | Returns validDoor with captured index; ignores second argument. Doors use false offset, hood and trunk true. |
| NT-D06 | onSelect(data), client callback | Forwards data and captured index to selectDoor; no return. |
| NT-S01 | pr_bridge:target:setEntityHasOptions(netId), server event | Converts positive numeric ID, checks existence, replicates prTargetOptions=true state bag and tracks entity; no return. |
| NT-S02 | pr_bridge:target:toggleEntityDoor(netId, door), server event | Converts arguments to numbers, requires index 0–7, existing entity and sender ped within 8 units; forwards to positive owner; no return. |
| NT-S03 | cleanup thread(), private server | Every 10000 ms removes missing entities or entries without prTargetOptions=true and broadcasts pr_bridge:target:removeEntity with removed IDs; no return. |

Illustrative server.cfg setting (not a private Lua call): `setr pr_bridge:target:defaults 1`. Client Lua example reading replicated state: `local hasOptions = Entity(vehicle).state.prTargetOptions == true` (vehicle must be a valid handle). No function aliases are declared here; ox_target:defaults is a configuration fallback, not an API alias. Internal events are not recommended public integration entrypoints.

## Coverage / Cobertura

Nine individually identified contract groups, including private functions, callbacks, events and thread. Repeated option closures are grouped by signature, not counted as distinct public APIs. Static source review only; examples not runtime-tested. Public catalog reconciliation (1341 target), receiver-side runtime_client review, website integration, images, build and deployment remain pending. No functional changes.
