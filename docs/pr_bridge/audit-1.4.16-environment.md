# PR Bridge 1.4.16 — Environment / Ambiente

Source / Fonte: [bridge/environment.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/environment.lua), blob `095f08288dc3c46dda47f16113af5c47f820168a`. Version confirmed in fxmanifest.lua. Static review / revisão estática, 2026-12-22.

## PT-BR

O módulo retorna uma tabela Lua local, não registra exports Cfx nem aliases de funções. Não é listado diretamente como script no manifesto; a disponibilidade depende do carregador/consumidor. Modo e segurança de callback são capturados ao carregar o módulo; os limites são consultados a cada chamada. Os aliases de configuração prod/production, dev/development e test/testing são insensíveis a maiúsculas e espaços externos; valores desconhecidos resultam em production.

| ID | Assinatura | Parâmetros e retorno | Contexto e comportamento |
|---|---|---|---|
| ENV01 | environment.getMode() | string | Compartilhável; production, development ou test. |
| ENV02 | environment.isProduction() | boolean | Compartilhável; compara modo com production. |
| ENV03 | environment.isDevelopment() | boolean | Compartilhável; compara modo com development. |
| ENV04 | environment.isTest() | boolean | Compartilhável; compara modo com test. |
| ENV05 | environment.normalizeBoolean(value, defaultValue) | qualquer valor, fallback opcional; boolean | Compartilhável; delega a ENV14. |
| ENV06 | environment.getCallbackMode() | string | Compartilhável; secure ou legacy. |
| ENV07 | environment.isSecureCallbackEnabled() | boolean | Compartilhável; estado capturado no carregamento. |
| ENV08 | environment.getDeveloperAce() | string | Compartilhável; pr_bridge.developer. |
| ENV09 | environment.getAdminAce() | string | Compartilhável; forge-core.admin. |
| ENV10 | environment.hasDeveloperAccess(playerSource) | ID numérico ou conversível; boolean | Servidor; console 0 permitido; cliente, ID inválido ou ausência de IsPlayerAceAllowed retornam false; aceita qualquer um dos dois ACEs. |
| ENV11 | environment.canUseDeveloperTools(playerSource) | ID numérico ou conversível; boolean | Servidor fora de production; delega a ENV10. |
| ENV12 | environment.getCallbackLimits() | tabela | Compartilhável; timeout, maxPending, maxPendingPerPlayer, maxInboundPerPlayer. |
| ENV13 | trim(value) | qualquer valor; string | Privada; converte value or "" e remove espaços externos. |
| ENV14 | normalizeBoolean(value, defaultValue) | qualquer valor, fallback opcional; boolean | Privada; boolean preservado; true/1/yes/on e false/0/no/off reconhecidos após conversão, trim e lowercase; fallback somente true literal. |
| ENV15 | isAceAllowedResult(value) | qualquer valor; boolean | Privada; aceita apenas true ou número 1. |
| ENV16 | playerAceAllowed(source, aceName) | ID e nome ACE; boolean | Privada, servidor; tenta principal player.ID, ID numérico e ID textual via pcall; retorna false se nenhum autorizar. |

Configuração: pr_bridge:environment (production), pr_bridge:callback:secure (false). Limites: pr_bridge:callback:timeout (10000, mínimo 1000 ms), pr_bridge:callback:maxPending (1024, mínimo 16), pr_bridge:callback:maxPendingPerPlayer (64, mínimo 4), pr_bridge:callback:maxInboundPerPlayer (32, mínimo 4). Não há limite máximo imposto neste arquivo.

## EN-US

The module returns a local Lua table; it registers no Cfx exports or function aliases. It is not directly listed as a manifest script; availability depends on its loader/consumer. Mode and callback security are captured at module load; limits are read on each call. Configuration aliases prod/production, dev/development and test/testing ignore case and surrounding whitespace; unknown values resolve to production.

