# Interface configuration server — PR Bridge 1.4.16

Source: [interface/server/config.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/interface/server/config.lua)
Blob: `7453356066b43fb9a37c8d1faec5603e3783f786`.
Coverage: static review, server context throughout; private helpers are not public exports. Public catalog reconciliation and site integration pending.

## PT-BR

O manifesto carrega este módulo no servidor após o runtime native target e antes do loader de compatibilidade. Depende de PRCore (JSON recovery, loader), Bridge.settings, Bridge.callback, ACE, addCommand e eventos Cfx. A configuração persistente fica em interface/data/config.json. O serviço publica a configuração inicial e cada alteração persistida; Forge Core é responsável pela entrega aos clientes. Não depende diretamente de ESX ou QBCore.

| ID | Assinatura | Retorno e comportamento |
|---|---|---|
| UI-S01 | choices(set: table) | array ordenado das chaves; privado |
| UI-S02 | normalizeTargetIcon(value: any) | string normalizada ou sem valor; máximo 96 caracteres, sem controles; aceita classes bi, fa-solid, fa-regular, fa-brands com nomes alfanuméricos minúsculos e hífens |
| UI-S03 | clone(value: any) | cópia recursiva de tabela ou valor original; privado |
| UI-S04 | normalizeColor(value: any) | #rrggbb minúsculo ou nil; aceita três ou seis dígitos hexadecimais com # opcional |
| UI-S05 | validColor(value: any) | boolean; exige # e seis dígitos hexadecimais |
| UI-S06 | normalizeLogoUrl(value: any) | string vazia ou URL HTTP(S) válida sintaticamente, ou nil; máximo 2048 caracteres, sem credenciais na autoridade, espaços, controles, aspas duplas, barras invertidas ou sinais angulares |
| UI-S07 | sanitize(input: any) | nova tabela de configuração; ignora campos desconhecidos e aplica defaults, enums e limites |
| UI-S08 | applyOptions(name: string, enums: table, sizes: table) | sem retorno; helper interno de sanitize; aplica enums, inteiros limitados e booleanos explícitos |
| UI-S09 | loadConfig() | configuração sanitizada após PRCore.loadJsonRecovery |
| UI-S10 | saveConfig(config: table) | retorno delegado de PRCore.saveJsonRecovery |
| UI-S11 | isAceAllowed(source, aceName: string) | retorno delegado de aceApi.isPlayerAceAllowed |
| UI-S12 | isAdmin(source: number|string) | true para console 0; false para ID inválido; demais dependem de ACE forge-core.admin, command.pr_ui_admin, pr_bridge.ui.admin ou group.admin |
| UI-S13 | exports.CanOpenForgeBossPanel(source: number) | boolean; exige resource invocador forge-boss, ID numérico positivo e permissão administrativa |
| UI-S14 | publishVisualConfig() | sem retorno; Bridge.settings.publish("interface", current), seguido de evento local pr_bridge:ui:configCommitted(record) |
| UI-S15 | callback pr_bridge:ui:isAdmin(source) | resultado de isAdmin |
| UI-S16 | saveFor(source, input: table) | true,current ou false,erro; valida permissão, formato, URL, cores Interact e ícones Target; persiste antes de atualizar estado e revisão |
| UI-S17 | callback pr_bridge:ui:saveConfig(source,input) | alias direto de saveFor |
| UI-S18 | callback pr_bridge:ui:resetConfig(source) | true,current ou false,no_permission/save_failed; clona studioDefaults, persiste, incrementa revisão e publica |
| UI-S19 | net event pr_bridge:ui:studioRequest(id: number,action: string,input: table?,revision: number?) | sem retorno direto; source implícito; aceita open/save, limita por jogador a 250 ms, exige admin e revisão atual para save |
| UI-S20 | playerDropped() | sem retorno; remove timestamp do source implícito |
| UI-S21 | command pr_ui_admin callback(source) | sem retorno; abre interface via evento cliente pr_bridge:ui:openAdmin apenas para administrador não-console |

Erros de saveFor: no_permission, invalid_config, invalid_logo_url, invalid_target_icon, save_failed ou mensagem literal "Cor invalida: use um codigo como #ff7a1a.". O evento studioResponse(id,result) responde ao jogador solicitante: open retorna ok, config, defaults, catalog, revision; save retorna ok, config, revision; falhas retornam ok=false,error (inclusive rate_limited e stale_config). Entradas inválidas de ID/action/source são descartadas sem resposta. A revisão começa em zero a cada carregamento do módulo.

Configuração: branding.logoUrl; palette (cores hex de seis dígitos, surfaceOpacity 0.15–1); layout (posições permitidas por widget); components (context, menu, radial, progress, notify, input, alert, metadata, textui, skill, cores e opacidade); radial (wheel/arc/orbit/classic, tamanho 300–720, posições center/top/bottom/left/right; ausência do grupo mantém classic); progress (script/bar/circle, width 240–960, height 4–40, diameter 70–260); notifications.timer; menus.context/list (cards/compact); target, interact e bubble. Target limita coordenadas a 0–100, escala 0.25–3, distância do marcador 1–25, flags 1–511. Interact limita escala 0.25–3, opacidades 0–1, ângulo 0–35, flags 1–511; aliases gold_circle → blue_circle e green_obtaizen → obtaizen_ui. Bubble limita largura mínima 80–400, máxima 140–800 e garante maxWidth >= minWidth. O catálogo do Studio inclui ranges e listas ordenadas de ícones, efeitos, estilos e fontes. As listas de ícones sugeridos não restringem todas as classes aceitas pelo normalizador.

