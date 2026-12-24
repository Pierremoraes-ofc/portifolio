# PR Bridge 1.4.16 — Native target defaults / Opções nativas padrão

Source / Fonte: [bridge/targets/native/defaults.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/targets/native/defaults.lua), blob `3eeb227550e2d02850126f85fd34c74e3883065d`. Manifest / manifesto: `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## PT-BR

Módulo cliente carregado após runtime_client.lua. Retorna true sem registrar opções quando ActiveBridges.target não é native ou quando a convar pr_bridge:target:defaults (fallback ox_target:defaults, padrão 1) não vale 1. Depende de PRCore.load("bridge.targets.native.api"), natives FiveM e ActiveBridges. Registra seis opções globais de veículo com distância 2.0 via api.addGlobalVehicle(options). Não declara exports nem aliases públicos próprios.

- TD01 — validDoor(entity, coords, door, offset): handle de veículo, coordenadas vector3, índice de porta numérico, booleano de offset. Retorna booleano. Rejeita porta inválida, danificada, status de trava maior que 1 ou jogador dentro de veículo. Com offset verdadeiro aceita após essas verificações; senão exige proximidade de um osso da porta (0,5) ou assento (0,72), estritamente menor que o limite.
- TD02 — toggleDoor(entity, door): handle e índice; sem retorno explícito. Ignora status de trava 2; fecha se ângulo maior que zero, abre caso contrário.
- TD03 — selectDoor(data, door): tabela com entity e índice. Se proprietário de rede é o jogador local, chama toggleDoor; senão envia evento pr_bridge:target:toggleEntityDoor com VehToNet(entity) e índice. Sem retorno útil.
- TD04 — pr_bridge:target:toggleEntityDoor(netId, door): callback cliente de evento de rede; converte ID de rede em veículo e chama toggleDoor se handle não for zero. Sem retorno explícito. Não é export.
- TD05 — canInteract(entity, _, coords): callback das quatro opções de portas laterais, segundo argumento ignorado; retorna validDoor com índice capturado 0–3 e offset falso.
- TD06 — onSelect(data): callback das quatro portas laterais; encaminha data e índice capturado a selectDoor; sem retorno explícito.
- TD07 — canInteract(entity, _, coords): callback do capô, retorna validDoor com índice 4 e offset verdadeiro.
- TD08 — onSelect(data): callback do capô, chama selectDoor(data, 4), sem retorno explícito.
- TD09 — canInteract(entity, _, coords): callback do porta-malas, retorna validDoor com índice 5 e offset verdadeiro.
- TD10 — onSelect(data): callback do porta-malas, chama selectDoor(data, 5), sem retorno explícito.

Nomes das opções: pr_bridge:target:door:0 até :3 (motorista, passageiro, traseira esquerda e direita), pr_bridge:target:hood e pr_bridge:target:trunk. Capô usa offset vector3(0.5, 1.0, 0.5); porta-malas vector3(0.5, 0.0, 0.5). Os callbacks são internos; não devem ser chamados como API pública.

## EN-US

Client module loaded after runtime_client.lua. Returns true without registering options if ActiveBridges.target is not native or if the pr_bridge:target:defaults convar (fallback ox_target:defaults, default 1) is not 1. Depends on PRCore.load("bridge.targets.native.api"), FiveM natives and ActiveBridges. Registers six global vehicle options with distance 2.0 through api.addGlobalVehicle(options). Declares no public exports or aliases of its own.

- TD01 — validDoor(entity, coords, door, offset): vehicle handle, vector3 coordinates, numeric door index, boolean offset. Returns boolean. Rejects invalid or damaged doors, lock status greater than 1, or a player inside a vehicle. True offset accepts after those checks; otherwise requires proximity to a door bone (0.5) or seat bone (0.72), strictly below the threshold.
- TD02 — toggleDoor(entity, door): handle and index; no explicit return. Ignores lock status 2; shuts if angle is greater than zero, opens otherwise.
- TD03 — selectDoor(data, door): table containing entity and door index. Calls toggleDoor if the local player owns the network entity; otherwise sends pr_bridge:target:toggleEntityDoor with VehToNet(entity) and index. No useful return.
- TD04 — pr_bridge:target:toggleEntityDoor(netId, door): client network event callback; converts network ID to vehicle and calls toggleDoor if handle is nonzero. No explicit return. Not an export.
- TD05 — canInteract(entity, _, coords): callback for four side-door options; second argument ignored; returns validDoor with captured index 0–3 and false offset.
- TD06 — onSelect(data): callback for four side doors; forwards data and captured index to selectDoor; no explicit return.
- TD07 — canInteract(entity, _, coords): hood callback, returns validDoor with index 4 and true offset.
- TD08 — onSelect(data): hood callback, calls selectDoor(data, 4), no explicit return.
- TD09 — canInteract(entity, _, coords): trunk callback, returns validDoor with index 5 and true offset.
- TD10 — onSelect(data): trunk callback, calls selectDoor(data, 5), no explicit return.

Option names: pr_bridge:target:door:0 through :3 (driver, passenger, rear left and rear right), pr_bridge:target:hood and pr_bridge:target:trunk. Hood uses offset vector3(0.5, 1.0, 0.5); trunk uses vector3(0.5, 0.0, 0.5). Callbacks are internal, not consumer-callable public APIs.

## Lua — diagnostic / diagnóstico

Client-side read-only example, static review only / Exemplo cliente somente leitura, revisão estática:

```lua
local enabled = GetConvarInt("pr_bridge:target:defaults",
    GetConvarInt("ox_target:defaults", 1)) == 1
print(enabled)
```

## Persistent coverage / Cobertura persistente

TD01–TD03: private helpers / auxiliares privados; TD04: network callback / callback de rede; TD05–TD10: option callback definitions / definições de callbacks de opções. Ten source definitions, including two loop-generated callbacks instantiated four times each; zero direct public exports. All ten reviewed in both languages. Do not increment the 1,341 public catalog count without reconciliation. / Dez definições de fonte, incluindo dois callbacks de laço instanciados quatro vezes cada; zero exports públicos diretos. Dez revisados nos dois idiomas. Não incrementar o total de 1.341 sem reconciliação.

Static audit only; server event counterpart, public catalog integration, runtime tests and publication not verified here. / Apenas auditoria estática; contraparte servidor, integração ao catálogo público, testes em runtime e publicação não verificados aqui.
