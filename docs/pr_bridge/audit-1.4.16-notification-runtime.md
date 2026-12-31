# PR Bridge 1.4.16 — Notification runtime / Runtime de notificações

Audit date / Data: 2026-12-31. Static source review / Revisão estática; no runtime test / sem teste em runtime.

## Source ledger / Registro de fontes

| Module | Blob SHA | Coverage |
|---|---|---|
| bridge/notifications/cl_events.lua | cd6c8fd10dae37a5a180cac08ef818f9486efb3a | 2 methods, 1 event |
| bridge/notifications/bubble_server.lua | ac09a62a595cd8748dc3faf2b586226fa796201f | 2 helpers, 3 handlers, 1 timer callback |
| bridge/notifications/bubble_client.lua | c2b8900dbf5905087b3827564c01daee40ec149c | 8 helpers, 5 handlers, 1 thread callback |

Manifest: 16451bce0e7e07e370cc9c168fc015ce52aa99b4. Shared cl_events loads after player_lifecycle; bubble_server is server-only and bubble_client client-only. / cl_events compartilhado carrega após player_lifecycle; bubble_server é exclusivo do servidor e bubble_client do cliente.

## Individual contracts / Contratos individuais

IDs are local audit keys, not additions to the 1341 public count. No Cfx exports declared in these three files. / IDs são chaves locais de auditoria, não acréscimos ao total público de 1341. Nenhum export Cfx declarado nestes três arquivos.

| ID | Context / signature | PT-BR | EN-US |
|---|---|---|---|
| N01 | server Bridge.notify.NotifyPlayer(source, data) | ID numérico positivo; data NotificationData encaminhado sem validação adicional. Sem retorno explícito; ID inválido não envia. | Positive numeric player ID; forwards NotificationData without additional validation. No explicit return; invalid ID does not send. |
| N02 | server Bridge.notify.NotifyAll(data) | Encaminha NotificationData a todos (-1); sem retorno explícito. | Forwards NotificationData to everyone (-1); no explicit return. |
| N03 | client bridge:notify(data) | Evento registrado somente no recurso pr_bridge; prefere pr_lib.Notify, fallback Bridge.Notify. Sem retorno ao emissor. | Event registered only in pr_bridge; prefers pr_lib.Notify, falls back to Bridge.Notify. No return to sender. |
| N04 | server private clamp(value, minimum, maximum) | Números; retorna valor limitado ao intervalo. | Numbers; returns value bounded to interval. |
| N05 | server private cleanText(value, maximum) | Retorna nil se ausente, senão tostring truncado em bytes. | Returns nil if absent, otherwise byte-truncated tostring. |
| N06 | server pr_bridge:notifyBubble:broadcast(input) | Tabela e source positivo; intervalo mínimo 350 ms por jogador; copia payload, exige ID e título ou descrição. Sem retorno ao emissor. | Table and positive source; minimum 350 ms interval per player; copies payload, requires ID and title or description. No return to sender. |
| N07 | server timer callback() | Após duração + 1000 ms, limpa proprietário se ainda corresponder ao emissor. Sem retorno. | After duration + 1000 ms, clears owner if still matching sender. No return. |
| N08 | server pr_bridge:notifyBubble:hideBroadcast(id) | ID convertido e limitado; apenas proprietário registrado pode ocultar; sem retorno. | ID converted and bounded; only registered owner can hide; no return. |
| N09 | server playerDropped() | Usa source implícito; limpa limite e bubbles do jogador, notifica clientes. Sem retorno. | Uses implicit source; clears player throttle and bubbles, notifies clients. No return. |
| N10 | client private clamp(value, minimum, maximum) | Retorna número limitado. | Returns bounded number. |
| N11 | client private shallowCopy(value) | Retorna nova tabela superficial; entrada não tabela gera tabela vazia. | Returns new shallow table; non-table input yields empty table. |
| N12 | client private validColor(value, fallback) | Retorna cor hexadecimal #RRGGBB minúscula ou fallback. | Returns lowercase #RRGGBB color or fallback. |
| N13 | client private resolveEntity(data) | Retorna entidade existente ou nil; prioridade entity/ped, netId/netid, playerId, serverId/source, ped local. | Returns existing entity or nil; priority entity/ped, netId/netid, playerId, serverId/source, local ped. |
| N14 | client private sendItems(items) | Emite pr_bridge:ui:send com bubble:sync e tabela items; sem retorno. | Emits pr_bridge:ui:send with bubble:sync and items table; no return. |
| N15 | client private removeBubble(id) | Retorna true se removeu registro, false se inexistente. | Returns true if record removed, false if absent. |
| N16 | client private runLoop() | Inicia thread única se não estiver ativa; sem retorno explícito. | Starts single thread if not running; no explicit return. |
| N17 | client thread callback() | Expira registros, resolve entidade, filtra distância e visibilidade, projeta coordenadas e sincroniza UI a cada frame enquanto houver bubbles; envia lista vazia ao terminar. | Expires records, resolves entity, filters distance and visibility, projects coordinates and syncs UI each frame while bubbles exist; sends empty list on completion. |
| N18 | client private showBubble(owner, input) | owner nome do recurso; input string ou tabela; retorna ID string ou false se inválido/vazio. | owner resource name; input string or table; returns string ID or false if invalid/empty. |
| N19 | client local pr_bridge:notifyBubble:show(owner, data) | Chama showBubble; descarta retorno. | Calls showBubble; discards return. |
| N20 | client local pr_bridge:notifyBubble:hide(id) | Se ID presente, converte para string e remove; descarta retorno. | If ID present, converts to string and removes; discards return. |
| N21 | client network pr_bridge:notifyBubble(data) | Chama showBubble com owner server; sem retorno. | Calls showBubble with server owner; no return. |
| N22 | client network pr_bridge:notifyBubble:hideNet(id) | Remove ID convertido em string se presente; sem retorno. | Removes stringified ID if present; no return. |
| N23 | client onResourceStop(resource) | Remove bubbles pertencentes ao recurso; limpa UI se não restar nenhum. | Removes bubbles owned by resource; clears UI if none remain. |

