# Forge server and normalization factories — 1.4.16

Sources: [server_factory.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/frameworks/forge/server_factory.lua), [normalization_factory.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/frameworks/forge/normalization_factory.lua).

## Server factory lifecycle

Requires isCurrent, core and native ports; optional inventory, banking, db, callback; decode required when JSON is read. Recursively scopes port tables with cycle preservation. Calls are guarded, pending counted, errors propagated and multiple returns preserved. Outer stale/closed wrappers return no values. Close() returns true; Progress() returns phase,pending,complete (closed and zero pending). OperationalReady initially false.

## Server direct methods

| Signature | Return / behavior |
|---|---|
| RegisterCallback(name,cb) | Optional callback.register; no return |
| RegisterUsableItem(item,cb) | core.CreateUseableItem; no return |
| GetWeapon(source,name) | Inventory delegation or item.amount/0 |
| GetIdentifier(source) | citizenid or nil |
| getPlayerFromId(source) | core.GetPlayer(tonumber(source)) |
| GetPlayerFromIdentifier(identifier) | core.GetPlayerByCitizenId |
| GetOfflinePlayer(identifier) | Native offline lookup |
| getPlayerSourceFromPlayer(Player) | PlayerData.source |
| getPlayerName(source) | Full name or Unknown |
| getPlayerHeight(source) | "/" |
| GetCoords(source,withHeading) | vector3 or vec4; no explicit ped check |
| getPlayerDOB(source) | birthdate or nil |
| getPlayerSex(source) | m for gender 0 or missing player, otherwise f |
| getPlayerMetadata(source,meta) | Metadata value or nil |
| setPlayerMetadata(source,meta,value) | SetMetaData; no return |
| GetPlayerStatus(source,status) | Native value or nil,error |
| SetPlayerStatus(source,status,value) | result ~= false or false,error |
| AddPlayerStatus(source,status,amount) | result ~= false or false,error |
| addSocietyBalance(job,amount) | Optional banking.addAccountMoney; no return |
| removeSocietyBalance(job,amount) | Optional banking.removeAccountMoney; no return |
| GetPlayer(source) | Native player |
| GetPlayerData(source) | PlayerData or nil |
| HasPermission(source,permissions) | Protected native check; literal true only |
| getItemByName(source,name) | Inventory.GetItem or native item; nil without player |
| CreateWeaponData(source,data,weaponData) | Inventory delegation or unchanged data |
| RemoveWeapon(source,data) | Delegation or RemoveItem(data.weapon,1) result/false |
| AddWeapon(source,data) | Delegation or AddItem(data.weapon,1) result/false |
| getPlayerGroup(source) | user |
| getPlayerJob(source,dataType) | label/name/grade/gradeLabel or nil |
| GetPlayerJob(source) | Native job or nil |
| SetPlayerJob(source,jobName,grade) | Protected SetJob; success == true, second result; false,error on exception |
| SetPlayerDuty(source,onDuty) | Protected SetJobDuty; result ~= false,result; false,error on exception |
| AddPlayerToJob(citizenid,jobName,grade) | Protected native call |
| RemovePlayerFromJob(citizenid,jobName) | Protected native call |
| SetPlayerPrimaryJob(citizenid,jobName) | Protected native call |
| AddPlayerToGang(citizenid,gangName,grade) | Protected native call |
| RemovePlayerFromGang(citizenid,gangName) | Protected native call |
| SetPlayerPrimaryGang(citizenid,gangName) | Protected native call |
| PlayerHasJob(source,jobName,grade) | jobs map then primary job; optional minimum grade |
| getPlayerMoney(source,moneyWallet) | Native GetMoney |
| addPlayerMoney(source,moneyWallet,amount,reason) | Native AddMoney result |
| removePlayerMoney(source,moneyWallet,amount,reason) | Native RemoveMoney result |
| InventoryManagement(source,data) | valid=true, label=item, weight=0, count=amount/0, add/remove=no return; nil without player |
| GetOwnedVehicleOwner(plate) | citizenid or nil from player_vehicles |
| GetOwnedVehicleData(plate) | {props=decode(mods)} or nil |
| DeleteOwnedVehicle(plate) | SQL delete if db exists; no return |
| InsertOwnedVehicle(plate,owner,vehicle) | Online owner source, decoded plate/model required; inserts model as vehicle/hash, state=0; no return |
| GetPlayerNameByIdentifier(identifier) | Online name, SQL players.charinfo, or Unknown |
| takeMoney(src,amount,reason) | Cash then bank separately; true after invoking removal, false if insufficient |
| addMoney(src,amount,account,reason) | Native AddMoney; no return |

