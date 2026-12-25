# PR Bridge 1.4.16 — Interface configuration server

Source / Fonte: [interface/server/config.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/interface/server/config.lua), blob `7453356066b43fb9a37c8d1faec5603e3783f786`. Server script in fxmanifest.lua, blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## PT-BR

Serviço proprietário da configuração visual global, independente de PR Animate Config. Carrega interface/data/config.json via recuperação JSON de PRCore, sanitiza e publica em Bridge.settings. A revisão começa em zero por inicialização e aumenta após gravação ou reset bem-sucedido. O cache é passivo; Forge Core é responsável pela entrega aos clientes.

| ID | Assinatura (servidor) | Parâmetros e retorno / comportamento |
|---|---|---|
| IC01 | choices(set) | Tabela de chaves; retorna array ordenado de chaves. |
| IC02 | normalizeTargetIcon(value) | String até 96 bytes, sem controles; normaliza caixa e espaços; retorna classe Bootstrap Icons ou Font Awesome solid/regular/brands conforme padrão, ou nil. |
| IC03 | clone(value) | Qualquer valor; copia recursivamente valores de tabelas, preserva escalares; não trata ciclos. |
| IC04 | normalizeColor(value) | String hexadecimal de 3 ou 6 dígitos, # opcional; retorna #rrggbb minúsculo ou nil. |
| IC05 | validColor(value) | Qualquer valor; booleano, exige # e seis dígitos hexadecimais. |
| IC06 | normalizeLogoUrl(value) | String aparada; retorna vazio ou URL http/https com autoridade sem @, até 2048 bytes, sem espaços, controles, aspas duplas, barras invertidas ou sinais angulares; nil se inválida. Não testa disponibilidade. |
| IC07 | sanitize(input) | Tabela ou outro valor; retorna nova configuração normalizada, baseada em defaults. |
| IC08 | applyOptions(name, enums, sizes) | Helper interno de sanitize; nome da seção, mapas de enums e intervalos; altera output, sem retorno explícito. Números limitados e arredondados para baixo, booleanos estritos. |
| IC09 | loadConfig() | Sem argumentos; retorna configuração sanitizada de PRCore.loadJsonRecovery. |
| IC10 | saveConfig(config) | Tabela; retorna resultado de PRCore.saveJsonRecovery. |
| IC11 | isAceAllowed(source, aceName) | ID e nome ACE; delega e retorna resultado de aceApi.isPlayerAceAllowed. |
| IC12 | isAdmin(source) | ID conversível em número; console 0 permitido, inválido ou negativo negado; demais consultam ACE forge-core.admin, command.pr_ui_admin, pr_bridge.ui.admin, group.admin. |
| IC13 | CanOpenForgeBossPanel(source) | Export Cfx servidor; booleano, exige recurso invocador forge-boss, ID numérico positivo e isAdmin. |
| IC14 | publishVisualConfig() | Sem argumentos; publica interface/current e emite pr_bridge:ui:configCommitted(record); sem retorno explícito. |
| IC15 | pr_bridge:ui:isAdmin(source) | Callback Bridge; retorna resultado de isAdmin. |
| IC16 | saveFor(source, input) | ID e tabela; retorna true,current ou false,motivo. Valida permissão, branding, cores de interact e ícones target; sanitiza, grava, incrementa revisão e publica. |
| IC17 | pr_bridge:ui:saveConfig(source,input) | Callback registrado com saveFor; mesmo contrato IC16, não uma segunda implementação. |
| IC18 | pr_bridge:ui:resetConfig(source) | Callback; exige admin, clona studioDefaults, grava, incrementa revisão, publica; true,current ou false,no_permission/save_failed. |
| IC19 | pr_bridge:ui:studioRequest(id,action,input,revision) | Evento de rede; source implícito positivo, id numérico, action open/save. Limite 250 ms por jogador; resposta por studioResponse. Open retorna config/defaults/catalog/revision; save exige revisão atual. |
| IC20 | playerDropped() | Handler; limpa limitador do source; sem retorno. |
| IC21 | pr_ui_admin(source) | Comando registrado via addCommand, acesso admin e ACE command.pr_ui_admin; verifica isAdmin, exclui console e emite openAdmin ao jogador. Sem retorno. |

Erros de saveFor: no_permission, invalid_config, invalid_logo_url, invalid_target_icon, save_failed ou mensagem de cor inválida em português. Studio retorna tabela ok/error ou ok/config/revision (open inclui defaults/catalog); rate_limited e stale_config são específicos do protocolo. Requisições estruturalmente inválidas são ignoradas. Não há export dos helpers privados.

Sanitização: branding, palette, layout, components, radial, progress, notifications, menus, target, interact e bubble. Campos desconhecidos não são copiados genericamente. Palette/target/bubble exigem cores de seis dígitos; componentes/interact aceitam abreviações. Opacidade de superfície limitada a 0.15–1. Radial ausente usa classic por compatibilidade; modelos wheel/arc/orbit/classic. Interact converte gold_circle em blue_circle e green_obtaizen em obtaizen_ui. Bubble garante maxWidth >= minWidth. Os intervalos e opções de studioCatalog são derivados das tabelas locais; ícones target aceitam padrões mais amplos que as sugestões do catálogo. O save substitui a configuração sanitizada inteira, não aplica patch parcial.

## EN-US

Owner service for global visual configuration, independent of PR Animate Config. Loads interface/data/config.json through PRCore JSON recovery, sanitizes and publishes through Bridge.settings. Revision starts at zero on initialization and increases after successful save or reset. Cache is passive; Forge Core owns delivery to clients.

