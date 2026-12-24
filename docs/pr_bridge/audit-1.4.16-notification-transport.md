# Notification transport / Transporte de notificações — 1.4.16

Static source audit / Auditoria estática, 2026-12-24. Existing examples and functional code unchanged / Exemplos existentes e código funcional preservados. No runtime test / Sem teste em runtime.

Sources / Fontes:
- [bridge/notifications/cl_events.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/notifications/cl_events.lua) blob cd6c8fd10dae37a5a180cac08ef818f9486efb3a
- [bridge/notifications/bubble_server.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/notifications/bubble_server.lua) blob ac09a62a595cd8748dc3faf2b586226fa796201f
- fxmanifest.lua blob 16451bce0e7e07e370cc9c168fc015ce52aa99b4: cl_events shared; bubble_server server only / cl_events compartilhado; bubble_server somente servidor.

## Coverage ledger / Registro de cobertura

Stable keys are source path plus symbol/event; reconcile against the existing 1341 entries before incrementing totals. / Chaves estáveis: caminho e símbolo/evento; reconciliar com as 1341 entradas existentes antes de incrementar totais. Two public Lua methods, two private helpers, five callbacks (including timeout); no Cfx export or alias declared in these files. / Dois métodos Lua públicos, dois auxiliares privados, cinco callbacks (incluindo temporizador); nenhum export Cfx ou alias declarado nestes arquivos.

| ID | Source | Signature | Context / Contexto | Kind / Tipo |
|---|---|---|---|---|
| NT01 | cl_events.lua | Bridge.notify.NotifyPlayer(source, data) | server | public method / método público |
| NT02 | cl_events.lua | Bridge.notify.NotifyAll(data) | server | public method / método público |
| NT03 | cl_events.lua | bridge:notify(data) | host client | network callback / callback de rede |
| NT04 | bubble_server.lua | clamp(value, minimum, maximum) | server | private / privado |
| NT05 | bubble_server.lua | cleanText(value, maximum) | server | private / privado |
| NT06 | bubble_server.lua | pr_bridge:notifyBubble:broadcast(input) | server | network callback / callback de rede |
| NT07 | bubble_server.lua | timeout callback() | server | private callback / callback privado |
| NT08 | bubble_server.lua | pr_bridge:notifyBubble:hideBroadcast(id) | server | network callback / callback de rede |
| NT09 | bubble_server.lua | playerDropped callback() | server | event callback / callback de evento |

## NT01 — NotifyPlayer
PT: source (number) deve ser positivo; data (NotificationData) é encaminhado sem validação local adicional. Envia bridge:notify ao jogador indicado; entrada inválida é ignorada. Sem retorno explícito, sem confirmação de entrega.
EN: source (number) must be positive; data (NotificationData) is forwarded without further local validation. Sends bridge:notify to the selected player; invalid input is ignored. No explicit return or delivery acknowledgment.

## NT02 — NotifyAll
PT: data (NotificationData), encaminhado a todos os clientes via destino -1. Sem retorno explícito.
EN: data (NotificationData), forwarded to all clients using target -1. No explicit return.

Illustrative server Lua / Lua servidor ilustrativo (static review / revisão estática):
```lua
-- Within a resource where Bridge is initialized.
Bridge.notify.NotifyPlayer(playerId, notificationData)
Bridge.notify.NotifyAll(notificationData)
```
NotificationData schema belongs to the renderer contract, not this transport. / O esquema NotificationData pertence ao contrato do renderizador, não ao transporte.

## NT03 — bridge:notify
PT: data é o payload recebido. Apenas o cliente do recurso pr_bridge registra o evento, evitando duplicação em consumidores. Prioriza pr_lib.Notify(data), com fallback Bridge.Notify(data); se ambos ausentes, não executa notificação. Sem retorno explícito.
EN: data is the received payload. Only the pr_bridge host client registers the event, avoiding duplicate consumer handlers. Prefers pr_lib.Notify(data), falling back to Bridge.Notify(data); if neither exists, no notification is performed. No explicit return.