Membership methods return success == true, second native result; exceptions false,error. Add membership and SetPlayerJob coerce grade to number or 0. Status aliases lowercase getPlayerStatus/setPlayerStatus/addPlayerStatus share functions. Money maps money→cash, black_money→blackmoney; mutation reason defaults Unknown. takeMoney does not verify removal success. SQL mutations do not return confirmation. Insert uses embedded plate. Inventory valid and weight are placeholders.

## Normalization factory lifecycle and precedence

Requires framework, side, isCurrent, core, native, resourceName. Optional inventory, banking, notify, textui. Copies base methods, preserving aliases by function identity; fills missing methods only. Port scoping here is shallow. Outer wrappers return no values when closed/stale. Close true; Progress phase/pending/complete. This is not the generic compatibility installer.

### Shared additions

GetResourceName() returns supplied resource. GetVehiclesByHash(model) passes numeric model or joaat(model), nil for absent model, to core. GetVehicleData(model) accepts string/number only and delegates, otherwise nil. Server SetVehiclePersistence(vehicle,enabled) rejects missing/zero/nonexistent entity; calls EnablePersistence or DisablePersistence, returns result ~= false.

Alias families (existing functions take precedence): GetPlayer/getPlayerFromId/GetPlayerFromId; GetIdentifier/GetPlayerIdentifier; GetPlayerName/getPlayerName; GetPlayerDob/getPlayerDOB; GetPlayerGender/getPlayerSex; GetPlayerGroup/getPlayerGroup; GetPlayerMetadata/getPlayerMetadata; SetPlayerMetadata/setPlayerMetadata; GetPlayerStatus/getPlayerStatus; SetPlayerStatus/setPlayerStatus; AddPlayerStatus/addPlayerStatus; GetPlayerAccountBalance/getPlayerMoney/GetAccountBalance; AddPlayerAccountBalance/addPlayerMoney/AddAccountBalance; RemovePlayerAccountBalance/removePlayerMoney/RemoveAccountBalance; GetItemLabel/GetItemlabel. Alias installation does not overwrite existing methods.

### Server fallback methods (only if missing)

| Signature | Contract |
|---|---|
| GetPlayerData(source) | Alias GetPlayer |
| GetPhoneProfile(source) | nil without data or nonempty identifier; otherwise source numeric, identifier string, optional phoneNumber string, firstname,lastname |
| GetPlayerStatus(source,status) | Metadata lookup |
| SetPlayerStatus(source,status,value) | false,status_unavailable if no setter; otherwise result ~= false |
| AddPlayerStatus(source,status,amount) | Read numeric status or 0, add numeric amount or 0, clamp 0..100, delegate setter |
| GetFrameworkJobs(), GetFrameworkGangs() | Protected core.GetJobs/GetGangs result or {} |
| GetPlayerFromIdentifier(identifier) | Online source scan, exact identifier match |
| GetPlayerJob(source) | Legacy table or assembled name,label,grade,gradeLabel |
| getPlayerJob(source,dataType) | Alias GetPlayerJob if missing |
| SetPlayerJob(source,jobName,grade) | Try Functions.SetJob, setJob, setGroup; false without player; protected success ~= false, second result or false,error |
| SetPlayerDuty(source,onDuty) | Try Functions.SetJobDuty,setDuty,setJobDuty,set('onduty',...); same protected result |
| AddPlayerToJob(identifier,jobName,grade) | Numeric source or online identifier; false,player_not_online or SetPlayerJob result |
| RemovePlayerFromJob(identifier) | Same lookup, set unemployed grade 0 |
| SetPlayerPrimaryJob | Alias AddPlayerToJob |
| AddPlayerToGang(identifier,gangName,grade) | Native SetGang/setGang result; false with player_not_online,invalid_player or gang_unavailable |
| RemovePlayerFromGang(identifier) | AddPlayerToGang(identifier,'none',0) |
| SetPlayerPrimaryGang | Alias AddPlayerToGang |
| PlayerHasJob(source,jobName,grade) | Case-insensitive primary job and optional numeric minimum grade |
| GetAllPlayers() | Numeric server ID array |
| GetJobCount(jobName) | Exact job name, excludes onduty == false |

