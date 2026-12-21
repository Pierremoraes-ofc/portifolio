# PR Bridge 1.4.16 — Bubble client / cliente

Source / Fonte: [bridge/notifications/bubble_client.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/notifications/bubble_client.lua), blob `c2b8900dbf5905087b3827564c01daee40ec149c`. Companion / Complemento: [server audit](audit-1.4.16-bubble-server.md).

## Coverage / Cobertura

All declarations below run on the client. / Todas as declarações abaixo executam no cliente.

| Signature | Kind |
|---|---|
| clamp(value, minimum, maximum) | private |
| shallowCopy(value) | private |
| validColor(value, fallback) | private |
| resolveEntity(data) | private |
| sendItems(items) | private |
| removeBubble(id) | private |
| runLoop() | private |
| showBubble(owner, input) | private |
| pr_bridge:notifyBubble:show(owner, data) | local event |
| pr_bridge:notifyBubble:hide(id) | local event |
| pr_bridge:notifyBubble(data) | network event |
| pr_bridge:notifyBubble:hideNet(id) | network event |
| onResourceStop(resource) | lifecycle handler |

13 named implementation contracts; zero direct exports. Anonymous thread callback is part of runLoop, not a separate public signature. Public catalog reconciliation remains pending.
13 contratos de implementação nomeados; zero exports diretos. Callback anônimo da thread integra runLoop, não constitui assinatura pública separada. Reconciliação do catálogo público pendente.

## PT-BR

- clamp: recebe três números, retorna max(minimum, min(maximum, value)).
- shallowCopy: recebe qualquer valor; retorna nova tabela com cópia superficial se a entrada for tabela, vazia caso contrário.
- validColor: recebe valor e fallback; retorna string hexadecimal RGB #RRGGBB em minúsculas se válida, senão fallback sem validação adicional.
- resolveEntity: recebe tabela; retorna handle de entidade existente ou nil. Prioridade: entity/ped, netId/netid, playerId ativo, serverId/source convertido em player local, ped do próprio cliente. Um alvo remoto indisponível pode portanto cair no ped local.
- sendItems: recebe lista de itens; emite evento local pr_bridge:ui:send com ação bubble:sync e tabela {items=items}; sem retorno.
- removeBubble: recebe ID (chave exata); retorna false se ausente, true se removido.
- runLoop: sem argumentos ou retorno; inicia uma única thread enquanto houver bubbles. A cada frame remove expirados, resolve entidade, calcula distância e linha de visão, projeta posição na tela (osso 31086 para ped, offset para outras entidades), empilha por entidade e envia lista de itens. Ao terminar envia lista vazia e libera flag running. Ordem de empilhamento não garantida (pairs). Escala visual limitada a 0.55–1.5.
- showBubble: recebe owner (string ou nil) e input (string ou tabela). Retorna false se entrada inválida ou título e texto vazios; caso contrário retorna ID string. Gera ID owner:bubble:sequence se ausente, substitui registro de mesmo ID, inicia loop. Owner padrão pr_bridge. Não é export.
- Evento local show: encaminha owner e data para showBubble, descarta retorno.
- Evento local hide: converte ID não falso em string e remove; sem retorno.
- Evento de rede notifyBubble: recebe data e chama showBubble com owner server; sem retorno.
- Evento de rede hideNet: converte ID não falso em string e remove; sem retorno.
- onResourceStop: recebe nome do resource; remove bubbles cujo owner corresponde; se houve alteração e lista ficou vazia, sincroniza lista vazia. Sem retorno.

## EN-US

