# Framework & Inventory — contratos de normalização / normalization contracts (1.4.16)

Sources / Fontes: [framework_normalizer.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/framework_normalizer.lua), [inventory_normalizer.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/inventory_normalizer.lua).

Os contratos abaixo descrevem os fallbacks do normalizador, não substituem os contratos específicos dos providers. Métodos existentes são preservados; a instalação de compatibilidade de inventário ocorre depois dos helpers.
The contracts below describe normalizer fallbacks, not provider-specific guarantees. Existing methods are preserved; inventory compatibility installation runs after helper creation.

## Framework — shared

| Method | Return / Retorno |
|---|---|
| GetResourceName() | Resource name / nome do recurso; unknown keys return the active provider key. |
| GetVehiclesByHash(model) | QBX delegates to export; QB builds hash-indexed catalog; other fallback providers return empty catalog or nil for a specific hash. |
| GetVehicleData(model) | Catalog entry or nil; only string/number accepted. |

## Framework — server

| Method | Return / Retorno |
|---|---|
| SetVehiclePersistence(vehicle, enabled) | false for invalid entity; QBX treats any result other than false as success; otherwise sets orphan mode 2/0 and returns true. |
| GetPhoneProfile(source) | nil without player data or identifier; otherwise {source, identifier, phoneNumber, firstname, lastname}; phoneNumber may be nil. |
| GetPlayerStatus(source, status) | Metadata value or nil. |
| SetPlayerStatus(source, status, value) | false, status_unavailable if setter absent; otherwise result ~= false. |
| AddPlayerStatus(source, status, amount) | Delegates to setter after clamping numeric sum to 0–100. |
| GetFrameworkJobs() | QB/QBX/ESX catalog or empty table. |
| GetFrameworkGangs() | QB/QBX catalog or empty table. |
| GetPlayerFromIdentifier(identifier) | First matching online player object or nil. |
| SetPlayerJob(source, jobName, grade) | false without player; false,error on protected call failure; otherwise success ~= false, second provider result. |
| SetPlayerDuty(source, onDuty) | Same protected-call contract; only literal true enables duty. |
| AddPlayerToJob(identifier, jobName, grade) | Delegates to SetPlayerJob; false,player_not_online if source cannot be resolved. |
| RemovePlayerFromJob(identifier) | Sets unemployed grade 0. |
| AddPlayerToGang(identifier, gangName, grade) | Provider result or false with player_not_online, invalid_player or gang_unavailable. |
| RemovePlayerFromGang(identifier) | Delegates to AddPlayerToGang with none,0. |
| PlayerHasJob(source, jobName, grade) | Case-insensitive name and optional minimum grade comparison. |
| GetAllPlayers() | Array of numeric server IDs. |
| GetJobCount(jobName) | Count matching exact name with onduty not explicitly false. |

SetPlayerPrimaryJob and SetPlayerPrimaryGang fall back to the corresponding Add methods. These are not guarantees of offline or multi-job support.
Os aliases de cargo primário não garantem suporte offline ou múltiplos cargos.

## Framework — client

| Method | Return / Retorno |
|---|---|
| GetPlayerIdentifier() | citizenid, identifier, charId or nil. |
| GetPlayerName() | {fullName, firstName, lastName}. |
| GetPlayerGender() | male for recognized male values, female for other non-nil values, otherwise nil. |
| GetPlayerDob() | Date field or empty string. |
| IsPlayerLoaded() | Whether player data table is nonempty. |
| IsPlayerDead() | Native death or metadata flags; may be nil. |
| GetPlayerJob() | {name,label,grade,gradeLabel,onduty}. |
| GetClosestPlayer() | Client player index and distance; -1,-1 when absent. |
| GetClosestVehicle() | Entity handle and distance; 0,-1 when absent. |
| GetAccountBalance(account) | Provider GetMoney result or local money field/default 0; money maps to cash in local fallback. |

## Inventory — normalization

Item copies are shallow. name/item, count/amount/quantity, metadata/info and slot are normalized without deep copying. Metadata nil or false disables filtering; scalar filters match the metadata value, its type field or an existing key. Table matching is shallow; strict additionally rejects extra keys. Numeric-equivalent slots compare equal.
Cópias são superficiais. Metadados nil ou false desativam o filtro; tabelas são comparadas superficialmente e strict rejeita chaves extras.

| Method | Fallback return / Retorno |
|---|---|
| HasItem(inv, item, amount, metadata, strict) | Boolean, default amount 1. |
| GetInventoryItems(inv, owner) | Array of copied items from items/inventory/slots or raw table; empty on failed protected read. |
| GetSlot(inv, slot) | First matching item or nil. |
| GetItemSlots(inv, item, metadata, strict) | Map slot → quantity. |
| GetSlotWithItem(inv, item, metadata, strict) | First matching item or nil. |
| GetSlotsWithItem(inv, item, metadata, strict) | Array of matching items. |
| GetSlotIdWithItem(inv, item, metadata, strict) | Slot identifier or nil. |
| GetSlotIdsWithItem(inv, item, metadata, strict) | Array of slot identifiers. |
| Search(inv, search, item, metadata) | slots: array; slot: item/nil; count: provider count; otherwise HasItem or false. |
| GetItemLabel(item) | Catalog label/name or item fallback. |
| GetItemInfo(item) | Shallow normalized catalog record or original non-table result. |
| getInventoryImg(image) | Path from inventory:imagepath convar, default nui://ox_inventory/web/images. |
| OpenStash(source, stashId) | Delegates to forceOpenInventory(source, "stash", stashId). |
| AddStashItems(stashId, items) | Aggregates AddItem results; no rollback, partial writes possible; empty input returns true. |

Client HasItem, GetSlotWithItem, GetSlotsWithItem, GetSlotIdWithItem, GetSlotIdsWithItem and Search omit the leading inv argument; client GetInventoryItems takes no arguments. Server-only stash helpers must not be called from client.
No client, omita inv nesses métodos; GetInventoryItems não recebe argumentos. Operações de stash listadas são server-side.

## Validation scope / Escopo

Static source review only. Provider-specific overrides, compatibility installers and live FiveM behavior require separate verification.
Revisão estática do código; overrides, instaladores de compatibilidade e execução real no FiveM exigem validação separada.
