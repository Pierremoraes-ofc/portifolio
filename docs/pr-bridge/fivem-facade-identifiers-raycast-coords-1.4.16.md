# FiveM utilities — facade and foundational queries (1.4.16)
Sources: bridge/fivem/client.lua, server.lua, identifiers/server.lua, raycast/client.lua, relativeCoords/shared.lua. Partial audit of FiveM category.

## Facades
Both return tables exposing net,vehicleCache,vehicleState,entityState (vehicleState.props),blips,streaming,addCommand/command/commands,objects,proximity,instructionalButtons/buttons,drawtext/drawText/textui/textUI,dui/duis,editorCamera/editor_camera,gizmo,vehicleProperties,tuning,setVehicleProperties. Client additionally addKeybind/keybind/keybinds,raycast,ui,nui,devlaser/devLaser,devtools/devTools/developerTools,getVehicleProperties. Server additionally state,ace/permissions,identifiers/identifier. Aliases are references, not independent engines. Most loads default to empty table on falsy result; no general protected load. Client proximity receives lazy cache proxy, server empty cache. Vehicle properties and tuning receive environment with PRFivemNet, PRVehicleCache, then PRVehicleProperties. Client gizmo receives instructional buttons, drawtext, streaming, camera, keybind and NUI event dispatcher pr_bridge:ui:send. Devlaser receives buttons, drawtext, gizmo, raycast; devtools receives buttons, drawtext, streaming, camera,keybind. Server commands receive PRAce.
vehicle namespace both: cache,state,net,setProperties,getNetId,getEntity,getVehicle,resolve (resolveVehicle),getOwner,findInRadius (getVehiclesInRadius),findClosest (getClosestVehicle),tuning; client also getProperties. vehicles namespace: findInRadius,findByModelInRadius,findClosest,findClosestByModel,tuning. props.state=vehicleState.props. editor namespace camera,gizmo,drawtext/drawText,dui; client additionally devlaser/devLaser,devtools/devTools. Function aliases forward underlying contracts, which require separate audit. Presence of server facade does not imply graphical execution on server.

## Identifiers (server)
getByType(source,identifierType): string or nil, tonumber source >0, nonempty type, native lookup. getAll(source): map with source, license,license2,discord,fivem,steam,xbl,live,ip and primaryLicense=license2 or license; invalid source {}. Missing values omitted. getPrimaryLicense(source): string/nil. getLicenseSet(source,extraLicenses): deduplicated array in license,license2,primaryLicense order then extra string or array; accepts any nonempty strings, even if source invalid. has(source,identifier): boolean exact case-sensitive native identifier membership; invalid source uses 0, invalid identifier false. Aliases GetByType,GetAll,GetPrimaryLicense,GetLicenseSet,Has. No integer/existence validation, no prefix normalization. Treat identifiers as private data.

## Raycast (client)
fromCoords(origin,destination,flags,ignoreFlags,ignoreEntity) returns hit:boolean,entity:number,endCoords,normal,material. Missing origin/destination returns false,0,origin,vector3(0,0,0),0. LOS probe defaults flags511, ignoreFlags4, ignoreEntity PlayerPedId(). Polls GetShapeTestResultIncludingMaterial with Wait(0) until status !=1 or 1000ms deadline. No separate timeout status; returns last native values, hit true only for 1/true. fromCamera(distance,flags,ignoreFlags,ignoreEntity) same returns; uses screen center world ray when available, fallback rendered camera coords and pitch/yaw direction; distance tonumber or10.0, no positivity check. Aliases FromCoords,FromCamera.

## Relative coordinates (shared)
getRelativeCoords(coords,rotation,offset) returns vector3 for vector3 rotation and explicit offset; applies pitch/roll/yaw in degrees to local offset then adds origin. getRelativeCoords(vector3,heading,offset) rotates XY by heading degrees, adds Z offset, returns vector3. getRelativeCoords(vector4,offset) uses coords.w heading, returns vector4 preserving heading. Explicit numeric heading with vector4 returns vector4 with supplied heading. No validation of vectors or missing heading. Factory installs api.getRelativeCoords and returns function.

## Examples
```lua
local hit,entity,coords,normal,material = pr_lib.fivem.raycast.fromCamera(10.0)
local position = pr_lib.getRelativeCoords(vec3(0,0,0),90,vec3(1,0,0))
-- server, using loaded facade
local license = pr_lib.fivem.identifiers.getPrimaryLicense(source)
```
Examples assume corresponding facade/module loaded.

## PT-BR
Cinco arquivos auditados. Fachadas agrupam módulos e aliases sem duplicar engines. Identificadores usam comparação exata e priorizam license2. Raycast retorna cinco valores e aguarda até 1000ms, sem erro específico de timeout. Coordenadas relativas aceitam heading ou rotação tridimensional em graus. Auditoria parcial; demais subdiretórios, catálogo, testes e build pendentes.
