# Target — external adapters (1.4.16)
Source: [bridge/targets](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/targets). This audit covers eight files in default, core_focus, ox, qb; nine native files are separate.

## Method matrix
| Method | Core Focus | Ox | QB |
| --- | --- | --- | --- |
| GetResourceName() | core_focus | absent | absent |
| disableTargeting(state) | false | no return | no return |
| addGlobalOption(options), removeGlobalOption(names) | absent | native returns | warning only, no return |
| addGlobalObject/Ped/Player/Vehicle(options) | native returns | native returns | no return |
| removeGlobalObject/Ped/Player/Vehicle(names) | native returns | native returns | no return |
| addModel(models,options), removeModel(models,names) | native returns | native returns | no return |
| addEntity(netIds,options), removeEntity(netIds,names) | native returns | native returns | no return |
| addLocalEntity(entities,options), removeLocalEntity(entities,names) | native returns | native returns | no return |
| addSphereZone(parameters), addBoxZone(parameters), addPolyZone(parameters) | numeric index | native returns | numeric index |
| removeZone(id) | native returns or false | native returns | no return |

Default client/server empty tables. External clients guarded by ActiveBridges.target matching core_focus/ox/qb. Core Focus server empty unguarded; Ox/QB server guarded and log success then empty. No per-call availability checks or protected exports.

## Ox
All methods directly forward same-name exports and all native returns except disableTargeting which discards return. No option conversion.

## Core Focus
Shallow copies each array option; num defaults index, job defaults groups; serverEvent maps type server and event, otherwise event maps type client. onSelect without action wrapped with {entity=entity.entity or raw entity} (table without entity yields raw table). Distance max of numeric convertible option distances and 1.5. AddGlobalObject/Ped/Player/Vehicle receive {options,distance}; remove methods matching capitalized exports. Models use Add/RemoveTargetModel; local entities Add/RemoveTargetEntity. Network IDs number or array converted to currently existing handles, unresolved skipped; no waiting.
Sphere -> AddCircleZone(name,coords,radius,{name,debugPoly=debug==true},payload). Box -> AddBoxZone(name,coords,size.x,size.y,{name,heading=rotation or 0,debugPoly,minZ=z-size.z/2,maxZ=z+size.z/2},payload). Poly converts points to vector2, min/max Z from points plus/minus half thickness default4; empty points use zero. Generated names pr_sphere/box/poly_<index>. Zone registration ignores native result and appends name, returns index. removeZone accepts numeric index or name, false if unresolved or missing RemoveZone; does not clear index.

## QB
disableTargeting(state) calls AllowTargeting(not state). Global options only warning. Global/model/entity additions use max option.distance (required numeric comparable) and tweakOptions mutating caller tables: num=index,item=items,event cleared. onSelect wrapped action receives {entity,coords,distance}; export/event/serverEvent/command branches TODO, not dispatched by wrapper. canInteract wrapper enforces distance and calls original(entity,distance,GetEntityCoords(cache.ped),name); repeated wrapping may recurse via _canInteract. Without callback checks distance only. No explicit groups mapping. Network ID resolution uses fivem.net.getEntity(netId,1000) if available else native validation; scalar returns handle/nil, array may contain holes. Local handles forwarded directly.
Sphere -> AddCircleZone; merges prior spheres within distance <1 by appending options, renumbering, midpoint coords, removing prior zone and shifting zonesCreated array. Mutates input, distance computed before merge; old IDs can shift, old options not retweaked. Box -> AddBoxZone with rotation/debug, z +/- (size.z or 2)/2. Poly -> AddPolyZone vector2 points, minZ lowest point, maxZ=minZ+(thickness or4); requires nonempty points. All zone adds return local index regardless of native return. removeZone numeric index only, no return, does not clear tracking or spheres. AddComboZone/AddTargetBone/AddEntityZone not bridged.

## PT-BR
Oito arquivos auditados. Ox encaminha retornos nativos; QB descarta retornos salvo IDs locais de zonas; Core Focus converte opções e encaminha retornos, com IDs locais de zonas. QB modifica opções originais, não implementa dispatch de eventos/export/command no wrapper e pode deslocar IDs ao mesclar esferas. Core Focus não implementa disableTargeting nem opções globais genéricas. Default vazio. Contratos externos e testes FiveM não validados. Nenhuma alteração funcional. Native será auditado separadamente.
