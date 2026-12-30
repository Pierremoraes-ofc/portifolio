# PR Bridge 1.4.16 — Native qtarget compatibility / Compatibilidade qtarget nativa

Sources / Fontes: [compat_qtarget.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/targets/native/compat_qtarget.lua) blob `a27304efd03afa126e06e7d1740f14d8b34258a5`; [api.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/targets/native/api.lua) blob `2707da98ff840c96fdc0fd0381a788d5123efbe8`; manifest `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

PT-BR: Script cliente. Se ActiveBridges.target não for native, retorna tabela vazia antes de registrar exports. Caso contrário carrega API via PRCore.load, registra 17 exports pelo nome da tabela compatibility e retorna essa tabela. Não declara provide qtarget no manifest. Não exige chamadas diretas a ESX/QBCore; não altera contratos existentes de fachadas.

EN-US: Client script. If ActiveBridges.target is not native, returns an empty table before registering exports. Otherwise loads API through PRCore.load, registers 17 exports by compatibility table key and returns that table. Manifest does not declare provide qtarget. No direct ESX/QBCore calls required; existing facade contracts remain unchanged.

## Persistent coverage / Cobertura persistente

18 records: 17 exported names and one private helper; reconcile aliases against existing catalog before counting. / 18 registros: 17 nomes exportados e um helper privado; reconciliar aliases com catálogo existente antes de contabilizar.

### qtarget:01 — `convert(input)`

Context / Contexto: client; private. Return / Retorno: table.

PT-BR: Normaliza tabela ou usa {}; coleta entradas numéricas que são tabelas via pairs, sem garantir ordem; modifica as tabelas originais.

EN-US: Normalizes table or uses {}; collects numeric table entries via pairs, without ordering guarantee; mutates original option tables.

### qtarget:02 — `AddBoxZone(name, center, length, width, options, targetOptions)`

Context / Contexto: client; export. Return / Retorno: zone ID.

PT-BR: Centro x/y/z, comprimento e largura numéricos; options opcional. minZ/maxZ padrão -100/800; useZ usa center.z e height padrão 2; senão altura absoluta e z=minZ+height/2. heading padrão 0; debugPoly exige true. size=(width,length,height).

EN-US: Center x/y/z, numeric length and width; optional options. minZ/maxZ default -100/800; useZ uses center.z and height default 2; otherwise absolute height and z=minZ+height/2. heading defaults to 0; debugPoly requires true. size=(width,length,height).

### qtarget:03 — `AddPolyZone(name, points, options, targetOptions)`

Context / Contexto: client; export. Return / Retorno: zone ID.

PT-BR: points é lista de pontos x/y; minZ/maxZ padrão -100/800; z médio e espessura absoluta; debugPoly exige true.

EN-US: points is a list of x/y points; minZ/maxZ default -100/800; midpoint z and absolute thickness; debugPoly requires true.

### qtarget:04 — `AddCircleZone(name, center, radius, options, targetOptions)`

Context / Contexto: client; export. Return / Retorno: zone ID.

PT-BR: Encaminha centro e raio para esfera, não cilindro; debugPoly opcional.

EN-US: Forwards center and radius to a sphere, not cylinder; optional debugPoly.

### qtarget:05 — `AddTargetBone(bones, options)`

Context / Contexto: client; export. Return / Retorno: true.

PT-BR: Nome de bone ou lista; atribui bones a cada opção convertida e registra em veículos globais.

EN-US: Bone name or list; assigns bones to each converted option and registers global vehicle options.

### qtarget:06 — `AddTargetEntity(entities, options)`

Context / Contexto: client; export. Return / Retorno: true.

PT-BR: Handle ou lista; separa entidades de rede (converte em IDs) e locais (handles); registra cada grupo não vazio.

EN-US: Handle or list; separates network entities (converts to IDs) and local entities (handles); registers each nonempty group.

### qtarget:07 — `RemoveTargetEntity(entities, labels)`

Context / Contexto: client; export. Return / Retorno: no explicit return.

PT-BR: Handle ou lista; separa grupos como na adição; labels é nome/lista ou nil para remover coleção da chave.

EN-US: Handle or list; splits groups as in addition; labels is name/list or nil to remove keyed collection.

### qtarget:08 — `RemoveZone(id)`

Context / Contexto: client; export. Return / Retorno: boolean.

PT-BR: ID/nome de zona; chama removeZone(id,true), suprimindo aviso.

EN-US: Zone ID/name; calls removeZone(id,true), suppressing warning.

### qtarget:09 — `AddTargetModel(models, options)`

Context / Contexto: client; export. Return / Retorno: true.

PT-BR: Modelo/hash ou lista; converte opções e delega addModel.

EN-US: Model/hash or list; converts options and delegates to addModel.

### qtarget:10 — `RemoveTargetModel(models, optionNames)`

Context / Contexto: client; export alias. Return / Retorno: true.

PT-BR: Alias direto de api.removeModel; nome/hash ou lista e nomes opcionais.

EN-US: Direct alias of api.removeModel; name/hash or list and optional names.

### qtarget:11 — `Ped(options)`

Context / Contexto: client; export. Return / Retorno: true.

PT-BR: Converte opções e registra coleção global Ped.

EN-US: Converts options and registers global Ped collection.

### qtarget:12 — `RemovePed(optionNames)`

Context / Contexto: client; export alias. Return / Retorno: no explicit return.

PT-BR: Alias direto de api.removeGlobalPed; nome ou lista de nomes do recurso invocador.

EN-US: Direct alias of api.removeGlobalPed; name or list of names belonging to invoking resource.

### qtarget:13 — `Vehicle(options)`

Context / Contexto: client; export. Return / Retorno: true.

PT-BR: Converte opções e registra coleção global Vehicle.

EN-US: Converts options and registers global Vehicle collection.

### qtarget:14 — `RemoveVehicle(optionNames)`

Context / Contexto: client; export alias. Return / Retorno: no explicit return.

PT-BR: Alias direto de api.removeGlobalVehicle; nome ou lista de nomes do recurso invocador.

EN-US: Direct alias of api.removeGlobalVehicle; name or list of names belonging to invoking resource.

### qtarget:15 — `Object(options)`

Context / Contexto: client; export. Return / Retorno: true.

PT-BR: Converte opções e registra coleção global Object.

EN-US: Converts options and registers global Object collection.

### qtarget:16 — `RemoveObject(optionNames)`

Context / Contexto: client; export alias. Return / Retorno: no explicit return.

PT-BR: Alias direto de api.removeGlobalObject; nome ou lista de nomes do recurso invocador.

EN-US: Direct alias of api.removeGlobalObject; name or list of names belonging to invoking resource.

### qtarget:17 — `Player(options)`

Context / Contexto: client; export. Return / Retorno: true.

PT-BR: Converte opções e registra coleção global Player.

EN-US: Converts options and registers global Player collection.

### qtarget:18 — `RemovePlayer(optionNames)`

Context / Contexto: client; export alias. Return / Retorno: no explicit return.

PT-BR: Alias direto de api.removeGlobalPlayer; nome ou lista de nomes do recurso invocador.

EN-US: Direct alias of api.removeGlobalPlayer; name or list of names belonging to invoking resource.

## Option conversion / Conversão de opções

PT-BR: input.options ou input fornece as opções; distance externa serve de fallback. Precedência: onSelect/action, name/label, groups/job, items/item/required_item. Se event e type existirem e type não for client, server vira serverEvent, command vira command; event é removido inclusive para tipos desconhecidos. Remove action/job/item/required_item/type e define qtarget=true. Não copia opções; reutilização da mesma tabela observa mutações. A API subjacente também atribui resource às opções. Remoções globais por nome são limitadas ao recurso invocador; remoções por chave sem nomes podem eliminar toda a coleção da chave.

EN-US: input.options or input supplies options; outer distance is fallback. Precedence: onSelect/action, name/label, groups/job, items/item/required_item. If event and type exist and type is not client, server maps to serverEvent, command maps to command; event is removed even for unknown types. Removes action/job/item/required_item/type and sets qtarget=true. Options are not copied; reuse of the same table observes mutations. Underlying API also assigns resource to options. Global named removals are scoped to invoking resource; keyed removals without names may delete the entire keyed collection.

## Lua examples / Exemplos Lua

Client, native target selected, resource started. / Cliente, target native selecionado, recurso iniciado.

```lua
local target = exports.pr_bridge
local function opts()
    return { distance = 2.0, options = {
        { label = 'Inspect', action = function(entity) print(entity) end }
    }}
