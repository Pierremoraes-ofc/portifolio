# PR Bridge 1.4.16 — Array, Set, RingBuffer

## Proveniência / Provenance

| Module | Source blob SHA | Legacy import blob SHA |
|---|---|---|
| bridge/collections/array.lua | 135d73426ef901e7c887da621dd8ab7b19b88952 | 696a0a82265781418fb5ee7b2a4447275e4eb5e1 |
| bridge/collections/set.lua | 7d268981f8d76be735cb6bb692b89800638f5085 | 8820282d7017457ba4d0ec179e8c2d358dc27149 |
| bridge/collections/ringbuffer.lua | fddbb2aadfe132f1146f3b840c9018c2aa8e798f | 6f15adca53fb82a5fdb5c2cd11c93f4d479d3ead |

PT-BR: módulos compartilhados, factories recebem api e retornam a classe correspondente. Dependem de api.class; Set também de api.map e api.array; RingBuffer de api.array; Array de api.table.map e extensões de tabela/string do runtime Cfx. Os imports array/set/ringbuffer/shared.lua atribuem e retornam lib.array/lib.set/lib.ringbuffer a partir de lib.__native('bridge/library/init'). Não há exports diretos nestes seis arquivos. Métodos usam dois-pontos e self implícito, exceto isArray (ponto), oldestIndex (local) e aliases de metamétodos. Não dependem diretamente do framework ativo. Sequências com nil não são garantidas; nil no RingBuffer incrementa contagem mas pode interromper iteração. Preserve a grafia seperator. Não altere os contratos históricos.

EN-US: shared modules, factories accept api and return the corresponding class. They depend on api.class; Set also on api.map and api.array; RingBuffer on api.array; Array on api.table.map and Cfx runtime table/string extensions. The array/set/ringbuffer/shared.lua imports assign and return lib.array/lib.set/lib.ringbuffer from lib.__native('bridge/library/init'). No direct exports occur in these six files. Methods use colon and implicit self except isArray (dot), oldestIndex (local), and metamethod aliases. No direct dependency on the active framework. Sequences containing nil are not guaranteed; nil in RingBuffer increments count but may terminate iteration. Preserve the spelling seperator. Do not change historical contracts.

## Registro por assinatura / Signature ledger

