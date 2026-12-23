# Menus — adapter contracts (1.4.16)

Source: [bridge/menus](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/menus). Two adapters, four Lua files, nine distinct client methods per adapter. No direct server menu methods.

## Default client
RegisterContext(context): if table with truthy id, stores original reference by id; otherwise iterates array and stores entries with truthy id. Always returns false even after successful storage. No deep copy, validation of array entry types or unregister method.
ShowContext(id): looks up stored context, calls notifyUnavailable(context.title or "Menu"), returns false. No actual UI.
HideContext(): false.
GetOpenContextMenu(): nil.
RegisterMenu(): false, does not store data or callback.
ShowMenu(): notifies with title Menu, false.
HideMenu(): false.
InputDialog(): notifies with title Input, nil.
AlertDialog(): notifies with title Alert, nil.
notifyUnavailable(title) calls Bridge.notify.Notify if present, with title or Menu, Portuguese description "Nenhum sistema de menu foi detectado.", type error. No protected call; notification exceptions propagate. No fallback rendering, no callbacks invoked. Default server returns empty table.

## Ox Lib client
Returns nil at module load unless ActiveBridges["menus"] == "ox_lib". On activation logs Debug SUCCESS with localized Debug.MenuDetected. Direct export mapping (all native results forwarded, including multiple returns):
| Method | Export |
| --- | --- |
| RegisterContext(context) | registerContext(context) |
| ShowContext(id) | showContext(id) |
| HideContext(onExit) | hideContext(onExit) |
| GetOpenContextMenu() | getOpenContextMenu() |
| RegisterMenu(data, cb) | registerMenu(data, cb) |
| ShowMenu(id, startIndex) | showMenu(id, startIndex) |
| HideMenu(onExit) | hideMenu(onExit) |
| InputDialog(heading, rows, options) | inputDialog(heading, rows, options) |
| AlertDialog(data, timeout) | alertDialog(data, timeout) |

All exports called with ox_lib receiver. No per-call resource state checks, pcall, input validation, timeout implementation or return normalization. cb passed unchanged; timeout passed unchanged, semantics depend on installed provider. Native return types not established by this adapter. Server uses same activation guard and success log, returns empty table when selected, otherwise nil.

## Scope and examples
These are adapter methods, not the separate native PR interface library. GetOpenMenu, closeInputDialog and closeAlertDialog are not defined in these four files. Example using a loaded adapter reference:
```lua
menus.RegisterContext({ id = 'example', title = 'Example', options = {
    { title = 'Continue', onSelect = function() print('Selected') end }
} })
menus.ShowContext('example')
local result = menus.InputDialog('Example', {{type='input', label='Name'}})
```
Do not assume registration returns true: Default returns false and external returns are provider-defined. Example schema requires compatible installed provider.

## PT-BR
Dois adapters, quatro arquivos e nove funções por adapter. Default armazena referências de contextos mas retorna false e não renderiza interface; avisa indisponibilidade em ShowContext, ShowMenu, InputDialog e AlertDialog. Ox Lib encaminha parâmetros, callbacks e retornos sem normalização. Ambos não possuem métodos server-side. Contratos do provider externo e execução FiveM não testados. Nenhuma alteração funcional.
