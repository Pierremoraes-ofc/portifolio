# PR Bridge 1.4.16 — Bubble server / Servidor de notificações flutuantes

Source / Fonte: [bubble_server.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/notifications/bubble_server.lua), blob `ac09a62a595cd8748dc3faf2b586226fa796201f`; manifest blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`. Server script / script servidor.

## PT-BR

- BS01 `clamp(value, minimum, maximum)`: função local privada; três números; retorna número limitado por mínimo e máximo via math.max/min. Sem export ou alias.
- BS02 `cleanText(value, maximum)`: função local privada; valor qualquer e limite numérico de bytes; retorna nil para nil, senão tostring(value):sub(1, maximum). Não garante integridade UTF-8. Sem export ou alias.
- BS03 `pr_bridge:notifyBubble:broadcast(input)`: callback de evento de rede no servidor, não export. Aceita tabela e source positivo; limita chamadas por jogador a 350 ms, registrando o horário antes de validar conteúdo. Copia superficialmente a tabela; id obrigatório não vazio (120 bytes), description/text/message (220 bytes, nesta ordem) ou title (80 bytes) não vazio. Define serverId pelo source, remove playerId/entity/ped/netId/netid, força visibility='all' e broadcast=true. duration convertido por tonumber, padrão 5000 ms, limitado a 500–30000 ms. Registra proprietário pelo id e transmite `pr_bridge:notifyBubble` a todos. Sem retorno explícito ou confirmação. IDs são globais, não exclusivos por jogador.
- BS04 callback anônimo de SetTimeout(): sem parâmetros ou retorno explícito; captura id e source; após duration+1000 ms remove proprietário se ainda corresponder ao source. Não envia evento de ocultação. Não distingue gerações sucessivas do mesmo id pelo mesmo proprietário.
- BS05 `pr_bridge:notifyBubble:hideBroadcast(id)`: callback de rede servidor; normaliza id como BS02, máximo 120 bytes; só remove registro se source corresponder ao proprietário atual. Emite `pr_bridge:notifyBubble:hideNet` para todos com id. Sem retorno explícito.
- BS06 `playerDropped()`: callback servidor sem parâmetros formais; usa source implícito, limpa limitação por jogador e remove seus registros de propriedade, emitindo hideNet para cada id. Sem retorno explícito.

Exemplo ilustrativo cliente (revisão estática; preferir a fachada pública já documentada em aplicações):

```lua
local id = ('example:%s:%s'):format(GetPlayerServerId(PlayerId()), GetGameTimer())
TriggerServerEvent('pr_bridge:notifyBubble:broadcast', {
    id = id, title = 'Example', duration = 5000
})
-- Quando necessário, após o envio:
-- TriggerServerEvent('pr_bridge:notifyBubble:hideBroadcast', id)
```

## EN-US

- BS01 `clamp(value, minimum, maximum)`: private local function; three numbers; returns a number bounded by minimum and maximum using math.max/min. No export or alias.
- BS02 `cleanText(value, maximum)`: private local function; any value and numeric byte limit; returns nil for nil, otherwise tostring(value):sub(1, maximum). Does not guarantee UTF-8 integrity. No export or alias.
- BS03 `pr_bridge:notifyBubble:broadcast(input)`: server network event callback, not an export. Accepts a table and positive source; rate limits each player to 350 ms, recording the timestamp before content validation. Shallow copies the table; requires nonempty id (120 bytes) and nonempty description/text/message (220 bytes, in that precedence) or title (80 bytes). Sets serverId from source, removes playerId/entity/ped/netId/netid, forces visibility='all' and broadcast=true. Converts duration with tonumber, defaults to 5000 ms, clamps to 500–30000 ms. Records owner by id and broadcasts `pr_bridge:notifyBubble` to all clients. No explicit return or acknowledgement. IDs are global rather than player-specific.
- BS04 anonymous SetTimeout() callback: no parameters or explicit return; captures id and source; after duration+1000 ms removes owner if still matching source. Does not send a hide event. Does not distinguish successive generations of the same id by the same owner.
- BS05 `pr_bridge:notifyBubble:hideBroadcast(id)`: server network callback; normalizes id as in BS02, maximum 120 bytes; removes record only if source matches current owner. Emits `pr_bridge:notifyBubble:hideNet` to all clients with id. No explicit return.
- BS06 `playerDropped()`: server callback with no formal parameters; uses implicit source, clears player rate limit and removes owned records, emitting hideNet for each id. No explicit return.

Illustrative client example (static review; prefer the documented public facade in applications):

```lua
local id = ('example:%s:%s'):format(GetPlayerServerId(PlayerId()), GetGameTimer())
TriggerServerEvent('pr_bridge:notifyBubble:broadcast', {
    id = id, title = 'Example', duration = 5000
})
-- When needed, after sending:
-- TriggerServerEvent('pr_bridge:notifyBubble:hideBroadcast', id)
```

## Coverage / Cobertura

| ID | Classification | Context | PT-BR | EN-US |
|---|---|---|---|---|
| BS01 | private helper | server | reviewed | reviewed |
| BS02 | private helper | server | reviewed | reviewed |
| BS03 | network callback | server | reviewed | reviewed |
| BS04 | timer callback | server | reviewed | reviewed |
| BS05 | network callback | server | reviewed | reviewed |
| BS06 | lifecycle callback | server | reviewed | reviewed |

Two named private functions and four anonymous callbacks; no Cfx exports or Lua aliases declared here. Reconcile with existing 1341-signature inventory before counting. Static audit only; runtime, public catalog integration and deployment not verified.

Duas funções privadas nomeadas e quatro callbacks anônimos; nenhum export Cfx ou alias Lua declarado aqui. Reconciliar com inventário existente de 1341 assinaturas antes de contabilizar. Apenas auditoria estática; runtime, integração ao catálogo público e publicação não verificados.
