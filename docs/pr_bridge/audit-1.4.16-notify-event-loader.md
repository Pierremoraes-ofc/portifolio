# PR Bridge 1.4.16 — Notification events / Eventos de notificação

## Evidence / Evidência
- [bridge/notifications/cl_events.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/notifications/cl_events.lua) — blob cd6c8fd10dae37a5a180cac08ef818f9486efb3a
- [bridge/compat/loader.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/compat/loader.lua) — blob 9860b5b0febf9af21e27b8ef5995fabc1860d9c1
- fxmanifest.lua — blob 16451bce0e7e07e370cc9c168fc015ce52aa99b4

## PT-BR

### NE01 — Bridge.notify.NotifyPlayer(source, data)
Servidor; método de tabela com chamada por ponto, sem export Cfx ou alias declarado neste arquivo. source: número positivo (ID do jogador); data: NotificationData, repassado sem validação local. Se source não for número ou for menor ou igual a zero, encerra sem enviar. Caso contrário dispara bridge:notify para o destinatário. Sem retorno explícito; não confirma entrega.

### NE02 — Bridge.notify.NotifyAll(data)
Servidor; método de tabela com chamada por ponto. data: NotificationData, repassado sem validação local. Dispara bridge:notify com destino -1 (broadcast). Sem retorno explícito, alias ou export declarado neste arquivo.

### NE03 — bridge:notify (callback anônimo)
Cliente; registro de evento de rede exclusivamente no recurso cujo nome é pr_bridge. Recebe data e chama pr_lib.Notify(data) quando disponível; caso contrário tenta Bridge.Notify(data). Se ambos estiverem indisponíveis, não faz nada. Sem retorno explícito. Não é uma função pública nomeada nem export. Consumidores que importam o módulo não registram outro receptor.

Exemplo ilustrativo do contrato de transporte, em contexto servidor com Bridge já inicializado e payload NotificationData válido fornecido pelo chamador:
```lua
Bridge.notify.NotifyPlayer(playerId, notificationData)
Bridge.notify.NotifyAll(notificationData)
```
Não redefine o esquema NotificationData nem substitui exemplos existentes.

### Despacho de compatibilidade
O manifesto carrega bridge/compat/loader.lua no servidor e cliente, depois dos respectivos scripts anteriores. O dispatcher não declara assinaturas próprias. Carrega bridge.compat.ox_lib.ox_host apenas se Config.compatOx_lib == true. Se Config.compatFramework for truthy e diferente de 'off', carrega bridge.compat.esx.host; dentro desse bloco carrega bridge.compat.qb.host salvo se Config.compatQBCore == false; carrega bridge.compat.qbx.host apenas se ActiveBridges existir e ActiveBridges.frameworks == 'forge'. A fachada ESX não é condicionada à seleção de ESX como framework ativo. Os provides estáticos do manifesto não são controlados por essas condições em runtime; devem ser ajustados conforme os comentários do manifesto ao usar recursos originais.

## EN-US

### NE01 — Bridge.notify.NotifyPlayer(source, data)
Server-side table function, called with dot syntax; no Cfx export or alias declared in this file. source: positive number (player ID); data: NotificationData, forwarded without local validation. A nonnumeric or nonpositive source causes an early exit without sending. Otherwise triggers bridge:notify for that recipient. No explicit return; delivery is not confirmed.

### NE02 — Bridge.notify.NotifyAll(data)
Server-side table function, called with dot syntax. data: NotificationData, forwarded without local validation. Triggers bridge:notify with target -1 (broadcast). No explicit return, alias or export declared in this file.

### NE03 — bridge:notify (anonymous callback)
Client-side network event registration only in the resource named pr_bridge. Receives data and calls pr_lib.Notify(data) when available, otherwise tries Bridge.Notify(data). Does nothing if neither is available. No explicit return. Not a named public function or export. Importing consumers do not register another receiver.

Illustrative transport contract example, in server context with Bridge already initialized and valid NotificationData supplied by the caller:
```lua
Bridge.notify.NotifyPlayer(playerId, notificationData)
Bridge.notify.NotifyAll(notificationData)
```
Does not redefine the NotificationData schema or replace existing examples.

### Compatibility dispatch
The manifest loads bridge/compat/loader.lua on server and client after their preceding scripts. The dispatcher declares no signatures of its own. Loads bridge.compat.ox_lib.ox_host only if Config.compatOx_lib == true. If Config.compatFramework is truthy and not 'off', loads bridge.compat.esx.host; within that block loads bridge.compat.qb.host unless Config.compatQBCore == false; loads bridge.compat.qbx.host only when ActiveBridges exists and ActiveBridges.frameworks == 'forge'. The ESX facade is not conditional on ESX being the active framework. Static manifest provides are not controlled by these runtime conditions; follow the manifest comments when deploying original resources.

## Coverage ledger / Registro de cobertura
| ID | Source | Kind | PT-BR | EN-US | Validation |
|---|---|---|---|---|---|
| NE01 | cl_events.lua | named server table function | reviewed | reviewed | static |
| NE02 | cl_events.lua | named server table function | reviewed | reviewed | static |
| NE03 | cl_events.lua | anonymous client event handler | reviewed | reviewed | static |

Two named signatures and one event callback reviewed; reconcile against the existing 1,341-entry catalog before counting unique coverage. Dispatcher reviewed as module behavior, not a new signature. Runtime tests, catalog integration, build and Pages publication are not established by this audit.