Phone number precedence: charinfo.phone, data.phone_number, data.phonenumber, metadata.phoneNumber, metadata.phone. Names come from charinfo/data or table-valued GetPlayerName. Native server status and membership methods normally take precedence over these fallbacks.

Inventory delegation if available: AddItem, RemoveItem, CanCarryItem, GetItemCount, HasItem, GetItemData/GetItemByName→GetItem, GetItemBySlot, GetPlayerInventory→GetInventoryItems or GetInventory, ClearPlayerInventory→ClearInventory, SetMetadata, GetItemLabel/GetItemlabel, Items, RegisterUsableItem. Banking delegation if resource name differs from framework: GetJobAccountBalance, AddJobAccountBalance, RemoveJobAccountBalance. Delegated signatures/returns belong to selected provider.

### Client fallback methods (only if missing)

| Signature | Contract |
|---|---|
| GetPlayerData() | Alias GetPlayer |
| GetPlayerIdentifier() | citizenid, identifier or charId |
| GetPlayerName() | Trimmed fullName,firstName,lastName record |
| GetPlayerGender() | male for 0/m/M/male, female for other nonnil values, nil otherwise |
| GetPlayerDob() | birthdate/dateofbirth or empty string |
| IsPlayerLoaded() | Nonempty player data |
| IsPlayerDead() | Native dead or data.dead/metadata.isdead/metadata.dead; may return nil |
| GetPlayerJob() | Primary job or jobs[1]; name,label,grade,gradeLabel,onduty |
| getPlayerJob(dataType) | Truthy requested field or whole job |
| PlayerHasJob(jobName,grade) | Case-insensitive name and optional numeric minimum grade |
| GetPlayerGroup() | group or user |
| GetClosestPlayer() | Client index,distance; -1,-1 if absent |
| GetClosestVehicle() | Handle,distance; 0,-1 if absent; radius 100 |
| Notify(message,kind,duration) | Optional notify.Notify with description,type,duration; delegated result or nil |
| ShowTextUI(text), HideTextUI() | Optional textui.Show/Hide result or nil |
| GetAccountBalance(account) | GetMoney(account) if present; otherwise money→cash and data.money field/0 |

Client inventory delegation when resource differs from framework: GetItemCount, HasItem, GetPlayerInventory (GetPlayerItems or GetPlayerInventory). Actual public facade exposure is restricted by consumer_schema, not every factory method.

## Notas PT-BR

O normalizador preserva funções existentes, inclusive stubs. Não confunda o retorno nativo com o fallback. As operações de status por metadados não são atômicas; o servidor Forge usa operações nativas quando presentes. Os fallbacks de associação a empregos/gangs podem substituir o emprego principal em vez de manter múltiplos vínculos. A fachada pública expõe apenas o schema autorizado. Auditoria estática dos dois arquivos; endpoints externos e testes em execução não foram validados.
