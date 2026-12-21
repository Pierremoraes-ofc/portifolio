# PR Bridge 1.4.16 — Bubble server / servidor

Source / Fonte: [bridge/notifications/bubble_server.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/notifications/bubble_server.lua), blob `ac09a62a595cd8748dc3faf2b586226fa796201f`. Loaded as server script by fxmanifest.lua (blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`).

## Coverage / Cobertura

| Signature / Assinatura | Context / Contexto | Kind / Tipo |
|---|---|---|
| pr_bridge:notifyBubble:broadcast(input) | client → server | network event |
| pr_bridge:notifyBubble:hideBroadcast(id) | client → server | network event |
| playerDropped() | server | lifecycle handler |
| clamp(value, minimum, maximum) | server | private helper |
| cleanText(value, maximum) | server | private helper |

Five implementation records, zero public function exports. Outgoing events below are references, not additional audited declarations. Do not add these five records blindly to the public 1,341-signature total.

Cinco registros de implementação, zero exports públicos de função. Os eventos de saída abaixo são referências, não declarações adicionais auditadas. Não somar automaticamente os cinco registros ao total público de 1.341 assinaturas.

## PT-BR

### broadcast(input)

Evento de rede recebido no servidor. `input` deve ser uma tabela; o source deve ser positivo. Limite de frequência por jogador de 350 ms, atualizado antes da validação do conteúdo. Copia superficialmente a tabela. ID obrigatório, convertido em texto e limitado a 120 bytes. Descrição aceita os aliases `description`, `text`, `message` (nessa ordem, pelo operador Lua or), limitada a 220 bytes. Título limitado a 80 bytes. Exige título ou descrição não vazios. Duração numérica em ms, padrão 5000, limitada a 500–30000. O servidor substitui serverId pelo source, remove playerId, entity, ped, netId e netid, força visibility="all" e broadcast=true. Demais campos copiados permanecem. Registra o proprietário por ID e envia `pr_bridge:notifyBubble` a todos os clientes (-1). Remove o registro de propriedade após duração + 1000 ms se o proprietário ainda for o mesmo. Não retorna valor ao emissor nem envia confirmação.

### hideBroadcast(id)

Recebe ID convertido em texto e limitado a 120 bytes. Somente o proprietário registrado pode remover a entrada e emitir `pr_bridge:notifyBubble:hideNet` para todos os clientes. Sem retorno ou confirmação.

### playerDropped()

Handler do evento de desconexão do runtime. Usa source implícito; limpa o limitador de frequência e remove IDs pertencentes ao jogador, emitindo hideNet para cada ID. Sem retorno. Não é uma API a ser chamada pelo consumidor.

### Helpers privados

- clamp(value, minimum, maximum): três números; retorna max(minimum, min(maximum, value)). Não valida limites invertidos.
- cleanText(value, maximum): valor arbitrário e limite inteiro de bytes; retorna nil para nil, caso contrário tostring(value):sub(1, maximum). Não garante preservação de caracteres UTF-8 completos.

Dependências: runtime FiveM/Cfx (RegisterNetEvent, AddEventHandler, source, GetGameTimer, TriggerClientEvent, SetTimeout) e biblioteca padrão Lua. Nenhum framework é consultado diretamente neste arquivo. IDs são globais no mapa de proprietários, não isolados por jogador; a reutilização de ID pode substituir o proprietário. O timeout verifica proprietário, não geração do ID.

## EN-US

### broadcast(input)

Server-side network event. Input must be a table and source must be positive. Per-player 350 ms rate limit, updated before content validation. Shallow-copies the table. Required ID is converted to text and truncated to 120 bytes. Description accepts description, text, message aliases in that order using Lua or, truncated to 220 bytes. Title is truncated to 80 bytes. Requires a nonempty title or description. Numeric duration in milliseconds defaults to 5000 and is clamped to 500–30000. Server replaces serverId with source, clears playerId, entity, ped, netId and netid, forces visibility="all" and broadcast=true. Other copied fields remain. Records ownership by ID and sends pr_bridge:notifyBubble to all clients (-1). Clears ownership after duration + 1000 ms if the owner still matches. No return value or acknowledgment to sender.

### hideBroadcast(id)

Converts ID to text and truncates it to 120 bytes. Only the recorded owner may remove the entry and emit pr_bridge:notifyBubble:hideNet to all clients. No return or acknowledgment.

### playerDropped()

Runtime disconnect handler. Uses implicit source, clears the rate limiter and removes IDs owned by the departing player, emitting hideNet for each. No return. Not a consumer-callable API.

### Private helpers

- clamp(value, minimum, maximum): three numbers; returns max(minimum, min(maximum, value)). Does not validate reversed bounds.
- cleanText(value, maximum): arbitrary value and integer byte limit; returns nil for nil, otherwise tostring(value):sub(1, maximum). Does not guarantee intact UTF-8 characters.

Dependencies: FiveM/Cfx runtime (RegisterNetEvent, AddEventHandler, source, GetGameTimer, TriggerClientEvent, SetTimeout) and standard Lua library. No framework is directly queried by this file. Ownership IDs are global, not player-scoped; reusing an ID may replace its owner. Timeout checks ownership, not ID generation.

## Lua — client / cliente

Illustrative static review only; not runtime tested. / Exemplo ilustrativo revisado estaticamente, sem teste em runtime.

```lua
local id = ('example:%s:%s'):format(GetPlayerServerId(PlayerId()), GetGameTimer())
TriggerServerEvent('pr_bridge:notifyBubble:broadcast', {
    id = id,
    description = 'Hello',
    duration = 5000
})
-- Later / Depois:
-- TriggerServerEvent('pr_bridge:notifyBubble:hideBroadcast', id)
```

Audit status / Estado: server file reviewed; client rendering and public catalog reconciliation pending. / Arquivo servidor revisado; renderização cliente e reconciliação do catálogo público pendentes.
