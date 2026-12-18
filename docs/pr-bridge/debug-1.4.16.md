# PR Bridge 1.4.16 — Debug / Diagnóstico

Source / Fonte: [bridge/debug.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/debug.lua), blob `744c5c445eab597608953d6d03eac25ce3ffebe5`. Manifest / Manifesto: `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## PT-BR

Script compartilhado client/server, carregado depois de config e antes de init. Reutiliza a tabela PRDebug existente ou cria uma nova, redefine seus métodos e metatable, atribui PRDebug global e retorna a tabela. Depende de Config.Debug e print, sem dependência direta de frameworks, eventos ou exports registrados neste módulo. Métodos usam ponto, não dois pontos. Alteração de estado é local ao ambiente Lua; não há persistência nem sincronização implementada aqui.

| ID | Contrato | Parâmetros | Retorno / comportamento |
|---|---|---|---|
| DBG01 | `isEnabled()` | — | Retorna nil se Config for nil, false se Config for false ou Debug não for true; caso contrário true. |
| DBG02 | `normalizeLevel(level)` | level: any | String canônica; aceita aliases sem distinção de caixa; inválidos viram DEBUG. |
| DBG03 | `emit(level, ...)` | level: any; ...: any | Sem retorno; imprime prefixo colorido e argumentos apenas se habilitado. |
| DBG04 | `PRDebug.isEnabled()` | — | Delega DBG01. |
| DBG05 | `PRDebug.setEnabled(state)` | state: any | Se Config existir, grava state == true; retorna DBG01. |
| DBG06 | `PRDebug.log(...)` | ...: any | Sem retorno; emite DEBUG. |
| DBG07 | `PRDebug.info(...)` | ...: any | Sem retorno; emite INFO. |
| DBG08 | `PRDebug.success(...)` | ...: any | Sem retorno; emite SUCCESS. |
| DBG09 | `PRDebug.warn(...) / PRDebug.warning(...)` | ...: any | Sem retorno; emite WARNING; warning é alias da mesma função. |
| DBG10 | `PRDebug.error(...)` | ...: any | Sem retorno; emite ERROR; não lança exceção por si só. |
| DBG11 | `PRDebug(...) / __call(_, ...)` | ...: any | Sem retorno; emite DEBUG; ignora receptor implícito. |
| DBG12 | `Debug(level, ...)` | level: any; ...: any | Sem retorno; nível reconhecido é consumido, senão primeiro argumento é preservado como mensagem DEBUG. |

Níveis e cores FiveM: DEBUG ^5, INFO ^3, SUCCESS ^2, WARNING ^4, ERROR ^1. Prefixo: `[PR DEBUG LEVEL]:`, seguido de ^0 para reset de cor. Aliases: debug/log, info, success, warn/warning, error. A função global Debug distingue nível reconhecido de mensagem comum; PRDebug.log sempre trata argumentos como mensagem. Não há formatação dos argumentos via string.format, filtragem por severidade ou armazenamento de logs.

Exemplo ilustrativo, no ambiente em que PRDebug e Config já estão carregados:

```lua
local previous = PRDebug.isEnabled()
PRDebug.setEnabled(true)
PRDebug.info("Provider inicializado", "ESX")
Debug("warn", "Verifique a configuração")
PRDebug.setEnabled(previous)
```

## EN-US

Shared client/server script loaded after config and before init. Reuses the existing PRDebug table or creates one, redefines its methods and metatable, assigns global PRDebug and returns the table. Depends on Config.Debug and print, with no direct framework dependency, events or exports registered in this module. Methods use dot syntax, not colon syntax. State changes are local to the Lua environment; no persistence or synchronization is implemented here.

| ID | Contract | Parameters | Return / behavior |
|---|---|---|---|
| DBG01 | `isEnabled()` | — | Returns nil if Config is nil, false if Config is false or Debug is not true; otherwise true. |
| DBG02 | `normalizeLevel(level)` | level: any | Canonical string; case-insensitive aliases; invalid values become DEBUG. |
| DBG03 | `emit(level, ...)` | level: any; ...: any | No return; prints colored prefix and arguments only when enabled. |
| DBG04 | `PRDebug.isEnabled()` | — | Delegates to DBG01. |
| DBG05 | `PRDebug.setEnabled(state)` | state: any | If Config exists, writes state == true; returns DBG01. |
| DBG06 | `PRDebug.log(...)` | ...: any | No return; emits DEBUG. |
| DBG07 | `PRDebug.info(...)` | ...: any | No return; emits INFO. |
| DBG08 | `PRDebug.success(...)` | ...: any | No return; emits SUCCESS. |
| DBG09 | `PRDebug.warn(...) / PRDebug.warning(...)` | ...: any | No return; emits WARNING; warning aliases the same function. |
| DBG10 | `PRDebug.error(...)` | ...: any | No return; emits ERROR; does not itself raise an exception. |
| DBG11 | `PRDebug(...) / __call(_, ...)` | ...: any | No return; emits DEBUG; ignores implicit receiver. |
| DBG12 | `Debug(level, ...)` | level: any; ...: any | No return; recognized level is consumed, otherwise first argument is preserved as DEBUG message. |

FiveM levels and colors: DEBUG ^5, INFO ^3, SUCCESS ^2, WARNING ^4, ERROR ^1. Prefix: `[PR DEBUG LEVEL]:`, followed by ^0 to reset color. Aliases: debug/log, info, success, warn/warning, error. Global Debug distinguishes recognized levels from ordinary messages; PRDebug.log always treats arguments as messages. No string.format interpolation of arguments, severity filtering or log storage.

Illustrative example, in an environment where PRDebug and Config are already loaded:

```lua
local previous = PRDebug.isEnabled()
PRDebug.setEnabled(true)
PRDebug.info("Provider initialized", "ESX")
Debug("warn", "Check configuration")
PRDebug.setEnabled(previous)
```

## Coverage / Cobertura

Full static review / Revisão estática integral: DBG01–DBG12 (three private helpers, seven distinct table methods, one callable metamethod and one global function). warning is an alias, not a separate implementation. No new public catalog count asserted; reconcile with 1,341 entries. Examples not executed in FiveM; site integration pending. / Exemplos não executados no FiveM; integração ao site pendente. No functional changes / Sem alterações funcionais.
