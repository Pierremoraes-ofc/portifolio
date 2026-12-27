# PR Bridge 1.4.16 — Progression ledger / Registro de progressão

Source / Fonte: [shared/progression.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/shared/progression.lua), blob `a19a2ac5fc565cc81a1040257c645db98c6165c8`. Manifest blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

PT-BR: Biblioteca Lua pura para consumidores opcionais. O manifesto inclui o arquivo em files, não em shared_scripts. Não cria threads, persistência ou eventos. As funções pertencem à tabela PRProgression; nenhum export Cfx ou alias externo é declarado aqui. Os contextos abaixo descrevem o papel lógico, não uma restrição de runtime.

EN-US: Pure Lua library for optional consumers. The manifest includes the file in files, not shared_scripts. It creates no threads, persistence or events. Functions belong to the PRProgression table; no Cfx export or external alias is declared here. Contexts below describe logical roles, not runtime restrictions.

| ID | Signature | Logical context | Coverage |
|---|---|---|---|
| progression:01 | PRProgression.number(value) | Shared | Static PT/EN |
| progression:02 | PRProgression.round(value) | Shared | Static PT/EN |
| progression:03 | PRProgression.copy(value) | Shared | Static PT/EN |
| progression:04 | PRProgression.session(values, token, now) | Server ledger | Static PT/EN |
| progression:05 | PRProgression.change(session, name, delta, maximum) | Server ledger | Static PT/EN |
| progression:06 | PRProgression.packet(session) | Server ledger | Static PT/EN |
| progression:07 | PRProgression.accept(session, packet, resolve, now) | Server ledger | Static PT/EN |
| progression:08 | PRProgression.client() | Client ledger | Static PT/EN |
| progression:09 | PRProgression.receive(client, packet, maximum) | Client ledger | Static PT/EN |
| progression:10 | PRProgression.clientChange(client, name, delta, maximum) | Client ledger | Static PT/EN |
| progression:11 | PRProgression.snapshot(client) | Client ledger | Static PT/EN |

## PT-BR

1. **number:** value conversível por tonumber; retorna número finito ou nil (incluindo NaN e infinitos).
2. **round:** value numérico; retorna floor(value * 10000 + 0.5) / 10000; empates negativos arredondam em direção positiva.
3. **copy:** value de qualquer tipo; retorna o próprio valor se não for tabela, ou cópia recursiva dos valores. Chaves não são copiadas; não preserva metatables nem suporta ciclos.
4. **session:** values (tabela inicial), token (convertido em string), now (tempo inicial); retorna tabela com values copiados, ack e budgets vazios, dirty=false, revision=0, started=now e token com serial incremental local. Não é token criptográfico.
5. **change:** session (registro), name (chave), delta e maximum (números); limita valor a 0..maximum e arredonda. Valor anterior inválido vira zero. Atualiza dirty e revision somente quando valor muda. Retorna diferença efetiva arredondada.
6. **packet:** session; retorna tabela token, revision, values e ack, com cópias das duas últimas tabelas.
7. **accept:** session, packet (token e counters), resolve(name) (função que retorna regra com client, gains, losses, rate, maximum), now (tempo em ms). Valida lote de até 256 entradas antes de aplicar. Contadores cumulativos gain/loss devem ser finitos, entre zero e 1e12. Só aplica incrementos ainda não reconhecidos. Orçamento por nome tem capacidade rate e reposição rate/60000 por ms; tolerância 0.0001. Retorna true e tabela de diferenças aplicadas ou false e motivo: invalid_session, invalid_batch, invalid_amount, client_gain_disabled:<name>, direction_disabled:<name>, delta_limit:<name>. Ganhos/perdas explicitamente false bloqueiam a direção. Atualiza ack e orçamento mesmo quando valor é limitado; revision recebe incremento adicional se houver mudanças de contadores. Não valida o contrato interno da regra; o consumidor deve fornecê-la corretamente.
8. **client:** sem parâmetros; retorna values, counters e ack vazios, revision=-1.
9. **receive:** client, packet (values, ack, token, revision), maximum(name) (função que retorna limite). Retorna false se estrutura inválida ou revisão antiga; troca de token limpa contadores e reinicia revisão. Copia estado autoritativo e reaplica diferenças pendentes, limitadas e arredondadas. Retorna true quando aceito.
10. **clientChange:** client, name, delta conversível em número finito, maximum numérico. Retorna false, not_loaded sem token ou false, invalid_amount para delta inválido. Caso contrário retorna true e diferença efetiva, atualizando valor e contadores cumulativos com base no ack.
11. **snapshot:** client; retorna nil sem token, ou tabela token e cópia de counters.

