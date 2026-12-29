# PR Bridge 1.4.16 — Native target defaults and server runtime / Opções padrão e runtime servidor

Sources / Fontes:
- [defaults.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/targets/native/defaults.lua) — blob 3eeb227550e2d02850126f85fd34c74e3883065d
- [runtime_server.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/targets/native/runtime_server.lua) — blob b6171de42d7f1027d42026c0836029f46dd04373
- fxmanifest.lua — blob 16451bce0e7e07e370cc9c168fc015ce52aa99b4

## Coverage / Cobertura

| ID | Signature | Context | Classification |
|---|---|---|---|
| NTD01 | validDoor(entity, coords, door, offset) | Client | Private |
| NTD02 | toggleDoor(entity, door) | Client | Private |
| NTD03 | selectDoor(data, door) | Client | Private |
| NTD04 | pr_bridge:target:toggleEntityDoor(netId, door) | Client | Network event |
| NTD05 | canInteract(entity, _, coords) | Client | Option callback, six instances |
| NTD06 | onSelect(data) | Client | Option callback, six instances |
| NTS01 | pr_bridge:target:setEntityHasOptions(netId) | Server | Network event |
| NTS02 | pr_bridge:target:toggleEntityDoor(netId, door) | Server | Network event |
| NTS03 | cleanup thread() | Server | Internal worker |

Nine distinct audit records; no public exports or aliases declared in these two files. Do not add nine to the public callable count. / Nove registros distintos; nenhum export ou alias público declarado nestes dois arquivos. Não somar nove ao total de funções públicas.

## PT-BR

Ambos os scripts exigem ActiveBridges.target == "native". O cliente também exige convar pr_bridge:target:defaults igual a 1, com fallback ox_target:defaults e padrão 1. Carrega bridge.targets.native.api via PRCore.load e registra seis opções globais de veículo com distância 2.0: quatro portas, capô e porta-malas. O módulo retorna true inclusive quando desabilitado pelos guards.

- NTD01: entity (handle), coords (vetor), door (índice), offset (boolean). Retorna boolean. Rejeita porta inválida, danificada, veículo com status de trava > 1 ou jogador dentro de veículo. Com offset verdadeiro aceita após essas verificações; senão exige proximidade do osso da porta (<0,5) ou assento (<0,72).
- NTD02: entity (handle), door (índice). Sem retorno explícito; ignora status de trava 2, fecha se ângulo > 0, abre caso contrário.
- NTD03: data (table com entity), door (índice). Sem retorno útil; proprietário local executa NTD02, caso contrário envia ID de rede ao servidor.
- NTD04: netId (ID de rede), door (índice). Converte via NetToVeh; chama NTD02 se handle não nulo/não zero. Sem retorno.
- NTD05: entity (handle), segundo argumento ignorado, coords (vetor). Retorna resultado de NTD01 com índice capturado 0–3 e offset false ou índice 4/5 e offset true.
- NTD06: data (table com entity). Chama NTD03 com índice capturado; sem retorno.
- NTS01: netId convertido com tonumber, exige positivo e entidade existente. Define state bag prTargetOptions=true replicado e registra entidade por ID. Sem retorno.
- NTS02: netId e door convertidos com tonumber; aceita door entre 0 e 7, exige entidade existente, ped do emissor não zero e distância <= 8.0. Encaminha evento somente ao proprietário de rede positivo. Sem retorno; não confirma execução nem valida integralidade do índice.
- NTS03: sem parâmetros ou retorno público; a cada 10000 ms remove IDs de entidades inexistentes ou cujo state bag não seja true e transmite lista removida pelo evento pr_bridge:target:removeEntity para todos os clientes quando não vazia.

## EN-US

Both scripts require ActiveBridges.target == "native". The client additionally requires convar pr_bridge:target:defaults equal to 1, falling back to ox_target:defaults and default 1. Loads bridge.targets.native.api through PRCore.load and registers six global vehicle options with distance 2.0: four doors, hood and trunk. The module returns true even when disabled by its guards.

- NTD01: entity (handle), coords (vector), door (index), offset (boolean). Returns boolean. Rejects invalid or damaged doors, lock status > 1, or player inside a vehicle. True offset accepts after those checks; otherwise requires proximity to door bone (<0.5) or seat bone (<0.72).
- NTD02: entity (handle), door (index). No explicit return; ignores lock status 2, shuts if angle > 0, opens otherwise.
- NTD03: data (table containing entity), door (index). No useful return; local owner executes NTD02, otherwise sends network ID to server.
- NTD04: netId (network ID), door (index). Converts through NetToVeh; invokes NTD02 for non-nil/nonzero handle. No return.
- NTD05: entity (handle), ignored second argument, coords (vector). Returns NTD01 result with captured index 0–3 and false offset or index 4/5 and true offset.
- NTD06: data (table containing entity). Invokes NTD03 with captured index; no return.
- NTS01: netId converted using tonumber, requires positive value and existing entity. Sets replicated prTargetOptions=true state bag and tracks entity by ID. No return.
- NTS02: netId and door converted using tonumber; accepts door between 0 and 7, requires existing entity, nonzero sender ped and distance <= 8.0. Forwards event only to positive network owner. No return; does not acknowledge execution or enforce integer index.
- NTS03: no parameters or public return; every 10000 ms removes IDs for missing entities or state bag not true and broadcasts nonempty removed list through pr_bridge:target:removeEntity to all clients.

## Lua illustration / Ilustração Lua

Internal callback shape, not a consumer API or replacement for existing tested examples. / Formato de callback interno, não é API de consumidor nem substitui exemplos testados.

```lua
-- Inside defaults.lua only / Somente dentro de defaults.lua
local function exampleCanInteract(entity, _, coords)
    return validDoor(entity, coords, 0, false)
end
local function exampleOnSelect(data)
    selectDoor(data, 0)
end
```

Static source review; runtime tests, public catalog reconciliation and site integration pending. / Revisão estática; testes em runtime, reconciliação do catálogo público e integração ao site pendentes.
