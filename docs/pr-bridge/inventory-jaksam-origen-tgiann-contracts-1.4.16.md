# Jaksam, Origen and TGIANN Inventory — 1.4.16

Source: [inventory adapters](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/inventories). Direct contracts before normalization. Native returns depend on provider version.

## Jaksam client

| Signature | Contract |
|---|---|
| GetResourceName() | jaksam_inventory |
| GetItemCount(item,metadata,strict) | getTotalItemAmount(item) or 0; filters ignored |
| HasItem(item,count,metadata,strict) | Total amount >= count or 1; filters ignored |
| GetPlayerItems() | getInventory() or {} |
| GetItemLabel(item) | getItemLabel or item |
| GetImagePath(item) | getItemImagePath or empty string |

Aliases GetPlayerInventory→GetPlayerItems, getInventoryImg→GetImagePath.

## Jaksam server overrides

| Signature | Contract |
|---|---|
| AddItem(src,item,count,metadata,slot) | addItem(src,item,count or 1,metadata,slot) ~= false |
| RemoveItem(src,item,count,metadata,slot) | removeItem with same argument order, result ~= false |
| CanCarryItem(src,item,count) | canCarryItem(src,item,count or 1)==true |
| GetItemCount(src,item) | getTotalItemAmount(src,item,nil,true) or 0 |
| HasItem(src,item,count) | hasItem(src,item,count or 1)==true |
| GetInventory(src) | getInventory(src) or {} |
| ClearInventory(src) | clearInventory result ~= false |
| SetMetadata(src,slot,metadata) | setItemMetadataInSlot result ~= false |
| RegisterStash(id,label,slots,maxWeight,owner,groups,coords) | Sets local Stashes[id]=true; registerStash with id,label,maxSlots,maxWeight,isPrivate,allowedJobs,coords; result ~= false |
| OpenStash(src,id) | forceOpenInventory result ~= false |
| Items(item) | getStaticItem(item) or getStaticItemsList(); missing item may return full catalog |
| GetItemLabel(item) | getItemLabel or item |
| GetImagePath(item) | getItemImagePath or empty string |

isPrivate is true for any owner other than nil/false; owner identity not forwarded. allowedJobs built with ipairs(groups), mapping each array value to true; keyed job/grade maps not preserved. Local stash recorded before native result. GetInventoryItems and getInventoryImg rebound. Shared factory supplies GetResourceName, GetItem/GetItemByName, GetItemBySlot, AddStashItems/GetStashItems/ClearStash and original ClearPlayerInventory/SetItemMetadata aliases. Original aliases do not automatically follow overrides.

## Origen client

| Signature | Contract |
|---|---|
| openInventory(invType,data), openNearbyInventory(), closeInventory() | Empty stubs |
| Items(itemName) | Native Items returns |
| useItem(data,cb), useSlot(slot), setStashTarget(id,owner) | Empty stubs |
| getCurrentWeapon() | nil |
| displayMetadata / DisplayMetadata | Explicit unavailable function |
| giveItemToTarget(serverId,slotId,count), weaponWheel(state) | Empty stubs |
| Search(search,item,metadata) | GetItemCount(item,metadata) for count mode, otherwise GetItemCount(item or search,metadata); numeric count, not slot search |
| GetItemCount(itemName,metadata,strict) | Native GetItemCount(itemName) or 0; filters ignored |
| GetPlayerItems() | GetInventory() or {} |
| GetPlayerWeight(), GetPlayerMaxWeight() | Constant 0 |
| getItemInfo(item) | Native Items returns |
| getInventoryImg(image) | nui://origen_inventory/html/images/image |

## Origen server

