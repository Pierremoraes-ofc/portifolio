# Collections — 1.4.16
Source: bridge/collections. Seven factories accepting api, using api.class. Preserve original LGPL notices in source.

## Array
new(...) copies sequence; numeric new indices only. from(iter) returns new Array from table unpack, string split or iterator first value; invalid type errors. at(index) value/nil, negative from end. merge(...) new shallow Array. every(testFn) boolean (truthy predicate). fill(value,start,endIndex) self, inclusive bounds, negative indices. filter(testFn) new Array. find(testFn,last), findIndex(testFn,last), indexOf(value,last) value/index or nil, optional reverse search. forEach(cb) no return. includes(element,fromIndex) boolean, no negative normalization. join(separator) string default comma. map(cb) new Array via api.table.map array mode. pop()/shift() removed value/nil. push(...)/unshift(...) new length. reduce(reducer,initialValue,reverse) accumulator, preserves false initial, nil means absent; empty without initial nil. reverse() self; slice(start,finish) new shallow Array inclusive, negative indices; toReversed() new Array. isArray(tbl) boolean for array/empty/class instance. Sequence holes and nil varargs not reliably preserved.

## Heap
new(comparator) min heap default a<b, comparator function or nil. push(...) self, sift up each; pop() root/nil, sift down; peek() root/nil; size() integer, isEmpty() boolean, clear() self, drain() new Array in pop order and empties heap. __len=size. Push/pop O(log n) per element, peek O(1). Not stable for equal priority; nil entries unsupported in practice.

## LRU
new(capacity) positive integer. get(key) value/nil, moves to head; peek(key) value/nil without promotion; has(key) boolean. set(key,value) updates/promotes or inserts; returns evictedKey,evictedValue only on overflow, otherwise nil/no values. delete(key) boolean; size()/capacity() integer; clear() self; each() iterator key,value most recent first; __pairs and __len. Hash + doubly linked list, expected O(1) lookup/update. Nil values can exist, use has to distinguish. Nil key invalid on insertion.

## Map
new(initial) optional table, initial pairs order unspecified. set(key,value) self, rejects nil key/value, updates without changing order. get(key) value/nil, has(key) boolean, delete(key) boolean. Tombstones compact when deleted>=live count and >=8. size() integer, isEmpty() boolean, clear() self. entries()/each() iterator key,value; keys()/values() single-value iterator, insertion order. toTable() shallow plain map, toArray() Array of {key,value}. __pack returns msgpack string,true; __tojson JSON string with order hint; __pairs iterator; __len=size. Iterators capture arrays and length, mutation during iteration not guaranteed safe.

## RingBuffer
new(capacity) positive integer. push(value) overwritten value/nil; get(i) value/nil, integer positive oldest-first, negative newest-first, zero out of range. size()/capacity() integer; isFull()/isEmpty() boolean; clear() self; each() value iterator oldest first; toArray() Array; __pairs and __len. O(1) push/get. Nil values can terminate iterator early; count still increments.

## Selector
new(sets) array of {weight,value} or named arrays, default name default. Nonempty arrays, numeric nonnegative weights. getRandom(setName) uniform value/nil; getRandomWeighted(setName) weighted value/nil, zero total nil. Table values cloned via api.table.clone. getRandomAmount(setName,count), getRandomWeightedAmount(setName,count) arrays, positive count, sampling with replacement, nil results skipped. getSet(setName), getAllSets() cloned data. addSet(name,items), updateSet(name,newItems), removeSet(name) no return; duplicate/missing add/update logs error. Stores input references and cached totals, external mutation can invalidate weights. Unknown named weighted set can fall back to default items but use nil total and error. False-valued named set is not relevant; values false preserved. No cryptographic randomness.

## Set
new(...) ignores nil, backed by Map. add(value) self; remove(value) boolean; has(value) boolean; size() integer; isEmpty() boolean; clear() self; each() value iterator; toArray() Array. union(other), intersection(other), difference(other) new Set, insertion order inherited; equals(other), isSubsetOf(other) boolean. __pack msgpack,true; __tojson JSON; __pairs/__ipairs indexed iterator; __len=size. Table values compared by identity.

## Example
```lua
local q = pr_lib.heap:new()
q:push(30, 10, 20)
print(q:pop()) -- 10
local recent = pr_lib.ringbuffer:new(2)
recent:push('a')
recent:push('b')
recent:push('c') -- evicts a
```
Examples assume loaded collection classes.

## PT-BR
Sete arquivos auditados; 82 métodos/aliases, além de construtores e metamétodos. Documentados retornos, mutações, ordem, capacidade, complexidade e limitações de nil/iteradores/pesos. Nenhuma alteração funcional; testes e build pendentes.
