# FiveM utilities — network and spatial queries (1.4.16)
Sources: bridge/fivem/net/{client,server}.lua, objects/{client,server}.lua, proximity/shared.lua, spatial/client.lua, grid/shared.lua. Seven files.

## Net (both sides)
isValidNetId(netId) boolean: positive number, network ID exists, entity available. Client uses NetworkDoesEntityExistWithNetworkId; server resolves handle and checks existence. Server network ID existence fallback true when native absent. getNetId(entity) positive ID/nil; client additionally requires networked entity. getEntity(netId,timeout) handle/nil; invalid or initially nonexistent ID returns immediately, otherwise polls Wait(0) for default 1000ms if unresolved. Client immediately returns positive resolved handle when native says available; server checks DoesEntityExist. getVehicle(netId,timeout) handle/nil, requires entity type2. resolveVehicle(vehicleOrNetId,timeout) handle,netId or nil,nil; existing vehicle handle takes precedence over numeric network ID, local vehicle may return handle,nil. getOwner(entityOrNetId,timeout) native owner/nil; existing entity handle takes precedence, otherwise resolves ID; client requires networked entity, server does not. Owner semantics follow native execution side, not necessarily server ID on client. No integer validation or control acquisition.

## Objects (both sides)
20 functions and six aliases per side. supportedPools live array CPed,CObject,CNetObject,CVehicle,CPickup. getPoolName(poolName) normalized string/nil, case insensitive aliases ped/peds/player/players, object/objects/prop/props, netobject/netobjects/networked, vehicle/vehicles,pickup/pickups. Player alias includes nonplayer peds. getPool(poolName) raw native array or {} if invalid/unavailable.
All radius list queries return distance-sorted records {entity,model,coords?,distance,pool?,plate?,player?,serverId?}; radius tonumber or5.0, inclusive <=; options.model or options.models accepts hash/name or array; invalid/empty model set disables filtering. includeCoords=false omits coordinates. Client defaults coords to local ped, accepts vector3 or coordinate fields/indices. Server requires vector3/table, invalid type yields {}. Pool queries decorate pool, vehicle plate; client CPed player records add player index/serverId. Client direct object/vehicle enumerators omit pool; vehicles add plate. Server uses GetAllObjects/GetAllVehicles or {}, GetAllPeds or pool fallback; server plate conditional native availability.
Methods and signatures:
- getPoolInRadius(poolName,coords,radius,options): list.
- getPoolByModelInRadius(poolName,model,coords,radius,options): list, mutates options.model.
- getClosestFromPool(poolName,coords,radius,options): first record/nil.
- getPedsInRadius(coords,radius,options), getPedsByModelInRadius(model,coords,radius,options): lists.
- getNetworkedObjectsInRadius(coords,radius,options), getPickupsInRadius(coords,radius,options): pool lists.
- getObjectsInRadius(coords,radius,options), getByModelInRadius(model,coords,radius,options): direct object lists.
- getClosestObject(coords,radius,options), getClosestByModel(model,coords,radius,options): record/nil.
- freezeByModelInRadius(model,coords,radius,state): list of matched objects, calls FreezeEntityPosition with literal true only, no ownership acquisition or success confirmation.
- getVehiclesInRadius(coords,radius,options), getVehiclesByModelInRadius(model,coords,radius,options): direct vehicle lists.
- getObjectsInRadiusUsingPool(coords,radius,options), getVehiclesInRadiusUsingPool(coords,radius,options): pool lists.
- getClosestVehicle(coords,radius,options), getClosestVehicleByModel(model,coords,radius,options): record/nil.
Aliases findObjectsInRadius,findVehiclesInRadius,findObjectsInRadiusUsingPool,findVehiclesInRadiusUsingPool,getObjectsByPool,getByPoolInRadius. Server mutates options.pool; model-specific wrappers mutate options.model. Full enumeration and sort, O(n + k log k), not grid indexed. Client coroutine enumerators dispose on normal exhaustion, no protected cleanup on errors. No routing bucket filter.

