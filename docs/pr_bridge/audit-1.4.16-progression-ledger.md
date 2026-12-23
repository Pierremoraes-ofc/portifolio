# PR Bridge 1.4.16 — Progression ledger / Registro de progressão

Source / Fonte: [shared/progression.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/shared/progression.lua), blob a19a2ac5fc565cc81a1040257c645db98c6165c8; manifest blob 16451bce0e7e07e370cc9c168fc015ce52aa99b4.

PT-BR: Biblioteca Lua pura para consumidores opcionais, disponibilizada no manifesto como arquivo, não como script de execução automática. Não cria threads, eventos ou persistência. As funções abaixo pertencem à tabela global PRProgression (P é referência local), sem exports Cfx ou aliases públicos declarados neste arquivo. Contextos cliente/servidor indicam o papel lógico, não uma restrição imposta pelo código.

EN-US: Pure Lua library for optional consumers, listed as a manifest file rather than an automatically executed script. No threads, events or persistence. All functions below belong to global PRProgression (P is a local reference), with no Cfx exports or public aliases declared here. Client/server contexts describe logical roles, not enforced runtime restrictions.

## Individual coverage / Cobertura individual

| ID | Signature | PT-BR contract | EN-US contract | Role |
|---|---|---|---|---|
| PG01 | P.number(value) | Converte com tonumber; retorna número finito ou nil, rejeitando NaN e infinitos. | Converts using tonumber; returns a finite number or nil, rejecting NaN and infinities. | Shared |
| PG02 | P.round(value) | Número; retorna arredondamento a quatro casas via floor(value*10000+0.5)/10000; empates negativos não arredondam para longe de zero. | Number; returns four-decimal rounding via floor(value*10000+0.5)/10000; negative ties do not round away from zero. | Shared |
| PG03 | P.copy(value) | Qualquer valor; retorna cópia recursiva dos valores de tabelas, mantendo chaves; não preserva metatables nem trata ciclos. | Any value; returns recursive copy of table values, retaining keys; no metatable preservation or cycle handling. | Shared |
| PG04 | P.session(values, token, now) | Valores iniciais, token convertível em string, instante; retorna sessão com cópia dos valores, ack/budgets vazios, dirty=false, revision=0, token com serial local e started=now. | Initial values, string-convertible token, timestamp; returns session with copied values, empty ack/budgets, dirty=false, revision=0, token with local serial and started=now. | Server |
| PG05 | P.change(session, name, delta, maximum) | Sessão, chave, delta numérico, máximo numérico; limita valor entre zero e máximo, arredonda, marca dirty e incrementa revisão se mudou; retorna delta efetivo arredondado. | Session, key, numeric delta and maximum; clamps to zero/maximum, rounds, marks dirty and increments revision on change; returns rounded actual delta. | Server |
| PG06 | P.packet(session) | Retorna tabela token, revision e cópias de values e ack. | Returns table containing token, revision and copies of values and ack. | Server |
| PG07 | P.accept(session, packet, resolve, now) | Sessão, pacote de contadores cumulativos, função resolve(name), instante em ms; retorna true e mapa de deltas aplicados ou false e motivo. Valida lote antes de aplicar. | Session, cumulative-counter packet, resolve(name) function, timestamp in ms; returns true and map of applied deltas or false and reason. Validates batch before applying. | Server |
| PG08 | P.client() | Sem parâmetros; retorna estado com values/counters/ack vazios e revision=-1. | No parameters; returns state with empty values/counters/ack and revision=-1. | Client |
| PG09 | P.receive(client, packet, maximum) | Estado cliente, pacote servidor, função maximum(name); retorna booleano. Rejeita formato inválido ou revisão antiga; troca de token limpa contadores e reinicia revisão; reaplica deltas pendentes aos valores recebidos. | Client state, server packet, maximum(name) function; returns boolean. Rejects invalid shape or stale revision; token change clears counters and resets revision; reapplies pending deltas to received values. | Client |
| PG10 | P.clientChange(client, name, delta, maximum) | Estado, chave, delta convertível em número finito, máximo numérico; retorna true e delta efetivo ou false e motivo not_loaded/invalid_amount. Atualiza contadores cumulativos e valor local limitado. | State, key, finite-number-convertible delta, numeric maximum; returns true and actual delta or false and reason not_loaded/invalid_amount. Updates cumulative counters and clamped local value. | Client |
| PG11 | P.snapshot(client) | Estado cliente; retorna nil sem token ou tabela token e cópia de counters. | Client state; returns nil without token or table with token and copied counters. | Client |

