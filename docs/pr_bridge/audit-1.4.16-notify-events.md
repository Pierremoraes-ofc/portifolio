# PR Bridge 1.4.16 — Notification events / Eventos de notificação

Source / Fonte: [bridge/notifications/cl_events.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/notifications/cl_events.lua), blob `cd6c8fd10dae37a5a180cac08ef818f9486efb3a`; [fxmanifest.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/fxmanifest.lua), blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## PT-BR

O manifesto carrega este módulo como script compartilhado, após player_lifecycle.lua. Ele preserva as tabelas Bridge e Bridge.notify existentes ou cria tabelas vazias. A ramificação de servidor usa IsDuplicityVersion(); no cliente, apenas o recurso chamado pr_bridge registra o evento, evitando registro duplicado pelos consumidores.

### NE01 — Bridge.notify.NotifyPlayer(source, data)

Servidor; função pública da tabela Lua, sem export Cfx ou alias declarado neste arquivo. source: number, ID positivo do jogador; data: NotificationData, encaminhado sem validação adicional neste módulo. Retorno: nenhum valor explícito. Se source não for número ou for menor ou igual a zero, retorna imediatamente; caso contrário dispara bridge:notify para o destinatário indicado. Não confirma entrega nem verifica conexão do jogador.

### NE02 — Bridge.notify.NotifyAll(data)

Servidor; função pública da tabela Lua, sem export Cfx ou alias declarado neste arquivo. data: NotificationData, encaminhado sem validação adicional. Retorno: nenhum valor explícito. Dispara bridge:notify com destino -1 (broadcast). Não confirma entrega.

### NE03 — bridge:notify (handler(data))

Cliente, exclusivamente no recurso pr_bridge. Evento de rede registrado com callback anônimo, não uma função pública nomeada nem export. data: payload encaminhado pelo servidor. Retorno: nenhum valor explícito. Prioriza pr_lib.Notify(data) quando disponível; caso contrário usa Bridge.Notify(data) quando disponível. Se nenhuma estiver disponível, não faz nada. Não há fallback após falha da primeira chamada.

Exemplo Lua ilustrativo, revisão estática; pressupõe Bridge inicializado no contexto servidor e um payload NotificationData válido já construído pelo consumidor:

```lua
local function notifyPlayer(playerId, notificationData)
    Bridge.notify.NotifyPlayer(playerId, notificationData)
end

local function notifyEveryone(notificationData)
    Bridge.notify.NotifyAll(notificationData)
end
```

## EN-US

The manifest loads this module as a shared script after player_lifecycle.lua. It preserves existing Bridge and Bridge.notify tables or creates empty tables. The server branch uses IsDuplicityVersion(); on the client, only the resource named pr_bridge registers the event, avoiding duplicate registration by consumers.

### NE01 — Bridge.notify.NotifyPlayer(source, data)

Server; public Lua table function, with no Cfx export or alias declared in this file. source: number, positive player ID; data: NotificationData, forwarded without additional validation in this module. Return: no explicit value. If source is not a number or is less than or equal to zero, returns immediately; otherwise triggers bridge:notify for the specified recipient. Does not acknowledge delivery or check player connectivity.

### NE02 — Bridge.notify.NotifyAll(data)

Server; public Lua table function, with no Cfx export or alias declared in this file. data: NotificationData, forwarded without additional validation. Return: no explicit value. Triggers bridge:notify with target -1 (broadcast). Does not acknowledge delivery.

### NE03 — bridge:notify (handler(data))

Client, exclusively in the pr_bridge resource. Network event registered with an anonymous callback, not a named public function or export. data: payload forwarded by the server. Return: no explicit value. Prefers pr_lib.Notify(data) when available; otherwise uses Bridge.Notify(data) when available. If neither is available, does nothing. There is no fallback after a failure of the first call.

Illustrative Lua example, statically reviewed; assumes Bridge is initialized in the server context and the consumer has already constructed a valid NotificationData payload:

```lua
local function notifyPlayer(playerId, notificationData)
    Bridge.notify.NotifyPlayer(playerId, notificationData)
end

local function notifyEveryone(notificationData)
    Bridge.notify.NotifyAll(notificationData)
end
```

## Coverage / Cobertura

| ID | Source symbol | Context | Classification | PT-BR | EN-US |
|---|---|---|---|---|---|
| NE01 | Bridge.notify.NotifyPlayer | server | public Lua | reviewed | reviewed |
| NE02 | Bridge.notify.NotifyAll | server | public Lua | reviewed | reviewed |
| NE03 | bridge:notify | client host | event callback | reviewed | reviewed |

Static source audit only / Apenas auditoria estática. Two named functions and one anonymous event callback; reconcile against the existing 1341-signature catalog before incrementing global coverage. NotificationData schema and downstream notification implementations are outside this file's scope. No runtime test or site integration claimed.

Duas funções nomeadas e um callback anônimo; reconciliar com o catálogo existente de 1341 assinaturas antes de incrementar a cobertura global. O esquema NotificationData e as implementações de notificação subsequentes estão fora do escopo deste arquivo. Não se declara teste em runtime nem integração ao site.
