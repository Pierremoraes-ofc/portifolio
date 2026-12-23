# Emotes — contracts (1.4.16)

Source: [bridge/emotes/client.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/emotes/client.lua), blob f42723ddceb14edecd062d03a376515f6ff63bd1. One client file, no server adapter. Optional scully_emotemenu provider.

## play(command)
Requires GetResourceState('scully_emotemenu') == 'started'; otherwise returns false. Calls exports.scully_emotemenu:playEmoteByCommand(command), then returns true regardless of native return. No command validation or protected call; export exceptions propagate. True indicates dispatch, not verified animation playback. Does not update a session.

## beginSession(models)
Returns {ped=PlayerPedId(),models={},baseline={}}. Iterates models or {} with ipairs, hashes each name via joaat and stores hash=true. Snapshots every CObject handle from GetGamePool into baseline. Does not start animation or validate model names/ped. Only array entries processed; nil models yields empty filter. Caller may set session.emoteStarted after successful dispatch.

## finishSession(session)
No return values. Nil/false or already finished session returns immediately. Sets session.finished=true before cleanup. If session.emoteStarted truthy and provider exactly started, calls cancelEmote() under pcall; exception logged with [pr_bridge:emotes] prefix, then continues. Native false cancellation result ignored.
Enumerates current CObject pool. Only objects absent from baseline, existing, matching session.models hash and attached to session.ped qualify. Calls DetachEntity(entity,true,true), SetEntityAsMissionEntity(entity,true,true), DeleteEntity(entity) in order. No protected call around object cleanup, no network control acquisition, no deletion confirmation or retry. Session remains finished even if cleanup throws. Filter is heuristic, not proof of ownership: another matching object attached during the session may qualify; reused handles in baseline may be skipped. No server events, automatic resource-stop handler, or fallback provider in this file.

## Example
```lua
-- emotes is the loaded module, not an assumed public export path.
local session = emotes.beginSession({ 'prop_cs_coffee_cup' })
session.emoteStarted = emotes.play(command)
-- At the end of the interaction:
emotes.finishSession(session)
```
The caller supplies an actual configured emote command and matching prop models.

## PT-BR
play(command) retorna false se o provider não estiver started; true confirma apenas que o export retornou sem lançar erro. beginSession(models) captura o ped, hashes dos modelos e objetos existentes. finishSession(session) marca a sessão encerrada antes da limpeza, tenta cancelar o emote se emoteStarted estiver definido e remove somente objetos novos, existentes, de modelo permitido e anexados ao ped capturado. A filtragem não comprova propriedade exclusiva; não há confirmação de exclusão, controle de rede ou retry. O chamador deve definir emoteStarted e solicitar o encerramento. Auditoria estática 1/1 arquivo; testes FiveM e contrato interno do provider não validados. Nenhuma alteração funcional.
