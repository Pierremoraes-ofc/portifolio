# PR Bridge 1.4.16 — Bubble facade / Fachada Bubble

Source / Fonte: [bridge/init.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/init.lua), blob `e606983e73bc6b79a5d3ef390ec8af4a65103d0b`; manifest blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`. Static review / Revisão estática; examples not runtime-tested / exemplos sem teste em runtime.

## Coverage / Cobertura

Four definitions in the server branch: three public Lua methods and one private helper. Aliases are not additional implementations. These are not direct Cfx exports. Reconcile against the public catalog before increasing its total. / Quatro definições no ramo servidor: três métodos Lua públicos e um auxiliar privado. Aliases não são implementações adicionais. Não são exports Cfx diretos. Conciliar com o catálogo público antes de incrementar seu total.

### prepareBubble(source, data, all)
Private / Privado; server / servidor.
- PT-BR: source é o identificador do jogador; data aceita string (convertida em description) ou tabela; all indica transmissão geral. Retorna nil para outro tipo de data. Copia superficialmente a tabela, incrementa sequência local e converte o ID em string (gera ID com nome do recurso e sequência se ausente). Quando all é falso, define serverId somente se serverId, playerId, entity e netId estiverem ausentes.
- EN-US: source is the player identifier; data accepts a string (converted to description) or table; all indicates broadcast. Returns nil for other data types. Shallow-copies the table, increments a local sequence and stringifies the ID (generating one from resource name and sequence if absent). When all is false, sets serverId only if serverId, playerId, entity and netId are absent.
- No public alias or export / Sem alias público ou export.

### Bridge.NotifyBubble(source, data)
Server / Servidor. Aliases: Bridge.notifyBubble, Bridge.notify.NotifyBubble (when notify is a table / quando notify é tabela).
- PT-BR: source convertido por tonumber, deve ser positivo; data string ou tabela. Retorna false se inválido; caso contrário envia pr_bridge:notifyBubble ao jogador e retorna ID string. Não confirma renderização.
- EN-US: source converted with tonumber, must be positive; data is a string or table. Returns false on invalid input; otherwise sends pr_bridge:notifyBubble to the player and returns the string ID. Does not confirm rendering.

### Bridge.NotifyBubbleAll(source, data)
Server / Servidor. Aliases: Bridge.notifyBubbleAll, Bridge.notify.NotifyBubbleAll (conditional / condicional).
- PT-BR: aceita source numérico e data string/tabela, ou uma tabela única com serverId ou source convertível em número. Se o primeiro argumento não for número, é tratado como data; portanto não usar ID string como primeiro argumento da forma de dois argumentos. Retorna false se source ausente/não positivo ou data inválida; força payload.serverId, envia a -1 e retorna ID string.
- EN-US: accepts numeric source and string/table data, or a single table with serverId or source convertible to a number. A nonnumeric first argument is treated as data; therefore do not use a string ID as the first argument of the two-argument form. Returns false for missing/nonpositive source or invalid data; forces payload.serverId, sends to -1 and returns the string ID.

### Bridge.HideNotifyBubble(source, id)
Server / Servidor. Aliases: Bridge.hideNotifyBubble, Bridge.notify.HideNotifyBubble (conditional / condicional).
- PT-BR: converte source em número, rejeita nil e zero; rejeita id nil. Envia pr_bridge:notifyBubble:hideNet com ID convertido em string. Retorna true após envio, false em entrada rejeitada. -1 permite envio geral; não há confirmação de remoção.
- EN-US: converts source to a number, rejects nil and zero; rejects nil id. Sends pr_bridge:notifyBubble:hideNet with stringified ID. Returns true after dispatch, false on rejected input. -1 allows broadcast; removal is not acknowledged.

### Lua — server / servidor

```lua
local bridge = exports.pr_bridge:getLib()
local id = bridge.NotifyBubble(playerId, { description = "Hello" })
if id then bridge.HideNotifyBubble(playerId, id) end
local sharedId = bridge.NotifyBubbleAll({ serverId = playerId, description = "Hello" })
if sharedId then bridge.HideNotifyBubble(-1, sharedId) end
```

PT-BR: playerId deve ser um ID válido fornecido pelo recurso consumidor. O exemplo ilustra envio e remoção, não temporização. EN-US: playerId must be a valid ID supplied by the consuming resource. The example illustrates dispatch and removal, not timing.

## Passive lifecycle / Ciclo de vida passivo

Source / Fonte: [bridge/player_lifecycle.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/player_lifecycle.lua), blob `6bdce71bef617eb966e18688717a038b032c0119`. Loaded as shared script by manifest / Carregado como script compartilhado pelo manifesto.

PT-BR: arquivo contém apenas comentários; zero funções, exports ou eventos registrados. Os recursos produtores são responsáveis pelos eventos de ciclo de vida. O Bridge passivo não se inscreve em alterações de framework/inventário nem emite notificações derivadas. Produtores podem publicar snapshots explicitamente via pr_lib.cache.set(), cujo contrato deve ser documentado no módulo de cache.

EN-US: file contains comments only; zero functions, exports or registered events. Producing resources own lifecycle events. Passive Bridge does not subscribe to framework/inventory changes or emit derived notices. Producers may explicitly publish snapshots via pr_lib.cache.set(), whose contract belongs in the cache module.

## Remaining / Pendências
Client facade delegates to UI and must be reconciled with interface source; network handlers are separate contracts. / A fachada cliente delega à UI e deve ser conciliada com sua fonte; handlers de rede são contratos separados. Public catalog integration, build and deployment not verified / Integração ao catálogo público, build e publicação não verificados.
