# PR Bridge 1.4.16 — Shared notification events / Eventos compartilhados de notificação

Source / Fonte: [bridge/notifications/cl_events.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/notifications/cl_events.lua), blob `cd6c8fd10dae37a5a180cac08ef818f9486efb3a`; manifest `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## Coverage / Cobertura

NE01 and NE02: public server Lua methods; NE03: client network callback. Three definitions, no direct Cfx exports or aliases declared here. Reconcile with catalog before counting. / NE01 e NE02: métodos Lua públicos servidor; NE03: callback de rede cliente. Três definições, sem exports Cfx diretos ou aliases declarados aqui. Conciliar com catálogo antes de contabilizar.

### NE01 — Bridge.notify.NotifyPlayer(source, data)

PT-BR: servidor; source deve ser number positivo (string numérica não aceita); data é NotificationData, repassado sem validação local. Envia bridge:notify ao jogador indicado. Retorno implícito nil tanto na rejeição quanto no envio; não confirma entrega.
EN-US: server; source must be a positive number (numeric strings are not accepted); data is NotificationData, forwarded without local validation. Sends bridge:notify to the specified player. Implicit nil return on rejection and dispatch; no delivery acknowledgment.

### NE02 — Bridge.notify.NotifyAll(data)

PT-BR: servidor; data NotificationData repassado sem validação local. Envia bridge:notify a -1 (todos os clientes). Retorno implícito nil; não confirma entrega.
EN-US: server; forwards NotificationData without local validation. Sends bridge:notify to -1 (all clients). Implicit nil return; no delivery acknowledgment.

### NE03 — bridge:notify(data)

PT-BR: callback cliente registrado somente quando GetCurrentResourceName() == "pr_bridge", evitando registro duplicado por consumidores que importam o módulo. Se pr_lib e pr_lib.Notify existirem, chama pr_lib.Notify(data); caso contrário, se Bridge.Notify existir, chama Bridge.Notify(data). Sem fallback após falha da primeira chamada, sem retorno propagado e sem ação se nenhuma função estiver disponível.
EN-US: client callback registered only when GetCurrentResourceName() == "pr_bridge", avoiding duplicate registration by importing consumers. Calls pr_lib.Notify(data) if pr_lib and pr_lib.Notify exist; otherwise calls Bridge.Notify(data) if present. No fallback after failure of the first call, no propagated return, and no action if neither function is available.

## Lua — server / servidor

```lua
-- In a context where the shared Bridge module is loaded:
local function announce(playerId, notificationData)
    Bridge.notify.NotifyPlayer(playerId, notificationData)
end

local function announceAll(notificationData)
    Bridge.notify.NotifyAll(notificationData)
end
```

PT-BR: notificationData deve seguir o contrato do provedor de notificação utilizado; este arquivo não define seus campos. Exemplos revisados estaticamente, sem teste em runtime. O módulo inicializa Bridge e Bridge.notify somente se ausentes, usa IsDuplicityVersion para separar contextos e não consulta ESX ou QBCore diretamente. A portabilidade depende também da implementação Notify selecionada.
EN-US: notificationData must follow the active notification provider contract; this file does not define its fields. Examples statically reviewed, not runtime-tested. The module initializes Bridge and Bridge.notify only if absent, uses IsDuplicityVersion to separate contexts, and does not query ESX or QBCore directly. Portability also depends on the selected Notify implementation.

Status: 3/3 definitions reviewed in this source; provider payload schema, public catalog reconciliation, build and deployment pending. / 3/3 definições revisadas nesta fonte; esquema do payload do provedor, conciliação do catálogo público, build e publicação pendentes.
