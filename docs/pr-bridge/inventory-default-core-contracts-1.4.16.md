# Inventory — Default, Core Inventory and shared factory (1.4.16)

Sources: [inventory adapters](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/inventories). Direct contracts before inventory_normalizer.

## Default (framework) client

GetResourceName() returns framework. GetItemCount(item,metadata) delegates captured framework method or returns 0. HasItem(item,count,metadata) requires literal true from captured HasItem, otherwise compares count (default 1). GetPlayerItems() returns captured GetPlayerInventory result or {}; GetPlayerInventory is an alias. Captured references prevent later normalization from recursively calling the same adapter.

## Default server

| Signature | Contract |
|---|---|
| GetResourceName() | framework |
| AddItem(source,item,count,metadata,slot) | Captured native result or player.Functions.AddItem(item,count or 1,slot,metadata) result/false |
| RemoveItem(source,item,count,metadata,slot) | Native result or player.Functions.RemoveItem(item,count or 1,slot) result/false |
| GetItem(source,item,metadata) | Native result or player.Functions.GetItemByName(item); nil/false possible |
| GetItemCount(source,item,metadata) | Native result or 0; otherwise item.count/amount or 0 |
| HasItem(source,item,count,metadata) | Count >= count or 1 |
| CanCarryItem(source,item,count,metadata) | Native result or true, including when native returns false |
| GetInventory(source) | Native result or PlayerData.items or {} |
| ClearInventory(source) | Native result ~= false if method exists; otherwise false |
| SetMetadata(source,slot,metadata) | Native result ~= false if method exists; otherwise false |
| Items(item) | Native result or nil |
| GetItemLabel(item) | Definition label or item name |

Aliases: GetItemByName→GetItem; GetInventoryItems→GetInventory. Native references captured at module load; fallback player lookup is dynamic. Fallback RemoveItem does not forward metadata. No direct stash methods. CanCarryItem's Lua and/or expression masks native false: do not use it as a reliable capacity guarantee.

Default compatibility server: QB delegates to qb/compat. ESX resolves original es_extended getSharedObject, excluding metadata name pr_bridge; AddItems and RefreshItems resolvers return native functions or nil. CreatePickup resolver returns function(request) forwarding kind,name,metadata.ammo or count,label,source,metadata.components,metadata.tint,coords,bucket. Other frameworks return empty resolver table. Client compatibility returns empty table; displayMetadata unsupported.

## Core Inventory client

| Signature | Contract |
|---|---|
| GetResourceName() | core_inventory |
| GetItemCount(item,metadata,strict) | getItemCount(item) or 0; ignores metadata/strict |
| HasItem(item,count,metadata,strict) | hasItem(item,count or 1)==true; ignores metadata/strict |
| GetPlayerItems() | getInventory() or {} |
| GetItemLabel(item) | item unchanged |
| GetImagePath(item) | nui://core_inventory/html/img/ + item; no extension detection |

Aliases GetPlayerInventory→GetPlayerItems; getInventoryImg→GetImagePath.

## Core Inventory server overrides

| Signature | Contract |
|---|---|
| AddItem(src,item,count,metadata) | addItem(...,count or 1,metadata) ~= false |
| RemoveItem(src,item,count) | Calls removeItem, returns true regardless of native result |
| CanCarryItem(src,item,count,metadata) | canCarry(...,count or 1,metadata)==true |
| GetItemCount(src,item) | getItemCount or 0 |
| HasItem(src,item,count) | hasItem(...,count or 1)==true |
| GetItem(src,item) | getItem native result |
| GetItemBySlot(src,slot) | getItemBySlot native result |
| GetInventory(src) | getInventory or {} |
| ClearInventory(src) | clearInventory(src,src); true |
| SetMetadata(src,slot,metadata) | setMetadata; true |
| RegisterStash(id,label,slots,maxWeight) | Local Stashes record; true |
| OpenStash(src,id) | openInventory(src,id,'stash',slots or 30,maxWeight or 50000,true,nil,false); true |
| Items(item) | getItemsList or {}; item definition or entire catalog (unknown item falls back to catalog) |
| GetItemLabel(item) | Definition label or item |
| GetImagePath(item) | Checks html/img/item.png then webp; NUI URI or empty string |

Aliases GetItemByName, GetInventoryItems, getInventoryImg rebound to overrides. Inherited ClearPlayerInventory and SetItemMetadata still reference original factory functions, not overrides. Slot and strict metadata filters not supported by these overrides. RegisterStash does not register remotely; owner/groups/coords ignored. Compatibility server/client return empty resolver tables; no verified definition reload/drop/displayMetadata contract.

## Shared compatibility server factory

factory(resourceName,options) returns inventory table with Stashes. invoke tries configured export names or defaults using pcall; stops at first nonthrowing call even if result nil/false. Returns result,extra,exportName; no values if all throw.

| Signature | Contract |
|---|---|
| GetResourceName() | resourceName |
| AddItem(inv,item,count,metadata,slot) | true for literal true or any numeric result (including zero); otherwise false |
| RemoveItem(inv,item,count,metadata,slot) | Same |
| CanCarryItem(inv,item,count,metadata) | true for nil or literal true |
| GetItemCount(inv,item,metadata,strict) | tonumber(result) or numeric count/amount field or 0 |
| HasItem(inv,item,count,metadata,strict) | Native true or numeric result >= count; nil falls back to GetItemCount; false/nonnumeric result can cause comparison error |
| GetItem(inv,item,metadata) | invoke returns result,extra,exportName |
| GetItemBySlot(inv,slot,metadata) | Same |
| GetInventory(inv) | First result or {} |
| ClearInventory(inv,keep) | result ~= false (nil treated as success) |
| SetMetadata(inv,slot,metadata) | result ~= false |
| RegisterStash(id,label,slots,maxWeight,owner,groups,coords) | Stores local record then invokes provider; result ~= false |
| OpenStash(source,id) | Passes source,id,local record or {}; result ~= false |
| AddStashItems(id,items) | Iterates items; name/item,count/amount,metadata/info,slot; aggregate success; no rollback |
| GetStashItems(id) | GetInventory(id) |
| ClearStash(id) | Removes local record then ClearInventory(id) |
| Items(item) | invoke returns result,extra,exportName |
| GetItemLabel(item) | Table label/name or item; table without label/name may return nil |
| GetImagePath(item) | Configured imagePath or nui://resource/html/images + /item |

Aliases: GetItemByName, GetInventoryItems, ClearPlayerInventory, SetItemMetadata, getInventoryImg. Core inherits AddStashItems/GetStashItems/ClearStash, which dynamically use its overrides.

Export options: add,remove,carry,count,has,getItem,slot,inventory,clear,metadata,registerStash,openStash,items,imagePath. Defaults use common capitalization variants; no capability discovery beyond protected calls.

## Notas PT-BR

Retorno true não garante persistência: vários métodos consideram nil sucesso ou ignoram o retorno nativo. Default CanCarryItem mascara false. Core não aplica filtros de metadados nos métodos que não os encaminham. O factory genérico tenta outro export apenas quando ocorre erro, não quando o retorno é false. Aliases herdados podem preservar a função original mesmo após override. AddStashItems não é transacional. Auditoria estática, sem testes FiveM ou alteração funcional.
