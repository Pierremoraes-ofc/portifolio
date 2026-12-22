# Prison — 1.4.16

Source: [bridge/prison/server.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/prison/server.lua). One server file; no client adapter. Optional single provider xt-prison, no fallback.

## Public API

| Signature | Native mapping | Return |
|---|---|---|
| isAvailable() | GetResourceState('xt-prison') == 'started' | boolean |
| getStatus(src) | GetPrisonStatus(src) | native first and second results, or nil,error |
| jail(src,sentence) | JailPlayer(src,sentence) | native first and second results, or nil,error |
| release(src) | ReleasePlayer(src) | native first and second results, or nil,error |

Availability is checked on each invocation, exact started only; starting is unavailable. Private invoke(name,...) packs arguments and unpacks with explicit count, preserving nil positions. Calls export with resource proxy receiver inside pcall. Unavailable returns nil,'prison_unavailable'; exception returns nil,tostring(error). Successful protected call returns exactly first two native results, including false or nil; additional results discarded. No success normalization, retry, timeout, persistence confirmation or alias. Native false is not converted to an exception.

src and sentence are forwarded unchanged. Their native types, sentence units, accepted ranges and status schema are not defined by this wrapper. No explicit source validation, permission check or sentence validation. Consumers must enforce server-side authorization before mutations; native provider behavior must be independently verified.

## Example

Given installed server prison API P:
```lua
if P.isAvailable() then
    local status, reason = P.getStatus(src)
    -- Interpret status according to the native provider contract.
end
```
P is an illustrative local variable, not a new global.

## PT-BR

Integração opcional exclusivamente server-side. isAvailable verifica estado started a cada chamada. getStatus, jail e release encaminham argumentos sem transformação e preservam os dois primeiros retornos nativos. Recurso indisponível retorna nil,prison_unavailable; exceções retornam nil e mensagem convertida em string. Não há validação de permissões, duração da pena, unidade temporal ou persistência nesta camada. Os contratos internos de xt-prison e testes FiveM permanecem pendentes. Nenhum código funcional alterado.
