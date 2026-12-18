# Framework adapters — Default & Custom (1.4.16)

Sources: [Default](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/frameworks/default), [Custom](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/frameworks/custom).

## Default / Standalone

Client: playerSpawned sets loaded to true; no reset is defined in this adapter. GetPlayer() returns fullName, firstName (both native player name), lastName and dob (empty strings), gender ("Male"/"Female"), using cache.playerId and cache.ped. GetMoney(type) returns 0. GetJobInfo() returns grade=0 and empty gradeName/jobName/jobLabel. GetPlayerData() returns {}. GetPlayerJob() returns empty name/label/gradeLabel, grade=0, onduty=false. PlayerHasJob(jobName, grade) returns false. IsPlayerLoaded() returns loaded flag.

Server: GetCoords(source, withHeading) returns native vector3 or vec4 including heading; no explicit invalid-ped check. Other methods may be supplied by the normalizer, not this adapter.

PT-BR: o provider standalone não implementa economia ou empregos reais. O estado de carregamento depende de playerSpawned. GetCoords não valida explicitamente o ped.

## Custom — activation / ativação

Both files return early unless ActiveBridges["frameworks"] == "custom". This is an integration template, not a functioning persistence/economy implementation. Existing stubs can prevent normalizer fallbacks from being installed.
Ambos os arquivos exigem o provider custom ativo. Os métodos abaixo são defaults que devem ser substituídos por integrações reais.

## Custom client

| Signature | Return / retorno |
|---|---|
| GetResourceName() | "custom" |
| GetPlayerData(), GetPlayer() | {} |
| IsPlayerLoaded() | false |
| GetPlayerIdentifier(), GetPlayerGender() | nil |
| GetPlayerName() | {fullName="",firstName="",lastName=""} |
| GetPlayerDob() | "" |
| IsPlayerDead() | Native IsEntityDead(PlayerPedId()) |
| GetPlayerJob() | Empty job record, grade=0, onduty=false |
| GetJobInfo() | grade, gradeName, jobName, jobLabel mapped from job |
| PlayerHasJob(jobName, grade) | false |
| GetPlayerGroup() | "user" |
| GetClosestPlayer() | Client index, distance; -1,-1 when absent |
| GetClosestVehicle() | Handle, distance; 0,-1 when absent; native radius 100 |
| GetMoney(account), GetAccountBalance(account) | 0 |
| getPlayerMetadata(key), GetPlayerMetadata(key) | nil |
| Notify(message, kind, duration) | Bridge.notify.Notify result or false when absent |
| ShowTextUI(text), HideTextUI() | Adapter result if truthy, otherwise false |
| GetItemCount(itemName, metadata, strict) | 0 |
| HasItem(itemName, count, metadata, strict) | false |
| GetPlayerInventory() | {} |
| toggleOutfit(wear, outfits) | false |

## Custom server

| Signature | Return / retorno |
|---|---|
| GetResourceName() | "custom" |
| getPlayerFromId(source), GetPlayer(source), GetPlayerFromId(source), GetPlayerData(source) | nil |
| GetPlayerFromIdentifier(identifier), getPlayerSourceFromPlayer(player) | nil |
| GetIdentifier(source), GetPlayerIdentifier(source) | nil |
| getPlayerName(source) | "Unknown" |
| GetPlayerName(source) | Empty fullName/firstName/lastName record |
| getPlayerDOB(source), GetPlayerDob(source), getPlayerSex(source), GetPlayerGender(source), getPlayerHeight(source) | nil |
| GetCoords(source, withHeading) | nil if ped=0; vector3 or vector4 otherwise |
| getPlayerMetadata(source,key), GetPlayerMetadata(source,key) | nil |
| setPlayerMetadata(source,key,value), SetPlayerMetadata(source,key,value) | false |
| getPlayerGroup(source), GetPlayerGroup(source) | "user" |
| GetPlayerJob(source) | Empty job record, grade=0, onduty=false |
| getPlayerJob(source,dataType) | Requested truthy field or whole job table (including when field is false/nil) |
| SetPlayerJob(source,jobName,grade), SetPlayerDuty(source,onDuty), PlayerHasJob(source,jobName,grade) | false |
| GetJobCount(jobName) | 0 |
| GetFrameworkJobs(), GetFrameworkGangs() | {} |
| GetAllPlayers() | Array of numeric server IDs |
| getPlayerMoney(source,account), GetAccountBalance(source,account), GetPlayerAccountBalance(source,account) | 0 |
| addPlayerMoney(source,account,amount,reason), AddAccountBalance(source,account,amount,reason), AddPlayerAccountBalance(source,account,amount,reason) | false |
| removePlayerMoney(source,account,amount,reason), RemoveAccountBalance(source,account,amount,reason), RemovePlayerAccountBalance(source,account,amount,reason) | false |
| GetJobAccountBalance(account) | 0 |
| AddJobAccountBalance(account,amount,reason), RemoveJobAccountBalance(account,amount,reason) | false |
| addSocietyBalance(account,amount,reason), removeSocietyBalance(account,amount,reason) | Delegated job account result |
| RegisterCallback(name,callback) | Registers through PRCore.callback and returns true if available; otherwise false |
| RegisterUsableItem(itemName,callback) | false |
| AddItem(source,itemName,count,metadata,slot), RemoveItem(source,itemName,count,metadata,slot) | false |
| CanCarryItem(source,itemName,count,metadata), HasItem(source,itemName,count,metadata,strict) | false |
| GetItemCount(source,itemName,metadata,strict) | 0 |
| GetItemData(source,itemName,metadata,slot), GetItemByName(source,itemName,metadata,slot), GetItemBySlot(source,slot) | nil |
| GetPlayerInventory(source) | {} |
| ClearPlayerInventory(source), SetMetadata(source,slot,metadata) | false |
| GetItemLabel(itemName), GetItemlabel(itemName) | itemName |
| Items(itemName) | {} even with itemName: Lua's itemName and nil or {} always resolves to {} |
| GetWeapon(source,name) | 0 |
| CreateWeaponData(source,data,weaponData) | data unchanged |
| RemoveWeapon(source,data), AddWeapon(source,data) | false |
| GetOwnedVehicleOwner(plate), GetOwnedVehicleData(plate) | nil |
| DeleteOwnedVehicle(plate), InsertOwnedVehicle(plate,owner,vehicle) | false |
| GetPlayerNameByIdentifier(identifier) | "Unknown" |

## Integration notes / Notas

Implement native player lookup and identity first, then metadata, jobs, money, callbacks, inventory and owned vehicles. Do not interpret zero balances or false stub results as successful operations. Prefer dedicated inventory adapters. Validate account names money/cash, bank and black_money against the actual framework.

Implemente primeiro a identificação do jogador, depois metadados, empregos, economia e persistência. Os retornos padrão não confirmam operações reais. O método Items apresenta uma particularidade da expressão Lua que deve ser considerada na integração.

Static source audit only; no live FiveM tests. / Auditoria estática, sem testes em execução.
