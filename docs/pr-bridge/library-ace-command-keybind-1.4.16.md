# Library — ACE, commands and keybinds (1.4.16)

Sources: bridge/ace/server.lua, bridge/addCommand/client.lua, bridge/addCommand/server.lua, bridge/addKeybind/client.lua.

## ACE (server)
| Method | Contract |
| --- | --- |
| parseConvarList(raw) | lowercase trimmed membership map; quoted tokens take precedence over unquoted; otherwise comma/space split |
| getIdentifiers(source) | hybrid array/set, numeric positive source only; native identifiers plus framework GetIdentifier/GetPlayer, nested PlayerData/charinfo, suffixes and prefixes |
| hasIdentifier(source,identifier) | boolean normalized membership |
| isAdminWhitelisted(source) | boolean; positive integer source, pr_bridge:admin, native identifiers first, guarded framework fallback |
| isWhitelisted(source,whitelistName) | admin/console bypass; colon-containing convar literal else pr_bridge: prefix |
| isPrincipalAceAllowed(principal,aceName) | protected native, true or 1 accepted |
| isPlayerAceAllowed(source,aceName) | admin/console bypass; player principal then numeric/text native source |
| isIdentifierAceAllowed(source,aceName) | admin/console bypass; colon identifiers tested as identifier.<id> and raw principal |
| isCommandAllowed(source,commandName) | admin bypass, strips leading slash, checks command ACE; no explicit console bypass |
| ensureAce(principal,aceName) | false invalid strings, otherwise adds allow if absent and returns true without verification |
| ensureCommandAce(principal,commandName) | delegates ensureAce with command prefix |
| hasFrameworkAccess(source,options) | admin/console bypass, permission callback literal true takes precedence, then groups/jobs |
| canAccess(source,options) | admin/console bypass, custom canAccess callback takes precedence, then whitelist/ace/command/framework OR |
| addAce(principal,aceName,allow) | no return; numeric principal becomes player.N; literal false deny, otherwise allow |
| removeAce(principal,aceName,allow) | same argument rules, no return |
| addPrincipal(child,parent) | numeric child becomes player.N, no return |
| removePrincipal(child,parent) | same, no return |
| registerPermission(value,data) | boolean; validates name, replaces registry entry |
| unregisterPermission(value) | boolean existence |
| getPermissionCatalog(options) | sorted array of value,label,description,kind,source |

Aliases hasAce, hasIdentifierAce, hasCommandAce, inWhitelist, discoverPermissions, listPermissions. Callback pr_bridge:checkPlayerAce(source,aceName) returns player ACE check. Catalog merges registry, fallback, server.cfg/permissions.cfg (or options.files), pr_bridge:ace:catalog; hidden map excludes literal true. Config reader rejects absolute paths and any '..', derives server root from resources path, parses allow ACE and group parents only, no recursive exec. Sort group, other, command then label. Registry not authorization. Important: job map membership checks key existence before minimum grade, so mapped grade restriction may be bypassed; permission callbacks not protected; mutation helpers interpolate command strings and must receive trusted inputs. Recursive framework identifier traversal has no cycle guard.

## Add Command (client/server)
Callable table and add(name,properties,cb), aliases register/addCommand. Single returns true or false,missing_name/missing_callback/invalid_properties; array names returns map name->true/error. Callback shorthand supported, false properties becomes empty table, nil properties with explicit cb invalid. Registers native unrestricted command and enforces own policy. No unregister API.
Parameter definitions name,type,help,optional; shallow cloned metadata index,rawValue,value,valid,provided,missing; parsed.values and parsed[name] hold named values. No definitions yields positional metadata and empty values. Extra args ignored with definitions except final longString (first literal occurrence in raw command, can match earlier text). Number tonumber; bool true/yes/1/on and false/no/0/off case insensitive; player/playerId me or numeric (server requires positive existing player); string conversion; unknown types raw. Server selfId substitutes me and allowNumericString=false rejects numeric strings. Optional only allows missing input, not invalid provided input.
Client callback(params,raw,params.values); canAccess(commandName,properties) literal true; protected main callback, no result forwarded. Server callback(source,params,raw,params.values,args); onError(source,error,args,raw) on parse failure. Server console bypass, strictAce opt-in checks exact command ACE if restricted, otherwise admin then custom canAccess then whitelist/ACE/restricted/framework. Restricted string/array principals get ACE grants; pr_bridge: prefix treated as whitelist. Access callbacks unprotected. Client does not enforce server permission properties.
getSuggestions() client sorted cloned array; server getSuggestions(target) filters if numeric target supplied, otherwise all. sendSuggestions() client count; server sendSuggestions(target) count, default -1 sums per player. hasSuggestion(name[,target]) boolean case-insensitive lookup. Server suggestionAccess protected literal true overrides visibility policy only. Server sends after 1s and playerJoining, no automatic removal on access revocation. Client immediate chat:addSuggestion. No native registration confirmation.

## Add Keybind (client)
Callable addKeybind(data) returns mutated data object with metatable or false,invalid_data/missing_name/missing_key. list live registry; get(name) object/nil; remove(name) boolean. Primary precedence keys/combo/defaultKey/key plus inline array; secondaryKey/secondaryKeys/secondaryCombo; defaultMapper keyboard, secondaryMapper optional. allowUnbound permits empty key. Normalizes uppercase aliases CTRL/SHIFT/ALT/ENTER/ESC/DEL/INS/PGUP/PGDN/SPACEBAR and punctuation; plus-delimited combos or arrays. Whitespace-only space trimmed before alias. Registers +/- commands and mappings per key, single primary safe name lowercased/sanitized, other names hashed. No collision prevention. onPressed(bind) when all parts pressed, onReleased(bind) when active combo part released; protected callbacks. Pause blocks presses unless allowInPauseMenu. currentKey dynamic getter; getCurrentKey() joins instructional labels or fallback keys; isControlPressed() boolean; disable(toggle) literal true resets pressed state without release callback; destroy() disables and removes registry entry without unregistering native commands/mappings or resetting pressed state. Duplicate names overwrite registry; old closures may remain. No server module.

## Examples
```lua
-- Server
local allowed = ace.canAccess(source, {ace='example.use'})
commands.add('example', {params={{name='count',type='number'}}}, function(src,params)
    print(src, params.count)
end)
-- Client
local bind = addKeybind({name='example',defaultKey='CTRL+E',onPressed=function(self)
    print(self.currentKey)
end})
```
References ace, commands and addKeybind represent loaded module tables.

## PT-BR
Quatro arquivos auditados. ACE possui 20 métodos e seis aliases adicionais; catálogo não concede permissões. Add Command valida parâmetros e diferencia autorização client/server; sugestões não são garantia de acesso. Add Keybind aceita combinações e atalhos secundários, mas destroy não remove fisicamente mappings. Limitações de grade, colisões e retornos registradas. Nenhuma alteração funcional; testes FiveM e build não validados.
