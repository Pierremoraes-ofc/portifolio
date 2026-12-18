# Quasar, CodeM and AK47 Inventory — 1.4.16

Source: [inventory adapters](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/inventories). Direct contracts before normalization; native returns depend on installed provider version.

## Quasar client (qs-inventory)

| Signature | Contract |
|---|---|
| openInventory(invType,data) | Stash: server open event then local current stash event; otherwise default server open event; no return |
| openNearbyInventory() | Default server open event, no return |
| closeInventory(), useItem(data,cb), useSlot(slot), setStashTarget(id,owner), giveItemToTarget(serverId,slotId,count) | Empty stubs |
| Items(itemName) | GetItemList entry or full list when no name |
| getCurrentWeapon() | Native GetCurrentWeapon returns |
| displayMetadata / DisplayMetadata | Explicit unavailable function |
| weaponWheel(state) | Native WeaponWheel, no return |
| Search(search,item,metadata) | Native Search(item or search), ignores metadata and search mode |
| GetItemCount(itemName,metadata,strict) | Search(itemName) or 0, ignores filters |
| GetPlayerItems() | Native getUserInventory |
| GetPlayerWeight(), GetPlayerMaxWeight() | Constant 0 |
| GetItemList(), GetWeaponList() | Native returns |
| isInventoryOpen() | Native inInventory |
| setInventoryDisabled(state) | Native call, no return |
| RegisterStash(id,slots,weight) | Native call, no return |
| setInClothing(state) | Native call, no return |
| CheckIfInventoryBlocked() | Native returns |
| getInventoryImg(image) | nui://qs-inventory/html/images/image |

## Quasar server

| Signature | Contract |
|---|---|
| setPlayerInventory(player,data) | Stub |
| forceOpenInventory(playerId,invType,data) | Extracts data.id or data; sends client SetCurrentStash and inventory:server:OpenInventory events; no return |
| UpdateVehicle(oldPlate,newPlate) | UpdateVehiclePlate, no return |
| Items(itemName) | Native list entry or full list |
| AddItem(inv,item,count,metadata,slot,cb) | First native result; callback receives result; native argument order count,slot,metadata |
| RemoveItem(inv,item,count,metadata,slot) | Native returns, reordered slot before metadata |
| GetItem(inv,item,metadata,returnsCount) | Scans native inventory, sums amount or returns first matching record; absent inventory 0 or nil; ignores metadata |
| CanCarryItem(inv,item,count,metadata) | Native CanCarryItem without metadata |
| GetItemCount(inv,itemName,metadata,strict) | GetItemTotalAmount or 0; ignores filters |
| GetInventory(inv) | Native returns |
| GetWeaponAttachmentItems(), GetItemLabel(item) | Native returns |
| RegisterUsableItem(item,cb,options) | false for invalid inputs or missing export; otherwise pcall success boolean |
| CreateUsableItem(item,cb) | Delegates RegisterUsableItem |
| SetItemMetadata(source,slot,metadata) | Native call, no return |
| GetTotalUsedSlots(source) | Native returns |
| RegisterStash(source,id,slots,weight) | Native call, no return; differs from generic signature |
| AddItemIntoStash(id,item,amount,slot,metadata,slots,maxWeight) | Native returns |
| RemoveItemIntoStash(id,item,amount,slot,slots,maxWeight) | Native returns |
| GetStashItems(id) | Native returns |
| ClearOtherInventory(type,id) | Native call, no return |
| getInventoryImg(image) | nui://qs-inventory/html/images/image |

Usable item callback receives source,itemData; missing name inserted, non-table converted to {name=item}. Callback protected; errors logged, helper returns false but outer callback discards all returns. options.debug controls logging. Registration does not verify native result or provide unregister handle. No duplicate suppression in this adapter.

## CodeM client (codem-inventory)

| Signature | Contract |
|---|---|
| openInventory(invType,data) | Local codem-inventory:client:openInventory event; ignores arguments |
| closeInventory() | Local closeInventory event |
| Items(itemName) | GetItemList entry or full list |
| getCurrentWeapon() | Calls getUserInventory then returns nil |
| Search(search,item,metadata) | Sum amount or 0 across exact name matches for item or search; ignores metadata/mode |
| GetItemCount(itemName,metadata,strict) | Search(nil,itemName), ignores filters |
| GetPlayerItems(), getUserInventory() | Native getUserInventory |
| GetItemList(), GetClientPlayerInventory() | Native returns |
| getInventoryImg(image) | nui://codem-inventory/html/images/image |

## CodeM server

