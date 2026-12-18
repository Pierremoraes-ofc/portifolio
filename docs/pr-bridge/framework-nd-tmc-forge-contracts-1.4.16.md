# ND Core, TMC and Forge — adapter contracts (1.4.16)

Sources: [ND](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/frameworks/nd), [TMC](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/frameworks/tmc), [Forge](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/frameworks/forge).

Direct adapter behavior before normalizer additions. / Comportamento direto antes dos complementos do normalizador.

## ND and TMC — client

| Signature | ND | TMC |
|---|---|---|
| GetResourceName() | Not direct | core |
| GetPlayer() | Identity record fullName,firstName,lastName,dob,gender; requires player | Native PlayerData |
| GetPlayerData() | NDCore:getPlayer() | GetPlayer() |
| GetMoney(account) | cash/bank native fields; black positive inventory black_money count else cash; unknown nil | money maps to cash; money table field or 0 |
| GetJobInfo() | grade,gradeName,jobName,jobLabel with defaults | name,label,grade,gradeLabel or nil |
| GetPlayerJob() | name,label,grade,gradeLabel,onduty with defaults | name,label,grade,gradeLabel or nil |
| PlayerHasJob(jobName,grade) | Case-insensitive name and optional numeric minimum grade | Same |
| IsPlayerLoaded() | Native player ~= nil | Native IsPlayerLoaded result |
| getPlayerMetadata(key) | Not direct | Metadata field or nil |

TMC grade access assumes a grade object when grade is truthy; a numeric grade can cause indexing errors. ND black balance can represent ordinary cash.

## ND and TMC — server

| Signature | ND | TMC |
|---|---|---|
| GetResourceName() | ND_Core | core |
| getPlayerFromId(source), GetPlayer(source) | Native getPlayer(tonumber(source)) | Native Functions.GetPlayer(tonumber(source)) |
| GetPlayerFromId(source) | Direct alias | Not direct |
| GetPlayerData(source) | Not direct | PlayerData or nil |
| GetPlayerFromIdentifier(identifier) | Scan native players, exact identifier/id match or nil | Not direct |
| GetIdentifier(source) | identifier or nil | citizenid or nil |
| getPlayerSourceFromPlayer(player) | source or id or nil | Not direct |
| getPlayerName(source) | fullname or trimmed first/last; Unknown if absent | Trimmed first/last or empty string |
| GetPlayerName(source) | fullName,firstName,lastName record with empty defaults | Not direct |
| GetCoords(source,withHeading) | nil if ped=0; vector3/vector4 | vector3/vector4 without explicit ped validation |
| getPlayerDOB(source) | dob or birthdate or nil | charinfo.birthdate or nil |
| getPlayerSex(source) | gender or nil | charinfo.gender or nil |
| GetPlayerJob(source) | name,label,grade,gradeLabel,onduty with defaults | Job record or nil |
| getPlayerJob(source,dataType) | Truthy field or entire record | Truthy field or entire record; nil without job |
| SetPlayerJob(source,jobName,grade) | Boolean; native setJob result ~= false; default grade 0 | Protected SetJob; false,invalid_player or false,error; otherwise success ~= false, second result |
| SetPlayerDuty(source,onDuty) | setDuty or setJobDuty result ~= false; false,invalid_player/duty_unavailable | Protected SetJobDuty; false,invalid_player or false,error; otherwise result ~= false,result |
| PlayerHasJob(source,jobName,grade) | Exact case-sensitive name, optional numeric minimum grade | Case-insensitive name and optional numeric minimum grade |
| GetJobCount(jobName) | Count exact job matches from native filtered players | Not direct |
| GetAllPlayers() | Native player collection or {} (not necessarily source IDs) | Not direct |
| getPlayerGroup() | user | user |
| getPlayerMetadata(source,key) | Field or nil (false collapses to nil) | Field or nil |
| setPlayerMetadata(source,key,value) | setMetadata or setData result ~= false; otherwise false | SetMetaData or SetMeta native result; otherwise false |
| getPlayerMoney(source,account) | money→cash; PlayerData.money field or numeric native player field; default 0 | money→cash; PlayerData.money field or 0 |
| addPlayerMoney(source,account,amount,reason) | addMoney or Functions.AddMoney result ~= false; otherwise false | Functions.AddMoney result or false |
| removePlayerMoney(source,account,amount,reason) | deductMoney, removeMoney or Functions.RemoveMoney result ~= false; otherwise false | Functions.RemoveMoney result or false |
| RegisterUsableItem() | false | false |

ND aliases: GetPlayerIdentifier→GetIdentifier; GetPlayerDob→getPlayerDOB; GetPlayerGender→getPlayerSex; GetPlayerGroup→getPlayerGroup; GetPlayerMetadata→getPlayerMetadata; SetPlayerMetadata→setPlayerMetadata; GetAccountBalance/GetPlayerAccountBalance→getPlayerMoney; AddAccountBalance/AddPlayerAccountBalance→addPlayerMoney; RemoveAccountBalance/RemovePlayerAccountBalance→removePlayerMoney. Both money mutation implementations default reason to pr_bridge. ND relays ND:characterLoaded and ND:characterUnloaded to pr_bridge:server:OnPlayerLoaded and OnPlayerUnloaded respectively, using supplied source or event source.

