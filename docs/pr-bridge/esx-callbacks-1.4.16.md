# PR Bridge 1.4.16 — ESX callbacks

Source / Fonte: [bridge/compat/esx/callbacks.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/compat/esx/callbacks.lua), blob `2cb8c297e55843c917382fe4333cd2f49a0cd4ea`.

## PT-BR

A fachada adapta callbacks ESX ao motor RPC nativo. O módulo recebe E (fachada), C (contexto e utilitários) e state (estado e motor); instala quatro métodos por contexto, sem retorno explícito. Não exige que o framework subjacente seja ESX: a compatibilidade via fachada em QBCore foi confirmada pelo mantenedor.

| Assinatura | Contexto | Parâmetros e retorno |
|---|---|---|
| ESX.RegisterServerCallback(name, handler) | Server | name: string; handler(source, reply, ...): função; sem retorno explícito. |
| ESX.DoesServerCallbackExist(name) | Server | name: chave do registro; booleano de existência local. |
| ESX.TriggerClientCallback(id, name, cb, ...) | Server | id: jogador alvo; name: nome RPC; cb: função de resposta; argumentos variádicos; retorna o resultado de engine.request. |
| ESX.AwaitClientCallback(id, name, ...) | Server | id: jogador alvo; name: nome RPC; argumentos variádicos; retorna os valores de engine.request em modo await. |
| ESX.RegisterClientCallback(name, handler) | Client | name: string; handler(reply, ...): função; sem retorno explícito. |
| ESX.DoesClientCallbackExist(name) | Client | name: chave do registro; booleano de existência local. |
| ESX.TriggerServerCallback(name, cb, ...) | Client | name: nome RPC; cb: função de resposta; argumentos variádicos; retorna o resultado de engine.request, com alvo nil. |
| ESX.AwaitServerCallback(name, ...) | Client | name: nome RPC; argumentos variádicos; retorna os valores de engine.request em modo await, com alvo nil. |

Registro aceita nomes de até 128 bytes, rejeita o prefixo reservado __pr_esx: e impede substituição por outro proprietário. O mesmo proprietário pode registrar novamente. O handler deve ser callable. A resposta é aceita uma única vez; table.pack/unpack preservam argumentos nil. O wrapper rejeita a promessa após 10 segundos sem resposta; o pedido também passa 10000 ms ao motor. Se o registro desaparecer, o dispatcher retorna nil, 'callback_unregistered'. A existência consultada é local, não uma sondagem remota. Não há exports diretos ou aliases adicionais declarados neste arquivo: os métodos são instalados por C.define. O formato de erro/retorno do motor RPC requer auditoria separada; não se presume um booleano de sucesso.

Exemplo Lua (ilustrativo, revisão estática; ESX já inicializado):

```lua
-- server
ESX.RegisterServerCallback('example:echo', function(source, reply, value)
    reply(value)
end)
-- client
ESX.TriggerServerCallback('example:echo', function(value)
    print(value)
end, 'hello')
local value = ESX.AwaitServerCallback('example:echo', 'hello')
```

```lua
-- client
ESX.RegisterClientCallback('example:clientEcho', function(reply, value)
    reply(value)
end)
-- server (playerId must identify a connected player)
ESX.TriggerClientCallback(playerId, 'example:clientEcho', function(value)
    print(value)
end, 'hello')
local value = ESX.AwaitClientCallback(playerId, 'example:clientEcho', 'hello')
```

## EN-US

The facade adapts ESX callbacks to the native RPC engine. The module receives E (facade), C (context and utilities), and state (state and engine); it installs four methods per context without an explicit return. It does not require ESX as the underlying framework: the maintainer confirmed facade compatibility on QBCore.

| Signature | Context | Parameters and return |
|---|---|---|
| ESX.RegisterServerCallback(name, handler) | Server | name: string; handler(source, reply, ...): callable; no explicit return. |
| ESX.DoesServerCallbackExist(name) | Server | name: registry key; local existence boolean. |
| ESX.TriggerClientCallback(id, name, cb, ...) | Server | id: target player; name: RPC name; cb: reply callable; variadic arguments; returns engine.request result. |
| ESX.AwaitClientCallback(id, name, ...) | Server | id: target player; name: RPC name; variadic arguments; returns engine.request values in await mode. |
| ESX.RegisterClientCallback(name, handler) | Client | name: string; handler(reply, ...): callable; no explicit return. |
| ESX.DoesClientCallbackExist(name) | Client | name: registry key; local existence boolean. |
| ESX.TriggerServerCallback(name, cb, ...) | Client | name: RPC name; cb: reply callable; variadic arguments; returns engine.request result with nil target. |
| ESX.AwaitServerCallback(name, ...) | Client | name: RPC name; variadic arguments; returns engine.request values in await mode with nil target. |

Registration accepts names up to 128 bytes, rejects the reserved __pr_esx: prefix and prevents replacement by a different owner. The same owner may register again. The handler must be callable. Only the first reply is accepted; table.pack/unpack preserve nil arguments. The wrapper rejects its promise after 10 seconds without a reply; requests also pass 10000 ms to the engine. If registration disappears, the dispatcher returns nil, 'callback_unregistered'. Existence checks are local, not remote probes. No direct exports or additional aliases are declared here: methods are installed through C.define. RPC engine error/return conventions require separate auditing; no success boolean is assumed.

Lua examples above apply unchanged to both languages (illustrative, statically reviewed, ESX already initialized).

## Coverage / Cobertura

- Source module: bridge/compat/esx/callbacks.lua
- Source blob: 2cb8c297e55843c917382fe4333cd2f49a0cd4ea
- Public facade signatures: all eight rows above, documented PT-BR and EN-US.
- Internal helpers: wrap(handler), reply(...), define(name, fn), register(name, handler), trigger(name, target, cb, ...) described by the registration, reply and dispatch contracts above.
- Status: source-reviewed; runtime examples not executed; website integration and global catalog reconciliation pending. Do not increment the global 1341 count until matched against existing entries.
