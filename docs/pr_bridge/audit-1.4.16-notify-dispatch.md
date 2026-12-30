# PR Bridge 1.4.16 — Notification transport / Transporte de notificações

Static audit / Auditoria estática — 2026-12-30. Source blobs / Blobs de origem:
- [bridge/notifications/cl_events.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/notifications/cl_events.lua): cd6c8fd10dae37a5a180cac08ef818f9486efb3a
- [bridge/compat/loader.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/compat/loader.lua): 9860b5b0febf9af21e27b8ef5995fabc1860d9c1
- fxmanifest.lua: 16451bce0e7e07e370cc9c168fc015ce52aa99b4

## N01 — Bridge.notify.NotifyPlayer(source, data)

**PT-BR:** Função Lua do servidor. Envia o evento bridge:notify ao jogador indicado. source (number) deve ser numérico e maior que zero; caso contrário retorna sem enviar. Não valida integralidade, conexão ou estrutura de data (NotificationData). Não retorna confirmação de entrega nem valor explícito. Nenhum export Cfx ou alias é declarado neste arquivo.

**EN-US:** Server Lua function. Sends bridge:notify to the specified player. source (number) must be numeric and greater than zero; otherwise it returns without sending. It does not validate integer status, connection or the structure of data (NotificationData). No delivery acknowledgment or explicit return value. No Cfx export or alias is declared in this file.

```lua
-- Server; notificationData is an existing valid NotificationData payload.
Bridge.notify.NotifyPlayer(playerId, notificationData)
```

## N02 — Bridge.notify.NotifyAll(data)

**PT-BR:** Função Lua do servidor. data (NotificationData) é encaminhado sem validação local ao evento bridge:notify com destino -1 (broadcast). Não retorna valor explícito ou confirmação de entrega. Nenhum export Cfx ou alias declarado neste arquivo.

**EN-US:** Server Lua function. data (NotificationData) is forwarded without local validation to bridge:notify with target -1 (broadcast). No explicit return value or delivery acknowledgment. No Cfx export or alias declared in this file.

```lua
-- Server; notificationData is an existing valid NotificationData payload.
Bridge.notify.NotifyAll(notificationData)
```

## N03 — bridge:notify handler(data)

**PT-BR:** Callback de evento de rede, registrado apenas no cliente do recurso pr_bridge, mesmo quando o módulo é importado por consumidores. Recebe data e prioriza pr_lib.Notify(data) se disponível; caso contrário usa Bridge.Notify(data) se disponível. Sem ambos, não executa notificação. Não retorna valor explícito. Não é export nem função pública independente.

**EN-US:** Network event callback, registered only on the pr_bridge resource client, even when consumers import the module. Receives data and prefers pr_lib.Notify(data) if available; otherwise uses Bridge.Notify(data) if available. If neither exists, no notification is performed. No explicit return value. Not an export or standalone public function.

```lua
-- Server-side transport example, equivalent event routing.
TriggerClientEvent("bridge:notify", playerId, notificationData)
```

## Compatibility dispatcher / Despachante de compatibilidade

**PT-BR:** O manifesto carrega bridge/compat/loader.lua por último nas listas de servidor e cliente. O loader não declara funções próprias. Carrega bridge.compat.ox_lib.ox_host somente quando Config.compatOx_lib == true. Se Config.compatFramework for truthy e diferente de 'off', carrega bridge.compat.esx.host; dentro desse bloco carrega bridge.compat.qb.host salvo Config.compatQBCore == false, e bridge.compat.qbx.host somente se ActiveBridges existir e ActiveBridges.frameworks == 'forge'. Os aliases provide do manifesto são estáticos, independentes dessas condições de runtime. Não deduzir que uma fachada ESX exige backend ESX: o proprietário confirmou funcionamento de exemplos existentes via fachada ESX sobre QBCore.

**EN-US:** The manifest loads bridge/compat/loader.lua last in both server and client script lists. The loader declares no functions of its own. It loads bridge.compat.ox_lib.ox_host only when Config.compatOx_lib == true. If Config.compatFramework is truthy and not 'off', it loads bridge.compat.esx.host; inside that block it loads bridge.compat.qb.host unless Config.compatQBCore == false, and bridge.compat.qbx.host only if ActiveBridges exists and ActiveBridges.frameworks == 'forge'. Manifest provide aliases are static, independent of these runtime conditions. Do not infer that an ESX facade requires an ESX backend: the owner confirmed existing examples work through the ESX facade on QBCore.

## Coverage ledger / Registro de cobertura

| ID | Source | Context | Classification | Audit |
|---|---|---|---|---|
| N01 | cl_events.lua | server | public Lua function | static |
| N02 | cl_events.lua | server | public Lua function | static |
| N03 | cl_events.lua | client host | network callback | static |
| D01 | compat/loader.lua | shared execution via separate manifest lists | dispatcher, zero declarations | static |

Two named Lua functions and one event callback reviewed; no claim of three new unique catalog entries until reconciled with the 1341-signature baseline. Examples are static illustrations, not runtime-tested. Public catalog integration and deployment verification remain pending.

Duas funções Lua nomeadas e um callback revisados; não contabilizar três novas entradas únicas antes da reconciliação com a base de 1341 assinaturas. Exemplos ilustrativos revisados estaticamente, sem teste em runtime. Integração ao catálogo público e verificação da publicação pendentes.