Exemplo Lua (servidor, exclusivamente dentro de forge-boss; revisão estática):
```lua
local function canOpenPanel(playerId)
    return exports['pr_bridge']:CanOpenForgeBossPanel(playerId)
end
```

## EN-US

The manifest loads this server module after native target runtime and before the compatibility loader. It relies on PRCore (JSON recovery and loader), Bridge.settings, Bridge.callback, ACE, addCommand and Cfx events. Persistent configuration lives in interface/data/config.json. The owning service publishes initial configuration and each persisted change; Forge Core owns client delivery. No direct ESX or QBCore dependency.

| ID | Signature | Return and behavior |
|---|---|---|
| UI-S01 | choices(set: table) | sorted array of keys; private |
| UI-S02 | normalizeTargetIcon(value: any) | normalized string or no value; maximum 96 characters, no control characters; accepts bi, fa-solid, fa-regular, fa-brands classes with lowercase alphanumeric names and hyphens |
| UI-S03 | clone(value: any) | recursive table copy or original non-table value; private |
| UI-S04 | normalizeColor(value: any) | lowercase #rrggbb or nil; accepts three or six hexadecimal digits with optional # |
| UI-S05 | validColor(value: any) | boolean; requires # and six hexadecimal digits |
| UI-S06 | normalizeLogoUrl(value: any) | empty string or syntactically accepted HTTP(S) URL, or nil; maximum 2048 characters, no authority credentials, whitespace, controls, double quotes, backslashes or angle brackets |
| UI-S07 | sanitize(input: any) | new configuration table; drops unknown fields and applies defaults, enums and bounds |
| UI-S08 | applyOptions(name: string,enums: table,sizes: table) | no return; nested sanitize helper applying enums, bounded integers and explicit booleans |
| UI-S09 | loadConfig() | sanitized configuration from PRCore.loadJsonRecovery |
| UI-S10 | saveConfig(config: table) | delegated PRCore.saveJsonRecovery result |
| UI-S11 | isAceAllowed(source,aceName: string) | delegated aceApi.isPlayerAceAllowed result |
| UI-S12 | isAdmin(source: number|string) | true for console 0; false for invalid ID; otherwise ACE forge-core.admin, command.pr_ui_admin, pr_bridge.ui.admin or group.admin |
| UI-S13 | exports.CanOpenForgeBossPanel(source: number) | boolean; requires invoking resource forge-boss, positive numeric ID and admin permission |
| UI-S14 | publishVisualConfig() | no return; Bridge.settings.publish("interface",current), then local event pr_bridge:ui:configCommitted(record) |
| UI-S15 | callback pr_bridge:ui:isAdmin(source) | isAdmin result |
| UI-S16 | saveFor(source,input: table) | true,current or false,error; validates permission, shape, URL, Interact colors and Target icons; persists before updating state and revision |
| UI-S17 | callback pr_bridge:ui:saveConfig(source,input) | direct alias of saveFor |
| UI-S18 | callback pr_bridge:ui:resetConfig(source) | true,current or false,no_permission/save_failed; clones studioDefaults, persists, increments revision and publishes |
| UI-S19 | net event pr_bridge:ui:studioRequest(id: number,action: string,input: table?,revision: number?) | no direct return; implicit source; accepts open/save, per-player 250 ms rate limit, admin required and current revision for save |
| UI-S20 | playerDropped() | no return; clears implicit source timestamp |
| UI-S21 | command pr_ui_admin callback(source) | no return; opens interface via client event pr_bridge:ui:openAdmin only for non-console admins |

saveFor errors: no_permission, invalid_config, invalid_logo_url, invalid_target_icon, save_failed or literal Portuguese message "Cor invalida: use um codigo como #ff7a1a." (invalid color). studioResponse(id,result) replies to requesting player: open returns ok, config, defaults, catalog, revision; save returns ok, config, revision; failures return ok=false,error (including rate_limited and stale_config). Invalid ID/action/source requests are silently discarded. Revision starts at zero on module load.

Configuration: branding.logoUrl; palette (six-digit hex colors, surfaceOpacity 0.15–1); layout (allowed positions per widget); components (context, menu, radial, progress, notify, input, alert, metadata, textui, skill, colors and opacity); radial (wheel/arc/orbit/classic, size 300–720, center/top/bottom/left/right positions; missing group retains classic); progress (script/bar/circle, width 240–960, height 4–40, diameter 70–260); notifications.timer; menus.context/list (cards/compact); target, interact and bubble. Target bounds coordinates to 0–100, scale 0.25–3, marker distance 1–25, flags 1–511. Interact bounds scale 0.25–3, opacities 0–1, angle 0–35, flags 1–511; aliases gold_circle → blue_circle and green_obtaizen → obtaizen_ui. Bubble bounds minimum width to 80–400, maximum to 140–800 and ensures maxWidth >= minWidth. Studio catalog contains ranges and sorted icon, effect, style and font lists. Suggested icon lists do not restrict every class accepted by the normalizer.

Lua example (server, inside forge-boss only; static review):
```lua
local function canOpenPanel(playerId)
    return exports['pr_bridge']:CanOpenForgeBossPanel(playerId)
end
```

Coverage ledger: UI-S01–UI-S21, 21 individually identified contracts; one explicit export, three callback registrations, one incoming network event, one lifecycle handler, one command callback and fourteen helper functions (including saveFor and publishVisualConfig). Outgoing events described under their producers. No claim of 21 additional public catalog entries. No runtime test performed.
