# Interface client host — PR Bridge 1.4.16

Source: [interface/client/host.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/interface/client/host.lua)
Blob: `b8f5d653bff91e18fe32e27ad78deec4a2bc791d`. Static review; site integration and public catalog reconciliation pending. IDs below distinguish local helpers, events, callbacks and exports; no automatic addition to the 1,341 public signatures.

## PT-BR

Carregado no cliente antes do loader de compatibilidade, somente no resource dono do ui_page. Depende de Cfx NUI, PRCore.load, Bridge.settings, Bridge.addKeybind, Bridge.debug e Locale opcional. Não depende diretamente de ESX/QBCore. Eventos locais não retornam valores ao emissor; helpers sem retorno explícito retornam nil. Callbacks NUI respondem via cb, não via retorno Lua. Eventos de contexto, menu, alerta, input e skillcheck usam o proprietário resolvido pelo payload; seleção e hover exigem tabela. O studio força Svelte e delega autorização e persistência ao servidor. O radial mantém foco próprio, separado do contador geral. Evento de seleção radial: pr_bridge:radial:select(resource, menuId, itemId, index).

| ID | Signature | Contrato |
|---|---|---|
| UI-C01 | `getUiInterface()` | string; svelte durante studio ou fallback; aceita vue/svelte sem distinção de caixa |
| UI-C02 | `applyUiInterface()` | envia ui:load com interface |
| UI-C03 | `applyGlobalConfig(config: table)` | envia theme:apply apenas para tabela |
| UI-C04 | `payloadOwner(data: any)` | resource por __resource, resource, owner ou último claim |
| UI-C05 | `setFocus(keepInput: boolean)` | incrementa contador e ativa foco e cursor |
| UI-C06 | `ensureFocus(keepInput: boolean)` | garante contador mínimo 1, ativa foco |
| UI-C07 | `clearFocus()` | decrementa até zero; libera foco somente em zero |
| UI-C08 | `resetFocus()` | zera contador e libera foco |
| UI-C09 | `event pr_bridge:ui:claim(resourceName: string)` | aceita nome não vazio |
| UI-C10 | `event pr_bridge:ui:send(action, data)` | encaminha mensagem NUI |
| UI-C11 | `event pr_bridge:ui:setFocus(keepInput)` | incrementa foco |
| UI-C12 | `event pr_bridge:ui:ensureFocus(keepInput)` | garante foco |
| UI-C13 | `event pr_bridge:ui:menuFocus(keepInput, replace)` | replace garante foco; senão incrementa; sem cursor |
| UI-C14 | `event pr_bridge:ui:setKeyboardFocus()` | incrementa foco sem cursor nem keepInput |
| UI-C15 | `event pr_bridge:ui:clearKeyboardFocus()` | decrementa; restaura cursor se contador positivo |
| UI-C16 | `event pr_bridge:ui:clearFocus()` | alias do helper |
| UI-C17 | `event pr_bridge:ui:resetFocus()` | alias do helper |
| UI-C18 | `event pr_bridge:ui:hasFocus(requestId)` | emite hasFocus:result(requestId, boolean) |
| UI-C19 | `event pr_bridge:ui:textuiDebug(enabled)` | ativa somente com true e registra estado |
| UI-C20 | `NUI debug:textui(data, cb)` | registra JSON protegido por pcall se debug ativo; cb(1) |
| UI-C21 | `NUI context:select(data, cb)` | emite resource,id,tonumber(index); cb(1) |
| UI-C22 | `NUI context:hover(data, cb)` | emite resource,id,tonumber(index),entered == true; cb(1) |
| UI-C23 | `NUI menu:selected(data, cb)` | emite menu:event(resource,'selected',data); cb(1) |
| UI-C24 | `NUI menu:side(data, cb)` | emite menu:event(resource,'side',data); cb(1) |
| UI-C25 | `NUI menu:check(data, cb)` | emite menu:event(resource,'check',data); cb(1) |
| UI-C26 | `NUI menu:confirm(data, cb)` | emite menu:event(resource,'confirm',data); cb(1) |
| UI-C27 | `NUI menu:close(data, cb)` | emite menu:event(resource,'close',data); cb(1) |
| UI-C28 | `NUI context:close(data, cb)` | emite context:close(resource); cb(1) |
| UI-C29 | `NUI context:back(data, cb)` | emite context:back(resource); cb(1) |
| UI-C30 | `NUI alert:result(data, cb)` | emite alert:result(resource,result ou cancel); cb(1) |
| UI-C31 | `NUI alert:close(data, cb)` | emite alert:close(resource); cb(1) |
| UI-C32 | `NUI input:submit(data, cb)` | emite input:submit(resource,values ou nil); cb(1) |
| UI-C33 | `NUI input:close(data, cb)` | emite input:close(resource); cb(1) |
| UI-C34 | `NUI skillcheck:result(data, cb)` | emite resource,token,result == true,reason; cb(1) |
| UI-C35 | `radialItems(resource, menuId?)` | array de itens raiz ou submenu; fallback por proprietário |
| UI-C36 | `disableRadialAttack()` | bloqueia disparo e controles de ataque |
| UI-C37 | `guardRadialInput()` | bloqueia ataque a cada frame enquanto aberto; uma thread |
| UI-C38 | `findRadialIndex(items, itemId)` | índice ou nil |
| UI-C39 | `showRadial(resource, menuId?, selectedId?)` | true se abriu; nil se bloqueado, studio ou vazio; atualiza histórico visual e state bag local |
| UI-C40 | `hideRadial()` | fecha, limpa histórico e foco; bloqueia ataque no frame |
| UI-C41 | `refreshRadial()` | atualiza menu aberto ou fecha se vazio |
| UI-C42 | `event pr_bridge:radial:add(resource, items, parentMenuId?)` | insere ou substitui por id; assert se pai inexistente |
| UI-C43 | `event pr_bridge:radial:register(resource, menu)` | registra submenu por resource:id e proprietário por id |
| UI-C44 | `event pr_bridge:radial:remove(resource, id, parentMenuId?)` | remove itens com id |
| UI-C45 | `event pr_bridge:radial:clear()` | limpa itens raiz |
| UI-C46 | `event pr_bridge:radial:hide()` | alias hideRadial |
| UI-C47 | `event pr_bridge:radial:disable(state)` | desabilita somente true; fecha se desabilitado |
| UI-C48 | `event pr_bridge:radial:toggle()` | alias toggleRadial |
| UI-C49 | `toggleRadial()` | alterna menu raiz |
| UI-C50 | `command prradial` | alias toggleRadial; unrestricted |
| UI-C51 | `event onClientResourceStop(resource)` | remove itens e menus do resource; fecha ou atualiza |
| UI-C52 | `keybind pr_bridge_radial.onPressed()` | alias toggleRadial; tecla convar pr_bridge:radial:defaultKey ou F1 |
| UI-C53 | `NUI radial:close(_, cb)` | cb(1), fecha |
| UI-C54 | `NUI radial:back(_, cb)` | cb(1), percorre histórico até abrir menu válido ou fecha |
| UI-C55 | `NUI radial:select(data, cb)` | cb(1); índice numérico; submenu navega e emite seleção; keepOpen mantém aberto; caso contrário fecha e emite após 280 ms |
| UI-C56 | `startup thread()` | aplica interface e configuração armazenada |
| UI-C57 | `export ApplyVisualConfig(record: table)` | boolean; recebe revisão ou reaplica snapshot com epoch/revision iguais; nunca usa dados rejeitados |
| UI-C58 | `requestStudio(action, data, revision, onResult)` | envia pedido com id crescente; timeout 8000 ms chama onResult com ok=false,error=timeout |
| UI-C59 | `net event pr_bridge:ui:studioResponse(id, result)` | aceita source 65535 e id pendente; chama reply; fallback invalid_response |
| UI-C60 | `openStudio(owner, parent?, active?, finish?)` | false se ocupado, owner inválido ou foco >1; true se iniciou pedido, não significa autorização; active protegido deve retornar true; finish recebe true ou mensagem de erro |
| UI-C61 | `event pr_bridge:ui:studioOpen(owner, parent)` | delega openStudio sem retorno direto |
| UI-C62 | `export OpenForgeBossAdminPanel(_, active, finish)` | false se invocador não forge-boss ou callbacks nil; senão retorno openStudio |
| UI-C63 | `NUI studio:save(data, cb)` | cb com busy se inválido/ocupado; envia config/revision e aplica resultado ok |
| UI-C64 | `NUI studio:close(_, cb)` | cb(false) se pedido pendente; senão fecha, restaura renderer e contexto pai opcional, cb(true) |
| UI-C65 | `NUI ui:ready(_, cb)` | cb(1), reaplica renderer/tema/studio, emite ui:ready e Refresh textui se disponível |

