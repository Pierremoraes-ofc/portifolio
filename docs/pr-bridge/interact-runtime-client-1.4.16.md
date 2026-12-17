# Interact — client runtime / runtime cliente (1.4.16)

Source / Fonte: [bridge/interact/runtime_client.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/interact/runtime_client.lua), blob `252bbbb2acdf6b5901a3de01cda314099ecbc99c`.

Coverage / Cobertura: 19 named private functions, 3 event handlers, 1 keybind callback, 2 thread callbacks and 2 inline sort callbacks. All client-side; no exports or public aliases declared here. / 19 funções privadas nomeadas, 3 handlers, 1 callback de tecla, 2 callbacks de threads e 2 callbacks de ordenação. Todos no cliente; nenhum export ou alias público declarado neste arquivo. Do not add these to the public signature count without reconciliation. / Não somar ao catálogo público sem reconciliação.

## Signature ledger / Registro de assinaturas

Stable ID prefix / Prefixo: `bridge/interact/runtime_client.lua::`. Types below are inferred from implementation, not runtime assertions. / Tipos inferidos da implementação, não garantias de validação em runtime. A dash means no explicit return / Traço indica ausência de retorno explícito.

| ID / signature | Return / retorno | PT-BR | EN-US |
|---|---|---|---|
| message(action:string,data:any) | — | Envia action/data à NUI; clear invalida cache. | Sends action/data to NUI; clear invalidates cache. |
| samePresentation(a:table?,b:table) | boolean | Compara tecla, inclinação, entradas, posição, seleção, labels e ícones. | Compares key, tilt, entries, position, selection, labels and icons. |
| groupGrade(entry:any) | number | Extrai grade.level/grade.grade ou level/rank; fallback zero. | Extracts grade.level/grade.grade or level/rank; defaults to zero. |
| playerGroups() | table<string,number> | Combina grupos, emprego e gangue de GetPlayerData. | Combines groups, job and gang from GetPlayerData. |
| hasGroup(filter:any) | boolean | String exige presença; lista aceita qualquer grupo; mapa exige grau mínimo de algum grupo. nil e tipos não tabela/string passam. | String requires membership; list accepts any group; map requires any matching minimum grade. nil and non-table/non-string values pass. |
| isDisabled() | boolean | Verifica API, state bag, morte, foco NUI, veículo e algemas. | Checks API, state bag, death, NUI focus, vehicle and cuffs. |
| entityFor(record:table) | number | Resolve networkEntity/networkBone por netId; retorna handle ou zero. | Resolves networkEntity/networkBone by netId; returns handle or zero. |
| interactionCoords(record:table,entity:number,effectiveOffset:vector3?) | vector3 or nil | Coordenada fixa, osso com offset ou offset local convertido ao mundo; nil se entidade/osso inválido. | Fixed coordinate, bone plus offset or local offset transformed to world; nil for invalid entity/bone. |
| visibleThroughWalls(record:table,coords:vector3,entity:number,config:table) | boolean or nil | Testa linha de visão, salvo bypass; aceita colisão na entidade ou até 0,35 m do ponto. | Tests line of sight unless bypassed; accepts hit on entity or within 0.35 m of point. |
| allowedOptions(record:table,entity:number,coords:vector3) | table | Filtra grupos e canInteract; mantém source e sourceIndex. | Filters groups and canInteract; retains source and sourceIndex. |
| addCandidate(output:table,record:table,entity:number,playerCoords:vector3,config:table) | — | Acrescenta candidato elegível com opções UI, distância, offset e chave estável. | Appends eligible candidate with UI options, distance, offset and stable key. |
| refreshTransforms() | — | Atualiza coordenadas e distâncias; inválido recebe math.huge. | Updates coordinates and distances; invalid receives math.huge. |
| containsHash(list:table?,hash:number) | boolean | Busca hash por igualdade. | Tests hash membership by equality. |
| refreshNearby() | — | Varre registros e pools; prioriza exclusivo; descarta resultado se revisão mudou. | Scans records and pools; prioritizes exclusive; discards result if revision changed. |
| cameraEntity() | number | Raycast da câmera de 4 m, flags 511, opção 4, ignora ped local. | Camera raycast of 4 m, flags 511, option 4, ignores local ped. |
| wheelPressed(control:number) | boolean | Aceita pulso de controle normal ou desabilitado. | Accepts normal or disabled control pulse. |
| activeCandidate() | table or nil | Seleciona exclusivo, único elegível, alvo mirado ou mais próximo. | Selects exclusive, sole eligible, aimed or nearest candidate. |
| syncSelection(candidate:table?) | — | Reinicia índice em 1 quando chave ou tabela de opções muda. | Resets index to 1 when key or options table changes. |
| dispatch(candidate:table,option:table) | — | Executa ação, evento servidor, evento local ou comando, nessa precedência. | Executes action, server event, local event or command, in that precedence. |

