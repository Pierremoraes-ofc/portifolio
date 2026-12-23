# Logging — contracts (1.4.16)

Source: [bridge/logging](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/logging). Six files, three external providers. Installed console/server/provider code retains upstream LGPL-3.0-or-higher attribution to Linden/ox_lib.

## console.lua
Factory(api) sets and returns api.print. error,warn,info,verbose,debug(...) return no values; levels 1–5 respectively. Prints when level <= configured threshold. Precedence: pr_bridge:printlevel:<resource>, pr_bridge:printlevel, ox:printlevel:<resource>, ox:printlevel, info. Invalid selected value falls back to info. Prefix resource and colored level, tab-separated arguments; tables JSON encoded sorted/indented, function exception handler tostring; other values tostring. Nil holes in variadic array may affect length. Optional AddConvarChangeListener('*printlevel*',...) refreshes threshold; no owned removal in this file. Without listener emits verbose diagnostic if enabled.

## server.lua
Factory(api) reads ox:logger default datadog; known datadog/fivemanage/loki only. Unknown provider, missing factory or nil provider returns no-op function without assigning api.logger. Hostname from ox:logger:hostname then sv_projectName then fxserver, strips numeric/hex/letter color codes. playerDropped clears cached player tags. formatTags(source,tags) enriches only numeric positive source with username and identifiers excluding any containing substring ip; caches comma-separated string until drop. No general sensitive-data redaction; identifiers are transmitted to configured service.
logger(source,event,message,...) returns no values; first log allocates buffer and schedules 500ms flush; provider.append mutates buffer. Flush encodes, clears buffer, POSTs with provider headers; exact expected HTTP status accepted, otherwise parseError then warn unless nil. No retry, timeout, queue cap, shutdown flush or delivery acknowledgement. Encoding/append/parsing errors not protected. Provider selection fixed at factory initialization. Provider factory loaded from installed PR path, not external library.

## providers/datadog.lua
Factory(ctx) nil if datadog:key empty after stripping quotes. datadog:site default datadoghq.com. Endpoint https://http-intake.logs.<site>/api/v2/logs; Content-Type application/json, DD-API-KEY; success 202. append(buffer,source,event,message,...) adds hostname,service=event,message,resource,ddsource=tostring(source),ddtags from joined variadic tags and formatTags. First variadic value must be truthy to join. encode=json.encode. parseError(status,response) nil for nonstring; decodes response substring starting at 10 or uses raw response, returns errors[1] for table (missing errors may throw), otherwise string. No explicit retry.

## providers/fivemanage.lua
Factory nil if fivemanage:key empty; optional fivemanage:dataset. POST https://api.fivemanage.com/api/logs/batch; Authorization raw key, Content-Type application/json, User-Agent ox_lib, optional X-Fivemanage-Dataset; success 200. append creates metadata hostname,service,source, merges parsed player tags then variadic tables and colon-delimited strings (can overwrite existing metadata); ignores other types. Entry level info,message,resource,metadata. encode=json.encode. parseError nil for nonstring, otherwise decoded JSON or raw string.

## providers/loki.lua
Factory reads loki:user,password (fallback loki:key),endpoint,tenant. Adds Basic base64(user:password) only when user nonempty; optional X-Scope-OrgID. Prepends https:// unless endpoint starts http:// or https://; appends /loki/api/v1/push. No empty endpoint rejection, no trailing slash normalization; success 204. append groups buffer by event; stream labels server,resource,event; values array of [timestamp,JSON string]. Timestamp uses epoch seconds plus nine zeros, not true nanosecond precision. Message and parsed player tags merged with variadic tables or comma-separated key:value strings; invalid string tag calls lib.print.warn (requires lib). encode converts map to {streams=array}; order unspecified. parseError returns formatted status only, ignores body despite extra format argument. Base64 is encoding, not encryption; use HTTPS.

## forge_delivery.lua
Factory requires logger,httpRequest,isCurrent. LibraryLogger(...) and HttpRequest(url,callback,...) require open and protected current literal true, otherwise nil,log_delivery_closed. Preserve all returns/rethrow exceptions, count entered calls. HTTP pending increments before dispatch, decrements on first reply; duplicate replies while live can invoke callback again. Replies after close suppressed. Dispatch exception before reply increments unknownHTTP and rethrows; no reset path. Open() prepared and truthy current -> true else false (owner exception propagates); Close() sets closed,true. Progress() phase,pendingCalls,pendingHTTP,unknownHTTP,complete (closed and all counters zero),SharedBatchOwned=false. No cancellation of accepted HTTP or shared batch timers.

## Configuration example
```cfg
set pr_bridge:printlevel info
set ox:logger fivemanage
set fivemanage:key "REPLACE_WITH_SERVER_SECRET"
# optional: set fivemanage:dataset "dataset"
```
Keep credentials server-side; do not use replicated convars. Review player identifier disclosure, retention and access controls before enabling external logging.

## PT-BR
Seis arquivos auditados. Console possui cinco níveis e precedência de convars PR sobre Ox. Logger agrupa eventos em 500 ms, seleciona provider na inicialização e não confirma entrega nem repete requisições. Datadog aceita HTTP 202, FiveManage 200, Loki 204. Forge Delivery rastreia chamadas e HTTP pendentes, mas não cancela operações aceitas. Identificadores de jogadores podem ser enviados a terceiros; exclusão de substring ip não equivale a anonimização. Contratos externos e execução FiveM não testados. Nenhuma alteração funcional.
