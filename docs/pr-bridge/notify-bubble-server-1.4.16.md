# Notify Bubble — servidor / server (1.4.16)

Fonte / Source: [bridge/notifications/bubble_server.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/notifications/bubble_server.lua), blob `ac09a62a595cd8748dc3faf2b586226fa796201f`. Loaded by / Carregado por `fxmanifest.lua` server_scripts.

## Registro de cobertura / Coverage ledger

Prefixo estável / Stable prefix: `bridge/notifications/bubble_server.lua::`. 2 helpers privados, 2 eventos de rede, 1 handler de ciclo de vida, 1 callback de timer / 2 private helpers, 2 network events, 1 lifecycle handler, 1 timer callback. Contexto / Context: server. No exports or function aliases declared / Nenhum export ou alias de função declarado. Não somar automaticamente ao catálogo público / Do not automatically add to public catalog.

| ID / assinatura | Retorno / return | PT-BR | EN-US |
|---|---|---|---|
| clamp(value:number,minimum:number,maximum:number) | number | Limita valor ao intervalo inclusivo, supondo mínimo <= máximo. | Bounds value to inclusive interval, assuming minimum <= maximum. |
| cleanText(value:any,maximum:integer) | string or nil | nil permanece nil; demais valores convertidos por tostring e truncados em bytes. | nil stays nil; other values are converted with tostring and truncated in bytes. |
| event:pr_bridge:notifyBubble:broadcast(input:table) | none | Valida tabela e source positivo; limita frequência por jogador a 350 ms; copia e normaliza payload; transmite a todos. | Validates table and positive source; rate limits per player to 350 ms; copies and normalizes payload; broadcasts to all clients. |
| timer:broadcast-expiry() | none | Remove registro de proprietário se ainda corresponder ao source capturado. | Removes ownership record if it still matches captured source. |
| event:pr_bridge:notifyBubble:hideBroadcast(id:any) | none | Normaliza ID e só aceita remoção pelo proprietário registrado; transmite hideNet. | Normalizes ID and accepts removal only by recorded owner; broadcasts hideNet. |
| event:playerDropped() | none | Limpa rate limit e todos os IDs pertencentes ao source desconectado; transmite hideNet para cada ID. | Clears rate limit and all IDs belonging to disconnected source; broadcasts hideNet for each ID. |

## Payload / Contrato de dados

| Campo / field | PT-BR | EN-US |
|---|---|---|
| id | Obrigatório, convertido em string, máximo 120 bytes, não vazio. | Required, converted to string, max 120 bytes, nonempty. |
| description / text / message | Precedência nessa ordem por operador or; máximo 220 bytes. | Precedence in this order using or; max 220 bytes. |
| title | Opcional, máximo 80 bytes; título ou descrição deve ser não vazio. | Optional, max 80 bytes; title or description must be nonempty. |
| duration | tonumber ou 5000 ms; limitado a 500–30000 ms. | tonumber or 5000 ms; bounded to 500–30000 ms. |
| serverId | Sobrescrito pelo source real. | Overwritten with actual source. |
| playerId, entity, ped, netId, netid | Removidos. | Removed. |
| visibility, broadcast | Forçados a "all" e true. | Forced to "all" and true. |
| other fields | Copiados sem validação adicional neste módulo. | Copied without additional validation in this module. |

## Runtime / Execução

PT-BR: O módulo usa APIs Cfx RegisterNetEvent, AddEventHandler, GetGameTimer, TriggerClientEvent e SetTimeout, sem dependência direta de framework. O evento de saída `pr_bridge:notifyBubble(payload)` é enviado a -1 (todos os clientes); `pr_bridge:notifyBubble:hideNet(id)` comunica remoção. O timer expira o registro após duration + 1000 ms, sem enviar hideNet. O rate limit é atualizado antes da validação de conteúdo. IDs são globais, não exclusivos por jogador: nova transmissão com mesmo ID substitui proprietário; timer anterior do mesmo proprietário pode apagar registro mais recente. Isso descreve o comportamento existente, não uma proposta de alteração.

EN-US: This module uses Cfx RegisterNetEvent, AddEventHandler, GetGameTimer, TriggerClientEvent and SetTimeout APIs, with no direct framework dependency. Outbound event `pr_bridge:notifyBubble(payload)` targets -1 (all clients); `pr_bridge:notifyBubble:hideNet(id)` communicates removal. The timer expires ownership after duration + 1000 ms without sending hideNet. Rate limit is updated before content validation. IDs are global, not player-scoped: a new broadcast with the same ID replaces ownership; an older timer from the same owner may clear a newer record. This describes existing behavior, not a proposed change.

## Lua example / Exemplo Lua

Client context / Contexto cliente; illustrative, statically reviewed, not executed / ilustrativo, revisado estaticamente, não executado.

```lua
local id = ('example:%s:%s'):format(GetPlayerServerId(PlayerId()), GetGameTimer())
TriggerServerEvent('pr_bridge:notifyBubble:broadcast', {
    id = id, title = 'Status', description = 'Ready', duration = 5000
})
SetTimeout(1000, function()
    TriggerServerEvent('pr_bridge:notifyBubble:hideBroadcast', id)
end)
```

PT-BR: O exemplo usa eventos existentes, não substitui exemplos testados. A entrega pode ser descartada pelo rate limit; não há confirmação de sucesso. Renderização e campos adicionais dependem do consumidor cliente, a reconciliar com bubble_client.lua.

EN-US: The example uses existing events and does not replace tested examples. Delivery may be dropped by rate limiting; there is no success acknowledgement. Rendering and additional fields depend on the client consumer, to be reconciled with bubble_client.lua.

Coverage status / Estado: server source reviewed in full; website integration, public catalog reconciliation and runtime validation pending / fonte servidor revisada integralmente; integração ao site, reconciliação do catálogo público e validação runtime pendentes.
