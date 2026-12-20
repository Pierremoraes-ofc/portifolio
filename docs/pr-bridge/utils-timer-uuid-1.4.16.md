# PR Bridge 1.4.16 — Timer / UUID

## Rastreabilidade / Traceability

| Source | Blob SHA |
|---|---|
| bridge/utils/timer.lua | c6b8bb28f9e8e128b80411d9f217f85f5daef637 |
| bridge/utils/uuid.lua | e6b70ed3172d0e153f54a8e64159e4c3fbbe136c |
| imports/timer/shared.lua | 5827330438aa076f2fe7e84484bcaf0f342f7688 |
| imports/uuid/shared.lua | d187a966a3121ad4a06a2ff9538d96959151e3cd |

Coverage: 17 records (13 timer, 4 UUID), source reviewed; examples not runtime-tested; public catalog reconciliation pending. / Cobertura: 17 registros (13 timer, 4 UUID), fonte revisada; exemplos não executados em runtime; reconciliação com catálogo público pendente.

## Timer

PT-BR: módulo compartilhado; depende de GetGameTimer, Wait e CreateThread do Cfx. O import lib.timer referencia o mesmo construtor nativo, sem segundo motor. Não há export Cfx declarado nesses arquivos. Métodos usam dois-pontos e recebem self implicitamente.

EN-US: shared module; depends on Cfx GetGameTimer, Wait and CreateThread. The lib.timer import references the same native constructor, without a second engine. No Cfx export is declared in these files. Methods use colon syntax with implicit self.

| ID / Signature | PT-BR | EN-US |
|---|---|---|
| T01 round(value) | Interna; número, retorna número arredondado a duas casas. | Internal; number, returns number rounded to two decimal places. |
| T02 lib.timer(duration,onEnd,async) | Duração positiva em ms; callback opcional recebe instância; async booleano opcional. Valida tipos, inicia imediatamente e retorna instância. Sem async verdadeiro, aguarda término. | Positive duration in ms; optional callback receives instance; optional boolean async. Validates types, starts immediately and returns instance. Without true async, waits for completion. |
| T03 Timer:getTimeLeft(format) | Formato opcional ms/s/m/h; retorna número não negativo arredondado ou tabela com quatro unidades para outros formatos. | Optional ms/s/m/h format; returns rounded nonnegative number or table with four units for other formats. |
| T04 Timer:isPaused() | Retorna estado booleano de pausa. | Returns boolean paused state. |
| T05 Timer:isClass(class) | Compara metatable diretamente com class; retorna booleano. | Compares metatable directly with class; returns boolean. |
| T06 Timer:instanceOf(class) | Percorre cadeia de metatables; retorna booleano. | Traverses metatable chain; returns boolean. |
| T07 Timer:run() | Executa loop da geração atual; sem retorno explícito. | Runs current generation loop; no explicit return. |
| T08 Timer:_run(generation) | Interna; geração numérica; aguarda enquanto pausado ou com tempo restante; abandona geração obsoleta; encerra estado e chama callback quando habilitado; sem retorno explícito. | Internal; numeric generation; waits while paused or time remains; abandons stale generation; clears running state and calls callback when enabled; no explicit return. |
| T09 Timer:start(async) | Booleano opcional; erro se já executando; incrementa geração; true cria thread e retorna self; caso contrário bloqueia e não retorna valor. | Optional boolean; errors if already running; increments generation; true creates thread and returns self; otherwise blocks and returns no value. |
| T10 Timer:forceEnd(triggerOnEnd) | Retorna self; se executando, zera tempo e remove pausa; callback somente se argumento for true. | Returns self; if running, zeroes remaining time and unpauses; callback only if argument is true. |
| T11 Timer:pause() | Retorna self; congela tempo restante se executando e não pausado. | Returns self; freezes remaining time if running and not paused. |
| T12 Timer:play() | Retorna self; retoma relógio se executando e pausado. | Returns self; resumes clock if running and paused. |
| T13 Timer:restart(async) | Invalida geração anterior, restaura duração inicial, reinicia conforme async e retorna self. | Invalidates previous generation, restores initial duration, restarts according to async and returns self. |

PT-BR: use restart para restaurar duração original; start não restaura currentTimeLeft. forceEnd não executa callback imediatamente: o loop processa o encerramento. getTimeLeft não verifica running, portanto não deve ser interpretado como indicador de execução.

EN-US: use restart to restore original duration; start does not reset currentTimeLeft. forceEnd does not invoke callback immediately: the loop processes termination. getTimeLeft does not check running and should not be interpreted as a running indicator.

Example / Exemplo (shared consumer with lib initialized / consumidor compartilhado com lib inicializada):

```lua
local timer = lib.timer(5000, function(instance)
    print('Timer ended', instance:isPaused())
end, true)
timer:pause()
print(timer:getTimeLeft('ms'))
timer:play()
-- Optional / Opcional:
-- timer:forceEnd(false)
-- timer:restart(true)
```

## UUID

| ID / Signature | PT-BR | EN-US |
|---|---|---|
| U01 initializer(api) | Interna; recebe tabela API, substitui api.uuid por tabela e retorna essa tabela. | Internal; receives API table, replaces api.uuid with a table and returns that table. |
| U02 api.uuid.generate() | Sem parâmetros; retorna string UUID v7 com timestamp e bytes pseudoaleatórios. | No parameters; returns UUID v7 string with timestamp and pseudorandom bytes. |
| U03 api.uuid.validate(str) | String; retorna false para tipo, comprimento ou formato inválido; verifica versão 7 e variante RFC. | String; returns false for invalid type, length or format; checks version 7 and RFC variant. |
| U04 lib.uuid (alias) | Import compartilhado; retorna tabela uuid da biblioteca nativa, com generate e validate. | Shared import; returns native library uuid table with generate and validate. |

PT-BR: usa os.time ou GetCloudTimeAsInt multiplicado por 1000 (resolução de segundos), table.create, math.random e operadores bitwise. Não garante monotonicidade, unicidade absoluta nem segurança criptográfica. validate verifica estrutura, não existência ou origem. Nenhum export Cfx declarado nesses arquivos.

EN-US: uses os.time or GetCloudTimeAsInt multiplied by 1000 (second resolution), table.create, math.random and bitwise operators. Does not guarantee monotonicity, absolute uniqueness or cryptographic security. validate checks structure, not existence or provenance. No Cfx export declared in these files.

```lua
local id = lib.uuid.generate()
assert(lib.uuid.validate(id))
assert(not lib.uuid.validate('invalid'))
```

PT-BR: exemplos derivados das fontes, sem teste em runtime nesta auditoria. Não modifica contratos existentes nem código funcional.
EN-US: examples derived from sources, not runtime-tested in this audit. Does not modify existing contracts or functional code.