PT-BR: ND retorna a coleção nativa em GetAllPlayers, não uma lista garantida de IDs. O setter ND pode considerar nil como sucesso; TMC retorna false em mutações monetárias cujo método nativo retorna nil. Ambos têm RegisterUsableItem como stub. Em getPlayerJob, o idiom Lua and/or devolve o registro inteiro quando o campo solicitado é falso ou ausente.

## Forge — startup and facade

Client and server assert matching PRCore.context and ActiveBridges.frameworks == forge, then load facade.lua. Loading the facade does not request a core object or wait for Forge. The normalized schema is selected by context. Each canonical method gets a shared wrapper; aliases refer to the same function. GetResourceName() returns forge-core without attachment. Other calls assert forgeConsumerService, invoke Ensure(), assert forgeNormalizedFacade and the canonical operation, then forward all arguments and return values unchanged. Missing integration or operation raises an error rather than returning a generic false.

PT-BR: a fachada é pré-alocada; o vínculo efetivo com Forge ocorre em fase posterior. Não é correto inferir assinaturas ou retornos dos métodos nativos apenas pelo schema. O contrato de encaminhamento preserva múltiplos retornos.

### Client normalized method identities

GetAccountBalance, GetClosestPlayer, GetClosestVehicle, GetItemCount, GetJobInfo, GetMoney, GetPlayer, GetPlayerData, GetPlayerDob, GetPlayerGender, GetPlayerGroup, GetPlayerIdentifier, getPlayerJob, GetPlayerJob, GetPlayerMetadata, GetPlayerName, GetResourceName, GetVehicleData, GetVehiclesByHash, HasItem, HideTextUI, IsPlayerDead, IsPlayerLoaded, IsSessionReady, Notify, PlayerHasJob, ShowTextUI, toggleOutfit.

Aliases: getPlayerFromId/GetPlayerFromId→GetPlayer; getPlayerMetadata→GetPlayerMetadata.

### Server normalized method identities

AddAccountBalance, AddItem, addMoney, AddPlayerStatus, AddPlayerToGang, AddPlayerToJob, addSocietyBalance, AddWeapon, CreateWeaponData, DeleteOwnedVehicle, GetAccountBalance, GetAllPlayers, GetCoords, GetFrameworkGangs, GetFrameworkJobs, GetIdentifier, getItemByName, GetItemCount, GetItemLabel, GetJobAccountBalance, GetJobCount, GetOfflinePlayer, GetOwnedVehicleData, GetOwnedVehicleOwner, GetPhoneProfile, GetPlayer, GetPlayerData, GetPlayerDob, getPlayerFromId, GetPlayerFromIdentifier, GetPlayerGender, GetPlayerGroup, getPlayerHeight, GetPlayerInventory, getPlayerJob, GetPlayerJob, GetPlayerMetadata, GetPlayerName, GetPlayerNameByIdentifier, getPlayerSourceFromPlayer, GetPlayerStatus, GetResourceName, GetVehicleData, GetVehiclesByHash, GetWeapon, HasItem, HasPermission, InsertOwnedVehicle, InventoryManagement, PlayerHasJob, RegisterCallback, RegisterUsableItem, RemoveAccountBalance, RemoveItem, RemovePlayerFromGang, RemovePlayerFromJob, removeSocietyBalance, RemoveWeapon, SetPlayerDuty, SetPlayerJob, SetPlayerMetadata, SetPlayerPrimaryGang, SetPlayerPrimaryJob, SetPlayerStatus, SetVehiclePersistence, takeMoney.

Aliases: AddPlayerAccountBalance/addPlayerMoney→AddAccountBalance; addPlayerStatus→AddPlayerStatus; GetItemlabel→GetItemLabel; GetPlayerAccountBalance/getPlayerMoney→GetAccountBalance; getPlayerDOB→GetPlayerDob; GetPlayerFromId→GetPlayer; getPlayerGroup→GetPlayerGroup; GetPlayerIdentifier→GetIdentifier; getPlayerMetadata→GetPlayerMetadata; getPlayerName→GetPlayerName; getPlayerSex→GetPlayerGender; getPlayerStatus→GetPlayerStatus; RemovePlayerAccountBalance/removePlayerMoney→RemoveAccountBalance; setPlayerMetadata→SetPlayerMetadata; setPlayerStatus→SetPlayerStatus.

## Validation scope

ND and TMC direct functions and aliases reviewed statically. Forge entrypoints, facade and consumer schema reviewed; downstream native operation signatures, return contracts and attachment lifecycle still require separate audit. No runtime FiveM testing.
