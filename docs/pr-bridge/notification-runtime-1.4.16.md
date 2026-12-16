# PR Bridge 1.4.16 — Notification runtime / Runtime de notificações

Static source review / Revisão estática. Examples below are source-derived, not runtime-tested. / Exemplos derivados do código, sem teste em execução.

## Coverage / Cobertura

| Source | Blob SHA | Named signatures |
|---|---|---:|
| bridge/notifications/cl_events.lua | cd6c8fd10dae37a5a180cac08ef818f9486efb3a | 2 |
| bridge/notifications/bubble_server.lua | ac09a62a595cd8748dc3faf2b586226fa796201f | 2 |
| bridge/notifications/bubble_client.lua | c2b8900dbf5905087b3827564c01daee40ec149c | 8 |

These are 12 named declarations, not 12 verified new entries in the global 1,341 catalog. Anonymous handlers are tracked separately. / São 12 declarações nomeadas, não 12 novas entradas verificadas no catálogo global de 1.341. Handlers anônimos são registrados separadamente.

## Server notification facade / Fachada de notificações server

| Signature | PT-BR | EN-US |
|---|---|---|
| Bridge.notify.NotifyPlayer(source, data) | ID numérico positivo e payload NotificationData; IDs inválidos são ignorados. Envia bridge:notify ao jogador. Sem retorno explícito. | Positive numeric player ID and NotificationData payload; invalid IDs are ignored. Sends bridge:notify to that player. No explicit return. |
| Bridge.notify.NotifyAll(data) | Envia o payload a todos os clientes (-1). Sem retorno explícito. | Sends the payload to all clients (-1). No explicit return. |

```lua
-- Server / Servidor; Bridge must be available in the current environment.
Bridge.notify.NotifyPlayer(1, {description = "Ready", type = "success"})
Bridge.notify.NotifyAll({description = "Welcome"})
```

Only the pr_bridge client host registers bridge:notify; it prefers pr_lib.Notify(data), falling back to Bridge.Notify(data). Consumer imports do not register duplicate receivers. / Apenas o host cliente pr_bridge registra bridge:notify; prioriza pr_lib.Notify(data), com fallback para Bridge.Notify(data). Imports consumidores não registram receptores duplicados.

## Private helpers / Helpers privados

| Context | Signature | PT-BR | EN-US |
|---|---|---|---|
| server | clamp(value, minimum, maximum) | Limita número ao intervalo; retorna número. | Clamps numeric value to interval; returns number. |
| server | cleanText(value, maximum) | nil permanece nil; demais valores viram string truncada em bytes. | nil stays nil; other values become byte-truncated strings. |
| client | clamp(value, minimum, maximum) | Mesmo contrato numérico do helper server. | Same numeric contract as server helper. |
| client | shallowCopy(value) | Retorna tabela nova com cópia superficial; entrada não tabela gera tabela vazia. | Returns new shallow table copy; non-table input yields empty table. |
| client | validColor(value, fallback) | Aceita string hexadecimal #RRGGBB, retorna minúsculas ou fallback. | Accepts #RRGGBB hex string, returns lowercase or fallback. |
| client | resolveEntity(data) | Resolve handle, net ID, player ID, server ID, nessa ordem; fallback ped local válido ou nil. | Resolves handle, net ID, player ID, server ID in order; falls back to valid local ped or nil. |
| client | sendItems(items) | Emite pr_bridge:ui:send com bubble:sync e tabela items; sem retorno explícito. | Emits pr_bridge:ui:send with bubble:sync and items table; no explicit return. |
| client | removeBubble(id) | Remove entrada existente; retorna true ou false se ausente. | Removes existing entry; returns true or false if absent. |
| client | runLoop() | Inicia thread única se não estiver ativa; sem retorno explícito. | Starts single thread unless already running; no explicit return. |
| client | showBubble(owner, input) | Aceita string ou tabela, rejeita entrada inválida ou texto/título vazios com false; retorna ID string ao registrar. | Accepts string or table, rejects invalid input or empty text/title with false; returns string ID on registration. |

Private helpers are not exports; examples describe internal calls only. / Helpers privados não são exports; exemplos representam chamadas internas.
```lua
clamp(50, 1, 10) -- 10
cleanText("abc", 2) -- "ab" (server)
shallowCopy({id = "a"}) -- client
validColor("#ABCDEF", nil) -- "#abcdef"
resolveEntity({entity = PlayerPedId()})
sendItems({})
removeBubble("demo")
runLoop()
showBubble("example", {id = "demo", text = "Hello"})
```

