# Native target — vehicle defaults and server runtime / opções veiculares e runtime servidor

Version / versão: 1.4.16. Static source review / revisão estática, 2026-12-17.

## Source coverage / cobertura de fontes

- [bridge/targets/native/defaults.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/targets/native/defaults.lua) — blob `3eeb227550e2d02850126f85fd34c74e3883065d`.
- [bridge/targets/native/runtime_server.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/targets/native/runtime_server.lua) — blob `b6171de42d7f1027d42026c0836029f46dd04373`.

## PT-BR

O manifesto carrega runtime_server no servidor e defaults no cliente, após os scripts compartilhados. Ambos exigem ActiveBridges.target == "native". Defaults retorna true mesmo quando desativado; a convar pr_bridge:target:defaults prevalece sobre ox_target:defaults (padrão 1); somente o valor 1 habilita as opções. PRCore.load("bridge.targets.native.api") fornece a API de registro. São seis opções globais de veículo, distância 2.0, quatro portas com bones de porta/assento, capô e porta-malas com offsets vector3(0.5,1.0,0.5) e vector3(0.5,0.0,0.5). Não há dependência direta de ESX/QBCore nesses módulos.

| ID | Assinatura/contexto | Contrato |
|---|---|---|
| NTD01 | validDoor(entity, coords, door, offset), cliente privado | Handle, vetor de posição, índice da porta, booleano de uso de offset. Retorna false para porta inválida, danificada, trava >1 ou jogador em veículo; com offset retorna true após filtros; senão exige bone válido a menos de 0.5 (porta) ou 0.72 (assento). |
| NTD02 | toggleDoor(entity, door), cliente privado | Handle e índice; sem retorno útil. Ignora trava ==2; fecha se ângulo >0, abre caso contrário. |
| NTD03 | selectDoor(data, door), cliente privado | Tabela com entity e índice; sem retorno útil. Se proprietário local, chama NTD02; senão envia ID de rede e porta ao servidor. |
| NTD04 | pr_bridge:target:toggleEntityDoor(netId, door), evento recebido cliente | Converte ID em veículo e chama NTD02 se não nulo/não zero; sem retorno. |
| NTD05–08 | canInteract(entity, _, coords), cliente, portas 0–3 respectivamente | Ignora segundo argumento; retorna NTD01 com offset false e índice capturado. |
| NTD09–12 | onSelect(data), cliente, portas 0–3 respectivamente | Tabela com entity; chama NTD03 com índice capturado; sem retorno. |
| NTD13 | canInteract(entity, _, coords), capô | Retorna NTD01 com porta 4 e offset true. |
| NTD14 | onSelect(data), capô | Chama NTD03 com porta 4; sem retorno. |
| NTD15 | canInteract(entity, _, coords), porta-malas | Retorna NTD01 com porta 5 e offset true. |
| NTD16 | onSelect(data), porta-malas | Chama NTD03 com porta 5; sem retorno. |
| NTS01 | pr_bridge:target:setEntityHasOptions(netId), evento recebido servidor | Converte com tonumber; exige ID positivo e entidade existente; replica state bag prTargetOptions=true e registra entidade em tracked; sem resposta. |
| NTS02 | pr_bridge:target:toggleEntityDoor(netId, door), evento recebido servidor | Converte ambos com tonumber; aceita porta entre 0 e 7, exige entidade existente, ped válido e distância <=8.0; encaminha evento ao proprietário de rede positivo; sem resposta. |
| NTS03 | CreateThread(function()), servidor | A cada 10000 ms remove registros de entidades inexistentes ou sem state prTargetOptions=true e envia lista de IDs removidos a todos os clientes via pr_bridge:target:removeEntity; sem retorno útil. |

Os nomes de opções são pr_bridge:target:door:0 até :3, pr_bridge:target:hood e pr_bridge:target:trunk. São identificadores de opções, não aliases de exports. Nenhum export é declarado diretamente. O servidor não repete todos os filtros de porta do cliente, nem exige índice inteiro explicitamente; não tratar esses eventos como API pública de autorização. O registro de opções também não valida propriedade do solicitante. Estas observações descrevem o código existente, sem modificá-lo.