## Callback ledger / Registro de callbacks

| ID | Parameters / parâmetros | Return / retorno | PT-BR / EN-US |
|---|---|---|---|
| keybind.onPressed | none / nenhum | — | Atualiza transformações e despacha seleção se habilitado. / Updates transforms and dispatches selection if enabled. |
| thread.scan | none / nenhum | — | Loop de varredura. / Scan loop. |
| thread.render | none / nenhum | — | Loop de seleção, perspectiva e NUI. / Selection, perspective and NUI loop. |
| sort.exclusive | a,b:candidate | boolean | Distância crescente. / Ascending distance. |
| sort.normal | a,b:candidate | boolean | Distância crescente. / Ascending distance. |
| event.pr_bridge:interact:stateChanged | state:any | — | Valor truthy limpa candidatos e UI. / Truthy value clears candidates and UI. |
| event.pr_bridge:ui:ready | none / nenhum | — | Invalida cache de apresentação. / Invalidates presentation cache. |
| event.onResourceStop | resource:string | — | No próprio recurso destrói keybind se disponível e limpa UI. / On own resource destroys keybind if available and clears UI. |

## Dependencies and settings / Dependências e configurações

PT-BR: Carrega bridge.interact.api (registros, revisão, estado desabilitado) e bridge.interact.perspective via PRCore.load. Usa Bridge.framework.GetPlayerData, Bridge.settings.get, Bridge.raycast.fromCamera, Bridge.addKeybind, natives FiveM, LocalPlayer.state e NUI. Convars: pr_bridge:interact:scanInterval padrão 250 ms, mínimo 100; renderInterval padrão 16 ms, mínimo zero; defaultKey padrão E. Config interface.interact: disableOnDeath, disableOnNuiFocus, disableInVehicle e disableWhenCuffed habilitados salvo false; wallDetection, wallRayFlags (277 padrão, limitado 1–511), showUI (habilitado salvo false), perspectiveEnabled (somente true). LOS aguarda até 50 ms; pools de modelos e veículos globais limitados a 25 m antes do filtro individual. Opções exclusivas dentro de interactDst têm precedência.

EN-US: Loads bridge.interact.api (records, revision, disabled state) and bridge.interact.perspective through PRCore.load. Uses Bridge.framework.GetPlayerData, Bridge.settings.get, Bridge.raycast.fromCamera, Bridge.addKeybind, FiveM natives, LocalPlayer.state and NUI. Convars: pr_bridge:interact:scanInterval defaults to 250 ms, minimum 100; renderInterval defaults to 16 ms, minimum zero; defaultKey defaults to E. interface.interact settings: disableOnDeath, disableOnNuiFocus, disableInVehicle and disableWhenCuffed enabled unless false; wallDetection, wallRayFlags (277 default, clamped 1–511), showUI (enabled unless false), perspectiveEnabled (only true). LOS waits up to 50 ms; model and global vehicle pools are limited to 25 m before individual filtering. Exclusive options within interactDst take precedence.

## Dispatch and presentation / Despacho e apresentação

PT-BR: canInteract(entity,coords,args) deve retornar exatamente true; erro protegido por pcall e opção excluída. action(entity,coords,args,serverId) recebe ID de servidor somente para ped de jogador resolvido; retorno ignorado e erros registrados. serverEvent recebe args; event local recebe tabela da opção inteira; command executa string. A autorização real de ações servidor deve ser validada no servidor. NUI interact:set recebe entries (id,x,y,active,options,selected), key e tiltY; interact:clear não exige payload. Tolerâncias do cache: tilt 0,01 e posição 0,0001. Rodas e setas percorrem opções circularmente; aliases de controles são combinados com OR.

EN-US: canInteract(entity,coords,args) must return exactly true; errors are caught by pcall and option excluded. action(entity,coords,args,serverId) receives server ID only for a resolved player ped; return ignored and errors logged. serverEvent receives args; local event receives entire option table; command executes string. Actual server action authorization must be checked server-side. NUI interact:set receives entries (id,x,y,active,options,selected), key and tiltY; interact:clear needs no payload. Cache tolerances: tilt 0.01 and position 0.0001. Wheel and arrows wrap selection; control aliases are OR-combined.

## Lua example / Exemplo Lua

Illustrative option fragment, not a registration call; attach through the documented public API. / Fragmento ilustrativo de opção, não uma chamada de registro; anexar pela API pública documentada.

```lua
local option = {
    label = "Inspect",
    args = { mode = "inspect" },
    canInteract = function(entity, coords, args)
        return entity ~= 0 and DoesEntityExist(entity)
    end,
    action = function(entity, coords, args, serverId)
        print(entity, args.mode, serverId)
    end
}
```

Validation / Validação: static source review only; example not executed in FiveM. Public API reconciliation, website integration and build pending. / Revisão estática; exemplo não executado no FiveM. Reconciliação da API pública, integração ao site e build pendentes.