end
local zone = target:AddBoxZone('example', vector3(0,0,0), 2, 2,
    { useZ = true, height = 2 }, opts())
target:RemoveZone(zone)
local poly = target:AddPolyZone('example_poly', {
    vector2(0,0), vector2(2,0), vector2(0,2)
}, { minZ = 0, maxZ = 2 }, opts())
target:RemoveZone(poly)
local circle = target:AddCircleZone('example_circle', vector3(0,0,0), 2, {}, opts())
target:RemoveZone(circle)
target:AddTargetBone('door_dside_f', opts())
target:RemoveVehicle('Inspect')
target:AddTargetModel('adder', opts())
target:RemoveTargetModel('adder', 'Inspect')
local function registerEntity(entity)
    target:AddTargetEntity(entity, opts())
    target:RemoveTargetEntity(entity, 'Inspect')
end
target:Ped(opts())
target:RemovePed('Inspect')
target:Vehicle(opts())
target:RemoveVehicle('Inspect')
target:Object(opts())
target:RemoveObject('Inspect')
target:Player(opts())
target:RemovePlayer('Inspect')
```

Static audit only; action callback argument shape requires runtime dispatcher review, and examples are not runtime-tested. Public catalog integration and build pending. / Auditoria estática; formato do argumento de action exige revisão do dispatcher, exemplos sem teste em runtime. Integração ao catálogo público e build pendentes.