## Bubble payload / Payload de balão

| Field / Campo | Contract / Contrato |
|---|---|
| description / text / message | Text aliases in priority order / aliases de texto em ordem de prioridade; client 600 bytes, broadcast 220 bytes |
| title | Optional / opcional; client 100 bytes, broadcast 80 bytes |
| id | String or generated owner:sequence identifier on client / string ou identificador gerado no cliente; broadcast requires nonempty ID, max 120 bytes / exige ID não vazio |
| duration | 500–30000 ms, default / padrão 5000 |
| entity / ped, netId / netid, playerId, serverId / source | Entity resolution aliases / aliases de resolução de entidade |
| type | success, error, warning, info, inform; unknown uses inform tone / desconhecido usa tom inform |
| icon, color / iconColor, textColor, background, borderColor / border | Visual overrides / substituições visuais; colors #RRGGBB |
| opacity, borderOpacity | Optional / opcionais, 0–1 |
| scale | 0.5–2, default / padrão 1 |
| offsetZ | -1–3, default / padrão 0.70 |
| maxDistance / distance | 1–100, default / padrão 20 |
| wallDetection | Enabled unless explicitly false / ativo salvo false explícito |
| losFlags | Integer / inteiro 1–511, default / padrão 277 |

Client thread expires entries, checks distance and line of sight, projects world coordinates onto the screen, stacks per entity and sends percentage coordinates to NUI every frame while bubbles exist. Render scale is clamped to 0.55–1.5. / Thread cliente expira entradas, verifica distância e linha de visão, projeta coordenadas na tela, empilha por entidade e envia coordenadas percentuais à NUI a cada frame enquanto houver balões. Escala renderizada limitada a 0.55–1.5.

## Event contracts / Contratos de eventos

| Context | Event and arguments | PT-BR | EN-US |
|---|---|---|---|
| client local | pr_bridge:notifyBubble:show(owner, data) | Registra balão; retorno do helper não propagado. | Registers bubble; helper return not propagated. |
| client local | pr_bridge:notifyBubble:hide(id) | Remove ID convertido em string se presente. | Removes stringified ID if supplied. |
| server net | pr_bridge:notifyBubble:broadcast(input) | Exige tabela e source positivo; intervalo mínimo 350 ms por jogador; valida ID e texto/título; força serverId do remetente, limpa handles e transmite a todos. | Requires table and positive source; 350 ms per-player interval; validates ID and text/title; forces sender serverId, clears handles and broadcasts to all. |
| server net | pr_bridge:notifyBubble:hideBroadcast(id) | Só aceita ID cujo proprietário registrado seja o remetente. | Accepts only IDs whose registered owner is the sender. |
| client net | pr_bridge:notifyBubble(data) | Registra balão com owner server. | Registers bubble with server owner. |
| client net | pr_bridge:notifyBubble:hideNet(id) | Remove balão pelo ID. | Removes bubble by ID. |
| server | playerDropped() | Limpa rate limit e balões pertencentes ao jogador. | Clears rate limit and player-owned bubbles. |
| client | onResourceStop(resource) | Remove balões do recurso e limpa NUI se necessário. | Removes resource-owned bubbles and clears NUI if needed. |

```lua
-- Client / Cliente
TriggerEvent("pr_bridge:notifyBubble:show", GetCurrentResourceName(), {
    id = "example:local", description = "Hello", duration = 3000
})
TriggerEvent("pr_bridge:notifyBubble:hide", "example:local")
-- Broadcast / Difusão
TriggerServerEvent("pr_bridge:notifyBubble:broadcast", {
    id = ("example:%s"):format(GetPlayerServerId(PlayerId())),
    description = "Hello"
})
```

The server schedules ownership cleanup after duration + 1000 ms. Ownership is keyed by ID, not a composite player/ID key; a reused ID can replace ownership. The timeout checks owner equality, not generation. These are observed implementation details, not guarantees of isolation. / O servidor agenda limpeza de propriedade após duração + 1000 ms. A propriedade é indexada por ID, não por chave composta jogador/ID; reutilizar ID pode substituir proprietário. O timeout verifica igualdade do proprietário, não geração. São detalhes observados, não garantias de isolamento.

No direct exports are declared in these three files. Manifest loads cl_events as shared, bubble_server as server and bubble_client as client. Existing framework compatibility contracts remain unchanged. / Nenhum export direto é declarado nestes três arquivos. O manifesto carrega cl_events como shared, bubble_server como server e bubble_client como client. Contratos existentes de compatibilidade permanecem inalterados.