## EN-US

Loaded on the client before the compatibility loader, only in the ui_page owner resource. Depends on Cfx NUI, PRCore.load, Bridge.settings, Bridge.addKeybind, Bridge.debug and optional Locale. No direct ESX/QBCore dependency. Local events have no direct return; helpers without explicit returns yield nil. NUI callbacks reply via cb, not Lua returns. Context, menu, alert, input and skillcheck events use the resolved payload owner; selection and hover require tables. Studio forces Svelte and delegates authorization and persistence to the server. Radial focus is separate from the general counter. Radial selection event: pr_bridge:radial:select(resource, menuId, itemId, index).

| ID | Signature | Contract |
|---|---|---|
| UI-C01 | `getUiInterface()` | string; svelte during studio or fallback; accepts vue/svelte case-insensitively |
| UI-C02 | `applyUiInterface()` | sends ui:load with interface |
| UI-C03 | `applyGlobalConfig(config: table)` | sends theme:apply only for tables |
| UI-C04 | `payloadOwner(data: any)` | resource from __resource, resource, owner or last claim |
| UI-C05 | `setFocus(keepInput: boolean)` | increments count and enables focus and cursor |
| UI-C06 | `ensureFocus(keepInput: boolean)` | ensures count at least 1, enables focus |
| UI-C07 | `clearFocus()` | decrements to zero; releases focus only at zero |
| UI-C08 | `resetFocus()` | zeros count and releases focus |
| UI-C09 | `event pr_bridge:ui:claim(resourceName: string)` | accepts nonempty name |
| UI-C10 | `event pr_bridge:ui:send(action, data)` | forwards NUI message |
| UI-C11 | `event pr_bridge:ui:setFocus(keepInput)` | increments focus |
| UI-C12 | `event pr_bridge:ui:ensureFocus(keepInput)` | ensures focus |
| UI-C13 | `event pr_bridge:ui:menuFocus(keepInput, replace)` | replace ensures focus; otherwise increments; no cursor |
| UI-C14 | `event pr_bridge:ui:setKeyboardFocus()` | increments focus without cursor or keepInput |
| UI-C15 | `event pr_bridge:ui:clearKeyboardFocus()` | decrements; restores cursor if count positive |
| UI-C16 | `event pr_bridge:ui:clearFocus()` | helper alias |
| UI-C17 | `event pr_bridge:ui:resetFocus()` | helper alias |
| UI-C18 | `event pr_bridge:ui:hasFocus(requestId)` | emits hasFocus:result(requestId, boolean) |
| UI-C19 | `event pr_bridge:ui:textuiDebug(enabled)` | enables only on true and logs state |
| UI-C20 | `NUI debug:textui(data, cb)` | logs JSON protected by pcall if debug enabled; cb(1) |
| UI-C21 | `NUI context:select(data, cb)` | emits resource,id,tonumber(index); cb(1) |
| UI-C22 | `NUI context:hover(data, cb)` | emits resource,id,tonumber(index),entered == true; cb(1) |
| UI-C23 | `NUI menu:selected(data, cb)` | emits menu:event(resource,'selected',data); cb(1) |
| UI-C24 | `NUI menu:side(data, cb)` | emits menu:event(resource,'side',data); cb(1) |
| UI-C25 | `NUI menu:check(data, cb)` | emits menu:event(resource,'check',data); cb(1) |
| UI-C26 | `NUI menu:confirm(data, cb)` | emits menu:event(resource,'confirm',data); cb(1) |
| UI-C27 | `NUI menu:close(data, cb)` | emits menu:event(resource,'close',data); cb(1) |
| UI-C28 | `NUI context:close(data, cb)` | emits context:close(resource); cb(1) |
| UI-C29 | `NUI context:back(data, cb)` | emits context:back(resource); cb(1) |
| UI-C30 | `NUI alert:result(data, cb)` | emits alert:result(resource,result or cancel); cb(1) |
| UI-C31 | `NUI alert:close(data, cb)` | emits alert:close(resource); cb(1) |
| UI-C32 | `NUI input:submit(data, cb)` | emits input:submit(resource,values or nil); cb(1) |
| UI-C33 | `NUI input:close(data, cb)` | emits input:close(resource); cb(1) |
| UI-C34 | `NUI skillcheck:result(data, cb)` | emits resource,token,result == true,reason; cb(1) |
| UI-C35 | `radialItems(resource, menuId?)` | root or submenu item array; owner fallback |
| UI-C36 | `disableRadialAttack()` | blocks firing and attack controls |
| UI-C37 | `guardRadialInput()` | blocks attack every frame while open; one thread |
| UI-C38 | `findRadialIndex(items, itemId)` | index or nil |
| UI-C39 | `showRadial(resource, menuId?, selectedId?)` | true if opened; nil if disabled, studio or empty; updates visual history and local state bag |
| UI-C40 | `hideRadial()` | closes, clears history and focus; blocks attack on frame |
| UI-C41 | `refreshRadial()` | refreshes open menu or closes if empty |
| UI-C42 | `event pr_bridge:radial:add(resource, items, parentMenuId?)` | inserts or replaces by id; asserts if parent missing |
| UI-C43 | `event pr_bridge:radial:register(resource, menu)` | registers submenu by resource:id and owner by id |
| UI-C44 | `event pr_bridge:radial:remove(resource, id, parentMenuId?)` | removes matching items |
| UI-C45 | `event pr_bridge:radial:clear()` | clears root items |
| UI-C46 | `event pr_bridge:radial:hide()` | hideRadial alias |
| UI-C47 | `event pr_bridge:radial:disable(state)` | disables only on true; closes if disabled |
| UI-C48 | `event pr_bridge:radial:toggle()` | toggleRadial alias |
| UI-C49 | `toggleRadial()` | toggles root menu |
| UI-C50 | `command prradial` | toggleRadial alias; unrestricted |
| UI-C51 | `event onClientResourceStop(resource)` | removes resource items and menus; closes or refreshes |
| UI-C52 | `keybind pr_bridge_radial.onPressed()` | toggleRadial alias; key from convar pr_bridge:radial:defaultKey or F1 |
| UI-C53 | `NUI radial:close(_, cb)` | cb(1), closes |
| UI-C54 | `NUI radial:back(_, cb)` | cb(1), walks history until valid menu opens or closes |
| UI-C55 | `NUI radial:select(data, cb)` | cb(1); numeric index; submenu navigates and emits selection; keepOpen stays open; otherwise closes and emits after 280 ms |
| UI-C56 | `startup thread()` | applies renderer and stored configuration |
| UI-C57 | `export ApplyVisualConfig(record: table)` | boolean; receives revision or reapplies snapshot with matching epoch/revision; never uses rejected data |
| UI-C58 | `requestStudio(action, data, revision, onResult)` | sends request with increasing id; 8000 ms timeout calls onResult with ok=false,error=timeout |
| UI-C59 | `net event pr_bridge:ui:studioResponse(id, result)` | accepts source 65535 and pending id; calls reply; invalid_response fallback |
| UI-C60 | `openStudio(owner, parent?, active?, finish?)` | false if busy, invalid owner or focus >1; true if request started, not authorization; protected active must return true; finish receives true or error message |
| UI-C61 | `event pr_bridge:ui:studioOpen(owner, parent)` | delegates openStudio without direct return |
| UI-C62 | `export OpenForgeBossAdminPanel(_, active, finish)` | false unless caller forge-boss and callbacks nonnil; otherwise openStudio result |
| UI-C63 | `NUI studio:save(data, cb)` | cb with busy if invalid/busy; sends config/revision and applies successful result |
| UI-C64 | `NUI studio:close(_, cb)` | cb(false) if pending request; otherwise closes, restores renderer and optional parent context, cb(true) |
| UI-C65 | `NUI ui:ready(_, cb)` | cb(1), reapplies renderer/theme/studio, emits ui:ready and Refresh textui if available |

## Lua — client / cliente

Example reviewed statically, not runtime-tested / Exemplo revisado estaticamente, não executado no FiveM.

```lua
local requestId = 'example-focus'
AddEventHandler('pr_bridge:ui:hasFocus:result', function(id, focused)
    if id == requestId then print(focused) end
end)
TriggerEvent('pr_bridge:ui:hasFocus', requestId)
```
