# PR Bridge 1.4.16 — Notification event contracts / Contratos de eventos de notificação

Source / Fonte: [`bridge/notifications/cl_events.lua`](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/notifications/cl_events.lua), blob `cd6c8fd10dae37a5a180cac08ef818f9486efb3a`; manifest blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## PT-BR

O manifesto carrega este módulo como shared script após `player_lifecycle.lua`. Ele preserva as tabelas `Bridge` e `Bridge.notify` existentes. As duas funções são definidas somente no servidor (`IsDuplicityVersion()`). No cliente, somente o resource cujo nome é exatamente `pr_bridge` registra o evento, evitando registros duplicados pelos consumidores.

### NE01 — `Bridge.notify.NotifyPlayer(source, data)`

Contexto: servidor; função de tabela Lua, chamada com ponto. `source`: number, ID positivo do jogador; valores não numéricos ou menores ou iguais a zero são ignorados. `data`: NotificationData, repassado sem validação local. Dispara `TriggerClientEvent("bridge:notify", source, data)`. Não retorna valor explícito nem confirma entrega. Nenhum alias ou export Cfx declarado neste arquivo. Não verifica se o jogador está conectado.

```lua
-- Servidor; data é um payload NotificationData já preparado.
Bridge.notify.NotifyPlayer(playerId, data)
```

### NE02 — `Bridge.notify.NotifyAll(data)`

Contexto: servidor; `data`: NotificationData, repassado sem validação local. Dispara o mesmo evento com destino `-1` (broadcast). Sem retorno explícito, confirmação, alias ou export Cfx declarado neste arquivo.

```lua
-- Servidor; data é um payload NotificationData já preparado.
Bridge.notify.NotifyAll(data)
```

### NE03 — handler de `bridge:notify(data)`

Contexto: cliente host `pr_bridge`; callback anônimo de evento de rede, não função pública de tabela nem export. Recebe `data` sem transformação; chama `pr_lib.Notify(data)` se disponível, senão `Bridge.Notify(data)` se disponível. Se ambos estiverem ausentes, não executa notificação. Não retorna resultado explícito; não há fallback após erro da primeira função. Consumidores não devem registrar outro handler apenas por importar este módulo.

## EN-US

The manifest loads this module as a shared script after `player_lifecycle.lua`. Existing `Bridge` and `Bridge.notify` tables are preserved. Both functions are defined only on the server (`IsDuplicityVersion()`). On the client, only the resource named exactly `pr_bridge` registers the event, avoiding duplicate registrations by consumers.

### NE01 — `Bridge.notify.NotifyPlayer(source, data)`

Context: server; Lua table function, dot call. `source`: number, positive player ID; nonnumeric or nonpositive values are ignored. `data`: NotificationData, forwarded without local validation. Calls `TriggerClientEvent("bridge:notify", source, data)`. No explicit return or delivery acknowledgment. No alias or Cfx export declared in this file. Does not check whether the player is connected.

```lua
-- Server; data is an already prepared NotificationData payload.
Bridge.notify.NotifyPlayer(playerId, data)
```

### NE02 — `Bridge.notify.NotifyAll(data)`

Context: server; `data`: NotificationData, forwarded without local validation. Triggers the same event with target `-1` (broadcast). No explicit return, acknowledgment, alias or Cfx export declared in this file.

```lua
-- Server; data is an already prepared NotificationData payload.
Bridge.notify.NotifyAll(data)
```

### NE03 — `bridge:notify(data)` handler

Context: `pr_bridge` host client; anonymous network event callback, not a public table function or export. Receives `data` unchanged; calls `pr_lib.Notify(data)` if available, otherwise `Bridge.Notify(data)` if available. If neither exists, no notification is performed. No explicit return; no fallback after an error in the first function. Consumers should not register another handler merely because they import this module.

## Coverage / Cobertura

| ID | Source signature | Context | Classification | Review |
|---|---|---|---|---|
| NE01 | Bridge.notify.NotifyPlayer(source, data) | server | Lua public table | static, PT/EN |
| NE02 | Bridge.notify.NotifyAll(data) | server | Lua public table | static, PT/EN |
| NE03 | bridge:notify(data) | host client | network callback | static, PT/EN |

Two named functions and one anonymous callback reviewed; do not add three blindly to the 1,341-signature catalog. Reconcile named functions and event classification against existing entries first. NotificationData schema belongs to the downstream notification implementation and is not defined here. Examples assume an existing Bridge namespace and prepared payload; no runtime test performed. Existing examples and functional code unchanged. Public catalog integration, build and deployment not verified.
