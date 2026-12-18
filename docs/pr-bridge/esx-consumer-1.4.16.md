# PR Bridge 1.4.16 — ESX consumer / Consumidor ESX

## Coverage / Cobertura

| Source / Fonte | Blob SHA | Coverage / Cobertura |
|---|---|---|
| [imports.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/imports.lua) | a3b1da33703c457e0d08e463877e0a1c00e15e1e | Entire entrypoint / Entrada integral |
| [bridge/compat/esx/consumer.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/compat/esx/consumer.lua) | 0b9c1ce0b213fcb30b6538fead4e981a60fb7206 | Entire bootstrap and 3 event handlers / Inicialização integral e 3 handlers |

No new export definitions in these files. Three loader aliases and three client event handlers are recorded below; these are not automatically added to the 1341 public signature count. / Nenhuma definição de export nova nestes arquivos. Três aliases de carregamento e três handlers client registrados abaixo; não são somados automaticamente às 1341 assinaturas públicas.

## PT-BR

O ponto de entrada público @es_extended/imports.lua lê bridge/compat/esx/consumer.lua do recurso pr_bridge, compila em modo textual no _ENV do consumidor e executa o chunk. Falha explicitamente se o arquivo estiver ausente ou inválido. O consumidor retorna imediatamente se ESX.__prESXConsumer já estiver ativo. Obtém a fachada por exports.pr_bridge:getESXObject() dentro de pcall e exige uma tabela; caso contrário, gera erro de compatibilidade desabilitada ou não inicializada. Define ESX, a marca de inicialização e ESX.currentResourceName com o nome do recurso consumidor.

Se PRCore não existir, carrega bridge/core.lua no ambiente consumidor. Inicializa uma tabela de arquivos com cache.resource igual ao recurso atual e originalRequire igual ao require existente; executa o carregador bridge/files/loader. Os aliases ESX.load, ESX.loadJson e ESX.require referenciam diretamente files.load, files.loadJson e files.require, respectivamente, sem wrappers ou alteração de parâmetros e retornos. Os contratos detalhados desses aliases pertencem ao módulo loader e precisam ser reconciliados com seu código, não inferidos aqui.

No client, inicializa PlayerData e PlayerLoaded pelas funções da fachada e preserva OnPlayerData existente ou instala callback vazio. No server não registra esses handlers. Não importa outro core de framework. A fachada pode ser usada em QBCore conforme confirmação de Pierre; isso não implica que qualquer API externa ESX seja suportada.

## EN-US

The public @es_extended/imports.lua entrypoint reads bridge/compat/esx/consumer.lua from pr_bridge, compiles it in text mode in the consumer's _ENV and executes the chunk. Missing or invalid files fail explicitly. The consumer returns immediately if ESX.__prESXConsumer is already active. It obtains the facade through exports.pr_bridge:getESXObject() inside pcall and requires a table; otherwise it raises a disabled or uninitialized compatibility error. It sets ESX, the initialization marker and ESX.currentResourceName to the consuming resource name.

If PRCore is absent, it loads bridge/core.lua in the consumer environment. It initializes a files table with cache.resource set to the current resource and originalRequire set to the existing require, then executes bridge/files/loader. ESX.load, ESX.loadJson and ESX.require directly reference files.load, files.loadJson and files.require respectively, without wrappers or changes to parameters or returns. Detailed alias contracts belong to the loader module and must be reconciled against its source rather than inferred here.

On the client, it initializes PlayerData and PlayerLoaded through facade functions and preserves an existing OnPlayerData or installs an empty callback. On the server it does not register these handlers. It does not import another framework core. The facade can be used on QBCore as confirmed by Pierre; this does not imply support for every external ESX API.

## Event signatures / Assinaturas de eventos

| Signature | PT-BR | EN-US |
|---|---|---|
| esx:setPlayerData(key, value, previous) | Client; aceita somente GetInvokingResource() == 'pr_bridge'. Atualiza PlayerData[key] e chama OnPlayerData(key,value,previous). Sem retorno explícito. | Client; accepts only GetInvokingResource() == 'pr_bridge'. Updates PlayerData[key] and calls OnPlayerData(key,value,previous). No explicit return. |
| esx:playerLoaded(data) | Client; aceita source == 65535 ou recurso invocador pr_bridge. Substitui PlayerData por data e marca PlayerLoaded=true. Sem retorno explícito. | Client; accepts source == 65535 or invoking resource pr_bridge. Replaces PlayerData with data and sets PlayerLoaded=true. No explicit return. |
| esx:onPlayerLogout() | Client; mesma condição de origem do evento playerLoaded. Limpa PlayerData e marca PlayerLoaded=false. Sem retorno explícito. | Client; same origin condition as playerLoaded. Clears PlayerData and sets PlayerLoaded=false. No explicit return. |

These are AddEventHandler registrations, not new RegisterNetEvent declarations in this module. / São registros AddEventHandler, não novas declarações RegisterNetEvent neste módulo.

## Lua example / Exemplo Lua

Illustrative consumer manifest and client code; statically reviewed, not executed in FiveM. Requires the compatibility facade to be available and initialized. / Manifesto e código client ilustrativos; revisão estática, sem execução no FiveM. Requer fachada de compatibilidade disponível e inicializada.

Manifest:
```lua
shared_script '@es_extended/imports.lua'
client_script 'client.lua'
```

Client:
```lua
OnPlayerData = function(key, value, previous)
    print(key, value, previous)
end
if ESX.PlayerLoaded then
    local data = ESX.PlayerData
    print(type(data))
end
```

The example observes synchronized state without manually emitting protected events. / O exemplo observa o estado sincronizado sem emitir manualmente eventos protegidos.

## Remaining reconciliation / Reconciliação pendente

Loader alias signatures, host facade export implementation, manifest ordering, site integration and public catalog reconciliation are separate coverage items. / Assinaturas dos aliases do loader, implementação do export da fachada host, ordem do manifesto, integração ao site e reconciliação do catálogo público são itens de cobertura separados.
