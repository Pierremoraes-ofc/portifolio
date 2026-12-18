# QBCore / QBox — adapter contracts (1.4.16)

Sources: [QB](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/frameworks/qb), [QBX](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/frameworks/qbx).

These are direct adapter contracts before normalizer additions. / Contratos diretos antes dos complementos do normalizador.

## Client

| Signature | QB | QBX |
|---|---|---|
| GetPlayer() | Identity record fullName, firstName, lastName, dob, gender; requires charinfo | Same record or {} without charinfo |
| GetPlayerData() | Native player data | Cache snapshot or QBX.PlayerData; {} when session explicitly unauthenticated |
| GetMoney(type) | cash/bank; black returns cash; unknown nil | cash/bank default 0; black uses positive black_money item count else cash; unknown nil |
| GetJobInfo() | grade, gradeName, jobName, jobLabel | Same or {} without job |
| GetPlayerJob() | Native job or nil | Snapshot job or nil |
| PlayerHasJob(jobName,grade) | Case-insensitive name, optional minimum grade | Lowercases requested name only; checks primary job, optional minimum grade |
| IsPlayerLoaded() | PlayerData ~= nil, even empty table | citizenid or identifier present |
| IsSessionReady() | Not directly implemented | Protected native IsPlayerLoaded; literal true only |
| getCharacterName() | {first,last}, empty strings for missing fields | Not directly implemented |
| getPlayerMetadata(meta) | Metadata value; assumes metadata exists | Value or nil |
| toggleOutfit(wear,outfits) | No return; qb-clothing events | Same; empty snapshot does not protect against missing charinfo |

QBX consumes producer events: OnPlayerLoaded, OnPlayerUnload, SetPlayerData, OnJobUpdate, OnGangUpdate, SetDuty, setGroups, statusChanged and OnMoneyChange. No startup pull or polling. Status event updates health, armor, hunger, thirst, stress and oxygen. Authenticated character and world-ready session are distinct.

PT-BR: QBX consome snapshots e eventos do produtor, sem polling inicial. IsPlayerLoaded indica personagem identificado, enquanto IsSessionReady consulta o estado nativo. O saldo black pode representar dinheiro comum nos dois providers; não é uma garantia de saldo ilícito.

## Server — identity, state and callbacks

| Signature | QB | QBX |
|---|---|---|
| RegisterCallback(name,cb) | CreateCallback; no return | PRCore.callback.register if available; no return |
| RegisterUsableItem(item,cb) | CreateUseableItem; no return | Native CreateUseableItem; no return |
| GetIdentifier(source) | citizenid or nil | citizenid or nil |
| getPlayerFromId(source) | Native player, numeric conversion | Same |
| GetPlayer(source) | Native player | Native player |
| GetPlayerData(source) | PlayerData or nil | Same |
| GetPlayerFromIdentifier(identifier) | GetPlayerByCitizenId | Same |
| GetOfflinePlayer(identifier) | Not direct | Native offline player result |
| getPlayerSourceFromPlayer(Player) | PlayerData.source | Same |
| getPlayerName(source) | Full name, requires player | Full name or Unknown |
| getPlayerHeight(source) | "/" | "/" |
| GetCoords(source,withHeading) | vector3 or vec4 | Same; no explicit invalid ped check |
| getPlayerDOB(source) | birthdate, requires player | birthdate or nil |
| getPlayerSex(source) | m for gender 0 else f | Same; missing player m |
| getPlayerMetadata(source,meta) | Value or nil | Same |
| setPlayerMetadata(source,meta,value) | SetMeta; no return | SetMetaData; no return |
| GetPlayerStatus(source,status) | Not direct | Native value or nil,error on exception |
| SetPlayerStatus(source,status,value) | Not direct | result ~= false or false,error |
| AddPlayerStatus(source,status,amount) | Not direct | result ~= false or false,error |
| getPlayerGroup(source) | Comma-separated permission keys or user | Always user |
| HasPermission(source,permissions) | Not direct | Protected native check; literal true only |

QBX lowercase status aliases getPlayerStatus, setPlayerStatus, addPlayerStatus point to uppercase methods. Native status operations avoid read-modify-write races in bridge metadata. QB permission key order is not guaranteed.

## Server — jobs and gangs

| Signature | QB | QBX |
|---|---|---|
| getPlayerJob(source,dataType) | label/name/grade/gradeLabel or nil | Same; assumes job exists for valid player |
| GetPlayerJob(source) | Native job or nil | Same |
| SetPlayerJob(source,jobName,grade) | false,invalid_player if unavailable; protected result ~= false, second native result | Protected literal success == true, second native result |
| SetPlayerDuty(source,onDuty) | false,invalid_player if unavailable; result ~= false,result | Protected result ~= false,result |
| PlayerHasJob(source,jobName,grade) | Primary job, case-insensitive, minimum grade | jobs map then primary job; minimum grade |
| AddPlayerToJob(citizenid,jobName,grade) | Not direct | Protected native call |
| RemovePlayerFromJob(citizenid,jobName) | Not direct | Protected native call |
| SetPlayerPrimaryJob(citizenid,jobName) | Not direct | Protected native call |
| AddPlayerToGang(citizenid,gangName,grade) | Not direct | Protected native call |
| RemovePlayerFromGang(citizenid,gangName) | Not direct | Protected native call |
| SetPlayerPrimaryGang(citizenid,gangName) | Not direct | Protected native call |

