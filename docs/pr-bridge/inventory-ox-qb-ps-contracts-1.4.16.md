# OX, QB and PS Inventory — 1.4.16

Sources: [adapters](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/inventories). Direct contracts before normalization. Native return means forwarded without conversion, not a guarantee of a particular upstream version.

## OX client

Native returns: Items(itemName), getCurrentWeapon(), Search(search,item,metadata), GetItemCount(itemName,metadata,strict), GetPlayerItems(), GetPlayerWeight(), GetPlayerMaxWeight(), GetSlotIdWithItem(itemName,metadata,strict), GetSlotIdsWithItem(itemName,metadata,strict), GetSlotWithItem(itemName,metadata,strict), GetSlotsWithItem(itemName,metadata,strict).

No return (native call): openInventory(invType,data), openNearbyInventory(), closeInventory(), useItem(data,cb), useSlot(slot), setStashTarget(id,owner), displayMetadata(metadata,value), giveItemToTarget(serverId,slotId,count), weaponWheel(state).
getInventoryImg(image) returns nui://ox_inventory/web/images/image.

## OX server

| Signature | Contract |
|---|---|
| AddItem(inv,item,count,metadata,slot,cb) | Native returns preserved |
| RemoveItem(inv,item,count,metadata,slot) | First native result or false; secondary results discarded |
| GetItem(inv,item,metadata,returnsCount) | Native returns |
| Items(itemName) | Native definitions |
| CanCarryItem(inv,item,count,metadata) | Native returns |
| CanCarryAmount(inv,item) | Native returns |
| CanCarryWeight(inv,weight) | Native returns |
| CanSwapItem(inv,firstItem,firstItemCount,testItem,testItemCount) | Native returns |
| GetItemCount(inv,itemName,metadata,strict) | Native returns |
| GetItemSlots(inv,item,metadata) | Native returns |
| GetSlot(inv,slot) | Native returns |
| GetSlotForItem(inv,itemName,metadata) | Native returns |
| GetSlotIdWithItem(inv,itemName,metadata,strict) | Native returns |
| GetSlotIdsWithItem(inv,itemName,metadata,strict) | Native returns |
| GetSlotWithItem(inv,itemName,metadata,strict) | Native returns |
| GetSlotsWithItem(inv,itemName,metadata,strict) | Native returns |
| GetEmptySlot(inv) | Native returns |
| GetContainerFromSlot(inv,slotId) | Native returns |
| GetInventory(inv,owner) | Native returns |
| GetInventoryItems(inv,owner) | Native returns |
| Search(inv,search,item,metadata) | Native returns |
| RegisterShop(shopTitle,invData,shopCoords,shopGroups) | true after call; normalizes name, inventory/items, slots, locations, groups; empty groups omitted |
| RegisterHook(event,callback,options) | nil for invalid types, otherwise native hook result |
| CreateTemporaryStash(properties) | Native returns |
| CustomDrop(prefix,items,coords,slots,maxWeight,instance,model) | Native returns |
| CreateDropFromPlayer(playerId) | Native returns |
| GetCurrentWeapon(inv) | Native returns |
| getInventoryImg(image) | nui://ox_inventory/web/images/image |

No-return native calls: setPlayerInventory(player,data), forceOpenInventory(playerId,invType,data), UpdateVehicle(oldPlate,newPlate), SetMaxWeight(inv,maxWeight), SetSlotCount(inv,slots), InspectInventory(target,source), ConfiscateInventory(source), ReturnInventory(source), ClearInventory(inv,keep), RegisterStash(id,label,slots,maxWeight,owner,groups,coords), SetDurability(inv,slot,durability), SetMetadata(inv,slot,metadata).

### RegisterUsableItem(item,cb,options)

