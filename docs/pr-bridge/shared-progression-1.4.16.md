# PR Bridge 1.4.16 — Shared progression ledger / Registro de progressão compartilhado

Source / Fonte: [shared/progression.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/shared/progression.lua), blob `a19a2ac5fc565cc81a1040257c645db98c6165c8`.

Coverage / Cobertura: 11/11 functions in this blob. Internal shared Lua namespace `PRProgression`; no exports, aliases, network registrations, storage or threads declared here. Not automatically counted as public catalog signatures. Manifest lists the file as an asset, not an automatically executed shared script. / Namespace Lua compartilhado interno; não declara exports, aliases, eventos de rede, armazenamento ou threads. Não contabilizado automaticamente no catálogo público. O manifesto lista o arquivo como asset, não como script compartilhado executado automaticamente.

| Signature | PT-BR: parâmetros, retorno e contrato | EN-US: parameters, return and contract |
|---|---|---|
| P.number(value) | Converte com tonumber; retorna número finito ou nil. | Converts with tonumber; returns finite number or nil. |
| P.round(value) | Número; retorna arredondamento floor(value*10000+0.5)/10000. | Number; returns floor(value*10000+0.5)/10000 rounding. |
| P.copy(value) | Qualquer valor; copia recursivamente valores de tabelas, preserva chaves; sem tratamento de ciclos ou metatables. | Any value; recursively copies table values, preserves keys; no cycle or metatable handling. |
| P.session(values, token, now) | Tabela inicial, identificador e instante; retorna sessão com cópia de values, ack/budgets vazios, dirty=false, revision=0, token textual com serial local e started=now. | Initial table, identifier and time; returns session with copied values, empty ack/budgets, dirty=false, revision=0, textual token with local serial and started=now. |
| P.change(session, name, delta, maximum) | Sessão, chave, delta numérico e teto; limita a 0..maximum, arredonda, marca dirty e incrementa revisão se mudou; retorna delta efetivo arredondado. | Session, key, numeric delta and cap; clamps to 0..maximum, rounds, sets dirty and increments revision on change; returns rounded effective delta. |
| P.packet(session) | Retorna token, revision e cópias de values e ack. | Returns token, revision and copies of values and ack. |
| P.accept(session, packet, resolve, now) | Sessão, pacote de contadores cumulativos, callback de regra por nome e tempo em ms; retorna true e mapa de deltas aplicados ou false e motivo. Valida lote inteiro antes de mutar. | Session, cumulative-counter packet, per-name rule callback and time in ms; returns true and map of applied deltas or false and reason. Validates entire batch before mutation. |
| P.client() | Sem parâmetros; retorna values/counters/ack vazios e revision=-1. | No parameters; returns empty values/counters/ack and revision=-1. |
| P.receive(client, packet, maximum) | Estado cliente, pacote servidor e callback de teto por nome; retorna booleano. Novo token reinicia contadores e revisão; rejeita revisão anterior e reaplica deltas pendentes. | Client state, server packet and per-name cap callback; returns boolean. New token resets counters and revision; rejects older revision and reapplies pending deltas. |
| P.clientChange(client, name, delta, maximum) | Estado cliente, chave, delta e teto numérico; retorna true, delta efetivo ou false, not_loaded/invalid_amount. Atualiza contadores cumulativos gain/loss. | Client state, key, delta and numeric cap; returns true, effective delta or false, not_loaded/invalid_amount. Updates cumulative gain/loss counters. |
| P.snapshot(client) | Retorna nil sem token; caso contrário token e cópia de counters. | Returns nil without token; otherwise token and copy of counters. |

## Batch validation / Validação de lote

PT-BR: accept exige token correspondente e tabela counters, no máximo 256 entradas com nomes string e tabelas gain/loss. Ambos os contadores devem ser finitos e estar entre 0 e 1e12. Somente incrementos acima do ack são aplicados. resolve(name) deve fornecer regra com client habilitado, maximum numérico, rate por minuto e flags opcionais gains/losses (false desabilita). O orçamento inicial e máximo é rate, reabastecido proporcionalmente ao tempo decorrido em milissegundos. Rejeições: invalid_session, invalid_batch, invalid_amount, client_gain_disabled:<name>, direction_disabled:<name>, delta_limit:<name>. A revisão também aumenta uma vez por lote com novos contadores, mesmo se o valor foi limitado. Reenvios não reaplicam incrementos reconhecidos. O token não constitui autenticação criptográfica.

EN-US: accept requires matching token and counters table, at most 256 entries with string names and gain/loss tables. Both counters must be finite and within 0..1e12. Only increments above ack are applied. resolve(name) must supply a rule with client enabled, numeric maximum, rate per minute and optional gains/losses flags (false disables). Initial and maximum budget equals rate, replenished proportionally to elapsed milliseconds. Rejections: invalid_session, invalid_batch, invalid_amount, client_gain_disabled:<name>, direction_disabled:<name>, delta_limit:<name>. Revision also increases once per batch containing new counters even when values are clamped. Retries do not reapply acknowledged increments. The token is not cryptographic authentication.

## Lua example / Exemplo Lua

Illustrative static review, not executed in FiveM. Requires the source loaded in the same Lua environment. / Exemplo ilustrativo revisado estaticamente, não executado no FiveM. Requer fonte carregada no mesmo ambiente Lua.

```lua
local P = PRProgression
local s = P.session({ mining = 10 }, 'player', 0)
local c = P.client()
local function maximum(name) return 100 end
assert(P.receive(c, P.packet(s), maximum))
assert(P.clientChange(c, 'mining', 5, 100))
local function resolve(name)
    if name == 'mining' then
        return { client = true, maximum = 100, rate = 20 }
    end
end
local ok, applied = P.accept(s, P.snapshot(c), resolve, 1000)
assert(ok and applied.mining == 5)
assert(P.receive(c, P.packet(s), maximum))
assert(c.values.mining == 15)
```

Portability / Portabilidade: pure Lua, no ESX/QB/QBX dependency in this file; integration, persistence, identity and transport belong to callers. / Lua puro, sem dependência ESX/QB/QBX neste arquivo; integração, persistência, identidade e transporte pertencem aos consumidores.
