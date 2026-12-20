# PR Bridge 1.4.16 — Heap, Lru, Map

## Proveniência / Provenance

| Module | Source blob SHA | Import blob SHA |
|---|---|---|
| bridge/collections/heap.lua | 3e2e9c4aa69c4ec34f374c00169cc6af71875ef5 | f0f6c5074636644923a629ba4053d52b2dad2be9 |
| bridge/collections/lru.lua | 067a92b26ab115125821b7348870ba05fee8ca7d | 260797d80fecaca35cfc111c5afaa96f1975d61f |
| bridge/collections/map.lua | 833129543e6015be695474fa5499732ec82f7172 | 7f3b7758586e7a6088a11c1ddfd8035d3c6ef784 |

PT-BR: contexto compartilhado; factories recebem api e retornam a classe. Imports shared atribuem lib.heap, lib.lru e lib.map a partir de lib.__native('bridge/library/init'). Não registram exports diretos. Dependem de api.class; Heap e Map também de api.array. Métodos usam self implícito. Independentes do framework. Exemplos derivados da fonte, não executados nesta auditoria.

EN-US: shared context; factories accept api and return the class. Shared imports assign lib.heap, lib.lru and lib.map from lib.__native('bridge/library/init'). No direct export registration. Depend on api.class; Heap and Map also use api.array. Methods use implicit self. Framework independent. Examples derived from source, not executed in this audit.

## Registro por assinatura / Signature ledger

| ID | Signature | PT-BR | EN-US |
|---|---|---|---|
| HP01 | defaultLess(a,b) | local; valores comparáveis; retorna a < b | local; comparable values; returns a < b |
| HP02 | siftUp(items,i,lt) | local; array, índice inteiro, comparador; reorganiza sem retorno | local; array, integer index, comparator; reorders without return |
| HP03 | siftDown(items,i,n,lt) | local; array, índice e tamanho inteiros, comparador; sem retorno | local; array, integer index and size, comparator; no return |
| HP04 | constructor(comparator) | privado; função opcional, padrão min-heap; erro se tipo inválido; sem retorno explícito | private; optional function, defaults to min-heap; invalid type errors; no explicit return |
| HP05 | push(...) | valores variádicos; insere e retorna self, inclusive sem argumentos | variadic values; inserts and returns self, even with no arguments |
| HP06 | pop() | remove e retorna topo ou nil | removes and returns top or nil |
| HP07 | peek() | topo sem remoção ou nil | top without removal or nil |
| HP08 | size() | quantidade inteira | integer count |
| HP09 | isEmpty() | booleano | boolean |
| HP10 | clear() | limpa e retorna self | clears and returns self |
| HP11 | drain() | esvazia e retorna Array em ordem de remoção | empties and returns Array in pop order |
| HP12 | __len | alias de size | size alias |
| LR01 | detach(self,node) | local; Lru e LruNode; desvincula nó; sem retorno | local; Lru and LruNode; unlinks node; no return |
| LR02 | attachHead(self,node) | local; Lru e LruNode; insere no início; sem retorno | local; Lru and LruNode; inserts at head; no return |
| LR03 | constructor(capacity) | privado; inteiro positivo obrigatório; erro se inválido; sem retorno explícito | private; required positive integer; invalid input errors; no explicit return |
| LR04 | get(key) | chave; valor ou nil; promove entrada existente | key; value or nil; promotes existing entry |
| LR05 | set(key,value) | chave não nil, valor qualquer; retorna chave e valor expulsos se exceder capacidade; atualização retorna nil; inserção sem expulsão não retorna valores | non-nil key, any value; returns evicted key and value if over capacity; update returns nil; insertion without eviction returns no values |
| LR06 | has(key) | chave; booleano de existência | key; existence boolean |
| LR07 | peek(key) | chave; valor ou nil sem promoção | key; value or nil without promotion |
| LR08 | delete(key) | chave; booleano de remoção | key; removal boolean |
| LR09 | size() | quantidade inteira | integer count |
| LR10 | capacity() | capacidade inteira | integer capacity |
| LR11 | clear() | limpa e retorna self | clears and returns self |
| LR12 | each() | iterador chave,valor do mais recente ao menos recente | key,value iterator from most to least recent |
| LR13 | __pairs() | retorna iterador, nil, nil | returns iterator, nil, nil |
| LR14 | __len | alias de size | size alias |
| MP01 | rebuild(self) | local; Map; compacta entradas removidas; sem retorno | local; Map; compacts deleted entries; no return |
| MP02 | constructor(initial) | privado; tabela opcional; ordem inicial depende de pairs; erro se inválida; sem retorno explícito | private; optional table; initial order depends on pairs; invalid type errors; no explicit return |
| MP03 | set(key,value) | chave e valor não nil; atualiza sem mudar posição ou insere; retorna self | non-nil key and value; updates without changing position or inserts; returns self |
| MP04 | get(key) | chave; valor ou nil | key; value or nil |
| MP05 | has(key) | chave; booleano | key; boolean |
| MP06 | delete(key) | chave; booleano de remoção; compactação quando removidos >= ativos e >= 8 | key; removal boolean; compacts when deleted >= live and >= 8 |
| MP07 | size() | quantidade inteira | integer count |
| MP08 | isEmpty() | booleano | boolean |
| MP09 | clear() | limpa e retorna self | clears and returns self |
| MP10 | entries() | iterador chave,valor em ordem de inserção | key,value iterator in insertion order |
| MP11 | keys() | iterador de chaves | key iterator |
| MP12 | values() | iterador de valores | value iterator |
| MP13 | each | alias de entries | entries alias |
| MP14 | __pack() | retorna msgpack.pack(toTable()), true | returns msgpack.pack(toTable()), true |
| MP15 | __tojson() | JSON com __jsonorder baseado nas chaves internas | JSON with __jsonorder based on internal keys |
| MP16 | __pairs() | retorna iterador entries | returns entries iterator |
| MP17 | __len | alias de size | size alias |
| MP18 | toTable() | nova tabela chave-valor | new key-value table |
| MP19 | toArray() | novo Array de pares {key,value} em ordem de inserção | new Array of {key,value} pairs in insertion order |

## Exemplos / Examples

```lua
local heap = lib.heap:new()
heap:push(3, 1, 2)
assert(heap:peek() == 1)
assert(heap:pop() == 1)
assert(heap:size() == 2)

local lru = lib.lru:new(2)
lru:set('a', 1)
lru:set('b', 2)
assert(lru:get('a') == 1)
local key, value = lru:set('c', 3)
assert(key == 'b' and value == 2)

local map = lib.map:new()
map:set('a', 1):set('b', false)
assert(map:has('b') and map:get('b') == false)
for k, v in map:entries() do print(k, v) end
assert(map:delete('a'))
```

PT-BR: evite nil no Heap (armazenamento sequencial); Lru permite valor nil, distinguível por has; Map rejeita nil e aceita false. Não modifique coleções durante iteração se precisar de ordem estável. Os 45 IDs acima são registros locais de métodos, helpers e aliases, não uma contagem reconciliada do catálogo público de 1341 assinaturas. Integração ao site e testes de runtime pendentes.

EN-US: avoid nil in Heap (sequence storage); Lru allows nil values, distinguishable via has; Map rejects nil and accepts false. Do not mutate collections during iteration if stable order is required. The 45 IDs above are local records of methods, helpers and aliases, not a reconciled count of the 1341-signature public catalog. Website integration and runtime tests remain pending.