Invalid item/callback returns false. Options: cancelUse defaults true; disableFrameworkFallback, disableInventoryHook, debug. Registers framework fallback if available and not self; protected result ~= false counts as registered. Registers useItem and usingItem hooks with itemFilter; nonthrowing registration counts as success regardless of native result. Returns boolean registered. Callback receives source,itemData with name and slot where available. Duplicate source:item:slot suppressed for 750ms per registration; default cancellation returns false for duplicates and nil callback results. Callback exceptions return false. Non-nil callback result forwarded. No hook IDs or unregister contract returned. Framework fallback supports dynamic items without consume.

OX compatibility: AddItems resolver requires SetItemDefinition; inserts missing definitions with runtime flag true; returns true,count or false,reason,count (partial changes possible). CreatePickup requires CustomDrop, valid known item and positive integer count; coordinates and routing bucket default from source; returns native drop result. Client displayMetadata resolver returns native export.

## QB client

| Signature | Contract |
|---|---|
| openInventory(invType,data) | Stash sets current stash and sends server event with id,weight,slots; other types send open event; no return |
| openNearbyInventory(), closeInventory() | Local events; no return |
| Items(itemName) | Shared.Items entry or entire catalog, including unknown item |
| useItem(data,cb), useSlot(slot), setStashTarget(id,owner) | Empty stubs |
| giveItemToTarget(serverId,slotId,count), weaponWheel(state) | Empty stubs |
| getCurrentWeapon() | nil |
| displayMetadata / DisplayMetadata | Explicit unavailable compatibility function |
| Search(search,item,metadata) | count→GetItemCount, otherwise native HasItem |
| GetItemCount(itemName,metadata,strict) | 1 or 0 based on HasItem, not actual quantity |
| GetPlayerItems() | PlayerData.items or {} |
| GetPlayerWeight(), GetPlayerMaxWeight() | 0, 120000 constants |
| GetSlotIdWithItem, GetSlotWithItem(itemName,metadata,strict) | nil |
| GetSlotIdsWithItem, GetSlotsWithItem(itemName,metadata,strict) | {} |
| GetResourceName() | qb-inventory |
| GetItemInfo(item) | {} if absent; name,label,stack=unique,weight,description,image |
| HasItem(item,requiredCount) | Native HasItem, default 1 |
| GetImagePath(item) | Optional StripPNG, checks png; NUI path or GitHub avatar fallback |
| getInventoryImg(image) | Raw NUI path |

Server-origin stash event pr_bridge:client:qb-inventory:openStash requires source==65535.

## QB server

Version flag initialized on own resource start from first character of qb-inventory version >=2; malformed/missing metadata may error. Nil flag selects old path.

| Signature | Contract |
|---|---|
| setPlayerInventory(player,data) | Stub |
| forceOpenInventory(playerId,invType,data) | Old/new stash/trunk/glovebox/shop dispatch; other types no return |
| UpdateVehicle(oldPlate,newPlate) | Old SQL path or new copy/clear/recreate glovebox and trunk; new path no return |
| Items(itemName) | Shared.Items or named entry/nil |
| AddItem(inv,item,count,metadata,slot,cb) | String inventory direct add count default 1; player path new version capacity check; native result, optional callback; numeric player ItemBox on success |
| RemoveItem(inv,item,count,metadata,slot) | false for string inventory; native result or false; metadata ignored; ItemBox on success |
| GetItem(inv,item,metadata,returnsCount) | Native GetItemByName or amount/0 if returnsCount; metadata ignored |
| CanCarryItem(inv,item,count,metadata) | true for string or old version; new native CanAddItem |
| GetItemCount(inv,itemName,metadata,strict) | First matching item amount or 0; filters ignored |
| GetInventory(inv) | Native result |
| ClearInventory(inv,keep) | Removes local stash record; old false; new true after ClearStash or missing inventory; keep ignored |
| RegisterStash(id,label,slots,maxWeight,owner,groups,coords) | Local weight/slots only; no return |
| GetResourceName() | qb-inventory |
| GetItemInfo(item) | {} or name,label,stack=unique,weight,description,image |
| GetItemBySlot(src,slot) | {} or name,label=name,weight,slot,count=amount,metadata=info,stack=unique,description |
| AddStashItems(id,items) | false for non-table; returns last add result, false for empty |
| AddTrunkItems(identifier,items) | false for non-table; creates trunk if absent, waits 1000ms, adds array entries; true without checking results |
| HasItem(src,item,requiredCount) | Native result, default 1 |
| OpenShop(src,shopTitle) | Old/new dispatch |
| RegisterShop(shopTitle,invData,shopCoords,shopGroups) | nil for missing input; true if already registered; repacks name,price,amount default 1000; native CreateShop, no return |
| OpenPlayerInventory(src,target) | Native call, no return |
| getInventoryImg(image) | NUI path using qbx_inventory if state contains start, else qb-inventory |