All six QBX membership operations return success == true, second native result; exceptions return false,error. Add operations convert grade to number or 0. Both duty setters enable only literal true. QBX client checks primary job while server can check multiple jobs.

## Server — economy

| Signature | QB | QBX |
|---|---|---|
| getPlayerMoney(source,moneyWallet) | money→cash, bank→bank, black_money→blackmoney; unknown nil | Same aliases; forwards other accounts to native GetMoney |
| addPlayerMoney(source,moneyWallet,amount[,reason]) | Native AddMoney, no return, no reason parameter | Native AddMoney result; default reason Unknown |
| removePlayerMoney(source,moneyWallet,amount[,reason]) | Native RemoveMoney, no return | Native RemoveMoney result; default reason Unknown |
| addSocietyBalance(job,amount) | qb-banking GetAccount then AddMoney; no return | Renewed-Banking addAccountMoney; no return |
| removeSocietyBalance(job,amount) | qb-banking GetAccount then RemoveMoney; no return | Renewed-Banking removeAccountMoney; no return |
| takeMoney(src,amount,reason) | Not direct | Checks cash then bank separately; true after invoking removal, false if neither sufficient; does not verify removal result |
| addMoney(src,amount,account,reason) | Not direct | Native AddMoney; no return |

PT-BR: operações QB sem retorno não confirmam sucesso. takeMoney não combina contas nem verifica o resultado da remoção. Valide valores e contas antes de chamar. O teste do proxy exports de Renewed-Banking não confirma que o recurso está iniciado.

## Server — inventory and weapons

| Signature | QB | QBX |
|---|---|---|
| GetWeapon(source,name) | Inventory.GetWeapon or native item amount/0 | Bridge.inventory delegation or amount/0 including missing player |
| getItemByName | (name): references xPlayer not defined locally; may error | (source,name): inventory GetItem or native lookup; nil without player |
| CreateWeaponData(source,data,weaponData) | Inventory delegation or unchanged data | Bridge.inventory delegation or unchanged data |
| RemoveWeapon(source,data) | Delegation or native RemoveItem(data.weapon,1) | Delegation or native result, false for absent player/falsy result |
| AddWeapon(source,data) | Delegation or native AddItem(data.weapon,1) | Delegation or native result, false for absent player/falsy result |
| InventoryManagement(source,data) | valid: catalog membership; label/weight: catalog fields; count: amount/0; add/remove: no return | nil without player; valid: true; label: item name; count: amount/0; weight: 0; add/remove: no return |

QB catalog label/weight may error for unknown items. QB Inventory global must exist for weapon delegation checks. QBX valid/weight are placeholders, not actual inventory validation.

## Server — owned vehicles

| Signature | QB | QBX |
|---|---|---|
| GetOwnedVehicleOwner(plate) | citizenid or nil | Same |
| GetOwnedVehicleData(plate) | {props=json.decode(mods)} or nil | Same |
| DeleteOwnedVehicle(plate) | DELETE if DreamCore.DeleteVehicle, otherwise state=2; no return | DELETE when Bridge.db exists; no return |
| InsertOwnedVehicle(plate,owner,vehicle) | Online owner server ID; JSON vehicle with plate/model; insert using spawn code resolved from hash if DreamCore.DeleteVehicle, otherwise state=0 update; no return | Online owner server ID; JSON vehicle with plate/model; insert model into vehicle and hash, state=0; no return |
| GetPlayerNameByIdentifier(identifier) | Online name then database charinfo then Unknown | Same |

Requires Bridge.db and compatible players/player_vehicles schema. QB insertion also depends on DreamCore and legacy Utils/Locales on error paths. JSON decoding is not protected here. Insert uses embedded JSON plate, not necessarily the separate plate argument. Neither provider returns database mutation confirmation.

PT-BR: a exclusão QB pode apenas alterar o estado, enquanto QBX remove o registro. A inserção QB resolve o spawn code pelo hash; QBX grava o modelo diretamente. Não interprete ausência de retorno como confirmação de persistência.

## Scope / Escopo

Static review of all direct functions and status aliases in the four adapter files. No runtime tests or changes to PR Bridge source. Normalizer additions and compatibility layers have separate contracts.
Auditoria estática das funções diretas e aliases de status; sem testes FiveM ou alterações no código funcional.