| ID | Signature | Parameters and return | Context and behavior |
|---|---|---|---|
| ENV01 | environment.getMode() | string | Shared-capable; production, development or test. |
| ENV02 | environment.isProduction() | boolean | Shared-capable; compares mode with production. |
| ENV03 | environment.isDevelopment() | boolean | Shared-capable; compares mode with development. |
| ENV04 | environment.isTest() | boolean | Shared-capable; compares mode with test. |
| ENV05 | environment.normalizeBoolean(value, defaultValue) | any value, optional fallback; boolean | Shared-capable; delegates to ENV14. |
| ENV06 | environment.getCallbackMode() | string | Shared-capable; secure or legacy. |
| ENV07 | environment.isSecureCallbackEnabled() | boolean | Shared-capable; state captured at load. |
| ENV08 | environment.getDeveloperAce() | string | Shared-capable; pr_bridge.developer. |
| ENV09 | environment.getAdminAce() | string | Shared-capable; forge-core.admin. |
| ENV10 | environment.hasDeveloperAccess(playerSource) | numeric or convertible ID; boolean | Server; console 0 allowed; client, invalid ID or missing IsPlayerAceAllowed returns false; either ACE suffices. |
| ENV11 | environment.canUseDeveloperTools(playerSource) | numeric or convertible ID; boolean | Server outside production; delegates to ENV10. |
| ENV12 | environment.getCallbackLimits() | table | Shared-capable; timeout, maxPending, maxPendingPerPlayer, maxInboundPerPlayer. |
| ENV13 | trim(value) | any value; string | Private; converts value or "" and strips surrounding whitespace. |
| ENV14 | normalizeBoolean(value, defaultValue) | any value, optional fallback; boolean | Private; preserves booleans; recognizes true/1/yes/on and false/0/no/off after conversion, trimming and lowercasing; fallback only literal true. |
| ENV15 | isAceAllowedResult(value) | any value; boolean | Private; accepts only true or numeric 1. |
| ENV16 | playerAceAllowed(source, aceName) | ID and ACE name; boolean | Private, server; tries player.ID principal, numeric ID and text ID via pcall; false if none authorizes. |

Configuration: pr_bridge:environment (production), pr_bridge:callback:secure (false). Limits: pr_bridge:callback:timeout (10000, minimum 1000 ms), pr_bridge:callback:maxPending (1024, minimum 16), pr_bridge:callback:maxPendingPerPlayer (64, minimum 4), pr_bridge:callback:maxInboundPerPlayer (32, minimum 4). No upper bound is imposed here.

## Lua examples / Exemplos Lua

These snippets assume the module table is already loaded as environment; they do not assert an external import path. / Os exemplos pressupõem a tabela já carregada como environment; não presumem caminho de importação externo.

```lua
print(environment.getMode(), environment.getCallbackMode())
print(environment.isProduction(), environment.isDevelopment(), environment.isTest())
assert(environment.normalizeBoolean(" YES ", false) == true)
assert(environment.normalizeBoolean("off", true) == false)
print(environment.isSecureCallbackEnabled())
print(environment.getDeveloperAce(), environment.getAdminAce())
local limits = environment.getCallbackLimits()
print(limits.timeout, limits.maxPending, limits.maxPendingPerPlayer, limits.maxInboundPerPlayer)
-- Server only / somente servidor:
print(environment.hasDeveloperAccess(0))
print(environment.canUseDeveloperTools(0))
```

Private helpers are exercised indirectly, not exposed as consumer calls. / Auxiliares privados são exercitados indiretamente, não expostos ao consumidor.

## Coverage / Cobertura

16 named declarations: 12 table methods, 4 private helpers. ENV05 wraps ENV14; do not treat as two distinct implementations when reconciling implementation counts. / 16 declarações nomeadas: 12 métodos da tabela, 4 auxiliares privados. ENV05 encapsula ENV14; não contar como duas implementações distintas na reconciliação. No runtime tests or public catalog integration claimed. / Sem alegação de testes em runtime ou integração ao catálogo público.