## Batch contract / Contrato do lote (PG07)

PT-BR: packet deve conter token igual ao da sessão e counters em tabela. Cada entrada usa nome string e tabela gain/loss, números finitos não negativos até 1e12. Limite de 256 entradas. resolve(name) deve retornar regra com client habilitado, gains/losses opcionais (false desabilita direção), rate (orçamento por minuto, padrão zero) e maximum numérico. Apenas incrementos positivos em relação ao ack são considerados. Orçamento inicial é rate, recarregado por tempo decorrido não negativo, limitado a rate; tolerância 0.0001. Motivos: invalid_session, invalid_batch, invalid_amount, client_gain_disabled:<name>, direction_disabled:<name>, delta_limit:<name>. Atualiza ack mesmo quando o valor é limitado; revisão aumenta adicionalmente uma vez se houver mudanças de contadores. Não há garantia de rollback para exceções de callbacks ou entradas internas malformadas.

EN-US: packet must contain the matching session token and a counters table. Each entry uses a string name and gain/loss table with finite nonnegative numbers up to 1e12. Maximum 256 entries. resolve(name) must return a rule with client enabled, optional gains/losses (false disables direction), rate (per-minute budget, default zero) and numeric maximum. Only positive increments over ack are considered. Initial budget is rate, replenished by nonnegative elapsed time, capped at rate; tolerance 0.0001. Reasons: invalid_session, invalid_batch, invalid_amount, client_gain_disabled:<name>, direction_disabled:<name>, delta_limit:<name>. Updates ack even when the value is clamped; revision additionally increments once when counters change. No rollback guarantee for callback exceptions or malformed internal inputs.

## Lua examples / Exemplos Lua

Assume the file has been loaded / Pressupõe arquivo carregado. One-process simulation, not a networking implementation / Simulação em um processo, não implementação de rede.

```lua
local P = PRProgression
assert(P.number("12") == 12)
assert(P.round(1.23456) == 1.2346)
local values = P.copy({ skill = 10 })
local session = P.session(values, "example", 0)
assert(P.change(session, "skill", 2, 100) == 2)
local client = P.client()
local function maximum(name) return 100 end
assert(P.receive(client, P.packet(session), maximum))
local ok, actual = P.clientChange(client, "skill", 3, 100)
assert(ok and actual == 3)
local function resolve(name)
    if name == "skill" then
        return { client = true, rate = 10, maximum = 100 }
    end
end
local accepted, applied = P.accept(session, P.snapshot(client), resolve, 1000)
assert(accepted and applied.skill == 3)
assert(P.receive(client, P.packet(session), maximum))
```

## Persistent coverage / Cobertura persistente

PG01–PG11: eleven named Lua signatures, bilingual parameters/returns/context, shared example, static source review only. No runtime execution. Global catalog reconciliation pending; do not add eleven to the 1,341 total without deduplication. No framework-specific behavior inferred, no functional changes. Public navigation, image validation, build and Pages publication remain pending.

PG01–PG11: onze assinaturas Lua nomeadas, parâmetros/retornos/contextos bilíngues, exemplo conjunto, apenas revisão estática. Sem execução em runtime. Reconciliação global pendente; não somar onze ao total de 1.341 sem deduplicação. Sem inferir comportamento específico de framework, sem alterações funcionais. Navegação pública, validação de imagens, build e publicação Pages pendentes.
