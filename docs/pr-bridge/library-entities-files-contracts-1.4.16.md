# Entities and Files — 1.4.16
Sources: bridge/entities/{gameEntity,ped,player,prop,vehicle,dui}.lua and bridge/files/{loader,directory/server}.lua. Eight files.

## GameEntity
new(handle) defaults private handle to 0; positive handle calls setHandle. handle getter exposes private handle. setHandle(handle) no return; computes netId (player server ID for Player, network entity ID otherwise), statebag localEntity:<handle>, player:<id> or entity:<id>; ensures entity state bag for local or server nonplayer. No general existence check.
set(key,value,mode) true or false: mode 1 replicated, mode 2 synced player-only; netId 0 clears mode. Strict state bag mode captured at module load. Client mode 1 under strict mode or mode 2 calls native callback pr_bridge:requestSetStateBag with 10000ms timeout; truthy response writes local value, otherwise false. Server mode 2 dispatches pr_bridge:setStateBagValue to player, then writes local state. Other writes delegate state/shared.setLocal, replication flag mode==1. Mode 2 nonplayer raises unless mode already cleared. setr(key,value) mode1; sets(key,value) mode2. get(key) value, has(key) boolean, keys() array delegate shared state module. No business authorization implied by wrapper.
getCoords() native vector3; setCoords(x,y,z,deadFlag,ragdollFlag,clearArea) no return, first native flag true, remaining default false. getModel() hash; getHeading() number; setHeading(heading) no return. getRoutingBucket() server native, client state bucket or0; setRoutingBucket(bucket) server native then replicated state, client no-op, no return.

## Ped
Extends GameEntity. new(handle) requires comparable numeric handle; positive sets handle. getArmour() native value; setArmour(amount) no return. Client create(model,x,y,z,heading,isNetworked,bScriptHostPed) uses streaming.createPed, pedType0, heading0, flags literal true; asserts nonzero handle, returns Ped. Server create(model,x,y,z,heading) native CreatePed(0,...,true,true), returns Ped without explicit success check.

## Player
Extends Ped. new(netId) -1 means first server player or client cache.serverId; resolves client player index, server ID directly, then player ped. Client handle getter dynamically resolves GetPlayerPed, server uses stored handle. netId represents server ID, not ped network ID. setModel(model) client requests model then releases after native SetPlayerModel; server direct; no return. getRoutingBucket() server player native or client state bucket/0. setRoutingBucket(bucket) server native then replicated state, client no-op; no return. Inherits Ped static create unless class engine restricts it; not a dedicated player creation API.

## Prop
Extends GameEntity. new(handle) unconditionally setHandle. setOnGround() client native result, server returns setr('pr_bridge:entity:setOnGround',true) boolean, not confirmation of placement. Client create(model,x,y,z,heading,isNetworked,netMissionEntity,dynamic) streaming.createObject with noOffset=false, flags literal true, dynamic mapped to doorFlag; asserts nonzero handle, returns Prop. Server create(model,x,y,z,heading,dynamic) CreateObjectNoOffset with network/mission true, dynamic or false; optional heading; returns Prop without explicit success check.

## Vehicle
Extends GameEntity. new(handle) unconditionally setHandle. getType() native vehicle type; getPlate() native string; setPlate(plate) no return. setOnGround() client native result, server dispatches replicated state but discards return. Client create(model,x,y,z,heading,isNetworked,netMissionEntity) streaming.createVehicle, heading0, flags literal true, asserts nonzero handle, returns Vehicle. Server create(model,type,x,y,z,heading) CreateVehicleServerSetter if available else CreateVehicle with network/mission true; heading0, returns Vehicle without explicit success check. Type values documented in source: automobile,bike,boat,heli,plane,submarine,trailer,train. Native availability varies by execution side; wrappers do not uniformly guard native calls.

## Dui
Independent class facade over api.nativeDui or bridge/fivem/dui/client; no second renderer. new(data) asserts native.create result, stores instance and copies url,duiObject,duiHandle,runtimeTxd,txdObject,dictName,txtName. remove() forwards native.destroy returns; setUrl(url) returns ok,reason and updates facade URL only on success. sendMessage(...),sendMouseMove(...),sendMouseDown(...),sendMouseUp(...),sendMouseWheel(...) forward instance and all arguments/results. Underlying native signatures reviewed separately with FiveM utilities. No explicit clearing of copied fields after remove.

## Files loader
Factory returns api.require and installs api.load, api.loadJson, api.package. package.path defaults './?.lua;./?/init.lua'; preload mutable, loaded proxy reads private cache, writes ignored, metatable hidden. searchpath(name,path) returns filename or nil,error listing attempts; dots converted to slashes, explicit @resource/path supported; otherwise resolves resource from stack source excluding loader paths, fallback cache.resource. Search uses LoadResourceFile, then loadModule delegates PRCore.loadFile(resource,path without .lua,env or _ENV). api.load(filePath,env) executes without caching and preserves chunk returns; invalid type or missing file errors. api.loadJson(filePath) delegates PRCore.loadJson with explicit resource and true flag, returns nonnil decoded value including false, errors on nil. Paths are module-style, omit extensions.
api.require(modName) string required; cache keyed by original name, circular sentinel '__loading'; searchers originalRequire protected, preload, resource file. Truthy searcher result function executed with no args under pcall; only first result retained; nil becomes true, false remains false when returned by executed loader. Direct false searcher result treated as miss. A function returned by originalRequire is executed as loader, not returned unchanged. Errors in loader clear sentinel; unprotected searcher error may leave sentinel. No explicit unload API. Cache aliases for same path not normalized. package.searchers mutable; no sandbox beyond supplied env and underlying resource loader.

## Directory (server)
getFilesInDirectory(path,pattern) returns array of matching entry names,count. Non-@ path prefixed with GetResourcePath(cache.resource); @ path passed unchanged to io.readdir. Lua pattern matching, no recursion/sorting/type filtering; closes directory on normal completion; absent directory returns {},0. Invalid arguments/pattern may raise; no protected close on error. No explicit path traversal validation; use trusted paths.

## Examples
```lua
-- Client, assuming loaded class API
local vehicle = pr_lib.vehicle.create('adder', 0.0, 0.0, 72.0, 0.0, false, false)
print(vehicle:getPlate())
local config = pr_lib.loadJson('config.settings')
local module = pr_lib.require('shared.helpers')
-- Server
local files, count = pr_lib.getFilesInDirectory('config', '%.lua$')
```

## PT-BR
Oito arquivos auditados. Classes compartilham engine de estado e streaming; criação client valida handle, server não confirma uniformemente sucesso. Player usa ID de servidor, DUI delega ao renderer nativo. Loader distingue execução sem cache, JSON e require com cache; documentadas limitações de resolução, retorno e dependências circulares. Diretório usa padrões Lua e não faz busca recursiva. Nenhuma alteração funcional; catálogo, testes e build pendentes.
