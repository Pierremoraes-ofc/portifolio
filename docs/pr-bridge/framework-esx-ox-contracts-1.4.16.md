# ESX Legacy & OX Core — adapter contracts (1.4.16)

Sources: [ESX](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/frameworks/esx), [OX](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/frameworks/ox).
Both adapters require the matching ActiveBridges.frameworks key and load native objects through runtime/native_object. ESX uses es_extended:getSharedObject(); OX requires @ox_core.lib.init.
Contratos diretos, antes dos fallbacks do normalizador.

## Client

| Signature | ESX | OX |
|---|---|---|
| GetPlayer() | {fullName,firstName,lastName,dob,gender} from PlayerData; requires initialized data | Same shape using player.get; dob reads date; requires player |
| GetPlayerData() | ESX.PlayerData | Native Ox.GetPlayer() object |
| GetMoney(type) | cash→accounts.Money, bank→Bank, black→Black; unknown nil | cash→inventory money count or 0; bank always 0; black→positive black_money count else money count/0; unknown nil |
| GetJobInfo() | grade,gradeName,jobName,jobLabel from job | Same keys; gradeName equals numeric/native grade, jobLabel equals group name |
| GetPlayerJob() | Native job or nil | nil without player; otherwise name,label,grade,gradeLabel with empty/zero defaults |
| PlayerHasJob(jobName,grade) | Case-insensitive name, optional numeric minimum grade | Same |
| IsPlayerLoaded() | Native ESX.IsPlayerLoaded result | Ox.GetPlayer() ~= nil |
| getPlayerMetadata(meta) | Metadata value or nil if metadata absent; assumes PlayerData exists | Not direct |
| toggleOutfit(wear,outfits) | Asynchronous esx_skin:getPlayerSkin callback; skinchanger:loadClothes for wear, loadSkin otherwise; no return | Not direct |

PT-BR: ESX depende da estrutura accounts com chaves capitalizadas no client, sem normalização adicional neste método. OX não consulta saldo bancário no client. O saldo black pode representar dinheiro comum quando não há item black_money. GetPlayer e GetJobInfo exigem dados inicializados.

## Server — identity and callbacks

| Signature | ESX | OX |
|---|---|---|
| RegisterCallback(name,cb) | ESX.RegisterServerCallback; no return | PRCore.callback.register if available; no return |
| GetPlayer(source) | Native xPlayer | Native Ox player |
| GetPlayerData(source) | xPlayer.get() when available and truthy, otherwise xPlayer | Native Ox player |
| getPlayerFromId(source) | Native lookup with tonumber(source) | Same |
| GetPlayerFromIdentifier(identifier) | Native ESX lookup | Scans online players; exact charId or stateId match, otherwise nil |
| GetIdentifier(source) | xPlayer.getIdentifier() or nil | charId or nil |
| getPlayerSourceFromPlayer(Player) | Player.source | Same |
| getPlayerName(source) | variables.firstName + lastName or Unknown | player.get firstName + lastName or Unknown |
| getPlayerHeight(source) | "/" | Not direct |
| GetCoords(source,withHeading) | vector3 or vec4 including heading | Same |
| getPlayerDOB(source) | variables.dateofbirth or nil | Not direct |
| getPlayerSex(source) | variables.sex or m | Not direct |
| getPlayerMetadata(source,meta) | xPlayer.getMeta(meta) or nil | Not direct |
| setPlayerMetadata(source,meta,value) | xPlayer.setMeta; no return | Not direct |
| RegisterUsableItem(item,cb) | ESX.RegisterUsableItem; no return | Not direct |

Coordinates do not explicitly validate the ped. OX identifier lookup is online-only and does not coerce identifier types. Native objects are not interchangeable with plain serialized player data.

## Server — jobs

| Signature | ESX | OX |
|---|---|---|
| getPlayerJob(source,dataType) | nil without player; label/name/grade/gradeLabel selects field; otherwise native job | nil without player; label/name→groupName, grade→groupGrade, gradeLabel→tostring(groupGrade); otherwise {name,grade} |
| GetPlayerJob(source) | Delegates to getPlayerJob(source) | Normalized name,label,grade,gradeLabel; nil without player |
| SetPlayerJob(source,jobName,grade) | Protected xPlayer.setJob; false,invalid_player if unavailable; false,error on exception; otherwise result ~= false,result | Protected setGroup or addGroup; same return convention; false if neither exists |
| SetPlayerDuty(source,onDuty) | xPlayer.set('onduty',onDuty == true); true or false,invalid_player/duty_unavailable | Same using player.set |
| PlayerHasJob(source,jobName,grade) | Case-insensitive name and optional minimum grade | Same |

PT-BR: SetPlayerJob aceita retorno nil do método nativo como sucesso. SetPlayerDuty não protege a chamada com pcall nem verifica o retorno do setter; grava onduty, sem garantir integração com sistemas externos de serviço.

## Server — economy and inventory

| Signature | ESX | OX |
|---|---|---|
| getPlayerMoney(source,moneyWallet) | cash/money→money, bank→bank, black_money→black_money; returns account.money; absent player/unknown account name→0 | Inventory money or black_money count; bank and unsupported accounts→0 |
| addPlayerMoney(source,moneyWallet,amount) | addAccountMoney for supported accounts; no return | AddItem(source,'money',amount) for cash/money only; no return |
| removePlayerMoney(source,moneyWallet,amount) | removeAccountMoney for supported accounts; no return | Not direct |
| addSocietyBalance(job,amount) | esx_society:GetSociety then esx_addonaccount:getSharedAccount event and account.addMoney; no return | Not direct |
| removeSocietyBalance(job,amount) | Same with account.removeMoney; no return | Not direct |
| GetWeapon(source,name) | Inventory.GetWeapon if available; otherwise xPlayer.getInventoryItem count or 0 | Not direct |

ESX assumes supported account objects exist; missing account can cause indexing error. Society operations require esx_society and esx_addonaccount; callbacks assume valid account. OX does not implement bank mutations or money removal directly. No-return mutations are not success confirmations.

## Server — owned vehicles

ESX only; OX has no direct methods in this adapter.

| Signature | Contract |
|---|---|
| GetOwnedVehicleOwner(plate) | Bridge.db.single on owned_vehicles; owner or nil |
| GetOwnedVehicleData(plate) | {props=json.decode(vehicle)} or nil |
| DeleteOwnedVehicle(plate) | DELETE by plate if Bridge.db exists; no return |
| InsertOwnedVehicle(plate,owner,vehicle) | INSERT owner,plate,vehicle,type='car',stored=1; job parameter nil (omitted from Lua table); no return |
| GetPlayerNameByIdentifier(identifier) | Online xPlayer name, then users.firstname/lastname via database, then Unknown |

PT-BR: owner é o identificador persistido, não necessariamente o source. vehicle deve ser fornecido no formato esperado pela coluna; o adapter não serializa automaticamente. A decodificação JSON não é protegida. O parâmetro job nil pode depender do tratamento de parâmetros pelo driver SQL. Não há confirmação de mutação no retorno.

## Scope / Escopo

Static audit of all direct functions in the four adapter files. Methods not directly implemented may be supplied by framework_normalizer or other layers; availability and behavior must be checked separately. No live FiveM tests.
Auditoria estática das funções diretas, sem testes em execução nem alterações no código funcional.
