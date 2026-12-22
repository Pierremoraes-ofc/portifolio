# PR Bridge 1.4.16 — Consumer intervals and arrays / Intervalos e arrays do consumidor

Source / Fonte: [init.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/init.lua), blob `93347688b6d2b14ca415e99d46f1d36675fc4e74`. Consumer bootstrap, not bridge/init.lua. Version verified in fxmanifest.lua, blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## Coverage ledger / Registro de cobertura

| ID | Signature | Context | Kind |
|---|---|---|---|
| consumer:interval:01 | pr_lib.setInterval(callback, interval, ...) | client/server | public |
| consumer:interval:02 | pr_lib.setInterval(id, interval) | client/server | overload |
| consumer:interval:03 | pr_lib.clearInterval(id) | client/server | public |
| consumer:array:01 | pr_lib.array:new(...) | client/server | public |
| consumer:array:02 | values:includes(value) | client/server | returned method |

Aliases: SetInterval and ClearInterval in the consumer environment, installed only when the corresponding global is nil. No Cfx exports declared for these methods here. Five reviewed contract records; public catalog reconciliation pending, overloads and aliases must not be blindly added to 1,341.

Aliases: SetInterval e ClearInterval no ambiente consumidor, instalados somente quando a global correspondente é nil. Nenhum export Cfx declarado para esses métodos neste trecho. Cinco contratos revisados; reconciliação do catálogo público pendente, sem somar automaticamente sobrecargas e aliases às 1.341 assinaturas.

## PT-BR

### setInterval(callback, interval, ...)
Recebe função, intervalo numérico em milissegundos (padrão 0 quando nil ou false) e argumentos adicionais. Retorna ID numérico crescente, local ao bootstrap consumidor. Cria thread Cfx; aguarda antes da primeira chamada. A função recebe os argumentos via table.unpack. Não há pcall em torno da função; erros podem interromper a thread antes da limpeza. Intervalo negativo encerra o loop após Wait, sem executar callback. Tipos inválidos geram erro. Argumentos com lacunas nil não têm preservação de aridade garantida.

### setInterval(id, interval)
Sobrecarga: primeiro argumento numérico identifica intervalo existente. Atualiza delay e retorna sem valores. ID inexistente gera erro. Não interrompe Wait já iniciado; a nova duração é lida na próxima iteração.

### clearInterval(id)
Exige ID numérico existente; caso contrário gera erro. Marca active=false e retorna sem valores. A thread remove o registro ao sair normalmente; não interrompe callback já em execução.

### array:new(...)
Cria tabela com valores posicionais e lookup de pertencimento inicial. Retorna a tabela com método includes. A sintaxe de dois-pontos é necessária para passar self corretamente; valores nil não formam sequência confiável. Não é uma coleção reativa.

### values:includes(value)
Retorna booleano indicando se o valor estava no lookup criado pelo construtor. Alterar a tabela posteriormente não atualiza o lookup. Comparação segue identidade/igualdade de chaves Lua; não faz busca estrutural em tabelas.

## EN-US

### setInterval(callback, interval, ...)
Accepts a function, numeric interval in milliseconds (defaults to 0 for nil or false), and additional arguments. Returns an increasing numeric ID local to the consumer bootstrap. Creates a Cfx thread; waits before the first invocation. Arguments are passed through table.unpack. No pcall wraps the callback; errors may terminate the thread before cleanup. A negative delay exits the loop after Wait without invoking the callback. Invalid types raise errors. Argument arity is not guaranteed for nil holes.

### setInterval(id, interval)
Overload: numeric first argument identifies an existing interval. Updates delay and returns no values. Unknown ID raises an error. Does not interrupt an already-started Wait; the new delay is read on the next iteration.

### clearInterval(id)
Requires an existing numeric ID; otherwise raises an error. Marks active=false and returns no values. The thread removes the record on normal exit; does not interrupt a callback already running.

### array:new(...)
Creates a positional table and initial membership lookup. Returns the table with an includes method. Colon syntax passes self correctly; nil values do not form a reliable sequence. This is not a reactive collection.

### values:includes(value)
Returns a boolean indicating whether the value was in the constructor's lookup. Subsequent table mutations do not update the lookup. Comparison follows Lua key identity/equality; no structural table search is performed.

## Lua examples / Exemplos Lua

Consumer manifest imports @pr_bridge/init.lua after starting pr_bridge. / Manifesto consumidor importa @pr_bridge/init.lua após iniciar pr_bridge.

```lua
local id = pr_lib.setInterval(function(label)
    print(label)
end, 1000, 'tick')

pr_lib.setInterval(id, 2000)
-- Later / Depois:
pr_lib.clearInterval(id)

local values = pr_lib.array:new('alpha', 'beta')
assert(values:includes('alpha'))
assert(not values:includes('gamma'))
```

Dependencies / Dependências: Cfx CreateThread, Wait; Lua table.unpack and standard tables. No framework-specific dependency in these implementations. / Sem dependência específica de framework nessas implementações.

Validation / Validação: static source review only; examples not runtime-tested. Existing examples and functional code unchanged. / Revisão estática; exemplos sem teste em runtime. Exemplos existentes e código funcional preservados.