## EN-US

The manifest loads runtime_server on the server and defaults on the client after shared scripts. Both require ActiveBridges.target == "native". Defaults returns true even when disabled; the pr_bridge:target:defaults convar takes precedence over ox_target:defaults (default 1); only value 1 enables options. PRCore.load("bridge.targets.native.api") supplies the registration API. Six global vehicle options use distance 2.0: four doors with door/seat bones, hood and trunk with vector3(0.5,1.0,0.5) and vector3(0.5,0.0,0.5) offsets. Neither module directly depends on ESX/QBCore.

| ID | Signature/context | Contract |
|---|---|---|
| NTD01 | validDoor(entity, coords, door, offset), private client | Handle, position vector, door index, offset flag. Returns false for invalid or damaged door, lock >1 or player inside a vehicle; with offset returns true after checks; otherwise requires a valid bone closer than 0.5 (door) or 0.72 (seat). |
| NTD02 | toggleDoor(entity, door), private client | Handle and index; no useful return. Ignores lock ==2; shuts if angle >0, otherwise opens. |
| NTD03 | selectDoor(data, door), private client | Table containing entity and index; no useful return. Calls NTD02 for local owner; otherwise sends network ID and door to server. |
| NTD04 | pr_bridge:target:toggleEntityDoor(netId, door), inbound client event | Converts ID to vehicle and calls NTD02 if non-nil/nonzero; no return. |
| NTD05–08 | canInteract(entity, _, coords), client, doors 0–3 respectively | Ignores second argument; returns NTD01 with offset false and captured index. |
| NTD09–12 | onSelect(data), client, doors 0–3 respectively | Table containing entity; calls NTD03 with captured index; no return. |
| NTD13 | canInteract(entity, _, coords), hood | Returns NTD01 with door 4 and offset true. |
| NTD14 | onSelect(data), hood | Calls NTD03 with door 4; no return. |
| NTD15 | canInteract(entity, _, coords), trunk | Returns NTD01 with door 5 and offset true. |
| NTD16 | onSelect(data), trunk | Calls NTD03 with door 5; no return. |
| NTS01 | pr_bridge:target:setEntityHasOptions(netId), inbound server event | Converts with tonumber; requires positive ID and existing entity; replicates state bag prTargetOptions=true and tracks entity; no response. |
| NTS02 | pr_bridge:target:toggleEntityDoor(netId, door), inbound server event | Converts both with tonumber; accepts door between 0 and 7, requires existing entity, valid ped and distance <=8.0; forwards event to positive network owner; no response. |
| NTS03 | CreateThread(function()), server | Every 10000 ms removes missing entities or entries without state prTargetOptions=true and broadcasts removed ID list via pr_bridge:target:removeEntity; no useful return. |

Option names are pr_bridge:target:door:0 through :3, pr_bridge:target:hood and pr_bridge:target:trunk. These are option identifiers, not export aliases. No exports are directly declared. The server does not repeat all client door filters or explicitly require integer indices; do not treat these events as a public authorization API. Option tracking does not validate requester ownership either. These observations describe existing code without changing it.

## Lua — configuração / configuration

```lua
-- Internal client diagnostic / diagnóstico interno no cliente
local enabled = GetConvarInt("pr_bridge:target:defaults",
    GetConvarInt("ox_target:defaults", 1)) == 1
print("Native vehicle defaults:", enabled)
```

Static example, not executed in FiveM / exemplo estático, não executado no FiveM.

Coverage ledger / registro: NTD01–NTD16 and NTS01–NTS03 (19 internal contracts including instantiated callbacks); not automatically counted toward the 1,341 public catalog entries. Site integration and catalog reconciliation pending / integração ao site e reconciliação do catálogo pendentes.
