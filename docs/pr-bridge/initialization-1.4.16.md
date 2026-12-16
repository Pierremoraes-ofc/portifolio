# PR Bridge 1.4.16 — Inicialização / Bootstrap

Source snapshot: [2c1f36c](https://github.com/Pierremoraes-ofc/pr_bridge/tree/2c1f36c4c4ac5a898e742c4d6a92049790bd36d0). Reviewed: fxmanifest.lua, bridge/init.lua, bridge/core.lua. Static review; examples not executed. This is incremental coverage, not certification of the 1,341-signature catalog.

## PT-BR

O manifesto Cerulean usa Lua 5.4 e OAL experimental. A ordem compartilhada é core, locale, config, debug, init, player_lifecycle e notifications/cl_events. Os scripts específicos de servidor e cliente incluem runtimes de target, notificações e loader de compatibilidade; o cliente também carrega interact e host NUI. A página NUI é interface/loader/index.html.

As identidades provide ox_lib, ox_target, es_extended, qb-core e qbx_core são estáticas: Config não altera o manifesto. Desative os aliases correspondentes ao usar os recursos originais, conforme comentários do manifesto. Não confunda a fachada ESX com o framework efetivamente selecionado; exemplos existentes via fachada devem ser preservados.

No servidor, a seleção de idioma consulta pr_bridge:locale, locale, qb_locale e finalmente en-us, replicando o valor quando possível. getBridge resolve o contexto client/server, usa ConfigBridge e tenta o provider explicitamente configurado para frameworks, targets e database; se indisponível, percorre a lista por ordem e finalmente usa default. Forge e custom têm rotas especiais. ActiveBridges mantém também aliases singulares inventory, notification, target e phone.

A inicialização monta Bridge, normaliza APIs, seleciona callback seguro quando habilitado e disponível, instala cache, settings, biblioteca e backends dinâmicos. No cliente a interface pode substituir menus e TextUI. No servidor são instalados database, backup e política de estado. pr_lib e getLib expõem a tabela Bridge. Os aliases db/sql, bank, vehicleKey/vehicleKeys, progressbar e minigames apontam para os respectivos módulos.

## EN-US

The Cerulean manifest uses Lua 5.4 and experimental OAL. Shared loading order is core, locale, config, debug, init, player_lifecycle and notifications/cl_events. Context-specific scripts include target runtimes, notifications and the compatibility loader; the client also loads interact and the NUI host. The NUI page is interface/loader/index.html.

The ox_lib, ox_target, es_extended, qb-core and qbx_core provide identities are static: Config cannot change the manifest. Disable the corresponding aliases when deploying original resources, as indicated by manifest comments. The ESX facade is not necessarily the selected underlying framework; preserve existing facade examples.

On the server, locale selection checks pr_bridge:locale, locale, qb_locale and finally en-us, replicating the value when possible. getBridge resolves client/server context, consults ConfigBridge and attempts explicitly configured framework, target and database providers; if unavailable, it traverses the ordered list and ultimately uses default. Forge and custom have special routes. ActiveBridges also maintains singular inventory, notification, target and phone aliases.

Initialization constructs Bridge, normalizes APIs, selects secure callbacks when enabled and available, and installs cache, settings, library and dynamic backends. On the client, the interface may replace menus and TextUI. The server installs database, backup and state policy. pr_lib and getLib expose the Bridge table. The db/sql, bank, vehicleKey/vehicleKeys, progressbar and minigames aliases refer to their corresponding modules.

## Coverage / Cobertura — core and bootstrap

| Signature | Context | PT-BR | EN-US |
|---|---|---|---|
| PRCore.noop() | shared | Sem operação, sem retorno explícito. | No operation, no explicit return. |
| PRCore.isResourceStarted(resource) | shared | Nome do recurso; booleano. Exclui aliases próprios ox_lib, ox_target, es_extended e qb-core; aceita pr_bridge em starting. | Resource name; boolean. Excludes self-provided aliases ox_lib, ox_target, es_extended and qb-core; accepts pr_bridge in starting state. |
| PRCore.loadFile(resource, fileName, env, optional) | shared | Recurso, arquivo Lua, ambiente opcional, flag opcional; retorna chunk compilado, nil se ausente e opcional, ou erro. | Resource, Lua filename, optional environment and flag; returns compiled chunk, nil for optional missing file, or raises an error. |
| PRCore.load(path, env, optional) | shared | Caminho, ambiente e flag; executa chunk e devolve seus retornos. | Path, environment and flag; executes chunk and returns its results. |
| PRCore.loadModule(path, env, optional) | shared | Encaminha para load. | Delegates to load. |
| PRCore.loadJson(path, optional) / readJson | shared | Caminho JSON e flag; valor decodificado, nil se ausente e opcional, erro se obrigatório. | JSON path and flag; decoded value, nil for optional missing file, error if required. |
| PRCore.jsonExists(path) | shared | Booleano de existência entre candidatos. | Boolean existence across candidate paths. |
| PRCore.saveJson(path, value, options) / writeJson | write-capable context | Valor serializável; true e metadados resource/path/bytes, ou false e write_unavailable, encode_failed ou save_failed. | Serializable value; true and resource/path/bytes metadata, or false and write_unavailable, encode_failed or save_failed. |
| PRCore.updateJson(path, changes, options) / mergeJson | write-capable context | changes tabela ou função; true, valor atualizado, metadados; ou false e motivo. | changes table or function; true, updated value, metadata; or false and reason. |
| PRCore.deleteJson(path) | write-capable context | Grava JSON null, não remove fisicamente; true e metadados ou false e motivo. | Writes JSON null, does not physically remove file; true and metadata or false and reason. |
| PRCore.callback.register(name, cb) | shared | Nome e função; encaminha retornos do módulo callback do contexto. | Name and function; forwards results of context callback module. |
| getBridge(bridgeType) | shared/private | Categoria; caminho do módulo e atualização de ActiveBridges. | Category; module path and ActiveBridges update. |
| setActiveBridge(bridgeType, folder) | shared/private | Categoria e pasta; atualiza registro e alias, sem retorno explícito. | Category and folder; updates registry and alias, no explicit return. |
| Bridge.setClipboard(value) | client | String obrigatória; envia evento NUI e retorna true. | Required string; sends NUI event and returns true. |
| Bridge.setClipboard() | server | false, client_only. | false, client_only. |
| Bridge.callback.getMode() | shared | secure ou legacy. | secure or legacy. |
| exports.getLib() | shared | Tabela Bridge. | Bridge table. |
| exports.getCacheSnapshot() | shared | Snapshot ou tabela vazia. | Snapshot or empty table. |
| exports.accessCacheState(operation, key, value, ttl) | shared | Encaminha operação, chave, valor e TTL ao cache; retorno delegado. | Forwards operation, key, value and TTL to cache; delegated return. |
| exports.GetResourceState(resource, key) | shared | Encaminha recurso e chave ao cache; retorno delegado. | Forwards resource and key to cache; delegated return. |
| exports.getCachedEntity(identifier) | shared | Snapshot da entidade ou nil. | Entity snapshot or nil. |
| exports.getCachedEntities(kind) | shared | Entidades por tipo ou tabela vazia. | Entities by kind or empty table. |

Examples / Exemplos (static, not runtime-tested):

```lua
local bridge = exports['pr_bridge']:getLib()
local mode = bridge.callback.getMode()
local active = bridge.activeBridges.frameworks
local exists = bridge.jsonExists('settings.json')
local settings = bridge.loadJson('settings.json', true)
```

Pending / Pendente: individual examples for every signature, delegated cache contracts, private helper inventory, persistence module, website integration, full catalog reconciliation and build/deployment verification.
