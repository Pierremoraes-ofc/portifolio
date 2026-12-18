# PR Bridge 1.4.16 — Bubble notifications server / Servidor de notificações flutuantes

Source / Fonte: [bridge/notifications/bubble_server.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/notifications/bubble_server.lua), blob `ac09a62a595cd8748dc3faf2b586226fa796201f`. Manifest / Manifesto: `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## PT-BR

Script server-side carregado após version.lua. Mantém duas tabelas locais: broadcastOwners (ID da notificação para source) e lastBroadcast (source para último instante de solicitação). Não declara exports nem aliases públicos.

| ID | Assinatura | Parâmetros, retorno e comportamento |
|---|---|---|
| BS01 | clamp(value, minimum, maximum) | Três números; retorna math.max(minimum, math.min(maximum, value)). |
| BS02 | cleanText(value, maximum) | Valor arbitrário e limite numérico; retorna nil se value for nil, senão tostring(value):sub(1, maximum), em bytes. |
| BS03 | pr_bridge:notifyBubble:broadcast(input) | Callback de rede; input deve ser tabela e source positivo. Sem retorno explícito. Aplica intervalo de 350 ms por jogador, copia superficialmente o payload, valida ID e conteúdo, normaliza destinatário e duração, registra proprietário e transmite a todos. |
| BS04 | SetTimeout callback() | Sem parâmetros; captura ID e source. Após duração + 1000 ms, remove proprietário se ainda corresponder ao source capturado. Sem retorno explícito. |
| BS05 | pr_bridge:notifyBubble:hideBroadcast(id) | Callback de rede; ID convertido e limitado a 120 bytes. Somente proprietário registrado pode remover o registro e transmitir hideNet a todos. Sem retorno explícito. |
| BS06 | playerDropped callback() | Sem parâmetros declarados; usa source implícito. Limpa lastBroadcast e remove/transmite hideNet para todos os IDs daquele jogador. Sem retorno explícito. |

BS03 limita ID a 120 bytes, descrição a 220 e título a 80. A descrição usa a primeira opção verdadeira entre description, text e message (string vazia é verdadeira em Lua). Exige ID não vazio e pelo menos título ou descrição não vazios. Duração em milissegundos: tonumber ou 5000, limitada entre 500 e 30000. O servidor substitui serverId pelo source, remove playerId, entity, ped, netId e netid, fixa visibility="all" e broadcast=true. Outros campos são preservados pela cópia superficial. Evento de saída: pr_bridge:notifyBubble(-1 como destinatário, payload); remoção: pr_bridge:notifyBubble:hideNet(-1 como destinatário, id). Não há resposta de confirmação.

O timestamp é atualizado antes da validação textual; solicitações inválidas podem consumir o intervalo. IDs são globais, não isolados por jogador; uma nova transmissão com mesmo ID substitui o proprietário. O timeout compara somente o proprietário, não uma geração da notificação. Não há validação de permissões de framework neste arquivo. Dependências: runtime FiveM, GetGameTimer, RegisterNetEvent, TriggerClientEvent, SetTimeout, AddEventHandler e funções padrão Lua. Não depende diretamente de ESX, QBCore ou QBX.

Exemplo Lua ilustrativo, apenas para diagnóstico server-side do limite de duração (não chama funções privadas):

```lua
local function normalizedDuration(duration)
    return math.max(500, math.min(30000, tonumber(duration) or 5000))
end
print(normalizedDuration(5000))
```

## EN-US

Server-side script loaded after version.lua. Maintains two local tables: broadcastOwners (notification ID to source) and lastBroadcast (source to last request time). Declares no public exports or aliases.

| ID | Signature | Parameters, return and behavior |
|---|---|---|
| BS01 | clamp(value, minimum, maximum) | Three numbers; returns math.max(minimum, math.min(maximum, value)). |
| BS02 | cleanText(value, maximum) | Arbitrary value and numeric limit; returns nil for nil value, otherwise tostring(value):sub(1, maximum), in bytes. |
| BS03 | pr_bridge:notifyBubble:broadcast(input) | Network callback; input must be a table and source positive. No explicit return. Applies a 350 ms per-player interval, shallow-copies payload, validates ID and content, normalizes recipient and duration, records owner and broadcasts to everyone. |
| BS04 | SetTimeout callback() | No parameters; captures ID and source. After duration + 1000 ms, removes owner if it still matches captured source. No explicit return. |
| BS05 | pr_bridge:notifyBubble:hideBroadcast(id) | Network callback; ID converted and limited to 120 bytes. Only recorded owner may remove the entry and broadcast hideNet to everyone. No explicit return. |
| BS06 | playerDropped callback() | No declared parameters; uses implicit source. Clears lastBroadcast and removes/broadcasts hideNet for all IDs belonging to that player. No explicit return. |

BS03 limits ID to 120 bytes, description to 220 and title to 80. Description uses the first truthy option among description, text and message (empty strings are truthy in Lua). Requires a nonempty ID and at least a nonempty title or description. Duration in milliseconds: tonumber or 5000, clamped between 500 and 30000. Server replaces serverId with source, removes playerId, entity, ped, netId and netid, sets visibility="all" and broadcast=true. Other fields survive the shallow copy. Outbound event: pr_bridge:notifyBubble (-1 as recipient, payload); removal: pr_bridge:notifyBubble:hideNet (-1 as recipient, id). No acknowledgment response.

Timestamp is updated before text validation; invalid requests can consume the interval. IDs are global, not isolated by player; a new broadcast with the same ID replaces its owner. Timeout compares owner only, not notification generation. No framework permission validation in this file. Dependencies: FiveM runtime, GetGameTimer, RegisterNetEvent, TriggerClientEvent, SetTimeout, AddEventHandler and standard Lua functions. No direct ESX, QBCore or QBX dependency.

Illustrative Lua example for server-side duration diagnostics only (does not invoke private functions):

```lua
local function normalizedDuration(duration)
    return math.max(500, math.min(30000, tonumber(duration) or 5000))
end
print(normalizedDuration(5000))
```

## Coverage / Cobertura

2026-12-18: BS01–BS06, full static review / revisão estática integral. Two private helpers and four callbacks / dois auxiliares privados e quatro callbacks. Public catalog reconciliation and site integration pending; no increment asserted against 1,341 signatures / reconciliação do catálogo e integração ao site pendentes; nenhum incremento atribuído às 1.341 assinaturas. Example not executed in FiveM / exemplo não executado no FiveM. No functional changes / sem alterações funcionais.
