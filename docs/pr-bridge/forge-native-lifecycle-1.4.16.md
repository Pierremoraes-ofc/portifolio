# Forge — native proxy, identity and client lifecycle (1.4.16)

Source: [Forge integration files](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/frameworks/forge).

## Identity and profile

identity factory requires isCurrent. Probe() returns nil,error when closed, stale, forge-core not started, or forge_kernel_bootstrap metadata differs from owned/1. Success returns {framework='forge',authority='forge-core',publicResource='forge-core',protocol='1',operationalReady=false}. Close() returns true; Progress() returns phase open/closed, pending=0, complete=closed. Identity proof is not readiness.

profile factory reads forge-core/kernel/pr_integration/operational_profile.lua on demand, loads it in supplied environment and returns create(e). Missing file or compilation failure raises an error. Policy and boot epoch belong to Forge.

## Native API proxy

native_api_factory(ports) requires isCurrent, proxy, side client/server and expected groups. Creates API wrappers with unique method names. API.getCoreObject aliases native.GetCoreObject when present.

| Operation | Contract |
|---|---|
| Prepare() | false unless allocated/current; handshake via ForgePrDescribe; true on success; false,error and Close on failure |
| API[group][name](...) | Requires prepared/current; calls ForgePrCall(generation,group,name,...); preserves all returns; propagates errors |
| Close() | Sets closed; returns pending==0 |
| Progress() | {phase,pending,complete}; complete only when closed and pending=0 |

Handshake requires protocol forge-pr-native/1, authority forge-core, matching side, nonempty string generation, exact expected groups and method sets without duplicates. Pending counts protected calls, including handshake. OperationalReady is initialized false and not changed by this factory.

### Native schema

Server framework: AddMoney, AddPlayerToGang, AddPlayerToJob, AddStatus, CreateUseableItem, GetMoney, GetOfflinePlayer, GetPlayer, GetPlayerByCitizenId, GetStatus, HasPermission, RemoveMoney, RemovePlayerFromGang, RemovePlayerFromJob, SetJob, SetJobDuty, SetPlayerPrimaryGang, SetPlayerPrimaryJob, SetStatus.
Client framework group is empty.
Core both sides: GetVehiclesByHash, GetJobs, GetGangs; server additionally EnablePersistence, DisablePersistence.
Inventory server: GetPlayer, GetPlayersData, CanUseItem, GetGroups, IsGradeBoss; client empty.
Native group: GetCoreObject only when contracts.qb == true.

## Inventory core factory

Requires consumer ox_inventory, identity, isCurrent, isReady and all five native inventory methods. Captures original function references; rejects replaced handlers. Each call checks current/open state, identity proof and readiness. Core methods use colon-style receiver (discard first argument) and preserve native multiple returns. Errors propagate.

Check() returns true after guarded validation. Close() returns whether pending is zero. Progress() returns phase/pending/complete. Describe() returns protocol forge-inventory-core/1, authority forge-core and a fresh method-name array. OperationalReady starts false. This is not a QBX version impersonation.

## Legacy transport

Requires current resource pr_bridge. Status(), Describe(), DescribeQB(), Call(...), CallQB(...) forward respectively to ForgeRuntimeStatus, ForgeQbxCompatDescribe, ForgeQbxCompatQBDescribe, ForgeQbxCompatCall and ForgeQbxCompatQBCall. Translation is outside this layer.

## Client factory

Requires view.PlayerData table, cacheNamespace, isCurrent, readSessionReady, triggerLocal and triggerServer; cache and inventory optional. Returns Framework, Events, View, OperationalReady=false, Close and Progress. Guarded calls return no values when stale/closed; otherwise track pending and preserve returns/errors. Close returns true even if calls remain pending; Progress.complete requires closed and zero pending.

| Method | Return |
|---|---|
| GetPlayer() | Identity record fullName,firstName,lastName,dob,gender or {} without charinfo |
| GetPlayerData() | Cache playerData table, else view snapshot; {} if session explicitly unauthenticated |
| GetMoney(kind) | cash/bank default 0; black positive black_money inventory count else cash; unknown nil |
| GetJobInfo() | grade,gradeName,jobName,jobLabel or {} |
| GetPlayerJob() | Snapshot job or nil |
| PlayerHasJob(name,grade) | Primary job name matches lowercased input, optional minimum numeric grade |
| IsPlayerLoaded() | citizenid or identifier present |
| IsSessionReady() | Protected readSessionReady, literal true only |
| getPlayerMetadata(key) | Metadata field or nil |
| toggleOutfit(wear,outfits) | No return; qb-clothing local loadOutfit or server loadPlayerSkin; missing charinfo can error |

Events are descriptors, not registrations by this factory. Network descriptors: QBCore:Client:OnPlayerLoaded, OnPlayerUnload, QBCore:Player:SetPlayerData, QBCore:Client:OnJobUpdate, OnGangUpdate, SetDuty, qbx_core:client:setGroups, hud:client:OnMoneyChange. Local descriptor: qbx_core:client:statusChanged, updating health, armor, hunger, thirst, stress, oxygen. All handlers guarded. Snapshot reads do not pull startup data from native core.

## Notas PT-BR

A prova de identidade não equivale à prontidão operacional. O handshake exige igualdade exata do schema e geração válida. Fechamento impede novas chamadas, mas chamadas pendentes podem continuar; consulte Progress. O factory client fornece descritores de eventos e não os registra diretamente. O saldo black pode cair para dinheiro comum. Os retornos dos endpoints nativos são encaminhados sem conversão.

## Scope

Static review of identity, profile, native_api_factory/schema, inventory_core_factory, legacy_transport and client_factory. Server_factory, normalization_factory and external Forge endpoint implementations remain separate audit targets. No runtime tests.
