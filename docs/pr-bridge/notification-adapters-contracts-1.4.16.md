# Notifications — adapter and event contracts (1.4.16)

Source: [bridge/notifications](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/notifications). Nine adapters, eighteen adapter files plus three shared event files.

## Adapter contracts
Client Notify(data), server Notify(src,data). CodeM, HUD17, Mythic, Okok and pNotify expose GetResourceName() on both sides (constant names below). They convert non-table data to {description=tostring(data)}, message=description or title or '', kind=type or info, duration=duration or 5000. All return true after dispatch, ignoring native results; no confirmation. No activation guard in these five adapters.

| Adapter/resource | Client dispatch | Server dispatch |
| --- | --- | --- |
| codem-notification | event codem-notification:Create(message,kind,title,duration) | same client event with src |
| 17mov_Hud | export ShowNotification(message,kind,title or '',duration) | event 17mov_Hud:ShowNotification with same args |
| mythic_notify | export DoCustomHudText(kind,message,duration) | event mythic_notify:client:SendAlert with {type=kind,text=message,length=duration} |
| okokNotify | export Alert(title or '',message,duration,kind) | event okokNotify:Alert with same args |
| pNotify | export SendNotification({text=message,type=kind,timeout=duration}) | event pNotify:SendNotification with same table |

CodeM and HUD17 map warning to error; Mythic maps info to inform; others preserve kind. No position forwarding. Mythic and pNotify do not forward separate title.

Default client asserts description or title, GTA feed ticker displays title preferentially, ignores type/duration, no return. Default server Notify(source,data) validates numeric positive source and table data, false otherwise; sends bridge:notify and returns true. NotifyPlayer delegates preserving result; NotifyAll validates table then sends to -1 and returns true.
ESX client guard ActiveBridges.notification == esx; asserts title/description, resolves es_extended shared object per call, mutates inform to info, calls ShowNotification(description or title,type or info,duration or 5000), no return. Server same guard/log, sends esx:showNotification with title+' '+description, ignores type/duration, no return.
Ox Lib client/server guard ox_lib, server logs success. Client TriggerEvent ox_lib:notify(data), server TriggerClientEvent same with src,data. No return, full data forwarded.
QB client guard qb, resolves qb-core per call, mutates inform to info, calls Functions.Notify({text=description,caption=title},type,duration), no return. Server guard/log, QBCore:Notify event with concatenated title/description, type default inform, duration5000, no return.
All adapters lack per-call resource-state validation and pcall. No external native schema verification.

## cl_events.lua
Ensures Bridge.notify table. Server assigns NotifyPlayer(source,data) (positive numeric source only) and NotifyAll(data) (no validation); both no return and send bridge:notify. These can differ from Default adapter methods; effective assignment depends on load order. Client registers bridge:notify only in pr_bridge host; prefers pr_lib.Notify then Bridge.Notify, otherwise no action. No acknowledgement.

## bubble_client.lua
Event-driven module, no returned public table. Local show(owner,data) accepts string or table, rejects empty title and text, returns generated/custom ID internally (event handler discards it). hide removes by ID without owner check. Local events pr_bridge:notifyBubble:show(owner,data), :hide(id); network pr_bridge:notifyBubble(data) uses owner server, :hideNet(id). Resource stop removes matching owner.
Resolution order entity/ped, netId/netid, playerId, serverId/source, then local ped (unresolved remote target can appear locally). Per-frame loop expires entries, checks distance and LOS (unless self or wallDetection=false), projects head bone31086 or entity offset to screen, stacks by entity in unspecified pairs order, emits bubble:sync items via pr_bridge:ui:send; clears when empty.
Defaults/ranges: duration5000 [500,30000] ms; text600 bytes/title100 bytes; type inform, tones success/error/warning/info/inform; colors #RRGGBB only, icon override; opacity/borderOpacity optional [0,1], scale1 [0.5,2], offsetZ0.70 [-1,3], maxDistance/distance20 [1,100], losFlags277 integer [1,511], wallDetection true. Render scale clamped0.55–1.5 after distance adjustment. Custom IDs replace existing entries. No protected render loop.

## bubble_server.lua
Network broadcast(input) requires table and positive source; per-source 350ms throttle applied before content validation (initial timer below350 can reject first request). Shallow copies payload, id max120 bytes required, description max220/title80 at least one nonempty; duration5000 [500,30000]. Forces serverId=source, clears playerId/entity/ped/netId/netid, sets visibility all and broadcast true. Sends pr_bridge:notifyBubble to -1. Tracks owner by caller-supplied ID, expires tracking duration+1000. No namespace collision prevention: another caller can replace owner, older same-owner timer can clear newer entry. No permission check beyond source, no acknowledgement. hideBroadcast(id) checks owner then broadcasts hideNet; playerDropped clears throttle and owned IDs. Remaining payload fields copied without server validation; client applies visual clamps. No recipient distance filtering on server.

## PT-BR
Nove adapters e 21 arquivos auditados. Notificações convencionais diferem em retornos, normalização de tipos, títulos e duração. Eventos compartilhados podem substituir métodos conforme ordem de carregamento. Bubble possui renderização por frame, filtros de distância/LOS, personalização e broadcast limitado a 350ms por jogador; IDs personalizados não possuem isolamento por proprietário. Não houve alteração funcional. Contratos externos, testes FiveM e build do site não validados.
