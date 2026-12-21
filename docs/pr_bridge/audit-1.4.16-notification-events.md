# PR Bridge 1.4.16 — Notification events / Eventos de notificação

Source / Fonte: [`bridge/notifications/cl_events.lua`](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/notifications/cl_events.lua), blob `cd6c8fd10dae37a5a180cac08ef818f9486efb3a`. Shared script declared by `fxmanifest.lua` (blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`).

## Coverage ledger / Registro de cobertura

| ID | Signature | Context | Export / alias | Status |
|---|---|---|---|---|
| notify-events:1 | `Bridge.notify.NotifyPlayer(source, data)` | Server | None declared here | Static audit PT/EN |
| notify-events:2 | `Bridge.notify.NotifyAll(data)` | Server | None declared here | Static audit PT/EN |
| notify-events:3 | `bridge:notify(data)` | Client host event | Network event, not export | Static audit PT/EN |

Two callable functions and one event contract; do not count the event as a callable signature without reconciling the public catalog. / Duas funções invocáveis e um contrato de evento; não contabilizar o evento como assinatura invocável sem reconciliar o catálogo público.

## NotifyPlayer(source, data)

**PT-BR:** Envia uma notificação ao jogador indicado. `source` (number) deve ser maior que zero; valores não numéricos ou menores ou iguais a zero são ignorados. `data` (NotificationData) é encaminhado sem transformação ou validação neste módulo. Não retorna valor nem confirma entrega. Depende de `TriggerClientEvent` do FiveM. Não verifica se o jogador está conectado.

**EN-US:** Sends a notification to the specified player. `source` (number) must be greater than zero; nonnumeric or nonpositive values are ignored. `data` (NotificationData) is forwarded without transformation or validation in this module. Returns no value and does not acknowledge delivery. Depends on FiveM `TriggerClientEvent`. Does not check whether the player is connected.

```lua
-- Server; assumes Bridge and an existing NotificationData payload are available.
local function notifyPlayer(playerId, notificationData)
    Bridge.notify.NotifyPlayer(playerId, notificationData)
end
```

## NotifyAll(data)

**PT-BR:** Encaminha `data` (NotificationData) ao evento de cliente `bridge:notify`, usando destino `-1` (broadcast). Não valida o payload, não retorna valor e não confirma entrega. Disponível no servidor.

**EN-US:** Forwards `data` (NotificationData) to client event `bridge:notify` using target `-1` (broadcast). Does not validate the payload, return a value, or acknowledge delivery. Available on the server.

```lua
-- Server; assumes Bridge is initialized.
local function broadcast(notificationData)
    Bridge.notify.NotifyAll(notificationData)
end
```

## bridge:notify(data)

**PT-BR:** O receptor é registrado somente no cliente do recurso cujo nome é exatamente `pr_bridge`; consumidores que importam o módulo não registram outro receptor. Prioriza `pr_lib.Notify(data)` quando disponível, senão `Bridge.Notify(data)`. Se ambos estiverem indisponíveis, não executa ação. Não há retorno público. O fallback não é executado se a primeira função existir mas falhar.

**EN-US:** The receiver is registered only on the client of the resource named exactly `pr_bridge`; consumers importing the module do not register another receiver. Prefers `pr_lib.Notify(data)` when available, otherwise `Bridge.Notify(data)`. If neither is available, no action occurs. No public return value. The fallback is not invoked if the first function exists but fails.

```lua
-- Server-side equivalent event dispatch, with an existing payload.
local function dispatch(playerId, notificationData)
    TriggerClientEvent('bridge:notify', playerId, notificationData)
end
```

## Validation / Validação

Examples are static wrappers around the observed contracts, not runtime-tested. Payload fields and external facade aliases require separate source reconciliation. No functional code or existing examples changed. / Exemplos são wrappers estáticos dos contratos observados, sem teste em runtime. Campos do payload e aliases de fachadas externas exigem reconciliação separada. Nenhum código funcional ou exemplo existente foi alterado.
