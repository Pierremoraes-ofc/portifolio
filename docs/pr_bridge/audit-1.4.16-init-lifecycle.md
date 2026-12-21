# PR Bridge 1.4.16 — Bootstrap / Inicialização

Source / Fonte: [bridge/init.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/init.lua), blob `e606983e73bc6b79a5d3ef390ec8af4a65103d0b`; [bridge/player_lifecycle.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/player_lifecycle.lua), blob `6bdce71bef617eb966e18688717a038b032c0119`; manifest blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## PT-BR

O manifesto carrega core, locale, config, debug, init, player_lifecycle e eventos de notificações, nessa ordem, nos dois contextos. No servidor, a preferência de idioma segue pr_bridge:locale, locale, qb_locale e en-us; replica a convar quando a API está disponível. O seletor de adapters usa PRCore.context e ConfigBridge. Forge e custom possuem caminhos explícitos; framework, target e database podem selecionar recursos iniciados por configuração. Se a seleção não resolver, percorre a lista configurada e usa default quando nenhum recurso estiver iniciado. ActiveBridges registra a pasta escolhida, inclusive aliases inventory, notification, target e phone. O modo de callback começa legacy e passa a secure somente se habilitado e carregado. A biblioteca publica Bridge como pr_lib, inicializa cache passivo, biblioteca, política de estado no servidor ou handler no cliente e runtime de backends. O arquivo player_lifecycle não registra eventos: produtores são responsáveis por publicar snapshots explicitamente via pr_lib.cache.set.

## EN-US

The manifest loads core, locale, config, debug, init, player_lifecycle and notification events in that order in both contexts. On the server, locale precedence is pr_bridge:locale, locale, qb_locale, then en-us; the convar is replicated when the API is available. Adapter selection uses PRCore.context and ConfigBridge. Forge and custom have explicit paths; framework, target and database can select started resources through configuration. If selection does not resolve, the configured list is scanned and default is used when no resource is started. ActiveBridges records the selected folder, including inventory, notification, target and phone aliases. Callback mode starts as legacy and switches to secure only when enabled and loaded. The library publishes Bridge as pr_lib, initializes passive cache, library, server state policy or client handler, and backend runtime. player_lifecycle registers no events: producers explicitly publish snapshots through pr_lib.cache.set.

## Signature coverage / Cobertura por assinatura

All six exports below are registered in the shared bootstrap. Delegated cache contracts require separate source audit; no unsupported types are asserted. / Os seis exports abaixo são registrados na inicialização compartilhada. Contratos delegados de cache exigem auditoria própria; tipos não confirmados não são presumidos.

| ID / signature | Context / contexto | PT-BR: parâmetros e retorno | EN-US: parameters and return |
|---|---|---|---|
| init.export.getLib() | shared | Sem parâmetros; retorna Bridge. | No parameters; returns Bridge. |
| init.export.getCacheSnapshot() | shared | Sem parâmetros; retorna snapshot do cache ou tabela vazia. | No parameters; returns cache snapshot or empty table. |
| init.export.accessCacheState(operation,key,value,ttl) | shared | Encaminha operação, chave, valor e TTL ao cache; retorna resultado delegado. | Forwards operation, key, value and TTL to cache; returns delegated result. |
| init.export.GetResourceState(resource,key) | shared | Encaminha recurso e chave ao cache; retorno delegado. | Forwards resource and key to cache; delegated return. |
| init.export.getCachedEntity(identifier) | shared | Identificador encaminhado ao cache; retorna snapshot ou nil. | Identifier forwarded to cache; returns snapshot or nil. |
| init.export.getCachedEntities(kind) | shared | Categoria encaminhada ao cache; retorna coleção ou tabela vazia. | Kind forwarded to cache; returns collection or empty table. |
| init.callback.getMode() | shared | Sem parâmetros; string legacy ou secure. | No parameters; legacy or secure string. |
| init.setClipboard(value) | client | String obrigatória; dispara evento de UI e retorna true; tipo inválido gera assert. | Required string; emits UI event and returns true; invalid type asserts. |
| init.setClipboard() | server | Retorna false, client_only. | Returns false, client_only. |
| init.NotifyBubble(source,data) | server | ID numérico positivo ou conversível; string ou tabela de dados; retorna ID string ou false. | Positive numeric or convertible ID; string or table data; returns string ID or false. |
| init.NotifyBubbleAll(source,data) | server | ID numérico e dados, ou tabela única com serverId/source; retorna ID string ou false; envia a todos. | Numeric ID and data, or single table with serverId/source; returns string ID or false; broadcasts. |
| init.HideNotifyBubble(source,id) | server | Source conversível para número não zero e ID não nil; retorna true ou false. | Source convertible to nonzero number and non-nil ID; returns true or false. |

Aliases server / Aliases no servidor: notifyBubble = NotifyBubble; notifyBubbleAll = NotifyBubbleAll; hideNotifyBubble = HideNotifyBubble. The notify table also receives the three PascalCase methods when it exists. / A tabela notify também recebe os três métodos PascalCase quando existe.

## Lua examples / Exemplos Lua

Static review only; not runtime-tested. / Revisão estática; sem teste em runtime.

```lua
local bridge = exports['pr_bridge']:getLib()
print(bridge.callback.getMode())
local snapshot = exports['pr_bridge']:getCacheSnapshot()
```

Client / Cliente:
```lua
local bridge = exports['pr_bridge']:getLib()
bridge.setClipboard('PR Bridge')
```

Server / Servidor (source must be an actual connected player ID / source deve ser ID de jogador conectado):
```lua
local bridge = exports['pr_bridge']:getLib()
local function showBubble(source)
    return bridge.NotifyBubble(source, 'Hello / Olá')
end
```

## Coverage status / Estado da cobertura

- 12 context-specific records above; aliases recorded separately, not reconciled against the 1,341-entry catalog. / 12 registros por contexto acima; aliases registrados separadamente, sem reconciliação com o catálogo de 1.341 entradas.
- player_lifecycle: complete source inspection, zero callable declarations. / inspeção integral, zero declarações chamáveis.
- init: partial coverage; remaining delegated methods, aliases, UI and backend contracts require source audit. / cobertura parcial; métodos delegados, aliases, UI e contratos de backend restantes exigem auditoria.
- Public catalog integration, build and runtime validation pending. / Integração ao catálogo público, build e validação em runtime pendentes.
