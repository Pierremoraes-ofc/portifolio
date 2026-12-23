# Bubble server runtime — PR Bridge 1.4.16

Fonte / Source: `bridge/notifications/bubble_server.lua`, blob `ac09a62a595cd8748dc3faf2b586226fa796201f`; server script in `fxmanifest.lua` (`16451bce0e7e07e370cc9c168fc015ce52aa99b4`). Static audit / Auditoria estática.

| ID | Signature | Context | Classification |
|---|---|---|---|
| BS01 | clamp(value, minimum, maximum) | server | private helper |
| BS02 | cleanText(value, maximum) | server | private helper |
| BS03 | pr_bridge:notifyBubble:broadcast(input) | server | network event callback |
| BS04 | timeout callback() | server | internal closure |
| BS05 | pr_bridge:notifyBubble:hideBroadcast(id) | server | network event callback |
| BS06 | playerDropped callback() | server | lifecycle handler |

No Cfx exports or callable aliases are declared in this file. / Nenhum export Cfx ou alias invocável é declarado neste arquivo.

## BS01 — clamp
PT: Recebe três números e retorna `math.max(minimum, math.min(maximum, value))`; não valida tipos. EN: Takes three numbers and returns the bounded value using that expression; no type validation.

## BS02 — cleanText
PT: `value` aceita qualquer valor; nil retorna nil, demais valores são convertidos com tostring e truncados a `maximum` bytes (number), não caracteres Unicode. EN: Accepts any value; nil returns nil, otherwise tostring followed by truncation to `maximum` bytes (number), not Unicode characters.

## BS03 — broadcast
PT: Recebe tabela `input` e usa `source` implícito positivo. Limita chamadas por jogador a um intervalo mínimo de 350 ms; registra o tempo antes de validar conteúdo. Copia superficialmente o payload. ID obrigatório até 120 bytes; título até 80; descrição até 220, com alternativas `text` e `message`. Exige título ou descrição não vazios. Sobrescreve serverId com source, remove playerId/entity/ped/netId/netid, fixa visibility=all e broadcast=true. Duração numérica padrão 5000 ms, limitada a 500–30000. Registra proprietário por ID e envia `pr_bridge:notifyBubble` a todos. Sem retorno explícito ou confirmação de entrega.

EN: Accepts an `input` table and positive implicit `source`. Rate-limits per player to a minimum interval of 350 ms; records time before validating content. Shallow-copies payload. Requires ID up to 120 bytes; title up to 80; description up to 220, with `text` and `message` alternatives. Requires nonempty title or description. Replaces serverId with source, clears playerId/entity/ped/netId/netid, sets visibility=all and broadcast=true. Numeric duration defaults to 5000 ms, clamped to 500–30000. Records owner by ID and emits `pr_bridge:notifyBubble` to all clients. No explicit return or delivery acknowledgment.

```lua
-- Client event example / Exemplo de evento no cliente
TriggerServerEvent('pr_bridge:notifyBubble:broadcast', {
    id = 'example-bubble', description = 'Hello', duration = 5000
})
```

## BS04 — timeout callback
PT: Sem parâmetros; captura ID e source. Após duration+1000 ms, remove proprietário somente se ainda corresponder ao source. Não envia evento de ocultação. EN: No parameters; captures ID and source. After duration+1000 ms, clears owner only if still matching source. Does not emit a hide event. No explicit return / Sem retorno explícito.

## BS05 — hideBroadcast
PT: Normaliza `id` com cleanText (120 bytes); somente o proprietário registrado pode remover o registro e emitir `pr_bridge:notifyBubble:hideNet` para todos. EN: Normalizes `id` with cleanText (120 bytes); only the recorded owner may clear the record and emit `pr_bridge:notifyBubble:hideNet` to all. No explicit return / Sem retorno explícito.

```lua
-- Client / Cliente
TriggerServerEvent('pr_bridge:notifyBubble:hideBroadcast', 'example-bubble')
```

## BS06 — playerDropped
PT: Sem parâmetros declarados; usa source implícito, limpa rate limit e remove todos os IDs pertencentes ao jogador, emitindo hideNet para cada um. EN: No declared parameters; uses implicit source, clears rate limit and removes all IDs owned by the departing player, emitting hideNet for each. No explicit return / Sem retorno explícito.

## Coverage notes / Notas de cobertura

PT: IDs são globais na tabela de proprietários, não segregados por jogador; um novo broadcast com o mesmo ID substitui o proprietário. O timeout compara apenas o proprietário, não uma geração do registro. Estas são observações do contrato existente, não propostas de alteração. Dependências: runtime FiveM, GetGameTimer, RegisterNetEvent, TriggerClientEvent, SetTimeout, AddEventHandler. Seis registros internos/eventos; não somar automaticamente ao catálogo de 1341 assinaturas públicas. Exemplos revisados estaticamente, não executados.

EN: IDs are global in the owner table, not partitioned by player; a new broadcast with the same ID replaces the owner. The timeout compares only ownership, not a record generation. These describe existing behavior, not proposed changes. Dependencies: FiveM runtime, GetGameTimer, RegisterNetEvent, TriggerClientEvent, SetTimeout, AddEventHandler. Six internal/event records; do not automatically add to the 1341 public signature catalog. Examples statically reviewed, not executed.