| ID | Signature | PT-BR: parâmetros e retorno | EN-US: parameters and return |
|---|---|---|---|
| AR01 | constructor(...) | privado; copia sequência variádica; sem retorno explícito | private; copies variadic sequence; no explicit return |
| AR02 | __newindex(index, value) | metamétodo; índice numérico, valor qualquer; erro para outro tipo; sem retorno | metamethod; numeric index, any value; errors on other types; no return |
| AR03 | from(iter) | tabela, string ou função iteradora; retorna Array novo; erro para outros tipos | table, string or iterator function; returns new Array; errors on other types |
| AR04 | at(index) | número, negativo conta do fim; valor ou nil | number, negative counts from end; value or nil |
| AR05 | merge(...) | arrays/tabelas sequenciais; retorna Array novo concatenado | arrays/sequence tables; returns new concatenated Array |
| AR06 | every(testFn) | função(elemento) → truthy; booleano, inclusive true se vazio | function(element) → truthy; boolean, true for empty |
| AR07 | fill(value, start, endIndex) | valor qualquer, limites numéricos opcionais inclusivos, negativos relativos ao fim; modifica e retorna self | any value, optional inclusive numeric bounds, negatives relative to end; mutates and returns self |
| AR08 | filter(testFn) | predicado(elemento); retorna Array novo | predicate(element); returns new Array |
| AR09 | find(testFn, last) | predicado(elemento), booleano opcional para busca reversa; elemento ou nenhum retorno | predicate(element), optional reverse-search boolean; element or no return |
| AR10 | findIndex(testFn, last) | mesmos parâmetros de find; índice ou nenhum retorno | same parameters as find; index or no return |
| AR11 | indexOf(value, last) | valor qualquer, booleano opcional reverso; índice por igualdade ou nenhum retorno | any value, optional reverse boolean; equality index or no return |
| AR12 | forEach(cb) | função(elemento); sem retorno | function(element); no return |
| AR13 | includes(element, fromIndex) | valor qualquer, índice inicial numérico opcional (1); booleano | any value, optional numeric starting index (1); boolean |
| AR14 | join(seperator) | string opcional, vírgula por padrão; string via table.concat | optional string, comma by default; string via table.concat |
| AR15 | map(cb) | função(elemento, índice, array); retorna Array novo via api.table.map | function(element, index, array); returns new Array via api.table.map |
| AR16 | pop() | remove último; valor removido ou nil | removes last; removed value or nil |
| AR17 | push(...) | valores variádicos; modifica e retorna comprimento | variadic values; mutates and returns length |
| AR18 | reduce(reducer, initialValue, reverse) | função(acumulador, valor, índice), inicial opcional (false preservado), booleano reverso opcional; acumulador final | function(accumulator, value, index), optional initial (false preserved), optional reverse boolean; final accumulator |
| AR19 | reverse() | inverte in-place; self | reverses in place; self |
| AR20 | shift() | remove primeiro; valor ou nil | removes first; value or nil |
| AR21 | slice(start, finish) | limites numéricos opcionais inclusivos, negativos relativos ao fim; cópia rasa Array | optional inclusive numeric bounds, negatives relative to end; shallow Array copy |
| AR22 | toReversed() | Array novo invertido | new reversed Array |
| AR23 | unshift(...) | valores variádicos; insere no início; novo comprimento | variadic values; prepends; new length |
| AR24 | isArray(tbl) | função estática com ponto; tabela; booleano para array, vazia ou instância | static dot function; table; boolean for array, empty table or instance |
| ST01 | constructor(...) | privado; cria Map e adiciona argumentos; sem retorno | private; creates Map and adds arguments; no return |
| ST02 | add(value) | valor não nil; ignora duplicata; self | non-nil value; ignores duplicates; self |
| ST03 | remove(value) | valor; booleano removido via Map.delete | value; removed boolean via Map.delete |
| ST04 | has(value) | valor; booleano | value; boolean |
| ST05 | size() | inteiro cardinalidade | integer cardinality |
| ST06 | isEmpty() | booleano | boolean |
| ST07 | clear() | limpa Map; self | clears Map; self |
| ST08 | each() | função iteradora de chaves | key iterator function |
| ST09 | __pack() | metamétodo; msgpack.pack do Array, true | metamethod; msgpack.pack of Array, true |
| ST10 | __tojson() | metamétodo; string JSON do Array | metamethod; JSON string of Array |
| ST11 | __pairs() | metamétodo; iterador retorna índice e valor | metamethod; iterator returns index and value |
| ST12 | __ipairs | alias de __pairs | alias of __pairs |
| ST13 | __len | alias de size | alias of size |
| ST14 | toArray() | Array novo via each | new Array via each |
| ST15 | union(other) | Set; novo Set união | Set; new union Set |
| ST16 | intersection(other) | Set; novo Set interseção | Set; new intersection Set |
| ST17 | difference(other) | Set; novo Set diferença self menos other | Set; new difference Set self minus other |
| ST18 | equals(other) | Set; booleano de igualdade de membros | Set; membership equality boolean |
| ST19 | isSubsetOf(other) | Set; booleano de inclusão | Set; subset boolean |
| RB01 | constructor(capacity) | privado; inteiro positivo obrigatório, erro caso contrário; sem retorno | private; required positive integer, otherwise error; no return |
| RB02 | push(value) | valor qualquer; retorna valor sobrescrito se cheio ou nil | any value; returns overwritten value if full or nil |
| RB03 | oldestIndex(self) | função local; RingBuffer; inteiro índice físico mais antigo | local function; RingBuffer; integer oldest physical index |
| RB04 | get(i) | inteiro, positivo do mais antigo, negativo do mais recente; valor ou nil; erro se não inteiro | integer, positive from oldest, negative from newest; value or nil; error if not integer |
| RB05 | size() | inteiro quantidade | integer count |
| RB06 | capacity() | inteiro capacidade | integer capacity |
| RB07 | isFull() | booleano | boolean |
| RB08 | isEmpty() | booleano | boolean |
| RB09 | clear() | limpa armazenamento e índices; self | clears storage and indices; self |
| RB10 | each() | iterador do mais antigo ao mais recente; captura contagem e início, não copia valores | oldest-to-newest iterator; captures count and start, does not copy values |
| RB11 | __pairs() | metamétodo; iterador, nil, nil; não produz pares índice/valor | metamethod; iterator, nil, nil; does not produce index/value pairs |
| RB12 | __len | alias de size | alias of size |
| RB13 | toArray() | Array novo em ordem cronológica | new Array in chronological order |

## Exemplos Lua / Lua examples

Após inicialização da biblioteca no consumidor / After library initialization in the consumer:

```lua
local a = lib.array:new(1, 2, 3)
assert(a:at(-1) == 3)
assert(a:reduce(function(acc, v) return acc + v end, 0) == 6)
local s = lib.set:new('a', 'b', 'a')
assert(s:size() == 2)
assert(s:intersection(lib.set:new('b')):has('b'))
local r = lib.ringbuffer:new(2)
r:push('first')
r:push('second')
assert(r:push('third') == 'first')
assert(r:get(1) == 'second')
```

PT-BR: exemplos novos revisados estaticamente, não executados no FiveM. Cobertura local: 56 entradas (24 Array, 19 Set, 13 RingBuffer), incluindo internos e aliases; não somar automaticamente ao catálogo público de 1341. Integração ao site e reconciliação global pendentes. As três factories e três imports são descritos acima, fora da contagem de métodos.

EN-US: new examples statically reviewed, not executed in FiveM. Local coverage: 56 entries (24 Array, 19 Set, 13 RingBuffer), including internals and aliases; do not automatically add to the 1341 public catalog. Site integration and global reconciliation pending. The three factories and three imports are described above, outside the method count.