Old.OpenStash(src,_type,id) sends client event with local stash or defaults weight=5000,slots=20. Old.OpenShop(src,shopTitle) false if missing, otherwise event/no return. Old.UpdatePlate(oldplate,newplate) optional db.transaction on inventory_glovebox/inventory_trunk, optional jg-mechanic notification, true. Old.CanCarryItem always true; Old.ClearStash always false. New UpdateVehicle clears old stashes before creating replacements; no rollback or success verification. Both paths check jg-mechanic state != missing, not started. Shop groups stored locally but not passed to CreateShop.

## PS client

GetResourceName()→ps-inventory. GetItemCount(item,metadata,strict) sums matching amounts across QB PlayerData.items, ignores filters. HasItem(item,count,metadata,strict) native literal true, count default 1. GetPlayerItems()→items or {}; GetPlayerInventory alias. GetItemLabel(item)→QB definition label or item. GetImagePath(item)→nui://ps-inventory/html/images/item; getInventoryImg alias.

## PS server overrides

| Signature | Contract |
|---|---|
| AddItem(src,item,count,metadata,slot) | Native AddItem(src,item,count or 1,slot,metadata) ~= false |
| RemoveItem(src,item,count,metadata,slot) | Native RemoveItem(src,item,count or 1,slot) ~= false; metadata ignored |
| CanCarryItem() | true |
| GetItemCount(src,item) | Sum matching amounts from QB player items; 0 absent player |
| HasItem(src,item,count) | Native literal true |
| GetItem(src,item), GetItemBySlot(src,slot) | Native lookup |
| GetInventory(src) | PlayerData.items or {} |
| ClearInventory(), SetMetadata(), RegisterStash() | false stubs |
| OpenStash(src,id) | OpenInventory('stash',id,nil,src); true |
| Items(item) | QB definition or full catalog, including unknown item |
| GetItemLabel(item) | label or item |
| GetImagePath(item) | Checks png then webp, NUI path or empty string |

GetItemByName/GetInventoryItems/getInventoryImg rebound aliases. Shared factory supplies remaining methods; ClearPlayerInventory and SetItemMetadata retain original factory references despite overrides. AddStashItems/GetStashItems/ClearStash use dynamic overrides.

QB and PS server compatibility AddItems requires active qb framework and qb-core AddItems/GetCoreObject exports. Copies missing definitions, type=item, unique=(stack==false), default image name.png; returns true,0 if nothing to add, otherwise native AddItems result. Client compatibility empty: displayMetadata unsupported.

## Notas PT-BR

OX preserva retornos nativos na maioria das consultas, mas RemoveItem descarta retornos secundários. Registro de item utilizável pode considerar hook sem erro como sucesso mesmo sem confirmação. QB client GetItemCount é presença, não quantidade. QB AddStashItems retorna somente a última operação; AddTrunkItems não confirma inserções. PS soma quantidades mas não filtra metadados; capacidade sempre true. Em QB/PS stack=unique não equivale à semântica usual de empilhamento. Operações sem retorno ou com true fixo não confirmam persistência. Auditoria estática dos 12 arquivos, sem testes em execução.