## Payload / Dados

PT-BR: broadcast força serverId do emissor, visibility=all, broadcast=true; remove playerId, entity, ped, netId e netid. Limites em bytes: ID 120, descrição 220 (aliases text/message), título 80. Duração padrão 5000 ms, limitada a 500–30000. IDs são chaves globais do mapa de proprietários, não namespaces isolados por jogador. O throttle é atualizado antes da validação de texto. No cliente, descrição/text/message e título são convertidos para string; limites 600 e 100 bytes. scale 0.5–2 (padrão 1), offsetZ -1–3 (0.70), maxDistance/distance 1–100 (20), losFlags inteiro 1–511 (277), wallDetection ativo salvo false. opacity e borderOpacity opcionais 0–1; cores aceitam apenas hex de seis dígitos; aliases iconColor e border. Tipos success/error/warning/info/inform selecionam ícone e cor padrão; desconhecido usa tom inform. O fallback de entidade é o ped local, inclusive quando a entidade remota não resolve. A escala renderizada é limitada a 0.55–1.5.

EN-US: broadcast forces sender serverId, visibility=all, broadcast=true; removes playerId, entity, ped, netId and netid. Byte limits: ID 120, description 220 (text/message aliases), title 80. Default duration 5000 ms, bounded to 500–30000. IDs are global owner-map keys, not isolated player namespaces. Throttle is updated before text validation. Client converts description/text/message and title to strings; limits 600 and 100 bytes. scale 0.5–2 (default 1), offsetZ -1–3 (0.70), maxDistance/distance 1–100 (20), integer losFlags 1–511 (277), wallDetection enabled unless false. Optional opacity and borderOpacity 0–1; colors accept six-digit hex only; iconColor and border aliases. Types success/error/warning/info/inform select default icon and color; unknown types use inform tone. Entity fallback is local ped, including when remote entity resolution fails. Rendered scale is bounded to 0.55–1.5.

## Lua examples / Exemplos Lua

Static examples for an already initialized Bridge context; do not replace existing tested facade examples. / Exemplos estáticos para contexto Bridge já inicializado; não substituem exemplos testados das fachadas.

```lua
-- Server / Servidor
Bridge.notify.NotifyPlayer(playerSource, { description = "Welcome", type = "inform" })
Bridge.notify.NotifyAll({ description = "Server notice", type = "inform" })
-- Client local runtime event / Evento local do runtime cliente
TriggerEvent("pr_bridge:notifyBubble:show", GetCurrentResourceName(), {
    id = "example:notice", description = "Hello", duration = 3000
})
TriggerEvent("pr_bridge:notifyBubble:hide", "example:notice")
```

## Reconciliation / Reconciliação

23 records: 2 named public methods, 10 private helpers, 9 event handlers, 2 anonymous callbacks. Event handlers and private helpers are not automatically public signatures. Compare N18–N22 with existing NotifyBubble facade audit; do not count facade aliases twice. Public catalog integration, runtime validation, images, navigation, build and Pages deployment remain unverified by this batch. / 23 registros: 2 métodos públicos nomeados, 10 auxiliares privados, 9 handlers de eventos, 2 callbacks anônimos. Handlers e auxiliares privados não são automaticamente assinaturas públicas. Comparar N18–N22 com auditoria existente da fachada NotifyBubble; não duplicar aliases. Integração ao catálogo público, validação em runtime, imagens, navegação, build e publicação Pages não foram verificadas neste lote.
