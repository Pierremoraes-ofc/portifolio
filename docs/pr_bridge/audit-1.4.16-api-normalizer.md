# API normalizer — PR Bridge 1.4.16

Source / Fonte: [bridge/api_normalizer.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/api_normalizer.lua), blob `97bdb124da95409c036857efc4627a28521b875a`.

## PT-BR

Módulo interno que retorna uma tabela de normalizadores. Todos os cinco métodos recebem uma tabela de adapter e a modificam no lugar, retornando a mesma referência; valores não-table são devolvidos intactos. Não há declaração de export Cfx neste arquivo. Os aliases preservam funções existentes quando truthy; não garantem implementação quando o método de origem está ausente. Os contratos dos métodos delegados dependem do adapter.

| ID | Assinatura | Contrato |
|---|---|---|
| AN01 | normalizer.target(target, activeTarget) | target: tabela; activeTarget: chave do provider. Instala aliases e fallbacks abaixo. Retorna target. |
| AN02 | normalizer.notification(notification, context, resourceName) | notification: tabela; context: string, server seleciona assinatura servidor; resourceName: nome do recurso. Encapsula Notify se função e retorna notification. |
| AN03 | normalizer.database(database) | Tabela de banco; instala aliases abaixo; retorna database. |
| AN04 | normalizer.textui(textui) | Tabela de TextUI; aliases bidirecionais Show/show e Hide/hide; retorna textui. |
| AN05 | normalizer.banking(banking) | Tabela bancária; aliases abaixo; retorna banking. |
| AN06 | target.GetResourceName() | Fallback retorna ox_target para ox, qb-target para qb, core_focus para core_focus, standalone para default, ou activeTarget sem alteração. |
| AN07 | target.FixOptions(options) | Fallback retorna options intacto. |
| AN08 | target.AddSphereZone(name,coords,radius,options,debug) | Nome, coordenadas, raio, opções, flag debug; encaminha tabela com esses campos a addSphereZone e retorna seus resultados. |
| AN09 | target.AddBoxZone(name,coords,size,rotation,options,debug) | Nome, coordenadas, tamanho, rotação, opções, debug; encaminha tabela a addBoxZone e retorna seus resultados. |
| AN10 | target.AddPolyZone(name,points,thickness,options,debug) | Nome, pontos, espessura, opções, debug; encaminha tabela a addPolyZone e retorna seus resultados. |
| AN11 | notification.Notify(source,data,kind,duration) | Servidor: source do jogador, payload ou mensagem, tipo e duração. Se data não for tabela, cria description=tostring(data or ""), type=kind, duration=duration. Retorna resultados de original(source,data). |
| AN12 | notification.Notify(data,kind,duration) | Contexto diferente de server: mesma normalização, sem source; retorna original(data). |
| AN13 | notification.GetResourceName() | Fallback retorna resourceName capturado. |

Os wrappers de zona só são criados se o método maiúsculo estiver ausente e o minúsculo existir. Notify existente é encapsulado a cada chamada do normalizador; não presumir idempotência. Os exemplos são ilustrativos de uso interno, não novos exports nem substituições dos exemplos testados.

## EN-US

Internal module returning a table of normalizers. All five methods mutate adapter tables in place and return the same reference; non-table inputs pass through unchanged. No Cfx export is declared here. Aliases retain existing truthy members; they do not guarantee implementation when the underlying method is absent. Delegated contracts depend on the adapter.

| ID | Signature | Contract |
|---|---|---|
| AN01 | normalizer.target(target, activeTarget) | target: table; activeTarget: provider key. Installs aliases and fallbacks below. Returns target. |
| AN02 | normalizer.notification(notification, context, resourceName) | notification: table; context: string, server selects server signature; resourceName: resource name. Wraps Notify if callable as a function and returns notification. |
| AN03 | normalizer.database(database) | Database table; installs aliases below; returns database. |
| AN04 | normalizer.textui(textui) | TextUI table; bidirectional Show/show and Hide/hide aliases; returns textui. |
| AN05 | normalizer.banking(banking) | Banking table; installs aliases below; returns banking. |
| AN06 | target.GetResourceName() | Fallback returns ox_target for ox, qb-target for qb, core_focus for core_focus, standalone for default, or activeTarget unchanged. |
| AN07 | target.FixOptions(options) | Fallback returns options unchanged. |
| AN08 | target.AddSphereZone(name,coords,radius,options,debug) | Name, coordinates, radius, options, debug flag; forwards a table of these fields to addSphereZone and returns its results. |
| AN09 | target.AddBoxZone(name,coords,size,rotation,options,debug) | Name, coordinates, size, rotation, options, debug; forwards a table to addBoxZone and returns its results. |
| AN10 | target.AddPolyZone(name,points,thickness,options,debug) | Name, points, thickness, options, debug; forwards a table to addPolyZone and returns its results. |
| AN11 | notification.Notify(source,data,kind,duration) | Server: player source, payload or message, type and duration. Non-table data becomes description=tostring(data or ""), type=kind, duration=duration. Returns results of original(source,data). |
| AN12 | notification.Notify(data,kind,duration) | Non-server context: same normalization without source; returns original(data). |
| AN13 | notification.GetResourceName() | Fallback returns captured resourceName. |

