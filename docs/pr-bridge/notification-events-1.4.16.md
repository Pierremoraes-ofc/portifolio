# PR Bridge 1.4.16 — Notification events / Eventos de notificação

Source / Fonte: [bridge/notifications/cl_events.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/notifications/cl_events.lua), blob `cd6c8fd10dae37a5a180cac08ef818f9486efb3a`. Manifest / Manifesto: `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## PT-BR

Script compartilhado, carregado após player_lifecycle.lua. Preserva ou inicializa Bridge e Bridge.notify. IsDuplicityVersion determina o contexto: servidor instala os dois métodos; cliente registra o receptor somente quando GetCurrentResourceName() é pr_bridge, evitando registros duplicados por consumidores. Não registra exports nem aliases neste arquivo.

| ID | Assinatura | Parâmetros | Retorno e comportamento |
|---|---|---|---|
| NE01 | `Bridge.notify.NotifyPlayer(source, data)` | source: number, ID positivo; data: NotificationData | Sem retorno explícito. Ignora source não numérico ou <= 0; encaminha data via TriggerClientEvent("bridge:notify", source, data). Não verifica conexão, integralidade ou estrutura de data. |
| NE02 | `Bridge.notify.NotifyAll(data)` | data: NotificationData | Sem retorno explícito. Envia o mesmo evento para -1 (todos os clientes). |
| NE03 | `bridge:notify` (callback client-side) | data: NotificationData | Sem retorno explícito. Prioriza pr_lib.Notify(data) quando disponível; caso contrário Bridge.Notify(data), se disponível. Se nenhum existir, não faz nada. |

Os métodos server-side usam ponto, não dois pontos. O payload é repassado sem normalização neste módulo; o formato aceito depende do receptor. Não há confirmação de entrega, tratamento de exceções ou fallback após falha da primeira chamada. Dependências: natives FiveM IsDuplicityVersion, GetCurrentResourceName, TriggerClientEvent, RegisterNetEvent e fachadas de notificação inicializadas. Não há seleção direta de ESX/QBCore/QBX; a portabilidade depende das fachadas e do provider ativo. O evento não é uma API de autorização server-side.

Exemplo ilustrativo no servidor, após inicialização de Bridge e com payload já compatível com o provider:

```lua
local function notifyPlayer(playerId, notificationData)
    Bridge.notify.NotifyPlayer(playerId, notificationData)
end

local function notifyEveryone(notificationData)
    Bridge.notify.NotifyAll(notificationData)
end
```

## EN-US

Shared script loaded after player_lifecycle.lua. Preserves or initializes Bridge and Bridge.notify. IsDuplicityVersion selects the context: the server installs both methods; the client registers the receiver only when GetCurrentResourceName() is pr_bridge, preventing duplicate registrations by consumers. No exports or aliases are registered in this file.

| ID | Signature | Parameters | Return and behavior |
|---|---|---|---|
| NE01 | `Bridge.notify.NotifyPlayer(source, data)` | source: number, positive player ID; data: NotificationData | No explicit return. Ignores nonnumeric or <= 0 source; forwards data via TriggerClientEvent("bridge:notify", source, data). Does not check connection, integer status or data structure. |
| NE02 | `Bridge.notify.NotifyAll(data)` | data: NotificationData | No explicit return. Sends the same event to -1 (all clients). |
| NE03 | `bridge:notify` (client-side callback) | data: NotificationData | No explicit return. Prefers pr_lib.Notify(data) when available; otherwise Bridge.Notify(data), if available. If neither exists, does nothing. |

Server-side methods use dot syntax, not colon syntax. The payload is forwarded without normalization in this module; the accepted format depends on the receiver. No delivery acknowledgment, exception handling or fallback after failure of the first call. Dependencies: FiveM natives IsDuplicityVersion, GetCurrentResourceName, TriggerClientEvent, RegisterNetEvent and initialized notification facades. No direct ESX/QBCore/QBX selection; portability depends on facades and the active provider. The event is not a server-side authorization API.

Illustrative server example, after Bridge initialization and with a provider-compatible payload:

```lua
local function notifyPlayer(playerId, notificationData)
    Bridge.notify.NotifyPlayer(playerId, notificationData)
end

local function notifyEveryone(notificationData)
    Bridge.notify.NotifyAll(notificationData)
end
```

## Coverage / Cobertura

2026-12-18: NE01–NE03, full static source review / revisão estática integral (two server methods and one client event callback / dois métodos server e um callback client). Public catalog reconciliation pending; no new count asserted against the 1,341 entries. / Reconciliação do catálogo pendente; nenhuma nova contagem atribuída às 1.341 entradas. Examples not executed in FiveM; site integration pending. / Exemplos não executados no FiveM; integração ao site pendente. No functional changes / Sem alterações funcionais.
