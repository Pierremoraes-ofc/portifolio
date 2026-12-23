# Progress Bar — contracts (1.4.16)

Source: [bridge/progressbar](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/progressbar). Five adapters, twelve Lua files.

## Default
doProgressbar(),doProgressCircle() always false. Server returns empty table.

## Native client
progressBar(data),progressCircle(data) call shared engine with bar/circle style. False if already active, data not table, duration not numeric or <=0. Nil if initially interrupted. Interruption checks dead/ragdoll/cuffed/falling/swimming unless corresponding useWhileDead/allowRagdoll/allowCuffed/allowFalling/allowSwimming truthy. Captures ped, owner GetInvokingResource or current resource, previous LocalPlayer.state.invBusy; sets active and invBusy=true.
data fields: duration milliseconds,label,position,color,canCancel,disable,anim,prop and interruption flags. UI action progress:show includes label,duration,style,position (data or settings interface.layout.progressBar or bottom-center),color,canCancel. Duration starts after asset setup. Frame loop disables controls, checks interruption and cancel controls 177/202/73 when canCancel. Returns true if not cancelled, false if cancelled. Protected body errors rethrown after cleanup; cleanup itself unprotected.
disable groups mouse={1,2,106},move={21,22,30,31,36},sprint={21},car={59,60,63,64,71,72,75},combat={24,25,37} plus DisablePlayerFiring.
anim.dict/clip: requestAnimDict timeout10000; defaults blendIn3,blendOut1,duration-1,flag49,playbackRate0, lockX/Y/Z literal true; release dict after TaskPlayAnim. Otherwise anim.scenario uses TaskStartScenarioInPlace, playEnter default true. prop single table with model or array: requestModel timeout10000, reject ped/vehicle, max dimension2.5, release valid model, dispatch pr_bridge:progressProps to server. Invalid model error can precede release.
Cleanup once: progress:hide, clear replicated props with nil if dispatched, stop animation or clear scenario tasks, restore prior invBusy, clear active. No restoration of intervening external invBusy changes. progressActive() boolean. cancelProgress(force,owner) no return; sets cancelled only if active and owner omitted/falsy or matches, and force literal true or canCancel truthy. Cancellation cooperative, not immediate cleanup; setup may continue until loop. doProgressbar(duration,label,anim),doProgressCircle same arguments: canCancel=true,disable.move=true, optional anim array [dict,clip], return underlying result. Registers pr_bridge_cancelprogress and X mapping only in pr_bridge resource. onClientResourceStop cancels matching owner/current resource, immediate cleanup if current resource. Native server returns empty table.

## Native props_server
publish(playerId,props,key) returns false for invalid numeric positive player ID or invalid props; nil props clears state. Does not require integer ID or check player existence. maxProps convar pr_bridge:progressPropLimit fallback ox:progressPropLimit default2 clamped1–16. Single model table or array truncated to limit. Each prop must table; model nonempty string <=128 bytes or finite number; pos xyz finite each abs<=5; rot xyz finite abs<=3600; optional bone finite integer; rotOrder or rotationOrder finite integer0–5. Sanitized fields model,pos,rot,bone,rotOrder. Player(playerId).state:set(key or pr_bridge:progressProps,value,true), then true; exceptions propagate. Net event pr_bridge:progressProps uses source, no client-selected player/key. No server model allowlist, actual model size verification, rate limit or active-progress authorization.

## Native props_client
clear(serverId) removes tracked list before calling streaming.deleteEntity for each, no return. render(bagName,ignored,value) resolves player from bag, skips invalid player, clears previous props; non-table or ped0 ends. Single prop or array; requests model10000, rejects ped/vehicle and dimensions>2.5, checks list identity before creation. Creates local nonnetworked object at ped coords, attaches using pos/rot, bone default60309, rotOrder default0; tracks after attachment, releases valid loaded non-ped/non-vehicle model. No protected calls; attachment exception may leave untracked object; invalid model branch may not release. State bag handler pr_bridge:progressProps; onPlayerDropped event clears by serverId; current resource stop clears all. No return acknowledgement.

## ESX
Client module nil unless ActiveBridges.progressbar == esx; lazy native_object loads es_extended:getSharedObject. doProgressbar(duration,label,anim) calls ESX.Progressbar(label,duration,{FreezePlayer=true,animation={type=anim,dict=anim[1],lib=anim[2]},onFinish,onCancel}); callbacks return true/false locally but outer method returns no values, does not await. anim required indexable. No circle. Server guard and localized success log, empty table.

## QBCore
Client guard qb, lazy native_object qb-core:GetCoreObject. doProgressbar(duration,label,anim) calls QBCore.Functions.Progressbar(label,label,duration,false,true,controls,animation,{},{},finish,cancel). Controls disableMovement=true,disableCarMovement=false,disableMouse=false,disableCombat=true. Animation animDict=anim[1],anim=anim[2]. Callbacks return true/false locally; outer no return, no await. anim required. No circle. Server guard and success log then returns global progress (not declared locally; normally nil).

## QBox
Client guard qbx. doProgressbar and doProgressCircle(duration,label,anim) call ox_lib progressBar/progressCircle with duration,label,useWhileDead=false,canCancel=true,disable.move=true,anim.dict=anim[1],clip=anim[2]; circle position Config.OxCirclePosition. Returns true for any truthy native result, false otherwise. anim required. Server guard/log then empty table. External adapters do not protect calls or check resource state per invocation.

## Example
```lua
-- Loaded native adapter reference
local completed = progress.progressBar({
  duration = 5000, label = "Processing", canCancel = true,
  disable = { move = true, combat = true },
  anim = { dict = "amb@world_human_clipboard@male@base", clip = "base" }
})
```

## PT-BR
Cinco adapters e doze arquivos auditados. Native oferece barra/círculo, animações, cenários, controles, cancelamento cooperativo e restauração de invBusy. Props replicados via state bag com validação estrutural server-side e renderização local client-side. ESX/QB não retornam resultado da operação ao chamador; QBox normaliza truthiness. QB server retorna variável global não declarada. Não há confirmação de exclusão de props nem autorização server-side de progresso. Contratos externos e testes FiveM pendentes. Nenhuma alteração funcional.