- clamp: takes three numbers, returns max(minimum, min(maximum, value)).
- shallowCopy: takes any value; returns a new shallow copy for tables, otherwise an empty table.
- validColor: takes value and fallback; returns lowercase RGB hex string #RRGGBB when valid, otherwise the fallback without further validation.
- resolveEntity: takes a table; returns an existing entity handle or nil. Priority: entity/ped, netId/netid, active playerId, serverId/source mapped to local player, own client ped. An unavailable remote target may therefore fall back to the local ped.
- sendItems: takes an item list; emits local pr_bridge:ui:send event with bubble:sync action and {items=items}; no return.
- removeBubble: takes ID (exact key); returns false if absent, true if removed.
- runLoop: no arguments or return; starts one thread while bubbles exist. Each frame removes expired entries, resolves entities, checks distance and line of sight, projects screen position (bone 31086 for peds, offset for other entities), stacks by entity and sends item list. On completion sends empty list and clears running flag. Stack order is unspecified (pairs). Visual scale clamped to 0.55–1.5.
- showBubble: takes owner (string or nil) and input (string or table). Returns false for invalid input or empty title and text; otherwise returns string ID. Generates owner:bubble:sequence ID if absent, replaces same-ID record and starts loop. Default owner pr_bridge. Not an export.
- Local show event: forwards owner and data to showBubble, discards return.
- Local hide event: converts truthy ID to string and removes it; no return.
- Network notifyBubble event: takes data and calls showBubble with owner server; no return.
- Network hideNet event: converts truthy ID to string and removes it; no return.
- onResourceStop: takes resource name; removes matching owner bubbles; if changed and empty, syncs empty list. No return.

## Input fields / Campos de entrada

| Field / Campo | Default and bounds / Padrão e limites |
|---|---|
| description / text / message | first truthy value / primeiro valor verdadeiro; string conversion; 600 bytes |
| title | optional / opcional; 100 bytes |
| id | generated / gerado; string |
| duration | 5000 ms; 500–30000 |
| type | inform; lowercase / minúsculas; success, error, warning, info, inform; unknown tone uses inform / tom desconhecido usa inform |
| icon | tone icon / ícone do tom |
| color / iconColor | tone color / cor do tom; #RRGGBB |
| textColor, background, borderColor / border | optional hex / hexadecimal opcional |
| opacity | optional / opcional; invalid / inválido: 0.96; 0–1 |
| borderOpacity | optional / opcional; invalid / inválido: 1; 0–1 |
| scale | 1; 0.5–2 |
| offsetZ | 0.70; -1–3 |
| maxDistance / distance | 20; 1–100 |
| wallDetection | true unless explicitly false / true salvo false explícito |
| losFlags | 277; integer / inteiro; 1–511 |
| entity / ped, netId / netid, playerId, serverId / source | optional target selectors / seletores opcionais |

Literal backslash-n becomes a newline before byte truncation; UTF-8 boundaries are not guaranteed. Colors by tone: success #10b981, error #ef4444, warning #f59e0b, info/inform #3b82f6. Icons respectively check-circle-fill, x-circle-fill, exclamation-triangle-fill, info-circle-fill.
A sequência literal barra invertida + n vira quebra de linha antes do corte por bytes; limites UTF-8 não são garantidos. Cores e ícones dos tons seguem a tabela de valores acima.

Dependencies / Dependências: Cfx client runtime (events, threads, timer, entity/network natives, world-to-screen projection, vector3) and UI consumer of bubble:sync / runtime cliente Cfx e consumidor de UI da ação bubble:sync. No direct framework calls / Sem chamadas diretas a framework.

## Lua (client / cliente)

Illustrative local event, statically reviewed only / Evento local ilustrativo, somente revisão estática.

```lua
local id = 'example:bubble'
TriggerEvent('pr_bridge:notifyBubble:show', GetCurrentResourceName(), {
    id = id, description = 'Hello', type = 'success', duration = 5000
})
-- Later / Depois:
-- TriggerEvent('pr_bridge:notifyBubble:hide', id)
```

Audit status / Estado: client implementation reviewed; public facade and UI consumer reconciliation pending / implementação cliente revisada; reconciliação da fachada pública e consumidor UI pendente.
