# PR Bridge 1.4.16 — ESX consumer / file loader

Source evidence (blob SHA, main): [imports.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/imports.lua) a3b1da33703c457e0d08e463877e0a1c00e15e1e; [consumer.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/compat/esx/consumer.lua) 0b9c1ce0b213fcb30b6538fead4e981a60fb7206; [loader.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/files/loader.lua) 418f2d5a5444b5dbd967f105a2d6899b67dfa2ce.

## PT-BR

O import público @es_extended/imports.lua executa o consumidor no ambiente do recurso importador. Não inicia outro core. Requer o export getESXObject de pr_bridge disponível e retornando tabela; caso contrário falha por assert. A marca __prESXConsumer evita reinicialização. PRCore é carregado se ausente. O carregador de arquivos mantém cache próprio por instância e usa o nome do recurso consumidor. No cliente, PlayerData e PlayerLoaded são inicializados pelas funções ESX existentes. Os handlers abaixo atualizam esse estado; não são exports.

| ID | Assinatura / contexto | Contrato |
|---|---|---|
| F01 | api.load(filePath:string, env?:table) — compartilhado; alias ESX.load | Executa arquivo Lua sem cache de resultado; retorna resultados do chunk. Erro para caminho inválido ou ausente. |
| F02 | api.loadJson(filePath:string) — compartilhado; alias ESX.loadJson | Resolve recurso e caminho, chama PRCore.loadJson com true; retorna valor não nil decodificado ou lança erro. |
| F03 | api.require(modName:string) — compartilhado; alias ESX.require | Busca require original, preload e arquivo; cache por nome, detecta ciclo; nil vira true. Erros de execução limpam entrada em carregamento. |
| F04 | package.searchpath(name:string,path:string) — método interno exposto via api.package | Retorna nome de arquivo ou nil e mensagem de caminhos tentados. |
| F05 | getModuleInfo(modName:string) — privado | Retorna recurso e caminho; usa prefixo explícito ou pilha de chamadas, com fallback ao recurso consumidor. |
| F06 | loadModule(modName:string,env?:table) — privado | Retorna resultado de PRCore.loadFile ou nil e erro; usa ambiente informado ou _ENV. |
| F07 | loader(api:table) — fábrica | Instala load, loadJson, require e package na tabela; retorna api.require. |
| F08 | esx:setPlayerData(key,value,previous) — handler cliente | Aceita apenas invocador pr_bridge; atualiza PlayerData[key] e chama OnPlayerData. Sem retorno explícito. |
| F09 | esx:playerLoaded(data) — handler cliente | Aceita source 65535 ou invocador pr_bridge; atribui PlayerData e PlayerLoaded=true. Sem retorno explícito. |
| F10 | esx:onPlayerLogout() — handler cliente | Mesmo filtro F09; limpa PlayerData e define PlayerLoaded=false. Sem retorno explícito. |
| F11 | OnPlayerData(key,value,previous) — callback consumidor cliente | Callback existente preservado; fallback vazio quando ausente. |

## EN-US

The public @es_extended/imports.lua entrypoint executes the consumer in the importing resource environment. It does not start another core. It requires the pr_bridge getESXObject export to return a table, otherwise assertion fails. The __prESXConsumer marker prevents repeated initialization. PRCore is loaded if absent. The file loader has an instance-local cache and uses the consuming resource name. On the client, existing ESX functions initialize PlayerData and PlayerLoaded. The handlers below update this state; they are not exports.

| ID | Signature / context | Contract |
|---|---|---|
| F01 | api.load(filePath:string, env?:table) — shared; ESX.load alias | Executes a Lua file without result caching; returns chunk results. Errors on invalid or missing path. |
| F02 | api.loadJson(filePath:string) — shared; ESX.loadJson alias | Resolves resource and path, calls PRCore.loadJson with true; returns non-nil decoded value or raises an error. |
| F03 | api.require(modName:string) — shared; ESX.require alias | Searches original require, preload and files; caches by name, detects cycles; nil becomes true. Execution errors clear loading entry. |
| F04 | package.searchpath(name:string,path:string) — internal method exposed via api.package | Returns filename or nil and attempted-path message. |
| F05 | getModuleInfo(modName:string) — private | Returns resource and path; uses explicit prefix or call stack, falling back to consumer resource. |
| F06 | loadModule(modName:string,env?:table) — private | Returns PRCore.loadFile result or nil and error; uses supplied environment or _ENV. |
| F07 | loader(api:table) — factory | Installs load, loadJson, require and package on table; returns api.require. |
| F08 | esx:setPlayerData(key,value,previous) — client handler | Accepts only pr_bridge invoker; updates PlayerData[key] and calls OnPlayerData. No explicit return. |
| F09 | esx:playerLoaded(data) — client handler | Accepts source 65535 or pr_bridge invoker; assigns PlayerData and PlayerLoaded=true. No explicit return. |
| F10 | esx:onPlayerLogout() — client handler | Same filter as F09; clears PlayerData and sets PlayerLoaded=false. No explicit return. |
| F11 | OnPlayerData(key,value,previous) — client consumer callback | Preserves existing callback; empty fallback when absent. |

## Lua / examples

After the existing ESX import, assuming these consumer files exist / Após o import ESX existente, supondo que os arquivos existam:

```lua
local settings = ESX.loadJson('data.settings')
local helpers = ESX.require('modules.helpers')
local result = ESX.load('modules.setup')
```

## Coverage / cobertura

F01–F11: static source review / revisão estática. Aliases are not independent implementations / aliases não são implementações independentes. F08–F11 are event/callback contracts, not Cfx exports / contratos de evento e callback, não exports Cfx. F04–F07 are loader infrastructure / infraestrutura. No runtime test or public catalog reconciliation performed / sem teste runtime ou reconciliação do catálogo público. Anonymous searchers and metatable callbacks remain pending / searchers anônimos e callbacks de metatable pendentes. Existing ESX-on-QBCore examples remain untouched / exemplos existentes ESX sobre QBCore preservados. The manifest declares version 1.4.16 (blob 16451bce0e7e07e370cc9c168fc015ce52aa99b4).
