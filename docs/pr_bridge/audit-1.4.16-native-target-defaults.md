# PR Bridge 1.4.16 — Native target defaults / Opções nativas padrão

Source / Fonte: [bridge/targets/native/defaults.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/targets/native/defaults.lua), blob `3eeb227550e2d02850126f85fd34c74e3883065d`. Client script / Script cliente, manifest blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## Persistent coverage / Cobertura persistente

| ID | Signature | Classification / Classificação |
|---|---|---|
| native-defaults:01 | validDoor(entity, coords, door, offset) | private / privada |
| native-defaults:02 | toggleDoor(entity, door) | private / privada |
| native-defaults:03 | selectDoor(data, door) | private / privada |
| native-defaults:04 | pr_bridge:target:toggleEntityDoor(netId, door) | inbound network event / evento de rede recebido |
| native-defaults:05 | canInteract(entity, _, coords) | door callback / callback de porta (4 instances / instâncias) |
| native-defaults:06 | onSelect(data) | door callback / callback de porta (4 instances / instâncias) |
| native-defaults:07 | canInteract(entity, _, coords) | hood callback / callback de capô |
| native-defaults:08 | onSelect(data) | hood callback / callback de capô |
| native-defaults:09 | canInteract(entity, _, coords) | trunk callback / callback de porta-malas |
| native-defaults:10 | onSelect(data) | trunk callback / callback de porta-malas |

Ten declaration records, sixteen instantiated contracts, zero public exports declared in this file. Do not add these automatically to the public 1,341-signature catalog. / Dez registros de declaração, dezesseis contratos instanciados, nenhum export público declarado neste arquivo. Não somar automaticamente ao catálogo público de 1.341 assinaturas.

## PT-BR

Inicialização: retorna true sem registrar opções quando ActiveBridges["target"] não é "native" ou quando a convar inteira pr_bridge:target:defaults (fallback ox_target:defaults, padrão 1) difere de 1. Carrega bridge.targets.native.api por PRCore.load e registra seis opções via api.addGlobalVehicle(options). Não declara aliases de função ou exports próprios.

- 01: entity é handle de veículo; coords é posição vetorial; door é índice inteiro; offset é flag booleana. Retorna false se porta inválida, status de trava >1, porta danificada ou jogador dentro de veículo. Com offset verdadeiro retorna true após esses testes. Caso contrário verifica os bones da porta e do assento, com distância estritamente inferior a 0,5 e 0,72 respectivamente. Retorna boolean.
- 02: entity (handle), door (índice). Não executa ação se status de trava for exatamente 2. Fecha se ângulo >0; abre caso contrário. Sem retorno útil.
- 03: data (tabela com entity), door (índice). Se jogador local é proprietário de rede, chama toggleDoor; caso contrário envia pr_bridge:target:toggleEntityDoor ao servidor com VehToNet(entity) e door. Sem retorno útil ou confirmação.
- 04: netId (ID de rede), door (índice). Converte NetToVeh; se handle não nulo e diferente de zero, chama toggleDoor. Sem retorno. A validação do relay servidor pertence a outro módulo.
- 05–06: callbacks para índices 0–3. canInteract recebe handle, segundo argumento ignorado e coords, retorna validDoor com offset false. onSelect recebe tabela data, chama selectDoor com índice capturado, sem retorno.
- 07–08: mesmos parâmetros e retornos, índice 4, offset true em validDoor.
- 09–10: mesmos parâmetros e retornos, índice 5, offset true em validDoor.

## EN-US

Initialization: returns true without registering options when ActiveBridges["target"] is not "native" or integer convar pr_bridge:target:defaults (fallback ox_target:defaults, default 1) differs from 1. Loads bridge.targets.native.api through PRCore.load and registers six options through api.addGlobalVehicle(options). Declares no function aliases or exports of its own.

- 01: entity is a vehicle handle; coords is a vector position; door is an integer index; offset is a boolean flag. Returns false for an invalid door, lock status >1, damaged door or player inside a vehicle. If offset is true, returns true after these checks. Otherwise checks door and seat bones at distances strictly below 0.5 and 0.72 respectively. Returns boolean.
- 02: entity (handle), door (index). Does nothing if lock status is exactly 2. Closes if angle >0; opens otherwise. No useful return.
- 03: data (table containing entity), door (index). If the local player owns the network entity, calls toggleDoor; otherwise sends pr_bridge:target:toggleEntityDoor to the server with VehToNet(entity) and door. No useful return or acknowledgment.
- 04: netId (network ID), door (index). Converts using NetToVeh; if handle is nonnil and nonzero, calls toggleDoor. No return. Server relay validation belongs to another module.
- 05–06: callbacks for indices 0–3. canInteract receives handle, ignored second argument and coords, returns validDoor with offset false. onSelect receives data table, calls selectDoor with captured index, no return.
- 07–08: same parameters and returns, index 4, offset true in validDoor.
- 09–10: same parameters and returns, index 5, offset true in validDoor.

## Registered options / Opções registradas

All distance values / Todas as distâncias: 2.0.

| Name | Index | Bones or offset | PT-BR / EN-US |
|---|---:|---|---|
| pr_bridge:target:door:0 | 0 | door_dside_f, seat_dside_f | Porta motorista / Driver door |
| pr_bridge:target:door:1 | 1 | door_pside_f, seat_pside_f | Porta passageiro / Passenger door |
| pr_bridge:target:door:2 | 2 | door_dside_r, seat_dside_r | Traseira esquerda / Rear left |
| pr_bridge:target:door:3 | 3 | door_pside_r, seat_pside_r | Traseira direita / Rear right |
| pr_bridge:target:hood | 4 | vector3(0.5,1.0,0.5) | Capô / Hood |
| pr_bridge:target:trunk | 5 | vector3(0.5,0.0,0.5) | Porta-malas / Trunk |

## Lua — configuration / configuração

```lua
-- Client diagnostic only / Apenas diagnóstico cliente
local enabled = GetConvarInt("pr_bridge:target:defaults",
    GetConvarInt("ox_target:defaults", 1)) == 1
print(enabled)
```

Server configuration / Configuração servidor: `setr pr_bridge:target:defaults 0` disables registration at initialization / desativa o registro na inicialização.

Dependencies / Dependências: ActiveBridges, PRCore.load, native target API, FiveM vehicle and network natives. Private helpers are not consumer-callable; no direct framework calls are present. / Helpers privados não são invocáveis por consumidores; não há chamadas diretas a frameworks.

Validation / Validação: static source audit only, no runtime tests, no functional changes. Public catalog integration, server relay audit and publication remain pending. / Auditoria estática, sem testes em runtime ou alterações funcionais. Integração ao catálogo público, auditoria do relay servidor e publicação pendentes.
