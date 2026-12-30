# PR Bridge 1.4.16 — Bubble runtime / Runtime de notificações flutuantes

Static audit / Auditoria estática — 2026-12-30.
Sources / Fontes: [client](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/notifications/bubble_client.lua) blob `c2b8900dbf5905087b3827564c01daee40ec149c`; [server](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/notifications/bubble_server.lua) blob `ac09a62a595cd8748dc3faf2b586226fa796201f`; manifest `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## Coverage / Cobertura

8 client helpers, 2 server helpers, 5 client handlers and 3 server handlers. No direct exports or public Lua aliases in these files. Event callbacks are separate from callable facade signatures; do not increment the 1,341 catalog total before reconciliation. / 8 auxiliares cliente, 2 auxiliares servidor, 5 handlers cliente e 3 servidor. Sem exports diretos ou aliases Lua públicos nesses arquivos. Callbacks de eventos são distintos das assinaturas da fachada; não incrementar o total de 1.341 antes da conciliação.

## Client / Cliente — private helpers / auxiliares privados

| ID | Signature | PT-BR | EN-US |
|---|---|---|---|
| BC01 | clamp(value, minimum, maximum) | Três números; retorna valor limitado ao intervalo. | Three numbers; returns value bounded by interval. |
| BC02 | shallowCopy(value) | Tabela ou outro valor; retorna cópia superficial ou tabela vazia. | Table or other value; returns shallow copy or empty table. |
| BC03 | validColor(value, fallback) | Aceita string hexadecimal #RRGGBB; retorna minúsculas ou fallback. | Accepts #RRGGBB hex string; returns lowercase or fallback. |
| BC04 | resolveEntity(data) | Tabela; tenta entity/ped, netId/netid, playerId, serverId/source, depois ped local; retorna handle válido ou nil. | Table; tries entity/ped, netId/netid, playerId, serverId/source, then local ped; returns valid handle or nil. |
| BC05 | sendItems(items) | Lista de itens renderizados; emite evento local pr_bridge:ui:send com ação bubble:sync e tabela items; sem retorno explícito. | Rendered item list; emits local pr_bridge:ui:send with bubble:sync action and items table; no explicit return. |
| BC06 | removeBubble(id) | Chave da bolha; retorna true se removida, false se ausente. | Bubble key; returns true if removed, false if absent. |
| BC07 | runLoop() | Sem parâmetros; inicia thread única enquanto houver bolhas; sem retorno explícito. | No parameters; starts a single thread while bubbles exist; no explicit return. |
| BC08 | showBubble(owner, input) | Nome do recurso e string/tabela; retorna ID string ou false para entrada inválida ou texto/título vazios. | Resource name and string/table; returns string ID or false for invalid input or empty text/title. |

### BC08 input / entrada

| Fields / Campos | PT-BR | EN-US |
|---|---|---|
| description, text, message, title | Prioridade nessa ordem para texto; título separado; converte escapes de quebra de linha; limites locais 600/100 bytes. | Text precedence in listed order; separate title; converts escaped newlines; local limits 600/100 bytes. |
| id, owner | ID explícito ou gerado com sequência; owner vem do argumento, padrão pr_bridge. Mesmo ID substitui registro. | Explicit or sequence-generated ID; owner comes from argument, defaults to pr_bridge. Same ID replaces record. |
| duration | Milissegundos, padrão 5000, intervalo 500–30000. | Milliseconds, default 5000, range 500–30000. |
| type, icon | Tipo padrão inform; tons success/error/warning/info/inform; ícone substituível. Tipo desconhecido usa tom inform. | Default type inform; success/error/warning/info/inform tones; icon override. Unknown type uses inform tone. |
| color/iconColor, textColor, background, borderColor/border | Cores hexadecimais; inválidas usam fallback do tom ou nil. | Hex colors; invalid values use tone fallback or nil. |
| opacity, borderOpacity | Opcionais, limitados 0–1; fallback numérico 0.96 e 1. | Optional, bounded 0–1; numeric fallbacks 0.96 and 1. |
| scale, offsetZ | Padrões 1 e 0.70; intervalos 0.5–2 e -1–3. | Defaults 1 and 0.70; ranges 0.5–2 and -1–3. |
| maxDistance/distance | Padrão 20, intervalo 1–100. | Default 20, range 1–100. |
| wallDetection, losFlags | Detecção ativa salvo false; flags padrão 277, inteiro 1–511. | Detection enabled unless false; flags default 277, integer 1–511. |

PT-BR: BC07 remove expirados, verifica distância e linha de visão, projeta coordenadas na tela, empilha por entidade e envia lista a cada frame (Wait(0)); ao terminar envia lista vazia. Escala renderizada limitada a 0.55–1.5. A ordem de empilhamento não é garantida por pairs. Entidade não resolvida pode cair no ped local.
EN-US: BC07 removes expired entries, checks distance and line of sight, projects screen coordinates, stacks per entity and sends a list each frame (Wait(0)); sends an empty list on completion. Rendered scale bounded to 0.55–1.5. Stacking order is not guaranteed by pairs. Unresolved entities may fall back to the local ped.

## Client event contracts / Contratos de eventos cliente

| ID | Event and parameters | PT-BR | EN-US |
|---|---|---|---|
| BC09 | pr_bridge:notifyBubble:show(owner, data) | Local; chama showBubble, descarta retorno. | Local; calls showBubble, discards return. |
| BC10 | pr_bridge:notifyBubble:hide(id) | Local; converte ID não falso em string e remove. | Local; stringifies truthy ID and removes. |
| BC11 | pr_bridge:notifyBubble(data) | Rede; mostra com owner server. | Network; shows with owner server. |
| BC12 | pr_bridge:notifyBubble:hideNet(id) | Rede; remove ID não falso convertido em string. | Network; removes truthy stringified ID. |
| BC13 | onResourceStop(resource) | Local; remove registros do recurso; limpa UI se nenhum restar. | Local; removes resource-owned entries; clears UI if none remain. |

All handlers have no explicit return / Todos os handlers sem retorno explícito.

## Server / Servidor

| ID | Signature | PT-BR | EN-US |
|---|---|---|---|
| BS01 | clamp(value, minimum, maximum) | Números; retorna valor limitado. Privado. | Numbers; returns bounded value. Private. |
| BS02 | cleanText(value, maximum) | Retorna nil para nil; caso contrário converte em string e limita bytes. Privado. | Returns nil for nil; otherwise stringifies and truncates bytes. Private. |
| BS03 | pr_bridge:notifyBubble:broadcast(input) | Evento de rede; exige tabela e source positivo; intervalo mínimo 350 ms por jogador; valida ID e texto/título; transmite payload a todos. | Network event; requires table and positive source; minimum 350 ms interval per player; validates ID and text/title; broadcasts payload to all. |
| BS04 | pr_bridge:notifyBubble:hideBroadcast(id) | Evento de rede; remove apenas se source for proprietário registrado do ID; envia hideNet a todos. | Network event; removes only if source is registered ID owner; sends hideNet to all. |
| BS05 | playerDropped() | Evento de ciclo de vida; limpa controle de frequência e remove bolhas pertencentes ao source desconectado. | Lifecycle event; clears rate tracking and removes bubbles owned by disconnected source. |

PT-BR: BS03 copia tabela, limita ID/descrição/título a 120/220/80 bytes, força serverId ao source e limpa playerId/entity/ped/netId/netid. Define visibility=all e broadcast=true; duração padrão 5000, limitada 500–30000 ms. Registra proprietário e agenda limpeza após duração + 1000 ms se proprietário ainda coincidir. O controle de frequência é atualizado antes da validação textual. IDs são chaves globais, não isoladas por jogador; não assumir unicidade ou renovação segura de timeout para mesmo ID. Handlers sem retorno explícito ou confirmação de renderização.
EN-US: BS03 copies table, limits ID/description/title to 120/220/80 bytes, forces serverId to source and clears playerId/entity/ped/netId/netid. Sets visibility=all and broadcast=true; duration defaults to 5000, bounded 500–30000 ms. Records owner and schedules cleanup after duration + 1000 ms if owner still matches. Rate tracking is updated before text validation. IDs are global keys, not isolated per player; do not assume uniqueness or safe timeout renewal for the same ID. Handlers have no explicit return or rendering acknowledgement.

## Lua examples / Exemplos Lua

Client local event / Evento local cliente:
```lua
local id = GetCurrentResourceName() .. ":example"
TriggerEvent("pr_bridge:notifyBubble:show", GetCurrentResourceName(), {
    id = id, description = "Hello", duration = 5000
})
-- Later / Mais tarde:
-- TriggerEvent("pr_bridge:notifyBubble:hide", id)
```

Client broadcast / Transmissão cliente:
```lua
local id = ("%s:%s:%s"):format(GetCurrentResourceName(), GetPlayerServerId(PlayerId()), GetGameTimer())
TriggerServerEvent("pr_bridge:notifyBubble:broadcast", {
    id = id, description = "Hello", duration = 5000
})
-- Later / Mais tarde:
-- TriggerServerEvent("pr_bridge:notifyBubble:hideBroadcast", id)
```

Examples statically reviewed, not runtime-tested; no existing examples replaced. / Exemplos revisados estaticamente, sem teste em runtime; nenhum exemplo existente substituído.

## Reconciliation / Conciliação

Related facade audit: [init and lifecycle](audit-1.4.16-init-bubble-facade.md). These 18 records are runtime-specific; public catalog integration and UI host contract remain unverified. / Estes 18 registros são específicos do runtime; integração ao catálogo público e contrato do host UI ainda não verificados.