| Signature | Contract |
|---|---|
| setPlayerInventory(player,data), UpdateVehicle(oldPlate,newPlate) | Empty stubs |
| forceOpenInventory(playerId,invType,data) | Native OpenInventory; stash extracts data.id or data; returns native results |
| Items(itemName) | Native returns |
| AddItem(inv,item,count,metadata,slot,cb) | First native result, count defaults 1, slot ignored; optional callback receives result |
| RemoveItem(inv,item,count,metadata,slot) | First native result or false; count defaults 1 |
| GetItem(inv,item,metadata,returnsCount) | Count mode GetItemCount(inv,item) or 0; otherwise native GetItem with metadata |
| CanCarryItem(inv,item,count,metadata) | Protected CanCarryItem then canCarryItem only if first throws; first result or no values if both throw |
| GetItemCount(inv,itemName,metadata,strict) | Native count or 0; filters ignored |
| GetInventory(inv) | Native getInventory returns |
| RegisterUsableItem(item,cb,options) | false for invalid item/callback; otherwise pcall success boolean for CreateUseableItem registration |
| CreateUsableItem(item,cb) | Delegates RegisterUsableItem |
| setItemMetadata(src,slot,metadata) | Native setMetadata, no return |
| getItemInfo(item) | Native Items returns |
| getInventoryImg(image) | nui://origen_inventory/html/images/image |

Usable callback receives source,itemData; inserts name if absent, converts non-table to {name=item}. Protected callback returns first consumer result or false on exception. options.debug controls logging. No duplicate suppression or unregister handle. Native registration result ignored; no exception counts as success. No direct RegisterStash or ClearInventory implementation.

## TGIANN client

| Signature | Contract |
|---|---|
| GetResourceName() | tgiann-inventory |
| GetItemCount(item,metadata,strict) | GetItemCount(item,metadata,strict==true) or 0 |
| HasItem(item,count,metadata,strict) | HasItem(item,count or 1)==true; filters ignored |
| GetPlayerItems() | Native result or {} |
| GetItemLabel(item) | item unchanged |
| GetImagePath(item) | nui://inventory_images/images/item |

Aliases GetPlayerInventory→GetPlayerItems, getInventoryImg→GetImagePath.

## TGIANN server overrides

| Signature | Contract |
|---|---|
| AddItem(src,item,count,metadata,slot) | Calls AddItem(src,item,count or 1,slot,metadata,false); true regardless of native result |
| RemoveItem(src,item,count,metadata,slot) | Calls RemoveItem(src,item,count or 1,slot,metadata); true |
| CanCarryItem(src,item,count) | Native literal true, count defaults 1 |
| GetItemCount(src,item) | Native count or 0 |
| HasItem(src,item,count) | Native literal true, count defaults 1 |
| GetItem(src,item,metadata) | Native GetItemByName |
| GetItemBySlot(src,slot,metadata) | Native returns |
| GetInventory(src) | GetPlayerItems(src) or {} |
| ClearInventory(src) | Native call, true |
| SetMetadata(src,slot,metadata) | false if slot absent; SetItemData(src,item.name,slot,metadata), then true |
| RegisterStash(id,label,slots,maxWeight) | Local Stashes[id]=true; native call, true |
| OpenStash(src,id) | ForceOpenInventory(src,'stash',id), true |
| GetStashItems(id) | GetSecondaryInventoryItems('stash',id) or {} |
| Items(item) | Native first result or {} |
| GetItemLabel(item) | Native label or item |
| GetImagePath(item) | Checks inventory_images/images/item.png then webp; NUI URI or empty string |

GetItemByName/GetInventoryItems/getInventoryImg rebound aliases. Shared factory supplies GetResourceName, AddStashItems, ClearStash and original ClearPlayerInventory/SetItemMetadata aliases. ClearStash delegates ClearInventory(id), not a verified secondary-inventory clear. RegisterStash ignores owner/groups/coords. Fixed true means call completed without throwing, not native confirmation. Image paths depend on separate inventory_images resource.

## Compatibility

All three providers have empty server/client compatibility resolver tables. Runtime definition creation/reload, pickup and displayMetadata require configured provider contracts under Config.compatServices.inventories.<provider>. No verified native implementation in these files.

## Notas PT-BR

Jaksam converte grupos somente a partir de arrays, sem preservar mapas de cargos e níveis; owner vira indicador de privacidade. Origen mantém stubs client e retorna contagem mesmo em outros modos de Search; fallback de capacidade ocorre apenas em exceções. TGIANN retorna true fixo em várias mutações e usa recurso separado inventory_images. Aliases herdados podem manter implementações anteriores ao override. Retorno ~=false aceita nil. Auditoria estática dos 12 arquivos, sem testes FiveM nem alteração funcional.
