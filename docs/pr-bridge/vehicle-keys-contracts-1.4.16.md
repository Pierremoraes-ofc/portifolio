# Vehicle keys — 1.4.16

Source: [bridge/vehicle_key](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/vehicle_key). Static audit of 17 Lua files, seven providers. Direct adapter contracts before normalization. Native authorization and persistence are not independently verified.

## Default

Client GetResourceName() returns pr_carkeys when resource state contains start (including starting), otherwise default. HasKey(plate) returns HaveTempKey(plate) or HavePermanentKey(plate) native result when available, false otherwise. HaveTemporaryKey(plate) and HavePermanentKey(plate) forward corresponding native queries or false. GiveKeys(), RemoveKeys(), GiveKey(), RemoveKey() always false.

Server dynamically checks same resource state. GiveTempKeys(source,plate) -> GiveTempKey; RemoveTempKeys -> RemoveTempKey; GiveKeyItem(source,plate,netId) -> CreateTempKeyItem(source,plate,"carkey_temp"), ignores netId; RemoveKeyItem(source,plate) -> RemoveTempKeyItem. HaveTemporaryKey, HavePermanentKey and HasKey(source,plate) all forward HasVehicleAccess, so cannot distinguish key type. All seven delegate native returns or false if unavailable. GiveKey/RemoveKey always false, GetAllKeys() returns {}. No direct server GetResourceName.

## MM and MRI

Both use identical signatures and matching native export names on mm_carkeys or mri_Qcarkeys.

| Method | Client arguments | Server arguments | Return |
|---|---|---|---|
| GiveTempKeys | plate | source,plate | none |
| RemoveTempKeys | plate | source,plate | none |
| GiveKeyItem | plate,vehicle | source,plate,netId | none |
| RemoveKeyItem | plate | source,plate | none |
| HaveTemporaryKey | plate | source,plate | native |
| HavePermanentKey | plate | source,plate | native |

No direct HasKey, GetResourceName or generic GiveKeys/RemoveKeys declared. No protected call, validation or result confirmation.

## PR Carkeys

Same six signatures as MM/MRI. Client four mutation methods always false; HaveTemporaryKey -> HaveTempKey and HavePermanentKey -> HavePermanentKey. Server GiveTempKeys -> GiveTempKey; RemoveTempKeys -> RemoveTempKey; GiveKeyItem -> CreateTempKeyItem(source,plate,"carkey_temp") ignores netId; RemoveKeyItem -> RemoveTempKeyItem; both HaveTemporaryKey and HavePermanentKey -> HasVehicleAccess. All server methods preserve native returns. No direct generic aliases.

## QB and QBX

Client GiveKeys(vehicle,plate?) and RemoveKeys(vehicle,plate?) require existing entity even when plate supplied; derive plate using GetVehicleNumberPlateText if falsy. GiveKeys dispatches qb-vehiclekeys:server:AcquireVehicleKeys; RemoveKeys dispatches qb-vehiclekeys:client:RemoveKeys. Both providers use same QB event names. No return, no direct confirmation or ownership validation. GetResourceName() returns qb-vehiclekeys or qbx_vehiclekeys respectively. Server modules only log detection and return {}.

## Wasabi

Client ToggleLock(), GiveKeyMenu(plate), ManageKeysMenu() call same native export and discard result. HasKey(plate), GiveKey(plate), RemoveKey(plate), GetAllKeys(target) preserve native returns. GiveKeys(vehicle,plate?) and RemoveKeys(vehicle,plate?) derive plate only if absent and entity exists; supplied truthy plate does not require valid entity. Calls GiveKey/RemoveKey native and discards result. GetResourceName() returns wasabi_carlock.

Server HasKey(source,plate), GiveKey(source,plate), RemoveKey(source,plate) forward same export and preserve results. GetAllKeys(source) calls wasabi_scripts:GetAllKeys if export proxy truthy, else {}; proxy truthiness does not establish resource readiness. No pcall or explicit resource state check.

## Activation

All six non-default client/server pairs guard ActiveBridges.vehicle_key against exact directory key. Server logs localized SUCCESS on selected backend. Default has no guard in its own files. No explicit aliases assigned by these direct adapters. Loader and API normalizer may add methods separately.

## Private Forge provider

forge_provider.lua factory(ports) requires vehicleKey,prCarkeys,resourceState,selected,isCurrent,sendClient. Captures six public functions GiveTempKeys,RemoveTempKeys,GiveKeyItem,RemoveKeyItem,HaveTemporaryKey,HavePermanentKey under api.VehicleKey. api.Pr maps buyOriginalKey/createTempKeyItem/giveTempKey/setLockState to raw BuyOriginalKey/CreateTempKeyItem/GiveTempKey/SetLockState, with raw receiver. Integration.buyOriginalKey aliases Pr.buyOriginalKey; Integration.resourceState forwards state; Integration.registerExistingPersistentVehicle(target,plate,netId) dispatches forge_garage:client:registerExistingPersistentVehicle via sendClient. No persistence authority in wrapper.

Open() requires prepared phase, current owner, selected pr_carkeys, state starting or started, repeats phase/owner checks; true or false,vehicle_scope_not_repeatable / pr_carkeys_provider_not_ready. Close() marks closed, true. Progress() returns {phase,pending,complete=phase=='closed' and pending==0}. OperationalReady remains false. All operational calls require open/current (protected isCurrent literal true), otherwise nil,vehicle_scope_closed; track pending around pcall, preserve all returns, rethrow error level 0. No cancellation or reopen.

## Private Forge configuration

forge_configuration.lua factory(ports) requires pr,qbxVehiclekeys,isCurrent. Captures platform functions under api.Ports: getResourceState,getVehicleNumberPlateText,setVehicleDoorsLocked,random,randomString. Ports.vehicleKeys.pr captures buyOriginalKey,createTempKeyItem,giveTempKey,setLockState. Ports.vehicleKeys.qbx.giveKeys and setLockState lazily resolve raw GiveKeys/SetLockState with receiver; assert if missing. No alternate provider readiness check at construction. Open() requires prepared/current, returns true or false,configuration_scope_not_prepared. Close() true; Progress same phase/pending/complete shape as provider. OperationalReady false. Operational calls require open/current, otherwise nil,configuration_scope_closed; pending tracked, errors rethrown, all returns preserved.

pr_carkeys/forge_control.lua factory(e) returns Readiness() forwarding e.exports['pr_carkeys']:ForgeKeysReadiness(), lazy, unprotected, no normalization.

## Notas PT-BR

Default delega ao PR Carkeys quando disponível. PR Carkeys não permite mutações pelo adapter client; server diferencia operações temporárias e itens, mas consultas temporária/permanente usam o mesmo HasVehicleAccess. MM/MRI descartam retorno de mutações. QB/QBX disparam os mesmos eventos QB e não confirmam resultado. Wasabi aceita placa explícita sem exigir entidade existente nas funções genéricas. As extensões Forge controlam escopo e chamadas pendentes, não concedem autoridade de persistência. Validação de propriedade, autorização e segurança dos eventos deve ocorrer no recurso responsável; não foi auditada externamente. Nenhuma alteração funcional ou teste FiveM.
