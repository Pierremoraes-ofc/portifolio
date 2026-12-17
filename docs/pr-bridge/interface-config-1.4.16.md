# PR Bridge 1.4.16 — Interface Studio server / Servidor Studio

Source / Fonte: [interface/server/config.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/interface/server/config.lua), blob 7453356066b43fb9a37c8d1faec5603e3783f786.
Coverage / Cobertura: 13 named local declarations (including nested applyOptions), one export, three callbacks, two event handlers and one command. Static review only; not reconciled with the global catalog. / Revisão estática; ainda não reconciliado com o catálogo global. All entries run server-side / Todas as entradas executam no servidor.

| Signature | PT-BR | EN-US |
|---|---|---|
| choices(set) | Recebe tabela de chaves, retorna array ordenado das chaves. | Takes a keyed set, returns sorted array of keys. |
| normalizeTargetIcon(value) | String até 96 bytes, sem controles; normaliza espaços e caixa, aceita classes Bootstrap Icons ou Font Awesome solid/regular/brands; retorna string ou nil. | String up to 96 bytes without control characters; normalizes whitespace and case, accepts Bootstrap Icons or Font Awesome solid/regular/brands classes; returns string or nil. |
| clone(value) | Copia recursivamente valores de tabelas; escalares retornam intactos. Não trata ciclos. | Recursively copies table values; scalars pass through. No cycle handling. |
| normalizeColor(value) | String hexadecimal de 3 ou 6 dígitos, com # opcional; retorna #rrggbb ou nil. | Three- or six-digit hex string with optional #; returns #rrggbb or nil. |
| validColor(value) | Retorna booleano, exige # e seis dígitos hexadecimais. | Returns boolean, requires # and six hex digits. |
| normalizeLogoUrl(value) | Retorna string vazia ou URL HTTP(S) validada sintaticamente, até 2048 bytes; rejeita credenciais, espaços internos e caracteres proibidos; nil se inválida. | Returns empty string or syntactically validated HTTP(S) URL up to 2048 bytes; rejects credentials, internal whitespace and forbidden characters; nil if invalid. |
| sanitize(input) | Recebe tabela ou outro valor; retorna configuração nova baseada nos defaults, descartando campos desconhecidos. | Takes table or other value; returns fresh default-based configuration, discarding unknown fields. |
| applyOptions(name, enums, sizes) | Helper interno de sanitize: altera seção de saída capturada, valida enums, limita e arredonda tamanhos para baixo, aceita booleanos estritos; sem retorno explícito. | Nested sanitize helper: mutates captured output section, validates enums, clamps and floors sizes, accepts strict booleans; no explicit return. |
| loadConfig() | Lê JSON com recuperação e sanitiza resultado; retorna tabela. | Reads recovery JSON and sanitizes result; returns table. |
| saveConfig(config) | Persiste tabela via PRCore.saveJsonRecovery; repassa retornos do helper. | Persists table via PRCore.saveJsonRecovery; forwards helper returns. |
| isAceAllowed(source, aceName) | Repassa ID e nome ACE ao adapter ACE server; retorna resultado do adapter. | Forwards ID and ACE name to server ACE adapter; returns adapter result. |
| isAdmin(source) | ID 0 permitido; inválido ou negativo rejeitado; demais exigem uma das quatro ACEs. Retorna resultado lógico. | ID 0 allowed; invalid or negative rejected; others require one of four ACEs. Returns logical result. |
| publishVisualConfig() | Publica current em Bridge.settings.publish("interface", current) e emite evento local com registro; sem retorno explícito. | Publishes current through Bridge.settings.publish("interface", current) and emits local event with record; no explicit return. |
| saveFor(source, input) | Autoriza, valida, sanitiza e persiste; retorna true,current ou false,erro. Incrementa revisão somente após persistência bem-sucedida. | Authorizes, validates, sanitizes and persists; returns true,current or false,error. Increments revision only after successful persistence. |

Correction / Correção: 14 named local declarations are enumerated above, not 13. Canonical coverage count: 14.

## Public boundaries / Interfaces públicas