| Signature | Contract |
|---|---|
| setPlayerInventory(player,data), forceOpenInventory(playerId,invType,data), UpdateVehicle(oldPlate,newPlate) | Empty stubs |
| Items(itemName) | Native list entry or full list |
| AddItem(inv,item,count,metadata,slot,cb) | First native result; optional callback; slot before metadata |
| RemoveItem(inv,item,count,metadata,slot) | Native returns; metadata ignored |
| GetItem(inv,item,metadata,returnsCount) | GetItemsTotalAmount or 0 when count requested; otherwise protected GetItemByName then GetItemsByName if error or falsy first result; ignores metadata |
| CanCarryItem(inv,item,count,metadata) | Protected CanCarryItem then CanAddItem only if first throws; first result or no values if both throw |
| GetItemCount(inv,itemName,metadata,strict) | GetItemsTotalAmount or 0; ignores filters |
| GetInventory(inv,source) | Native identifier/source lookup |
| HasItem(source,items,amount), GetTotalWeight(items) | Native returns |
| GetItemBySlot(source,slot), CheckItemValid(source,name,count) | Native returns |
| GetItemLabel(itemname), GetStashItems(stashid) | Native returns |
| SetItemBySlot(source,slot,itemdata), SaveInventory(source,offline), LoadInventory(source,identifier) | Native calls, no return |
| ClearInventory(source), UpdateStash(stashid,items) | Native calls, no return |
| SetInventoryItems(source,item,amount), SetItemMetadata(source,slot,metadata) | Native calls, no return |
| getInventoryImg(image) | nui://codem-inventory/html/images/image |

GetItem fallback may return a collection instead of a single item. Protected calls retain only first native result. No direct RegisterStash or usable-item registration.

## AK47 client (ak47_inventory)

| Signature | Contract |
|---|---|
| GetResourceName() | ak47_inventory |
| GetItemCount(item,metadata,strict) | GetAmount(item,metadata,strict==true) or 0 |
| HasItem(item,count,metadata,strict) | HasItems(item)==true; count and filters ignored |
| GetPlayerItems() | Native result or {} |
| GetItemLabel(item) | Native label or item |
| GetImagePath(item) | nui://ak47_inventory/web/build/images/item |

Aliases GetPlayerInventory→GetPlayerItems, getInventoryImg→GetImagePath.

## AK47 server overrides

| Signature | Contract |
|---|---|
| AddItem(src,item,count,metadata,slot) | AddItem(src,item,count or 1,slot,metadata) ~= false |
| RemoveItem(src,item,count,metadata,slot) | RemoveItem(src,item,count or 1,slot) ~= false; metadata ignored |
| CanCarryItem(src,item,count) | CanAddItem(src,item,count or 1)==true |
| GetItemCount(src,item,metadata,strict) | GetAmount(src,item,metadata,strict==true) or 0 |
| HasItem(src,items,count) | HasItems(src,items): numeric >= count or 1, otherwise literal true |
| GetItem(src,item,metadata,strict) | Native GetItem with strict==true |
| GetInventory(src) | GetInventoryItems or {} |
| ClearInventory(src) | ClearInventory(src,src); true without result check |
| SetMetadata(src,slot,metadata) | SetItemInfo result ~= false |
| RegisterStash(id,label,slots,maxWeight) | Stores Stashes[id]=true; CreateInventory with type stash, slots default 50, maxWeight default 50000; result ~= false |
| OpenStash(src,id) | OpenInventory result ~= false |
| Items(item) | Native returns |
| GetItemLabel(item) | Native label or item |
| GetImagePath(item) | Checks png then webp in web/build/images; NUI URI or empty string |

GetItemByName/GetInventoryItems/getInventoryImg rebound aliases. Inherits shared compatibility factory GetResourceName, GetItemBySlot, AddStashItems, GetStashItems, ClearStash and original ClearPlayerInventory/SetItemMetadata aliases. These aliases do not automatically follow overrides. Stash record is set before native confirmation; owner/groups/coords not forwarded. Numeric HasItems result supported only on server.

## Compatibility and validation

All three providers return empty server and client compatibility resolver tables. No verified runtime item-definition reload, pickup or displayMetadata contract; configure normalized exports via Config.compatServices.inventories.<provider>. Adding an inventory item is not defining an item.

PT-BR: Quasar usa assinatura server RegisterStash(source,id,slots,weight), diferente do contrato genérico. Seu callback de item utilizável descarta o retorno do consumidor. CodeM tenta CanAddItem somente se CanCarryItem lançar erro; false não aciona fallback. GetItem pode retornar coleção. AK47 client HasItem ignora quantidade e metadados; server aceita resultado numérico. Operações com ~=false consideram nil sucesso. Métodos sem retorno não confirmam persistência. Auditoria estática dos 12 arquivos; sem testes FiveM ou alteração funcional.
