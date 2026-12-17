# Native qtarget compatibility — PR Bridge 1.4.16

Source / Fonte: [bridge/targets/native/compat_qtarget.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/targets/native/compat_qtarget.lua), blob a27304efd03afa126e06e7d1740f14d8b34258a5. Reviewed / Revisado: 2026-12-17.

## PT-BR

Carregado no cliente pelo manifesto. Só registra exports quando ActiveBridges.target é native; caso contrário retorna tabela vazia. Usa PRCore.load("bridge.targets.native.api"). Não pressupõe que exista um recurso chamado qtarget: os exports são registrados pelo próprio pr_bridge. A conversão aceita tabela direta ou options, coleta somente entradas numéricas que sejam tabelas e modifica as opções originais. Prioriza onSelect sobre action, distance individual sobre global, name sobre label, groups sobre job e items sobre item/required_item. Eventos server e command são redirecionados; outros tipos não client perdem event. Remove action, job, item, required_item e type; marca qtarget=true. A ordem de pairs não é garantida. Os retornos delegados abaixo não são convertidos pelo wrapper.

## EN-US

Loaded on the client by the manifest. Registers exports only when ActiveBridges.target is native; otherwise returns an empty table. Uses PRCore.load("bridge.targets.native.api"). Does not assume a resource named qtarget exists: exports are registered by pr_bridge itself. Conversion accepts a direct table or options, collects only numeric table entries and mutates the original option tables. Prefers onSelect over action, individual distance over global distance, name over label, groups over job and items over item/required_item. Server and command events are redirected; other non-client types lose event. Removes action, job, item, required_item and type; sets qtarget=true. pairs ordering is not guaranteed. Delegated returns below are not converted by the wrapper.

## Signature coverage / Cobertura de assinaturas

All entries are client-only. Stable IDs are the source path followed by colon and the name in the first column. All except convert are named exports and members of the returned compatibility table; no additional aliases are declared here. / Todas as entradas são client-only. IDs estáveis: caminho da fonte seguido de dois-pontos e nome da primeira coluna. Exceto convert, todas são exports nomeados e membros da tabela retornada; nenhum alias adicional é declarado aqui.

| Name and parameters / Nome e parâmetros | Return / Retorno | Contract PT-BR | Contract EN-US |
|---|---|---|---|
| convert(input: table or nil) | table | Helper privado; normaliza opções conforme acima. | Private helper; normalizes options as above. |
| AddBoxZone(name, center: vector3, length: number, width: number, options: table?, targetOptions: table?) | api.addBoxZone result | minZ/maxZ padrão -100/800; useZ usa centro e height padrão 2; senão ponto médio e altura absoluta; tamanho width,length,height; heading padrão 0; debugPoly booleano. | minZ/maxZ default -100/800; useZ uses center and height default 2; otherwise midpoint and absolute height; size width,length,height; heading defaults to 0; boolean debugPoly. |
| AddPolyZone(name, points: array, options: table?, targetOptions: table?) | api.addPolyZone result | Converte pontos XY em vector3 na média de minZ/maxZ (-100/800); espessura absoluta. | Converts XY points to vector3 at minZ/maxZ midpoint (-100/800); absolute thickness. |
| AddCircleZone(name, center: vector3, radius: number, options: table?, targetOptions: table?) | api.addSphereZone result | Esfera, não cilindro; debugPoly opcional. | Sphere, not cylinder; optional debugPoly. |
| RemoveZone(id) | api.removeZone result | Delega com segundo argumento true. | Delegates with second argument true. |
| AddTargetBone(bones: string or table, options: table) | api.addGlobalVehicle result | Atribui bones a cada opção convertida; alvo veicular global. | Assigns bones to each converted option; global vehicle target. |
| AddTargetEntity(entities: handle or array, options: table) | true | Separa handles locais e IDs de rede; chama addEntity/addLocalEntity quando não vazios. | Separates local handles and network IDs; calls addEntity/addLocalEntity when nonempty. |
| RemoveTargetEntity(entities: handle or array, labels) | no explicit return / sem retorno explícito | Mesma separação; remove por labels. | Same partition; removes by labels. |
| AddTargetModel(models, options: table) | api.addModel result | Converte opções e delega modelos. | Converts options and delegates models. |
| RemoveTargetModel(...) | api.removeModel result | Referência direta, sem conversão. | Direct reference, no conversion. |
| Ped(options: table) | api.addGlobalPed result | Converte opções para peds globais. | Converts options for global peds. |
| RemovePed(...) | api.removeGlobalPed result | Referência direta. | Direct reference. |
| Vehicle(options: table) | api.addGlobalVehicle result | Converte opções para veículos globais. | Converts options for global vehicles. |
| RemoveVehicle(...) | api.removeGlobalVehicle result | Referência direta. | Direct reference. |
| Object(options: table) | api.addGlobalObject result | Converte opções para objetos globais. | Converts options for global objects. |
| RemoveObject(...) | api.removeGlobalObject result | Referência direta. | Direct reference. |
| Player(options: table) | api.addGlobalPlayer result | Converte opções para jogadores globais. | Converts options for global players. |
| RemovePlayer(...) | api.removeGlobalPlayer result | Referência direta. | Direct reference. |

## Lua

Client example / Exemplo cliente (native provider required / provider native obrigatório):

```lua
local zone = exports.pr_bridge:AddCircleZone(
    "demo", vector3(0.0, 0.0, 72.0), 1.5,
    { debugPoly = false },
    { distance = 2.0, options = {
        { label = "Demo", action = function(entity) print(entity) end }
    }}
)
exports.pr_bridge:RemoveZone(zone)
```

## Audit / Auditoria

17 named exports and one private helper recorded. Direct-reference signatures and delegated return types require native API reconciliation; ellipses denote unresolved underlying signatures, not a verified variadic contract. Example is static, not runtime-tested. No new entries claimed against the 1,341 catalog until deduplicated. Website integration pending. / 17 exports nomeados e um helper privado registrados. Assinaturas de referências diretas e tipos de retorno delegados exigem reconciliação com a API native; reticências indicam assinaturas subjacentes ainda não verificadas, não contrato variádico confirmado. Exemplo estático, não testado em runtime. Nenhuma entrada nova contabilizada nas 1.341 até deduplicação. Integração ao site pendente.
