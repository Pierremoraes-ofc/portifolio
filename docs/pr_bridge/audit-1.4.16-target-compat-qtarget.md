# PR Bridge 1.4.16 — qtarget compatibility / Compatibilidade qtarget

Source / Fonte: [bridge/targets/native/compat_qtarget.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/targets/native/compat_qtarget.lua), blob a27304efd03afa126e06e7d1740f14d8b34258a5; manifest 16451bce0e7e07e370cc9c168fc015ce52aa99b4.

Client only; returns an empty table when ActiveBridges.target is not native. Otherwise loads bridge.targets.native.api through PRCore.load, registers every compatibility table key as a Cfx export and returns that table. / Somente cliente; retorna tabela vazia quando ActiveBridges.target não é native. Caso contrário carrega a API nativa via PRCore.load, registra cada chave da tabela de compatibilidade como export Cfx e retorna a tabela.

## Persistent signature ledger / Registro persistente de assinaturas

All QT02–QT18 are client exports with names exactly as shown; QT01 is private. Delegated returns are not normalized. / QT02–QT18 são exports cliente com os nomes exatos abaixo; QT01 é privado. Retornos delegados não são normalizados.

| ID | Signature | PT-BR | EN-US |
|---|---|---|---|
| QT01 | convert(input) | Tabela de opções ou valor arbitrário; retorna lista de opções convertidas. | Options table or arbitrary value; returns converted option list. |
| QT02 | AddBoxZone(name, center, length, width, options, targetOptions) | Nome, centro vetorial, comprimento/largura numéricos, configuração e opções de alvo; retorna resultado de addBoxZone. | Name, vector center, numeric length/width, configuration and target options; returns addBoxZone result. |
| QT03 | AddPolyZone(name, points, options, targetOptions) | Nome, lista de pontos x/y, configuração e opções; retorna resultado de addPolyZone. | Name, x/y point list, configuration and options; returns addPolyZone result. |
| QT04 | AddCircleZone(name, center, radius, options, targetOptions) | Nome, centro, raio numérico, configuração opcional e opções; delega a addSphereZone e retorna seu resultado. | Name, center, numeric radius, optional configuration and options; delegates to addSphereZone and returns its result. |
| QT05 | RemoveZone(id) | Identificador da zona; retorna removeZone(id, true). | Zone identifier; returns removeZone(id, true). |
| QT06 | AddTargetBone(bones, options) | Osso único ou tabela de ossos, opções; atribui bones a cada opção e retorna addGlobalVehicle. | Single bone or bone table, options; assigns bones to each option and returns addGlobalVehicle result. |
| QT07 | AddTargetEntity(entities, options) | Handle único ou lista, opções; separa entidades locais e de rede, retorna true se concluir. | Single handle or list, options; separates local and network entities, returns true on completion. |
| QT08 | RemoveTargetEntity(entities, labels) | Handle único ou lista, nomes das opções; separa entidades locais e de rede, sem retorno explícito. | Single handle or list, option names; separates local and network entities, no explicit return. |
| QT09 | AddTargetModel(models, options) | Modelo(s), opções; retorna addModel com opções convertidas. | Model(s), options; returns addModel with converted options. |
| QT10 | RemoveTargetModel | Alias direto de api.removeModel; parâmetros e retorno do contrato nativo. | Direct alias of api.removeModel; parameters and return follow native contract. |
| QT11 | Ped(options) | Opções; retorna addGlobalPed com conversão. | Options; returns addGlobalPed with conversion. |
| QT12 | RemovePed | Alias direto de api.removeGlobalPed. | Direct alias of api.removeGlobalPed. |
| QT13 | Vehicle(options) | Opções; retorna addGlobalVehicle com conversão. | Options; returns addGlobalVehicle with conversion. |
| QT14 | RemoveVehicle | Alias direto de api.removeGlobalVehicle. | Direct alias of api.removeGlobalVehicle. |
| QT15 | Object(options) | Opções; retorna addGlobalObject com conversão. | Options; returns addGlobalObject with conversion. |
| QT16 | RemoveObject | Alias direto de api.removeGlobalObject. | Direct alias of api.removeGlobalObject. |
| QT17 | Player(options) | Opções; retorna addGlobalPlayer com conversão. | Options; returns addGlobalPlayer with conversion. |
| QT18 | RemovePlayer | Alias direto de api.removeGlobalPlayer. | Direct alias of api.removeGlobalPlayer. |

## Conversion / Conversão

PT-BR: convert aceita input.options ou input como origem; coleta somente valores tabela com chaves numéricas via pairs, sem garantia de ordem. Muta as tabelas originais: onSelect recebe fallback action, distance recebe fallback input.distance, name recebe label, groups recebe job, items recebe item ou required_item. Eventos com type server ou command são redirecionados a serverEvent ou command; qualquer type verdadeiro diferente de client remove event. Remove action, job, item, required_item e type; marca qtarget=true. Não clona opções.

EN-US: convert uses input.options or input as source; collects only table values with numeric keys via pairs, with no ordering guarantee. Mutates original tables: onSelect falls back to action, distance to input.distance, name to label, groups to job, items to item or required_item. Events with server or command type are redirected to serverEvent or command; any truthy non-client type removes event. Clears action, job, item, required_item and type; sets qtarget=true. Does not clone options.

PT-BR: Box usa minZ=-100 e maxZ=800 por padrão; com useZ verdadeiro usa center.z e height (padrão 2), senão altura absoluta e centro minZ+height/2. Tamanho na ordem width,length,height; heading padrão zero. Poly usa média de minZ/maxZ para todos os pontos e espessura absoluta. Circle usa esfera. debugPoly deve ser exatamente true. AddTargetEntity converte handles de rede em IDs e mantém handles locais; RemoveTargetEntity aplica a mesma separação.

EN-US: Box defaults minZ=-100 and maxZ=800; truthy useZ selects center.z and height (default 2), otherwise absolute height and center minZ+height/2. Size order width,length,height; heading defaults to zero. Poly uses midpoint of minZ/maxZ for every point and absolute thickness. Circle uses sphere. debugPoly must be exactly true. AddTargetEntity converts network handles to IDs and retains local handles; RemoveTargetEntity applies the same split.

## Lua example / Exemplo Lua

Client, native target selected, using the actual resource export name / Cliente, alvo nativo selecionado, usando nome real do recurso:

```lua
local zone = exports.pr_bridge:AddCircleZone('example', vector3(0, 0, 0), 2.0,
    { debugPoly = false }, { options = {
        { label = 'Example', action = function(entity) print(entity) end }
    }, distance = 2.0 })
-- Remove using the returned zone identifier / Remova usando o identificador retornado.
exports.pr_bridge:RemoveZone(zone)
```

Static example, not runtime tested; callback argument semantics and delegated return types require reconciliation with native API. / Exemplo estático, sem teste em runtime; semântica dos argumentos do callback e tipos dos retornos delegados exigem reconciliação com a API nativa.

## Coverage / Cobertura

18 records: one private helper and 17 named exports, five of which are direct native aliases. Do not add 18 to the 1,341 catalog total without matching existing records. No framework-specific calls in this module; portability depends on native provider selection. No functional changes. Public catalog integration and deployment pending.

18 registros: um auxiliar privado e 17 exports nomeados, cinco dos quais são aliases nativos diretos. Não somar 18 ao total de 1.341 sem reconciliar registros existentes. Sem chamadas específicas de framework neste módulo; portabilidade depende da seleção do provider nativo. Sem alterações funcionais. Integração ao catálogo público e publicação pendentes.
