# Native target — qtarget compatibility / Compatibilidade qtarget (1.4.16)

Source / Fonte: [bridge/targets/native/compat_qtarget.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/targets/native/compat_qtarget.lua)
Blob SHA: `a27304efd03afa126e06e7d1740f14d8b34258a5`.
Dependency / Dependência: `bridge.targets.native.api`, reviewed alongside this module.
Coverage / Cobertura: 18 individual contracts (17 exports, 1 internal helper); not an additive count against the 1,341 catalog until reconciled. Static review only / revisão estática, sem teste FiveM.

## PT-BR

O manifesto carrega este script no cliente após runtime e defaults nativos. Se ActiveBridges.target não for native, retorna {} antes de carregar a API ou registrar exports. A fachada não depende diretamente de ESX/QBCore/QBX; depende do provider de target selecionado e de PRCore.load. Não implica que um recurso externo qtarget seja fornecido pelo manifesto.

A conversão percorre pares numéricos com valores tabela, sem garantir ordem, e modifica as tabelas originais: onSelect recebe action como fallback; distance recebe a distância externa; name recebe label; groups recebe job; items recebe item ou required_item. Eventos server e command são redirecionados a serverEvent e command; tipos não client desconhecidos também perdem event. Remove action, job, item, required_item e type e marca qtarget=true. Não há cópia profunda.

Box: minZ/maxZ padrão -100/800; useZ usa center.z e height padrão 2; caso contrário usa altura absoluta e centro minZ + metade da altura. size=(width,length,height), heading padrão zero, debug somente true. Poly: pontos recebem Z médio, espessura absoluta. Circle usa esfera, não cilindro. Remoção por labels efetivamente compara option.name; nome explícito prevalece sobre label. Remoção keyed sem nomes elimina a coleção da chave, não apenas opções do chamador. AddTargetEntity converte handles de rede em net IDs via natives; true não comprova existência nem registro.

### QT01 — `convert(input)`

Interno / internal. Tabela com `options` ou lista numérica; outros valores viram tabela vazia. Retorna lista de opções convertidas.

### QT02 — `AddBoxZone(name, center, length, width, options, targetOptions)`

Export. Nome, centro vetorial, comprimento, largura, configuração geométrica opcional e opções de interação. Retorna ID da zona.

### QT03 — `AddPolyZone(name, points, options, targetOptions)`

Export. Nome, lista de pontos XY, configuração opcional e opções de interação. Retorna ID da zona.

### QT04 — `AddCircleZone(name, center, radius, options, targetOptions)`

Export. Nome, centro, raio, configuração opcional e opções de interação. Retorna ID da esfera.

### QT05 — `RemoveZone(id)`

Export. ID ou nome aceito pelo registro de zonas; retorna booleano de remoção, sem aviso de ausência.

### QT06 — `AddTargetBone(bones, options)`

Export. Osso ou lista de ossos e opções; aplica a veículos globais; retorna true.

### QT07 — `AddTargetEntity(entities, options)`

Export. Handle ou lista de handles e opções; separa entidades locais e de rede; retorna true mesmo sem registro efetivo.

### QT08 — `RemoveTargetEntity(entities, labels)`

Export. Handle ou lista e nomes opcionais; separa rede/local; sem retorno explícito.

### QT09 — `AddTargetModel(models, options)`

Export. Modelo por nome/hash ou lista e opções; retorna true.

### QT10 — `RemoveTargetModel(models, optionNames)`

Export / alias. Alias direto de removeModel; modelo ou lista e nomes opcionais; retorna true.

### QT11 — `Ped(options)`

Export. Opções convertidas para addGlobalPed; retorna true.

### QT12 — `RemovePed(optionNames)`

Export / alias. Alias direto de removeGlobalPed; nome ou lista de nomes; sem retorno explícito.

### QT13 — `Vehicle(options)`

Export. Opções convertidas para addGlobalVehicle; retorna true.

### QT14 — `RemoveVehicle(optionNames)`

Export / alias. Alias direto de removeGlobalVehicle; nome ou lista de nomes; sem retorno explícito.

### QT15 — `Object(options)`

Export. Opções convertidas para addGlobalObject; retorna true.

### QT16 — `RemoveObject(optionNames)`

Export / alias. Alias direto de removeGlobalObject; nome ou lista de nomes; sem retorno explícito.

### QT17 — `Player(options)`

Export. Opções convertidas para addGlobalPlayer; retorna true.

### QT18 — `RemovePlayer(optionNames)`