Zone wrappers are installed only when the uppercase method is absent and the lowercase method exists. Existing Notify is wrapped on each normalization call; do not assume idempotence. Examples illustrate internal usage, not new exports or replacements for tested examples.

## Alias ledger / Registro de aliases

Each row identifies an alias assignment, not a separately implemented function. Parameters and returns are inherited from the selected method / Cada linha identifica uma atribuição de alias, não uma implementação separada. Parâmetros e retornos são herdados do método selecionado.

| ID | Adapter | Alias | Source / Origem |
|---|---|---|---|
| AT1 | target | GetResourceName | getResourceName |
| AT2 | target | DisableTargeting | disableTargeting |
| AT3 | target | AddGlobalObject | addGlobalObject |
| AT4 | target | RemoveGlobalObject | removeGlobalObject |
| AT5 | target | AddGlobalPickup | addGlobalPickup |
| AT6 | target | RemoveGlobalPickup | removeGlobalPickup |
| AT7 | target | AddGlobalPed | addGlobalPed |
| AT8 | target | RemoveGlobalPed | removeGlobalPed |
| AT9 | target | AddGlobalPlayer | addGlobalPlayer |
| AT10 | target | RemoveGlobalPlayer | removeGlobalPlayer |
| AT11 | target | AddGlobalVehicle | addGlobalVehicle |
| AT12 | target | RemoveGlobalVehicle | removeGlobalVehicle |
| AT13 | target | AddModel | addModel |
| AT14 | target | RemoveModel | removeModel |
| AT15 | target | AddPickupType | addPickupType |
| AT16 | target | RemovePickupType | removePickupType |
| AT17 | target | AddPickup | addPickup |
| AT18 | target | RemovePickup | removePickup |
| AT19 | target | InspectModels | inspectModels |
| AT20 | target | AddEntity | addEntity |
| AT21 | target | RemoveEntity | removeEntity |
| AT22 | target | AddLocalEntity | addLocalEntity |
| AT23 | target | RemoveLocalEntity | removeLocalEntity |
| AT24 | target | RemoveZone | removeZone |
| AT25 | target | IsActive | isActive |
| AT26 | target | AddGlobalOption | addGlobalOption |
| AT27 | target | RemoveGlobalOption | removeGlobalOption |
| AT28 | target | ZoneExists | zoneExists |
| AT29 | target | GetTargetOptions | getTargetOptions |
| AD1 | database | Select | query |
| AD2 | database | Execute | execute |
| AD3 | database | Scalar | scalar |
| AD4 | database | Insert | insert |
| AD5 | database | Update | update or execute |
| AD6 | database | Transaction | transaction |
| AD7 | database | Prepare | prepare |
| AD8 | database | RawExecute | rawExecute |
| AD9 | database | Ready | ready |
| AX1 | textui | Show | show |
| AX2 | textui | Hide | hide |
| AX3 | textui | show | Show |
| AX4 | textui | hide | Hide |
| AB1 | banking | GetAccountBalance | GetPlayerAccountBalance |
| AB2 | banking | AddAccountBalance | AddPlayerAccountBalance |
| AB3 | banking | RemoveAccountBalance | RemovePlayerAccountBalance |

GetResourceName fallback is installed before its alias loop, so the lowercase method is not selected when uppercase is initially absent / O fallback GetResourceName é instalado antes do loop de aliases; portanto o método minúsculo não é selecionado quando o maiúsculo está inicialmente ausente.

## Lua — internal examples / exemplos internos

```lua
-- normalizer is the module return value / retorno do módulo
local target = normalizer.target({}, "ox")
assert(target.GetResourceName() == "ox_target")
local options = {}
assert(target.FixOptions(options) == options)

local notification = normalizer.notification({
    Notify = function(source, data) return source, data.description end
}, "server", "example")
local id, message = notification.Notify(1, "Hello", "info", 3000)
assert(id == 1 and message == "Hello")

local query = function(sql) return sql end
local database = normalizer.database({query = query})
assert(database.Select == query)
local textui = normalizer.textui({show = function() end})
assert(textui.Show == textui.show)
local balance = function() return 100 end
local banking = normalizer.banking({GetPlayerAccountBalance = balance})
assert(banking.GetAccountBalance == balance)
```

## Coverage / Cobertura

Static review / revisão estática: 13 signature records (including conditional wrappers and two Notify contexts), 45 alias assignment records (29 target, 9 database, 4 textui, 3 banking). Not additive to the 1,341 catalog until deduplicated / não somar ao catálogo de 1.341 antes da deduplicação. Runtime, consumer call sites and public catalog integration remain unverified / runtime, pontos de chamada e integração ao catálogo público ainda não verificados. No functional changes / sem alterações funcionais.