## NT04 — clamp
PT: value, minimum, maximum numéricos; retorna math.max(minimum, math.min(maximum, value)). Auxiliar interno, não exportado.
EN: numeric value, minimum, maximum; returns math.max(minimum, math.min(maximum, value)). Internal helper, not exported.

## NT05 — cleanText
PT: value qualquer valor ou nil; maximum limite numérico de substring. Retorna nil para nil, caso contrário tostring(value):sub(1, maximum). Limite em bytes Lua, não caracteres Unicode.
EN: value any value or nil; maximum numeric substring limit. Returns nil for nil, otherwise tostring(value):sub(1, maximum). Lua byte limit, not Unicode character count.

## NT06 — broadcast
PT: input deve ser tabela; source é obtido do contexto do evento e deve ser positivo. Intervalo mínimo de 350 ms por jogador; marca o tempo antes de validar conteúdo. Copia superficialmente input. id obrigatório não vazio (120 bytes), description/text/message (220 bytes) ou title (80 bytes) não vazio. Define serverId pelo remetente, remove playerId/entity/ped/netId/netid, força visibility="all" e broadcast=true. duration convertida para número, padrão 5000 ms, limitada a 500–30000 ms. Registra proprietário por id e envia pr_bridge:notifyBubble para -1. Sem retorno explícito. IDs são chaves globais, não namespaces por jogador.
EN: input must be a table; source comes from event context and must be positive. Minimum 350 ms interval per player; timestamp is recorded before content validation. Shallow-copies input. Requires nonempty id (120 bytes) and nonempty description/text/message (220 bytes) or title (80 bytes). Sets serverId from sender, removes playerId/entity/ped/netId/netid, forces visibility="all" and broadcast=true. duration converted to number, default 5000 ms, clamped to 500–30000 ms. Records owner by id and sends pr_bridge:notifyBubble to -1. No explicit return. IDs are global keys, not per-player namespaces.

## NT07 — timeout callback
PT: sem parâmetros; captura id e playerSource. Após duration + 1000 ms, remove proprietário se ainda corresponder ao remetente. Não envia evento de ocultação. Sem retorno explícito.
EN: no parameters; captures id and playerSource. After duration + 1000 ms, removes ownership if still matching sender. Does not send a hide event. No explicit return.

## NT08 — hideBroadcast
PT: id convertido e truncado a 120 bytes; só o proprietário registrado pode ocultar. Remove propriedade e envia pr_bridge:notifyBubble:hideNet para todos. Sem retorno explícito.
EN: id converted and truncated to 120 bytes; only the registered owner can hide it. Removes ownership and sends pr_bridge:notifyBubble:hideNet to everyone. No explicit return.

Illustrative client Lua / Lua cliente ilustrativo:
```lua
local id = ('example:%s'):format(GetPlayerServerId(PlayerId()))
TriggerServerEvent('pr_bridge:notifyBubble:broadcast', {
    id = id, description = 'Hello', duration = 5000
})
-- Later, while ownership is still registered:
TriggerServerEvent('pr_bridge:notifyBubble:hideBroadcast', id)
```
These are transport examples, not replacements for the tested public bubble facade. / Exemplos de transporte, não substitutos da fachada pública de bubble já testada.

## NT09 — playerDropped
PT: callback sem parâmetros declarados; usa source do evento. Limpa rate limit e remove cada id pertencente ao jogador, emitindo hideNet para todos. Sem retorno explícito.
EN: callback declares no parameters; uses event source. Clears rate limit and removes each id owned by the player, emitting hideNet to everyone. No explicit return.

## Portability / Portabilidade
PT: transporte depende de eventos e temporizadores Cfx, não consulta diretamente ESX/QBCore. A compatibilidade das fachadas existentes permanece preservada; renderização e importação dependem da inicialização do recurso.
EN: transport relies on Cfx events and timers, without direct ESX/QBCore calls. Existing facade compatibility remains preserved; rendering and imports depend on resource initialization.

Coverage status / Estado: both source files reviewed completely; public catalog integration, deduplication, build and deployment not verified. / Ambos os arquivos revisados integralmente; integração ao catálogo público, deduplicação, build e publicação não verificados.
