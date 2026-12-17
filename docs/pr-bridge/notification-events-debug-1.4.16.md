# PR Bridge 1.4.16 — Notification events / Eventos de notificação; Debug

## Coverage ledger / Registro de cobertura

Sources / Fontes: [bridge/notifications/cl_events.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/notifications/cl_events.lua) blob `cd6c8fd10dae37a5a180cac08ef818f9486efb3a`; [bridge/debug.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/debug.lua) blob `744c5c445eab597608953d6d03eac25ce3ffebe5`. Both shared scripts in manifest 1.4.16 (blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`). Stable ID = source path + :: + first column. No direct Cfx exports in either file. / Ambos são scripts compartilhados no manifesto. ID estável = caminho da fonte + :: + primeira coluna. Nenhum export Cfx direto nestes arquivos.

### bridge/notifications/cl_events.lua

| Signature / assinatura | Context / contexto | Return / retorno | PT-BR | EN-US |
|---|---|---|---|---|
| Bridge.notify.NotifyPlayer(source:number,data:NotificationData) | server | none | Ignora source não numérico ou <= 0; encaminha data sem transformação ao jogador. | Ignores nonnumeric or nonpositive source; forwards data unchanged to player. |
| Bridge.notify.NotifyAll(data:NotificationData) | server | none | Envia data a todos os clientes (-1), sem validação local. | Sends data to all clients (-1), without local validation. |
| event:bridge:notify(data:NotificationData) | client host | none | Prioriza pr_lib.Notify; usa Bridge.Notify como fallback; sem ambos, não faz nada. | Prefers pr_lib.Notify; falls back to Bridge.Notify; does nothing if neither exists. |

PT-BR: Inicializa Bridge e Bridge.notify preservando tabelas existentes. IsDuplicityVersion separa servidor e cliente. Apenas o resource com nome exato pr_bridge registra o evento cliente; imports de consumidores não duplicam o handler. Não há confirmação de entrega, validação de schema de NotificationData ou verificação de jogador conectado neste módulo. Não há aliases declarados. O contrato de payload depende do consumidor Notify, não do transporte. Independente de framework diretamente, mas a apresentação depende da implementação selecionada.

EN-US: Initializes Bridge and Bridge.notify while preserving existing tables. IsDuplicityVersion separates server and client. Only the resource named exactly pr_bridge registers the client event; consumer imports do not duplicate the handler. There is no delivery acknowledgement, NotificationData schema validation or connected-player check in this module. No aliases declared. Payload contract depends on the Notify consumer, not the transport. No direct framework dependency, but presentation depends on the selected implementation.

```lua
-- Server / Servidor: in a context with Bridge initialized
local function sendExistingNotification(playerId, notificationData)
    Bridge.notify.NotifyPlayer(playerId, notificationData)
end
local function broadcastExistingNotification(notificationData)
    Bridge.notify.NotifyAll(notificationData)
end
```

### bridge/debug.lua

All entries shared / Todas as entradas compartilhadas (client/server). Varargs are passed to print unchanged / Argumentos variádicos são encaminhados ao print sem transformação.

| Signature / assinatura | Return / retorno | PT-BR | EN-US |
|---|---|---|---|
| isEnabled() | boolean or nil | Privada; retorna Config and Config.Debug == true. | Private; returns Config and Config.Debug == true. |
| normalizeLevel(level:any) | string | Privada; normaliza aliases e níveis sem distinção de caixa; desconhecido ou não string vira DEBUG. | Private; resolves aliases and levels case-insensitively; unknown or nonstring becomes DEBUG. |
| emit(level:any, ...:any) | none | Privada; imprime prefixo colorido e argumentos apenas se debug habilitado. | Private; prints colored prefix and arguments only when debug enabled. |
| PRDebug.isEnabled() | boolean or nil | Consulta estado efetivo. | Reads effective state. |
| PRDebug.setEnabled(state:any) | boolean or nil | Se Config existir, define Debug somente como true quando state é literalmente true; retorna estado efetivo. | If Config exists, sets Debug true only when state is literally true; returns effective state. |
| PRDebug.log(...:any) | none | Emite DEBUG. | Emits DEBUG. |
| PRDebug.info(...:any) | none | Emite INFO. | Emits INFO. |
| PRDebug.success(...:any) | none | Emite SUCCESS. | Emits SUCCESS. |
| PRDebug.warn(...:any) | none | Emite WARNING. | Emits WARNING. |
| PRDebug.warning(...:any) | none | Alias direto de warn. | Direct alias of warn. |
| PRDebug.error(...:any) | none | Emite ERROR; não lança exceção. | Emits ERROR; does not throw. |
| PRDebug.__call(self:table,...:any) | none | Metamétodo; PRDebug(...) emite DEBUG. | Metamethod; PRDebug(...) emits DEBUG. |
| Debug(level:any,...:any) | none | Nível reconhecido seleciona severidade; caso contrário inclui level na mensagem DEBUG. | Recognized level selects severity; otherwise includes level in DEBUG message. |

PT-BR: Reutiliza PRDebug existente ou cria tabela, instala metatable e retorna a tabela ao final do chunk. Config.Debug deve ser literalmente true; sem Config, consulta pode retornar nil. Alteração de estado é local ao ambiente Lua, sem persistência ou sincronização implementada. Prefixo [PR DEBUG LEVEL]: com reset ^0; cores DEBUG ^5, INFO ^3, SUCCESS ^2, WARNING ^4, ERROR ^1. Aliases de nível: debug/log, info, success, warn/warning, error. Não confundir PRDebug.error com error nativo. Não depende de ESX/QBCore.

EN-US: Reuses existing PRDebug or creates a table, installs metatable and returns the table at chunk end. Config.Debug must be literally true; without Config the query may return nil. State changes are local to the Lua environment, with no persistence or synchronization implemented. Prefix [PR DEBUG LEVEL]: with ^0 reset; colors DEBUG ^5, INFO ^3, SUCCESS ^2, WARNING ^4, ERROR ^1. Level aliases: debug/log, info, success, warn/warning, error. Do not confuse PRDebug.error with native error. No ESX/QBCore dependency.

```lua
-- Shared context after initialization / Contexto compartilhado após inicialização
if PRDebug.isEnabled() then
    PRDebug.info('Bridge ready')
    PRDebug.warning('Example warning')
    Debug('success', 'Example completed')
    PRDebug('Diagnostic message')
end
```

## Status / Estado

16 ledger entries (3 notification, 13 debug including alias and metamethod). Internal helpers and handlers are not automatically public catalog entries. Public catalog reconciliation, site integration and runtime execution remain pending. Examples are illustrative, statically reviewed; existing tested examples are unchanged.

16 entradas de cobertura (3 notificação, 13 debug incluindo alias e metamétodo). Helpers internos e handlers não são automaticamente entradas do catálogo público. Reconciliação do catálogo, integração ao site e execução runtime pendentes. Exemplos ilustrativos revisados estaticamente; exemplos testados existentes preservados.
