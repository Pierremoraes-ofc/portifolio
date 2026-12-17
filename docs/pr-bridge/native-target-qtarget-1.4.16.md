# Native target — qtarget compatibility / compatibilidade qtarget

Version 1.4.16 — 2026-12-17. Source: [compat_qtarget.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/targets/native/compat_qtarget.lua), blob `a27304efd03afa126e06e7d1740f14d8b34258a5`. Delegation checked against [api.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/targets/native/api.lua) and fxmanifest.lua (blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`).

## PT-BR

Carregado no cliente após runtime e defaults. Se ActiveBridges.target não for native, retorna tabela vazia sem registrar exports. Caso contrário carrega PRCore.load("bridge.targets.native.api"), registra os 17 nomes da tabela compatibility como exports e retorna a tabela. Não declara identidade provide qtarget no manifesto; o exemplo usa pr_bridge. Não depende diretamente de ESX/QBCore; a fachada não muda os contratos existentes.

| ID | Assinatura (cliente; export salvo indicação) | Parâmetros e retorno |
|---|---|---|
| QT01 | `convert(input)` | privado; tabela ou valor arbitrário; retorna lista de opções, alterando as tabelas originais. |
| QT02 | `AddBoxZone(name, center, length, width, options, targetOptions)` | Nome, vetor, dimensões numéricas e tabelas; retorna ID da zona box. Size = width,length,height; heading padrão 0. |
| QT03 | `AddPolyZone(name, points, options, targetOptions)` | Nome, lista de pontos XY e tabelas; retorna ID da zona poly; Z médio e espessura absoluta. |
| QT04 | `AddCircleZone(name, center, radius, options, targetOptions)` | Nome, vetor, raio numérico e tabelas; retorna ID da zona sphere, não cilindro. |
| QT05 | `RemoveZone(id)` | ID ou nome; retorna booleano; suprime aviso de zona inexistente. |
| QT06 | `AddTargetBone(bones, options)` | Bone único ou lista, tabela de opções; atribui bones a cada opção e registra globalmente em veículos; retorna true. |
| QT07 | `AddTargetEntity(entities, options)` | Handle ou lista de handles e tabela; separa entidades de rede (converte em net IDs) e locais; retorna true. |
| QT08 | `RemoveTargetEntity(entities, labels)` | Handle ou lista, nome ou lista de nomes; mesma separação; sem retorno explícito. |
| QT09 | `AddTargetModel(models, options)` | Modelo/hash ou lista e tabela; delega addModel; retorna true. |
| QT10 | `RemoveTargetModel(models, optionNames)` | Alias direto removeModel; modelo/hash ou lista, nomes opcionais; retorna true. |
| QT11 | `Ped(options)` | Tabela de opções; converte e registra opções globais de Ped; retorna true. |
| QT12 | `RemovePed(optionNames)` | Alias direto removeGlobalPed; nome ou lista; sem retorno útil. |
| QT13 | `Vehicle(options)` | Tabela de opções; converte e registra opções globais de Vehicle; retorna true. |
| QT14 | `RemoveVehicle(optionNames)` | Alias direto removeGlobalVehicle; nome ou lista; sem retorno útil. |
| QT15 | `Object(options)` | Tabela de opções; converte e registra opções globais de Object; retorna true. |
| QT16 | `RemoveObject(optionNames)` | Alias direto removeGlobalObject; nome ou lista; sem retorno útil. |
| QT17 | `Player(options)` | Tabela de opções; converte e registra opções globais de Player; retorna true. |
| QT18 | `RemovePlayer(optionNames)` | Alias direto removeGlobalPlayer; nome ou lista; sem retorno útil. |

Conversão: usa input.options ou input, coleta apenas entradas numéricas cujo valor é tabela via pairs (ordem não garantida). onSelect prevalece sobre action; distance individual sobre distance externa; name sobre label; groups sobre job; items sobre item e required_item. Se event e type existem e type não é client, move event para serverEvent ou command quando aplicável e limpa event inclusive para tipo desconhecido. Remove action, job, item, required_item e type; define qtarget=true. Não copia opções. Box: minZ/maxZ padrão -100/800; useZ usa center.z e height padrão 2; caso contrário usa altura absoluta e Z=minZ+height/2. Poly usa média dos limites. debugPoly só habilita debug quando true. Remoções keyed sem nomes eliminam a coleção da chave; com nomes filtram pelo recurso proprietário. Registro pode substituir opção de mesmo nome do mesmo recurso. Opções inválidas podem causar erro na API nativa.

## EN-US

Loaded client-side after runtime and defaults. If ActiveBridges.target is not native, returns an empty table without registering exports. Otherwise loads PRCore.load("bridge.targets.native.api"), registers the 17 compatibility table names as exports and returns that table. The manifest does not declare a qtarget provide identity; the example uses pr_bridge. No direct ESX/QBCore dependency; the facade does not change existing contracts.

| ID | Signature (client; export unless noted) | Parameters and return |
|---|---|---|
| QT01 | `convert(input)` | private; table or arbitrary value; returns an option list, mutating original option tables. |
| QT02 | `AddBoxZone(name, center, length, width, options, targetOptions)` | Name, vector, numeric dimensions and tables; returns box zone ID. Size = width,length,height; heading defaults to 0. |
| QT03 | `AddPolyZone(name, points, options, targetOptions)` | Name, XY point list and tables; returns poly zone ID; midpoint Z and absolute thickness. |
| QT04 | `AddCircleZone(name, center, radius, options, targetOptions)` | Name, vector, numeric radius and tables; returns sphere zone ID, not a cylinder. |
| QT05 | `RemoveZone(id)` | ID or name; returns boolean; suppresses missing-zone warning. |
| QT06 | `AddTargetBone(bones, options)` | Single bone or list, option table; assigns bones to every option and registers globally for vehicles; returns true. |
| QT07 | `AddTargetEntity(entities, options)` | Handle or handle list and table; splits networked entities (converts to net IDs) and local entities; returns true. |
| QT08 | `RemoveTargetEntity(entities, labels)` | Handle or list, name or name list; same split; no explicit return. |
| QT09 | `AddTargetModel(models, options)` | Model/hash or list and table; delegates addModel; returns true. |
| QT10 | `RemoveTargetModel(models, optionNames)` | Direct removeModel alias; model/hash or list, optional names; returns true. |
| QT11 | `Ped(options)` | Option table; converts and registers global Ped options; returns true. |
| QT12 | `RemovePed(optionNames)` | Direct removeGlobalPed alias; name or list; no useful return. |
| QT13 | `Vehicle(options)` | Option table; converts and registers global Vehicle options; returns true. |
| QT14 | `RemoveVehicle(optionNames)` | Direct removeGlobalVehicle alias; name or list; no useful return. |
| QT15 | `Object(options)` | Option table; converts and registers global Object options; returns true. |
| QT16 | `RemoveObject(optionNames)` | Direct removeGlobalObject alias; name or list; no useful return. |
| QT17 | `Player(options)` | Option table; converts and registers global Player options; returns true. |
| QT18 | `RemovePlayer(optionNames)` | Direct removeGlobalPlayer alias; name or list; no useful return. |

Conversion uses input.options or input, collecting only numeric-keyed table values via pairs (order not guaranteed). onSelect takes precedence over action; individual distance over outer distance; name over label; groups over job; items over item and required_item. If event and type exist and type is not client, moves event to serverEvent or command when applicable and clears event even for unknown types. Removes action, job, item, required_item and type; sets qtarget=true. Options are not copied. Box: minZ/maxZ default to -100/800; useZ uses center.z and height default 2; otherwise absolute height and Z=minZ+height/2. Poly uses midpoint of bounds. debugPoly enables debug only when true. Keyed removals without names delete the key collection; named removals filter by owning resource. Registration may replace an option with the same name from the same resource. Invalid options may raise native API errors.

## Lua — client / cliente

Illustrative, statically reviewed; not executed / ilustrativo, revisão estática; não executado.

```lua
local id = exports.pr_bridge:AddCircleZone('example_zone', vector3(0.0, 0.0, 72.0), 1.5, {}, {
    distance = 2.0,
    options = {{ label = 'Example', action = function() print('Example') end }}
})
-- When no longer needed / quando não for mais necessário:
exports.pr_bridge:RemoveZone(id)
```

Coverage / cobertura: QT01–QT18, 1 private helper + 17 exports. Public catalogue reconciliation pending; aliases are not automatically counted as new signatures. Site integration, runtime testing and publication pending. / Reconciliação do catálogo público pendente; aliases não são automaticamente contados como novas assinaturas. Integração ao site, teste em runtime e publicação pendentes.