## Proximity (shared)
Factory(objects,context,cache). getNearbyPeds(coords,radius) excludes player peds; getNearbyObjects(coords,radius) all objects; getNearbyVehicles(coords,radius,include) excludes cache.vehicle on client unless include truthy. Default radius2.0, strict distance<radius, uses pool queries and adds ped/object/vehicle field equal to entity. getClosestPed/Object/Vehicle same arguments as nearby counterpart, returns handle,coords or nil,nil.
getNearbyPlayers(coords,radius,include,ignore) sorted records {id,player,serverId,ped,entity,coords,distance,vehicle?}; client GetActivePlayers, excludes self unless include, uses ped bone0 when in vehicle; server GetPlayers, numeric server ID, vehicle omitted. ignore exact numeric ID comparison. Client defaults coords to local ped; server missing coords can error. getClosestPlayer same arguments returns id,ped,coords,vehicle or four nil. No bucket filtering. Server pool availability depends on natives.

## Spatial (client)
points.new(data,distance,extraData): returns live point, mutates input; positional overload only when extraData nonnil. Monotonic id, distance tonumber or1, radius=distance, currentDistance=math.huge, inside=false. point:remove() no return, marks removed, calls onExit if inside, clears inside; physical removal next scheduler pass. getAllPoints(indexed) array or ID map of live points. getNearbyPoints() array based on cached distance <= distance. getClosestPoint(filter,onlyNearby) point/nil, skips removed/unmeasured; optional predicate. Scheduler 250ms idle, Wait(0) inside any point; updates distance, optional contains(coords) overrides geometric membership, onEnter/onExit transitions, nearby each inside iteration. isClosest computed before updating distances, can lag one pass. Callbacks unprotected. Nearby/closest queries use radius, not custom contains. No explicit owner cleanup in this file. zones lazy facade delegates canonical library zones; sphere/box/poly mutate input nativeZone=true, inside=nearby or inside, sphere radius=radius or distance or1, box size default vector3(1,1,1). Other methods forwarded. Zone geometry audited separately.

## Grid (shared)
Factory installs api.grid. Fixed reference bounds X -3700..4500, Y -4400..8000; cell dimensions 8200/34 by 12400/50 (~241.18 x248), no clamping. getCellPosition(point) x,y indices using floor division. getCell(point) live cell array or cached empty table. getNearbyEntries(point,filter) Array of deduplicated entry references from rectangular cell range; no exact distance test. Cache keyed by cell range and filter identity, same mutable result reused, dynamic predicate changes not reflected until invalidation. Range uses length=xDelta,width=yDelta, so axis extents swapped relative to cell dimensions. addEntry(entry) no return; requires coords and length/width or radius; fills missing dimensions radius*2, then uses dimensions as extents, not half extents. Inserts reference into every intersecting cell; duplicates allowed. removeEntry(entry) boolean any removal; uses current coords/dimensions, removes first identity match per cell, prunes empty cells/rows. Moving or resizing before removal can leave stale entries; remove before mutate/readd. Add/remove invalidate caches. Grid is 2D, ignores Z. Preserve MIT attribution in source.

## Examples
```lua
local vehicle, netId = pr_lib.fivem.net.resolveVehicle(handle, 1000)
local nearby = pr_lib.fivem.proximity.getNearbyVehicles(coords, 10, false)
local entry = {coords=vec3(0,0,0),radius=5}
pr_lib.grid.addEntry(entry)
local candidates = pr_lib.grid.getNearbyEntries(entry.coords)
pr_lib.grid.removeEntry(entry)
```
Examples assume corresponding modules loaded.

## PT-BR
Sete arquivos auditados. Net resolve handles e IDs com diferenças client/server; Objects retorna registros ordenados e Proximity usa raio estrito. Spatial mantém scheduler de pontos e delega zonas; Grid indexa candidatos em 2D, não substitui teste geométrico. Documentadas mutações, cache, limites e ausência de filtros de routing bucket. Nenhuma alteração funcional; testes, catálogo e build pendentes.