| Signature | PT-BR | EN-US |
|---|---|---|
| exports.pr_bridge:CanOpenForgeBossPanel(source) | Booleano; exige recurso invocador forge-boss, ID numérico positivo e autorização administrativa. | Boolean; requires forge-boss invoking resource, positive numeric ID and admin authorization. |
| pr_bridge:ui:isAdmin(source) | Callback retorna autorização. | Callback returns authorization. |
| pr_bridge:ui:saveConfig(source,input) | Callback registrado diretamente com saveFor; mesmo contrato. | Callback registered directly with saveFor; same contract. |
| pr_bridge:ui:resetConfig(source) | Callback restaura defaults sanitizados; true,current ou false,no_permission/save_failed; incrementa revisão e publica após salvar. | Callback restores sanitized defaults; true,current or false,no_permission/save_failed; increments revision and publishes after saving. |
| pr_bridge:ui:studioRequest(id,action,input,revision) | Evento de rede: source implícito positivo, id numérico, action open/save; inválidos ignorados. Responde por evento ao solicitante. | Network event: implicit positive source, numeric id, action open/save; invalid requests ignored. Replies via event to requester. |
| playerDropped() | Remove registro de rate limit do source implícito; sem retorno. | Clears implicit source rate-limit entry; no return. |
| pr_ui_admin(source) | Comando administrativo; console não abre NUI; envia pr_bridge:ui:openAdmin ao jogador autorizado. | Admin command; console does not open NUI; sends pr_bridge:ui:openAdmin to authorized player. |

ACE alternatives / Alternativas ACE: forge-core.admin, command.pr_ui_admin, pr_bridge.ui.admin, group.admin. Dependencies / Dependências: PRCore, Bridge.settings, Bridge.callback, bridge/ace/server, bridge/addCommand/server, FiveM events and timer. Persistence / Persistência: @pr_bridge/interface/data/config.json.

Studio response / Resposta Studio: pr_bridge:ui:studioResponse(id,result). Open returns {ok=true,config,defaults,catalog,revision}; save returns {ok=true,config,revision}; failures return {ok=false,error}. Per-player interval / Intervalo por jogador: 250 ms. Save requires exact current revision / Save exige revisão atual exata. Errors / Erros: rate_limited, no_permission, stale_config, invalid_config, invalid_logo_url, invalid_target_icon, save_failed, and literal "Cor invalida: use um codigo como #ff7a1a." Direct save callback does not enforce revision / Callback direto não exige revisão.

Local event / Evento local: pr_bridge:ui:configCommitted(record), emitted after publication, including startup; Forge Core owns client delivery / emitido após publicação, inclusive na inicialização; Forge Core é responsável pela entrega aos clientes.

## Configuration semantics / Semântica de configuração

Branding accepts only syntactically valid HTTP(S) logo URLs, not a guarantee of reachability. Palette and target/bubble colors require six-digit hex; component and interact overrides also accept shorthand. Opacity for palette/components is clamped to 0.15–1. / Branding aceita apenas URLs HTTP(S) sintaticamente válidas, sem garantir disponibilidade. Cores de palette e target/bubble exigem seis dígitos; overrides de componentes e interact aceitam abreviação. Opacidade de palette/components limitada a 0,15–1.

Radial models: wheel, arc, orbit, classic; absent radial section migrates to classic. Size 300–720. Progress styles: script, bar, circle; width 240–960, height 4–40, diameter 70–260. Menu styles cards/compact. / Modelos radial e progress conforme listas; seção radial ausente migra para classic. Dimensões limitadas aos intervalos indicados.

Target/interact wallRayFlags 1–511; scale 0.25–3; target marker distance 1–25; marker effects none, pulse, pulse-glow, spin, breathe. Interact aliases gold_circle → blue_circle and green_obtaizen → obtaizen_ui. Secondary colors/opacities for key, selected and unselected inherit shared secondary values. Bubble maxWidth is never below minWidth. / Flags e escalas limitadas conforme intervalos; aliases de estilo migrados; cores e opacidades secundárias herdam valores compartilhados; largura máxima do bubble nunca inferior à mínima.

## Lua examples / Exemplos Lua

Source-derived, not runtime-tested / Derivados da fonte, sem teste em execução.

```lua
-- Server, inside forge-boss / Servidor, dentro de forge-boss
local allowed = exports.pr_bridge:CanOpenForgeBossPanel(source)
if not allowed then return end
```

```lua
-- Client: authorized Studio open request / Solicitação autorizada de abertura
RegisterNetEvent("pr_bridge:ui:studioResponse", function(id, result)
    if id == 1 and result.ok then
        print(result.revision)
    end
end)
TriggerServerEvent("pr_bridge:ui:studioRequest", 1, "open")
```

Private helpers are not exports; examples must not imply external access. / Helpers privados não são exports; exemplos não devem sugerir acesso externo. Existing tested examples remain unchanged. Site integration and global signature reconciliation pending / Integração ao site e reconciliação global pendentes.
