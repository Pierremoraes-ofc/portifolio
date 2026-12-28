# Bubble server network — PR Bridge 1.4.16

Source / Fonte: [bridge/notifications/bubble_server.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/notifications/bubble_server.lua), blob `ac09a62a595cd8748dc3faf2b586226fa796201f`. Manifest blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`. Server script loaded after version.lua and before native target runtime. / Script servidor carregado após version.lua e antes do runtime de target nativo.

## Persistent coverage / Cobertura persistente

Six callable definitions: two private helpers, three event handlers and one timeout callback. / Seis definições: dois auxiliares privados, três handlers de eventos e um callback de timeout. No direct exports or aliases in this file. / Sem exports diretos ou aliases neste arquivo. Count separately from [server facade](audit-1.4.16-init-bubble-facade.md); public catalog reconciliation pending. / Contabilizar separadamente da fachada; conciliação com catálogo público pendente.

| ID | Signature | Context / Contexto |
| --- | --- | --- |
| BS01 | clamp(value, minimum, maximum) | server private / privado |
| BS02 | cleanText(value, maximum) | server private / privado |
| BS03 | pr_bridge:notifyBubble:broadcast(input) | client-to-server event / evento cliente-servidor |
| BS04 | timeout callback() | server private / privado |
| BS05 | pr_bridge:notifyBubble:hideBroadcast(id) | client-to-server event / evento cliente-servidor |
| BS06 | playerDropped handler() | server lifecycle / ciclo de vida |

### BS01
PT-BR: três números; retorna max(minimum, min(maximum, value)). Não valida tipos nem ordenação dos limites.
EN-US: three numbers; returns max(minimum, min(maximum, value)). Does not validate types or bound ordering.

### BS02
PT-BR: value aceita qualquer valor Lua; maximum é o limite numérico de bytes. Retorna nil para nil, senão tostring(value):sub(1, maximum). Não garante integridade UTF-8.
EN-US: value accepts any Lua value; maximum is the numeric byte limit. Returns nil for nil, otherwise tostring(value):sub(1, maximum). Does not guarantee UTF-8 integrity.

### BS03
PT-BR: input deve ser tabela e source positivo. Limite de 350 ms por jogador, atualizado antes da validação de conteúdo. Copia superficialmente input; exige ID não vazio (120 bytes) e título (80 bytes) ou descrição (220 bytes), aceitando text e message como alternativas de entrada. Força serverId ao source, remove playerId/entity/ped/netId/netid, define visibility="all" e broadcast=true. duration numérica ou 5000 ms, limitada a 500–30000 ms. Registra proprietário por ID e envia pr_bridge:notifyBubble a todos (-1). Sem retorno útil ou confirmação de renderização.
EN-US: input must be a table and source positive. Per-player 350 ms rate limit, updated before content validation. Shallow-copies input; requires nonempty ID (120 bytes) and title (80 bytes) or description (220 bytes), accepting text and message as input alternatives. Forces serverId to source, removes playerId/entity/ped/netId/netid, sets visibility="all" and broadcast=true. Numeric duration or 5000 ms, clamped to 500–30000 ms. Records owner by ID and sends pr_bridge:notifyBubble to all (-1). No useful return or rendering acknowledgement.

### BS04
PT-BR: callback sem parâmetros agendado para duration + 1000 ms; remove registro se o proprietário ainda for o mesmo. Não envia evento de ocultação. Reutilizar ID com mesmo proprietário pode permitir que timeout anterior remova registro novo.
EN-US: parameterless callback scheduled for duration + 1000 ms; removes record if owner still matches. Does not send a hide event. Reusing an ID with the same owner can allow an earlier timeout to clear a newer record.

### BS05
PT-BR: id convertido e truncado a 120 bytes; exige proprietário igual ao source. Remove registro e envia pr_bridge:notifyBubble:hideNet a todos. Sem retorno útil.
EN-US: id is stringified and truncated to 120 bytes; requires owner matching source. Clears record and sends pr_bridge:notifyBubble:hideNet to all. No useful return.

### BS06
PT-BR: usa source implícito, ignora argumentos do evento. Limpa rate limit e todos os IDs pertencentes ao jogador, enviando hideNet para cada um. Sem retorno útil.
EN-US: uses implicit source, ignores event arguments. Clears rate limit and all IDs owned by the player, sending hideNet for each. No useful return.

## Lua — client / cliente

```lua
local id = ('%s:%s:%s'):format(GetCurrentResourceName(), GetPlayerServerId(PlayerId()), GetGameTimer())
TriggerServerEvent('pr_bridge:notifyBubble:broadcast', {
    id = id, description = 'Hello', duration = 5000
})
-- Later / Posteriormente:
-- TriggerServerEvent('pr_bridge:notifyBubble:hideBroadcast', id)
```

PT-BR: exemplo de transporte, não substitui a fachada pública; IDs devem ser distintos. O servidor não verifica unicidade global do ID antes de sobrescrever o proprietário. Revisão estática, sem teste em runtime; nenhuma alteração funcional.
EN-US: transport example, not a replacement for the public facade; IDs should be distinct. Server does not check global ID uniqueness before overwriting owner. Static review, not runtime-tested; no functional changes.

Public catalog integration, client rendering, build and deployment remain unverified. / Integração ao catálogo público, renderização cliente, build e publicação ainda não verificados.
