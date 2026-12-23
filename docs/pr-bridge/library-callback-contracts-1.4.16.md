# Callback library — 1.4.16
Source: [bridge/callback](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/callback). Eight files. Native public entrypoints and separate secure implementations must not be conflated.

## client.lua / server.lua / native.lua
Entry points load native factory with false/true. Factory reuses PRCore.callback if _transportInstalled. Client trigger(name,cb,...), await(name,timeout,...); server trigger(target,name,cb,...), await(target,name,timeout,...) with aliases triggerClient/awaitClient. Trigger returns request key, nonfunction cb replaced by noop. Await returns packed response values, default timeout10000ms, tonumber override. register(name,handler) no return, cancel(key) no return, getPending() live table. Server target numeric positive, no existence check. Request event is callback name, response pr_bridge:callback:response. Server checks response source equals target, request source positive; client checks source not empty string. No limits or cooldown in native. Async failures log, do not invoke response callback; await failures return nil,reason. Handler errors reply nil. No public unregister.

## transport.lua
Factory(options) returns request(event,target,callback,timeout,...), register(name,callback), unregister(name), cancel(key), getPending(). Request returns key for callback mode or unpacked promise values; key resource:event:timer:sequence. Pending removed before dispatch. Configurable acceptRequest/acceptResponse, validateTarget, send/reply, parseRequest, requestEvent/responseEvent, claim, invalidResult, rejectErrors, onError. Failure rejects promise when rejectErrors else resolves nil,reason; async invokes onError only. Register claims optionally, replaces prior local handler, pcall handler with source on server; preserves nil slots. unregister returns boolean; cancel no return. Player drop clears matching pending with Target player disconnected; resource stop clears pending and registered handlers. No protected response callback, no cancellation of remote execution.

## registry.lua
Host namespace table. set(name,valid) asserts nonempty name and same owner or absent; owner invoking/current resource; no return. valid(name) boolean owner match; exists(name) boolean; removeOwner(resource) no return. Resource stop removes owner entries. Separate registry shared by protocol adapters; native factory does not call claim.

## owned_registration.lua
Private opt-in factory(spec), explicitly not loaded by installed public adapters/bootstrap. Requires createTransport, protocol native/ox, side client/server. API Protocol,Side,State. CaptureRegister(name,handler) no return, only inside same capture coroutine, exact name, one handler. Capture(name,producer) returns handler, rejects reentrancy/yield/missing capture. Open(config,ownership) one-shot, validates side, explicit wire functions, ox claim/releaseClaim, external available; returns request/cancel/getPending facade with register forbidden. State prepared-inactive/opening/open-failed/opened; invalid factory result can leave opening. IsReady() boolean. EventName(name) returns wire name, verifies native or __ox_cb_ prefix and response noncollision. Reserve(name) returns opaque lease after availability preflight. Bind(lease,handler) true, one attempt, checks availability again, wraps active lease dispatch; failure may leave attempted record requiring release. Release(lease) true, deactivates before unregister/claim release, retries possible after errors, removes record on success. No close API. Assertions/errors rather than false for invalid leases.

## secure_client.lua
Independent callback table. trigger(name,cb,...) key; await(name,timeout,...) unpacked values; call(name,delay,cb,...) false if cooldown, otherwise await when cb nil/false or trigger; awaitOx(name,delay,...) nil,rate_limited or values. Callable callback dispatches function second arg to trigger else call; ox callable and ox.await alias. register(name,handler) no return, rejects duplicate, validates nonempty name and function; incoming request ID string <=256 and server prefix, source not empty. Handler runs protected in thread. cancel(id,reason) boolean, invokes callback nil,reason/default cancelled; getPending live table; getStats copy counters plus pending,maxPending,timeout. Response event per resource; envelope __prCallback, ok/error; legacy unwrapped responses accepted. Response callbacks protected. Timeout invokes nil,timeout; stop cancels resource_stopped. Cooldown keyed by name, delay positive numeric, no pruning. Pending limit raises error. Request IDs resource/client/timer/sequence/random; not cryptographic authentication.

## secure_server.lua
triggerClient(target,name,cb,...) key; awaitClient(target,name,timeout,...) values; awaitLegacy alias. awaitOx(name,target,...) values; callOx(name,target,cb,...) await if nil/false else key. trigger(first,second,third,...) and await(first,second,...) overload string first for Ox ordering, numeric first for native ordering; callable delegates trigger. ox callable and ox.await. register(name,handler) no return, rejects duplicate; positive source and request ID <=256 with client prefix; per-player concurrent inbound cap, too_many_requests envelope. Handler(source,...) protected thread. Target numeric positive and existence checked if GetPlayerName available. Pending global and per-player limits raise errors. Response validates exact expected source before release; forged counter. cancel(id,reason) boolean, getPending live table, getStats copy with limits/counters. Drop clears inbound and cancels pending player_dropped; stop resource_stopped. No cancellation of remote handler; no authorization of business actions or payload schemas. Error strings forwarded to peer, avoid sensitive errors. Client source check is not cryptographic authentication.

## Secure configuration
| Convar suffix pr_bridge:callback: | Default | Minimum |
| --- | --- | --- |
| timeout | 10000 ms | 1000 |
| maxPending | 1024 | 16 |
| maxInboundPerPlayer (server) | 32 | 4 |
| maxPendingPerPlayer (server) | 64 | 4 |
Per-request timeout min1ms. Stats sent,received,timedOut,cancelled,rejected,errors; server forged additionally.

## Example (native)
Server: callback.register('example:sum',function(source,a,b) return a+b end)
Client: local result,err=callback.await('example:sum',5000,2,3)
Validate all client inputs and permissions in production handlers.

## PT-BR
Oito arquivos auditados. Entradas públicas client/server carregam native; módulos secure são implementações separadas, não presumir ativação. Native preserva múltiplos retornos e valida origem server-side, mas não limita pendências nem executa callback assíncrono em falhas. Secure possui limites, estatísticas, envelopes e cancelamento com notificação. Registro por lease é privado opt-in. Nenhuma alteração funcional; testes FiveM, catálogo e build pendentes.