| ID | Signature (server) | Parameters and return / behavior |
|---|---|---|
| IC01 | choices(set) | Keyed table; returns sorted array of keys. |
| IC02 | normalizeTargetIcon(value) | String up to 96 bytes without controls; normalizes case and spaces; returns matching Bootstrap Icons or Font Awesome solid/regular/brands class, or nil. |
| IC03 | clone(value) | Any value; recursively copies table values, preserves scalars; does not handle cycles. |
| IC04 | normalizeColor(value) | Three- or six-digit hexadecimal string, optional #; returns lowercase #rrggbb or nil. |
| IC05 | validColor(value) | Any value; boolean, requires # and six hexadecimal digits. |
| IC06 | normalizeLogoUrl(value) | Trimmed string; returns empty string or http/https URL with authority without @, up to 2048 bytes, without whitespace, controls, double quotes, backslashes or angle brackets; nil if invalid. Does not check availability. |
| IC07 | sanitize(input) | Table or other value; returns new normalized configuration based on defaults. |
| IC08 | applyOptions(name, enums, sizes) | Nested sanitize helper; section name, enum and range maps; mutates output, no explicit return. Numbers clamped and floored, strict booleans. |
| IC09 | loadConfig() | No arguments; returns sanitized configuration from PRCore.loadJsonRecovery. |
| IC10 | saveConfig(config) | Table; returns PRCore.saveJsonRecovery result. |
| IC11 | isAceAllowed(source, aceName) | ID and ACE name; delegates and returns aceApi.isPlayerAceAllowed result. |
| IC12 | isAdmin(source) | Numeric-convertible ID; console 0 allowed, invalid or negative denied; others check ACE forge-core.admin, command.pr_ui_admin, pr_bridge.ui.admin, group.admin. |
| IC13 | CanOpenForgeBossPanel(source) | Server Cfx export; boolean, requires invoking resource forge-boss, positive numeric ID and isAdmin. |
| IC14 | publishVisualConfig() | No arguments; publishes interface/current and emits pr_bridge:ui:configCommitted(record); no explicit return. |
| IC15 | pr_bridge:ui:isAdmin(source) | Bridge callback; returns isAdmin result. |
| IC16 | saveFor(source,input) | ID and table; returns true,current or false,reason. Checks permission, branding, interact colors and target icons; sanitizes, saves, increments revision and publishes. |
| IC17 | pr_bridge:ui:saveConfig(source,input) | Callback registered with saveFor; same IC16 contract, not a second implementation. |
| IC18 | pr_bridge:ui:resetConfig(source) | Callback; requires admin, clones studioDefaults, saves, increments revision, publishes; true,current or false,no_permission/save_failed. |
| IC19 | pr_bridge:ui:studioRequest(id,action,input,revision) | Network event; implicit positive source, numeric id, open/save action. Per-player 250 ms limit; response via studioResponse. Open returns config/defaults/catalog/revision; save requires current revision. |
| IC20 | playerDropped() | Handler; clears source rate limiter; no return. |
| IC21 | pr_ui_admin(source) | Command registered through addCommand, admin access and command.pr_ui_admin ACE; checks isAdmin, excludes console and emits openAdmin to player. No return. |

saveFor errors: no_permission, invalid_config, invalid_logo_url, invalid_target_icon, save_failed or Portuguese invalid-color message. Studio returns ok/error or ok/config/revision (open includes defaults/catalog); rate_limited and stale_config are protocol-specific. Structurally invalid requests are ignored. Private helpers are not exported.

Sanitization covers branding, palette, layout, components, radial, progress, notifications, menus, target, interact and bubble. Unknown fields are not generically copied. Palette/target/bubble require six-digit colors; components/interact accept shorthand. Surface opacity is clamped to 0.15–1. Missing radial uses classic for compatibility; models wheel/arc/orbit/classic. Interact maps gold_circle to blue_circle and green_obtaizen to obtaizen_ui. Bubble ensures maxWidth >= minWidth. studioCatalog ranges and choices derive from local tables; target icons accept broader patterns than catalog suggestions. Save replaces the entire sanitized configuration rather than applying a partial patch.

## Lua — server / servidor

Illustrative static example, only inside forge-boss / Exemplo estático ilustrativo, somente dentro de forge-boss:

```lua
local function canOpen(playerId)
    return exports['pr_bridge']:CanOpenForgeBossPanel(playerId)
end
```

## Coverage / Cobertura

IC01–IC12, IC14, IC16: private helpers / helpers privados (14).
IC13: one Cfx export / um export Cfx.
IC15, IC17, IC18: three callback registrations / três registros de callback.
IC19, IC20: two event handlers / dois handlers de evento.
IC21: one command registration / um registro de comando.
21 records, not 21 public functions; IC17 references IC16. Reconcile with existing 1341 signatures before counting. / 21 registros, não 21 funções públicas; IC17 referencia IC16. Reconciliar com as 1341 assinaturas existentes antes de contabilizar.

Dependencies / Dependências: PRCore.load, loadJsonRecovery, saveJsonRecovery; bridge/ace/server; bridge/addCommand/server; Bridge.settings.publish; Bridge.callback.register; Cfx runtime. Static audit only; client host, exhaustive field-level configuration reference, public catalog integration, runtime, build and publication remain unverified. / Apenas auditoria estática; host cliente, referência exaustiva de campos, integração ao catálogo público, runtime, build e publicação ainda não verificados.