Export / alias. Alias direto de removeGlobalPlayer; nome ou lista de nomes; sem retorno explícito.

## EN-US

The manifest loads this client script after native runtime and defaults. Unless ActiveBridges.target is native, it returns {} before loading the API or registering exports. The facade has no direct ESX/QBCore/QBX dependency; it depends on the selected target provider and PRCore.load. This does not imply the manifest provides an external qtarget resource identity.

Conversion iterates numeric keys with table values, without guaranteed ordering, and mutates original option tables: onSelect falls back to action; distance to outer distance; name to label; groups to job; items to item or required_item. Server and command events map to serverEvent and command; unknown non-client types also lose event. It removes action, job, item, required_item and type and marks qtarget=true. No deep copy is performed.

Box: default minZ/maxZ -100/800; useZ uses center.z and default height 2; otherwise absolute height and minZ plus half height. size=(width,length,height), default heading zero, debug only true. Poly: points receive midpoint Z and absolute thickness. Circle uses a sphere, not a cylinder. Removal by labels actually compares option.name; explicit name takes precedence over label. Keyed removal without names deletes the key's collection, not only caller options. AddTargetEntity converts networked handles into net IDs using natives; true does not prove existence or registration.

### QT01 — `convert(input)`

Interno / internal. Table with `options` or numeric list; other values become an empty table. Returns converted option list.

### QT02 — `AddBoxZone(name, center, length, width, options, targetOptions)`

Export. Name, vector center, length, width, optional geometry settings and interaction options. Returns zone ID.

### QT03 — `AddPolyZone(name, points, options, targetOptions)`

Export. Name, list of XY points, optional settings and interaction options. Returns zone ID.

### QT04 — `AddCircleZone(name, center, radius, options, targetOptions)`

Export. Name, center, radius, optional settings and interaction options. Returns sphere ID.

### QT05 — `RemoveZone(id)`

Export. ID or name accepted by zone registry; returns removal boolean, suppressing missing-zone warning.

### QT06 — `AddTargetBone(bones, options)`

Export. Bone or bone list and options; applies to global vehicles; returns true.

### QT07 — `AddTargetEntity(entities, options)`

Export. Handle or handle list and options; splits local and network entities; returns true even without effective registration.

### QT08 — `RemoveTargetEntity(entities, labels)`

Export. Handle or list and optional names; splits network/local; no explicit return.

### QT09 — `AddTargetModel(models, options)`

Export. Model name/hash or list and options; returns true.

### QT10 — `RemoveTargetModel(models, optionNames)`

Export / alias. Direct alias of removeModel; model or list and optional names; returns true.

### QT11 — `Ped(options)`

Export. Options converted for addGlobalPed; returns true.

### QT12 — `RemovePed(optionNames)`

Export / alias. Direct alias of removeGlobalPed; name or list of names; no explicit return.

### QT13 — `Vehicle(options)`

Export. Options converted for addGlobalVehicle; returns true.

### QT14 — `RemoveVehicle(optionNames)`

Export / alias. Direct alias of removeGlobalVehicle; name or list of names; no explicit return.

### QT15 — `Object(options)`

Export. Options converted for addGlobalObject; returns true.

### QT16 — `RemoveObject(optionNames)`

Export / alias. Direct alias of removeGlobalObject; name or list of names; no explicit return.

### QT17 — `Player(options)`

Export. Options converted for addGlobalPlayer; returns true.

### QT18 — `RemovePlayer(optionNames)`

Export / alias. Direct alias of removeGlobalPlayer; name or list of names; no explicit return.

## Lua — client / cliente

Illustrative, not runtime-tested / Ilustrativo, não executado no FiveM. Requires native target provider / Requer provider native.

```lua
local id = exports.pr_bridge:AddBoxZone(
    'demo_zone', vector3(100.0, 100.0, 30.0), 2.0, 2.0,
    { useZ = true, height = 2.0 },
    { distance = 2.0, options = {
        { name = 'demo_action', label = 'Demo', action = function(entity)
            print(entity)
        end }
    } }
)
-- Remove when no longer needed / Remover quando não for mais necessário:
exports.pr_bridge:RemoveZone(id)
```

## Persistent coverage / Cobertura persistente

All QT01–QT18 reviewed against the blob above; client only. QT02–QT18 are registered by the compatibility export loop; QT01 is private. Direct aliases are QT10, QT12, QT14, QT16, QT18. No new functional code or tested examples changed. Catalog reconciliation and website integration pending / Reconciliação do catálogo e integração ao site pendentes.
