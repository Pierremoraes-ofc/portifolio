# Cache library (1.4.16)
Source: bridge/cache/{shared,central,state,resources,player_client}.lua.

## shared.lua
Factory(api,activeBridges) returns callable cache. Dot/colon accepted for core methods. set(key,value,ttl) asserts nonempty string, sets deadline in ms even unchanged, returns changed,value; get(key,fallback) returns stored reference or fallback, increments metrics, does not check TTL. has(key) boolean. patch(key,fields) shallow merge into new table, clears TTL, returns set results. clear(key) boolean, nil clears all local keys and returns true. clearPrefix(prefix) count. remember(key,callback,ttl), alias call and callable cache: evaluates caller producer on miss or expired local deadline; canonical state keys ignore local deadline. collectExpired() explicitly clears expired entries, count. onChange/on(key,callback) returns cancellation function,id; off(key,id) boolean. Listeners stored but never automatically invoked. getMetrics() copy counters and current counts, automatic flags false. state proxy get/set/on/off and field access, pairs local values. getEntity/entity(id) live record by handle or net ID, attaches state proxy; getEntityState(id) state/nil. setWorldEnabled() false; scanWorld() count of existing records, no scan. GetPlayer(source) server numeric source only, client playerData or player:self; GetMetadata(source,metadata) server numeric source/string field, client first arg field string. InvalidatePlayer(source) clears player and metadata prefix, client does not clear playerData. No automatic collection, expiry, notification or cleanup.

## central.lua
Factory wraps set/get/patch/clear/clearPrefix/onChange/off with canonical shared namespaces. Host pr_bridge stores directly; consumers explicitly call accessCacheState export, get failures return fallback, write failures raise. Shared keys common player/game/status fields, player:self, player:<digits>, metadata:<id>:<field>, canonical state keys. setShared validates key. Consumer clear(nil) clears private entries only. Host accessStateCache(operation,key,value,ttl) validates namespace and operation get/set/patch/clear/clearPrefix. Explicit publish event pr_bridge:cache:publish. getSnapshot() common nonnil fields; consumer export failure empty table. Host getEntitySnapshot(id) shallow fields entity,id,type,networked,netId,coords,model; getEntities(kind) map of shallow records. Consumer getEntity first local then getCachedEntity export, attaches state; getEntities via getCachedEntities, failure empty table. No automatic mirror or push. Resource cache is shared only within same execution side, not network replication.

## state.lua
Factory installs api.Player(id), Entity(handle), Mission(id), Property(id) returning weakly cached containers with state proxy; GlobalState proxy; client LocalPlayer.state resolves explicitly published serverId. Player/entity IDs positive integers; other IDs 1..96 chars alphanumeric/underscore/dot/hyphen. Entity ID is local handle, not net ID. Fields 1..128 chars. Namespaces global:<field>, player/entity/mission/property/resource:<id>:<field>; client player:local canonicalized to serverId. Proxy get(field,fallback), set(field,value,ttl), onChange(field,callback), off(field,id), clear(field or nil) preserve cache returns; clear nil removes namespace prefix and returns count. TTL finite nonnegative number or nil, not replication flag. Direct property read/write supported. No native state bags, network or SQL.

## resources.lua
SetResourceState(resource,domain,data) table/nil, deep copy values with cycle tracking, returns set results. GetResourceState(resource,domain) copied value/nil; nonstring args nil, invalid strings assert. OnResourceState(resource,domain,callback) returns subscription cancel,id; no automatic notifications. Owner 1..96 allowed characters, domain 1..128 chars. Key resource:<resource>:<domain>. No producer export queries.

## player_client.lua
Factory(api) returns new() -> object get(field),set(field,value),setr(field,value). Inventory fields invBusy,invOpen,invHotkeys,canUseWeapons,canSteal,dead,cuffed,instance read published ox_inventory/player resource state or ox_inventory:self; absent publication defaults invBusy=true, instance=0, others false. Existing publication missing field returns nil. Writes update resource state, other fields player:local:<field>. setr alias behavior does not replicate.

## Example
```lua
cache.set('example:count', 1, 5000)
local count = cache.get('example:count', 0)
cache.collectExpired()
```

## PT-BR
Cinco arquivos auditados. Cache passivo, sem polling, coleta automática, replicação ou disparo automático de listeners. TTL não é aplicado por get; collectExpired é explícito. Proxies de estado não são state bags nativas. Nenhuma alteração funcional; testes FiveM e build pendentes.
