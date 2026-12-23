# Text UI — contracts (1.4.16)

Source: [bridge/textui](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/textui). Seven adapters, fourteen Lua files. Each client defines three methods and two aliases; all seven server files return empty tables.

| Adapter | GetResourceName() | Show(text) | Hide() |
| --- | --- | --- | --- |
| brutal | brutal_textui | exports['brutal_textui']:Open(text,'gray',1,'right') | exports['brutal_textui']:Close() |
| cd | cd_drawtextui | TriggerEvent('cd_drawtextui:ShowUI','show',text); true | TriggerEvent('cd_drawtextui:HideUI'); true |
| codem | codem-textui | exports['codem-textui']:OpenTextUI(text,'thema-1') | exports['codem-textui']:CloseTextUI() |
| default | default | Bridge.drawtext.show(text) | Bridge.drawtext.hide() |
| jg | jg-textui | exports['jg-textui']:DrawText(text) | exports['jg-textui']:HideText() |
| okok | okokTextUI | exports['okokTextUI']:Open(text,'lightgrey','right',false) | exports['okokTextUI']:Close() |
| ox_lib | ox_lib | exports.ox_lib:showTextUI(text) | exports.ox_lib:hideTextUI() |

## Contracts
GetResourceName returns constant string, not availability status. Show accepts one text argument, Hide no arguments. show and hide are direct aliases sharing original function identity. Default forwards all results from Bridge.drawtext; external export adapters forward all native results including multiple values, without normalization. CD returns literal true after dispatch, not confirmed rendering. All external exports use provider receiver. No per-call resource-state checks, activation guards, protected calls, input validation, ownership tracking, automatic hide or fallback in these files. Exceptions propagate. No IsOpen method, options parameter, update method or server methods. Native drawtext implementation is separate from this adapter.
Brutal fixes gray,1,right; CodeM fixes thema-1; Okok fixes lightgrey,right,false. Meaning of numeric/boolean external arguments depends on installed provider. JG and Ox Lib receive text only. Additional positioning/style options are not forwarded by these wrappers.

## Example
```lua
-- textui is the loaded adapter reference.
textui.Show('[E] Interact')
-- When interaction ends:
textui.Hide()
```
Do not assume Show returns boolean or confirms visible UI. Consumers must manage lifecycle and provider availability.

## PT-BR
Sete adapters e quatorze arquivos auditados, 21 implementações e 14 aliases. GetResourceName retorna identificador fixo, não disponibilidade. Show(text) e Hide() encaminham retornos nativos, exceto CD que retorna true após emitir evento. Brutal, CodeM e Okok utilizam parâmetros de estilo fixos; não existe argumento de personalização nesses wrappers. Default delega para Bridge.drawtext. Nenhum método server-side, controle de propriedade, validação de argumentos ou tratamento de exceções nesses arquivos. Contratos externos e testes FiveM não validados. Nenhuma alteração funcional.
