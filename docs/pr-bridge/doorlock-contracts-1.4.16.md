# Doorlock — 1.4.16

Source: [bridge/doorlock](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/doorlock). Both Lua files audited. Single ox_doorlock integration; no alternate provider.

## Client API

| Signature | Contract |
|---|---|
| snapshot() | Returns pr_lib.callback.await('ox_doorlock:getDoors',15000), preserving callback returns |
| ensureRegistration(ids) | Starts asynchronous thread; no return or completion handle |

ensureRegistration waits 200 ms, tracks each ID and captures revision, then requests snapshot. Accepts numeric or string snapshot keys. Skips slide and rotate door types. Iterates door.doors or single door; requires hash, coords, model and absence from native door system. Registers via AddDoorToSystem, waits for physics at 50 ms intervals up to 5000 ms per leaf, then applies latest tracked state if revision changed, otherwise snapshot state. Already registered leaves are not updated here. Timeout does not prevent state application. No explicit validation of ids or cleanup of tracking tables.

Network event ox_doorlock:setState(id,state) only updates tracked state/revision when source==65535 and ID is tracked. ID type must match tracking key. Lua truthiness fallback may ignore false state; numeric zero is truthy. No direct native state application in this listener. Event handling before tracking begins is not captured.

## Server API

Private invoke(method,...) requires ox_doorlock exactly started; returns nil,provider_unavailable otherwise. Protected native call passes export proxy receiver, preserves arguments including nil, but captures only first result. Exceptions become nil,tostring(error). Native false or nil is not independently classified as failure.

| Signature | Contract |
|---|---|
| getByName(name) | invoke getDoorFromName |
| catalog() | invoke getAllDoors |
| ensure(name,definition,group,access) | existing door ID or first createDoor result; nil,error on explicit failures |
| setState(name,locked) | true if reread confirms state; false,error otherwise |

### ensure existing door

Reads by name; propagates explicit error. Rejects nonempty existing doorGroup different from requested group with door_owned_by_other_group. Calls editDoor(id,patch) with doorGroup and distance=80; if access truthy, sets groups=access.groups, characters/items/passcode to empty strings, lockpick=false. Does not patch existing geometry, animation transforms or door type. Returns existing id if no invocation error, even if native edit returns false/nil. No reread confirmation.

### ensure new door

Requires definition table or missing_door_geometry. Queries SELECT id FROM ox_doorlock WHERE name = ? LIMIT 1 via protected pr_lib.database.query; exception/non-table -> database_unavailable; existing row -> provider_loading. This check is not atomic with creation.

Recursively clones definition, converts coords/rotation/slideDirection to vec3 including nested closed/open and each leaf. For double doors assumes first two leaves with coords and calculates midpoint. Clears id; sets name,doorGroup,state=1,distance=80,maxDistance default 2.5. With access sets groups, removes characters/items/passcode and disables lockpick. Rejects missing coords and doors with missing_door_geometry. Calls createDoor with payload. Malformed geometry or cyclic tables may raise outside protected provider call; no full schema validation.

### setState

Looks up door; absent -> false,error or door_not_found. Truthy locked maps to 1, falsy to 0. Protected local server TriggerEvent('ox_doorlock:setState',door.id,target), then immediate reread. Exception -> false,string; missing reread -> false,error or door_not_found; mismatched state -> false,door_state_not_applied; matching -> true. No retry, persistence confirmation or explicit ACL in wrapper. Provider authorization and event origin behavior require independent validation; do not expose server mutations directly to untrusted clients.

## Example / Exemplo

Given installed server doorlock API D:
```lua
local door, err = D.getByName(name)
if door then
    local ok, reason = D.setState(name, true)
end
```
D denotes installed API table, not a global. No runtime test performed.

## Notas PT-BR

São seis funções diretas (duas client, quatro server), sem aliases declarados. O registro client é assíncrono e ignora portas slide/rotate. O snapshot usa callback com argumento 15000. O servidor preserva geometria existente, impede alteração de grupo ocupado por outro grupo e consulta registros persistidos antes de criar. A consulta não garante atomicidade; editDoor pode retornar false sem que ensure detecte falha. setState confirma estado por releitura imediata, não persistência. Permissões e segurança dependem do provider e do chamador. Auditoria estática completa dos dois arquivos; contratos externos e execução FiveM não validados.