## EN-US

1. **number:** value convertible by tonumber; returns a finite number or nil (including NaN and infinities).
2. **round:** numeric value; returns floor(value * 10000 + 0.5) / 10000; negative ties round toward positive infinity.
3. **copy:** value of any type; returns the value itself if not a table, or a recursive copy of values. Keys are not copied; metatables and cycles are not supported.
4. **session:** values (initial table), token (converted to string), now (initial time); returns a table with copied values, empty ack and budgets, dirty=false, revision=0, started=now and token suffixed with a local incrementing serial. Not a cryptographic token.
5. **change:** session (ledger), name (key), numeric delta and maximum; clamps value to 0..maximum and rounds. Invalid previous value becomes zero. Updates dirty and revision only when value changes. Returns rounded effective difference.
6. **packet:** session; returns token, revision, values and ack, copying the last two tables.
7. **accept:** session, packet (token and counters), resolve(name) (function returning a rule with client, gains, losses, rate, maximum), now (time in ms). Validates a batch of up to 256 entries before applying. Cumulative gain/loss counters must be finite and between zero and 1e12. Applies only unacknowledged increments. Per-name budget capacity is rate, replenished at rate/60000 per ms; tolerance 0.0001. Returns true and a table of applied differences, or false and reason: invalid_session, invalid_batch, invalid_amount, client_gain_disabled:<name>, direction_disabled:<name>, delta_limit:<name>. Explicit false gains/losses disable that direction. Updates ack and budget even when value is clamped; revision receives an additional increment when counters change. Does not validate the internal rule contract; consumers must supply a valid rule.
8. **client:** no parameters; returns empty values, counters and ack, revision=-1.
9. **receive:** client, packet (values, ack, token, revision), maximum(name) (function returning limit). Returns false for invalid structure or stale revision; token change clears counters and resets revision. Copies authoritative state and reapplies pending differences, clamped and rounded. Returns true when accepted.
10. **clientChange:** client, name, delta convertible to finite number, numeric maximum. Returns false, not_loaded without token or false, invalid_amount for invalid delta. Otherwise returns true and effective difference, updating value and cumulative counters based on ack.
11. **snapshot:** client; returns nil without token, or a table with token and copied counters.

## Lua example / Exemplo Lua

Pure Lua simulation after loading shared/progression.lua / Simulação Lua pura após carregar shared/progression.lua:

```lua
local P = PRProgression
local s = P.session({ skill = 10 }, 'demo', 0)
local c = P.client()
local function maximum(name) return 100 end
local function resolve(name)
    if name == 'skill' then
        return { client = true, rate = 20, maximum = 100 }
    end
end
assert(P.receive(c, P.packet(s), maximum))
assert(P.clientChange(c, 'skill', 5, 100))
local snapshot = P.snapshot(c)
local ok, applied = P.accept(s, snapshot, resolve, 0)
assert(ok and applied.skill == 5)
assert(P.receive(c, P.packet(s), maximum))
assert(c.values.skill == 15)
assert(P.accept(s, snapshot, resolve, 0))
assert(s.values.skill == 15)
```

Static review only; example not executed. Eleven source-level callable records, not eleven verified additions to the 1341-entry public catalog. Consumer imports, catalog reconciliation, site integration and deployment remain pending. / Revisão estática; exemplo não executado. Onze registros invocáveis na fonte, não onze adições verificadas ao catálogo público de 1341 entradas. Imports consumidores, reconciliação do catálogo, integração ao site e publicação pendentes.
