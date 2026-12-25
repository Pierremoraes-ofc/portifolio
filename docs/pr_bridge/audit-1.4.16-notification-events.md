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

## Bubble server / Servidor de notificações bubble

Source / Fonte: [bridge/notifications/bubble_server.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/notifications/bubble_server.lua), blob ac09a62a595cd8748dc3faf2b586226fa796201f.

| ID | Signature | Context | Classification |
|---|---|---|---|
| bubble-server:1 | clamp(value, minimum, maximum) | Server | Private helper |
| bubble-server:2 | cleanText(value, maximum) | Server | Private helper |
| bubble-server:3 | pr_bridge:notifyBubble:broadcast(input) | Server | Network event |
| bubble-server:4 | pr_bridge:notifyBubble:hideBroadcast(id) | Server | Network event |
| bubble-server:5 | playerDropped() | Server | Lifecycle handler |
| bubble-server:6 | timeout callback() | Server | Private callback |

No exports or aliases declared here; six internal/event records, not six additional public functions. / Nenhum export ou alias declarado aqui; seis registros internos/de eventos, não seis funções públicas adicionais.

### PT-BR

- **1:** três números; retorna math.max(minimum, math.min(maximum, value)).
- **2:** value (qualquer valor ou nil), maximum (limite de bytes); retorna nil ou tostring(value):sub(1, maximum). Não garante truncamento Unicode por caractere.
- **3:** input (table); exige source positivo e intervalo mínimo de 350 ms por jogador. Registra o limite temporal antes de validar texto. Copia superficialmente o payload; limita ID a 120 bytes, descrição (description ou text ou message) a 220 e título a 80. Exige ID não vazio e título ou descrição não vazios. Substitui serverId pelo emissor, remove playerId/entity/ped/netId/netid, força visibility="all" e broadcast=true. Duração padrão 5000 ms, limitada a 500–30000 ms. Registra proprietário por ID e emite pr_bridge:notifyBubble para todos.
- **4:** id convertido e limitado a 120 bytes; somente proprietário registrado pode remover entrada e emitir pr_bridge:notifyBubble:hideNet para todos.
- **5:** usa source do evento, limpa controle temporal e IDs do jogador desconectado, emitindo hideNet para cada ID.
- **6:** após duração + 1000 ms, remove registro se proprietário ainda corresponder ao emissor capturado. Não emite hideNet. IDs são globais; não há token de geração para distinguir reutilização pelo mesmo proprietário.

Registros 3–6 não retornam valor explícito. Auxiliares privados não devem ser invocados por consumidores.

### EN-US

- **1:** three numbers; returns math.max(minimum, math.min(maximum, value)).
- **2:** value (any value or nil), maximum (byte limit); returns nil or tostring(value):sub(1, maximum). Does not guarantee Unicode character-safe truncation.
- **3:** input (table); requires positive source and a minimum 350 ms interval per player. Records rate-limit state before validating text. Shallow-copies payload; limits ID to 120 bytes, description (description or text or message) to 220 and title to 80. Requires nonempty ID and nonempty title or description. Replaces serverId with sender, removes playerId/entity/ped/netId/netid, forces visibility="all" and broadcast=true. Duration defaults to 5000 ms, clamped to 500–30000 ms. Records owner by ID and emits pr_bridge:notifyBubble to all clients.
- **4:** id converted and limited to 120 bytes; only recorded owner can remove entry and emit pr_bridge:notifyBubble:hideNet to all clients.
- **5:** uses event source, clears rate-limit state and IDs of departing player, emitting hideNet for each ID.
- **6:** after duration + 1000 ms, removes record if owner still matches captured sender. Does not emit hideNet. IDs are global; no generation token distinguishes reuse by same owner.

Records 3–6 have no explicit return. Private helpers are not intended for consumer invocation.

Client event illustration, not a replacement for the public facade / Ilustração de evento cliente, não substitui a fachada pública:

```lua
TriggerServerEvent('pr_bridge:notifyBubble:broadcast', {
    id = 'example-bubble', description = 'Hello', duration = 5000
})
-- Later / Depois:
TriggerServerEvent('pr_bridge:notifyBubble:hideBroadcast', 'example-bubble')
```

Static review only; runtime and public catalog reconciliation pending. / Revisão estática; teste em runtime e reconciliação do catálogo público pendentes.
