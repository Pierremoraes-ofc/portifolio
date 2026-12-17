# Notify Bubble — cliente / client (1.4.16)

Source / Fonte: [bridge/notifications/bubble_client.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/notifications/bubble_client.lua), blob `c2b8900dbf5905087b3827564c01daee40ec149c`. Manifest: client_scripts, before interface/client/host.lua. Companion / Complemento: [server](notify-bubble-server-1.4.16.md).

## Coverage ledger / Registro de cobertura

Stable ID prefix / Prefixo estável: `bridge/notifications/bubble_client.lua::`. Client context throughout / Contexto cliente em todas as entradas. Eight private functions, one thread callback, five event callbacks; no direct exports or function aliases / Oito funções privadas, um callback de thread, cinco callbacks de eventos; sem exports diretos ou aliases de função. Do not add these automatically to the 1,341 public signatures / Não somar automaticamente às 1.341 assinaturas públicas.

| ID and signature / ID e assinatura | Return / Retorno | PT-BR | EN-US |
|---|---|---|---|
| NBC01 clamp(value:number, minimum:number, maximum:number) | number | Limita ao intervalo inclusivo. | Bounds to inclusive interval. |
| NBC02 shallowCopy(value:any) | table | Copia pares de tabela sem recursão; outros tipos geram tabela vazia. | Copies table pairs without recursion; other types yield empty table. |
| NBC03 validColor(value:any, fallback:any) | string or fallback | Aceita somente string hexadecimal #RRGGBB e converte para minúsculas. | Accepts only #RRGGBB hexadecimal strings and lowercases them. |
| NBC04 resolveEntity(data:table) | entity handle or nil | Tenta entidade local, rede, jogador local, ID servidor e por fim ped do observador. | Tries local entity, network entity, local player index, server ID and finally viewer ped. |
| NBC05 sendItems(items:table) | none | Dispara evento local pr_bridge:ui:send com ação bubble:sync e payload {items=items}. | Emits local pr_bridge:ui:send event with bubble:sync action and {items=items} payload. |
| NBC06 removeBubble(id:string) | boolean | Remove ID existente; false se ausente. | Removes existing ID; false if absent. |
| NBC07 runLoop() | none | Evita thread duplicada com running; inicia renderização enquanto houver registros. | Prevents duplicate thread with running; starts rendering while records exist. |
| NBC08 thread:runLoop() | none | Expira registros, resolve entidades, filtra distância e visibilidade, projeta coordenadas e sincroniza UI a cada frame; limpa UI ao terminar. | Expires records, resolves entities, filters distance and visibility, projects coordinates and syncs UI every frame; clears UI on exit. |
| NBC09 showBubble(owner:string or nil,input:string or table) | string ID or false | Normaliza dados, rejeita conteúdo vazio ou tipo inválido, substitui ID existente e inicia loop. | Normalizes data, rejects empty content or invalid type, replaces existing ID and starts loop. |
| NBC10 event:pr_bridge:notifyBubble:show(owner:string,data:string or table) | none | Evento local encaminha a showBubble; descarta retorno. | Local event forwards to showBubble; discards return. |
| NBC11 event:pr_bridge:notifyBubble:hide(id:any) | none | Evento local converte ID truthy em string e remove. | Local event converts truthy ID to string and removes it. |
| NBC12 event:pr_bridge:notifyBubble(data:string or table) | none | Evento de rede cria registro com owner server. | Network event creates record with server owner. |
| NBC13 event:pr_bridge:notifyBubble:hideNet(id:any) | none | Evento de rede remove ID truthy convertido em string. | Network event removes truthy ID converted to string. |
| NBC14 event:onResourceStop(resource:string) | none | Remove registros cujo owner coincide; limpa UI imediatamente se nenhum restar após mudança. | Removes records whose owner matches; clears UI immediately if none remain after change. |

## Input fields / Campos de entrada

| Field / Campo | PT-BR | EN-US |
|---|---|---|
| description / text / message | Precedência por or; tostring; converte barra invertida+n em quebra de linha; máximo 600 bytes. | Precedence via or; tostring; converts literal backslash+n into newline; max 600 bytes. |
| title | Opcional, tostring, mesma conversão, máximo 100 bytes; título ou texto deve ser não vazio. | Optional, tostring, same conversion, max 100 bytes; title or text must be nonempty. |
| id | tostring do valor fornecido ou owner:bubble:sequence; sequência cresce mesmo com ID explícito. | tostring of supplied value or owner:bubble:sequence; sequence increments even with explicit ID. |
| duration | 5000 ms padrão; 500–30000 ms. | Default 5000 ms; 500–30000 ms. |
| type | minúsculas; inform padrão; success/error/warning/info/inform definem ícone e cor; desconhecido usa tom inform. | Lowercase; defaults to inform; success/error/warning/info/inform define icon and color; unknown uses inform tone. |
| icon | tostring; padrão do tom. | tostring; tone default. |
| color / iconColor | Hex válido ou cor do tom. | Valid hex or tone color. |
| textColor, background, borderColor / border | Hex válido ou nil. | Valid hex or nil. |
| opacity, borderOpacity | Ausentes ficam nil; se fornecidos, limites 0–1, fallback numérico 0.96 e 1 respectivamente. | Absent stays nil; if supplied, bounds 0–1, numeric fallback 0.96 and 1 respectively. |
| scale | Padrão 1; limites 0.5–2. | Default 1; bounds 0.5–2. |
| offsetZ | Padrão 0.70; limites -1–3. | Default 0.70; bounds -1–3. |
| maxDistance / distance | Padrão 20; limites 1–100. | Default 20; bounds 1–100. |
| wallDetection | Ativo salvo false literal. | Enabled unless literal false. |
| losFlags | Padrão 277; limitado a 1–511 e arredondado para baixo. | Default 277; bounded to 1–511 and floored. |
| entity / ped, netId / netid, playerId, serverId / source | Convertidos por tonumber na resolução; primeira entidade válida vence; fallback ped local. | Converted via tonumber during resolution; first valid entity wins; fallback local ped. |

PT-BR: Tons padrão: success #10b981/check-circle-fill; error #ef4444/x-circle-fill; warning #f59e0b/exclamation-triangle-fill; info/inform #3b82f6/info-circle-fill. O owner e expiresAt são sobrescritos pelo módulo. IDs são globais no cliente, sem isolamento por owner; eventos de remoção não verificam owner. A resolução pode cair no ped local quando a entidade remota não está disponível. O servidor aplica limites de texto menores antes de transmitir; consulte o documento complementar.

EN-US: Default tones: success #10b981/check-circle-fill; error #ef4444/x-circle-fill; warning #f59e0b/exclamation-triangle-fill; info/inform #3b82f6/info-circle-fill. Owner and expiresAt are overwritten by the module. IDs are client-global, not owner-scoped; removal events do not check owner. Resolution can fall back to the local ped when the remote entity is unavailable. The server applies smaller text limits before broadcasting; see companion document.

## Rendering / Renderização

PT-BR: O loop usa GetGameTimer, PlayerPedId, GetEntityCoords, HasEntityClearLosToEntity, GetPedBoneCoords (31086), GetOffsetFromEntityInWorldCoords e GetScreenCoordFromWorldCoord. Peds usam osso da cabeça mais offsetZ; outras entidades usam offsetZ + 0.65. O próprio ped ignora teste LOS; demais respeitam wallDetection. Apenas coordenadas estritamente dentro de (0,1) nos dois eixos são enviadas. x/y são porcentagens; scale = clamp(scale * (1.12 - distance/50), 0.55, 1.5). stack começa em zero por entidade, sem ordenação garantida (pairs). Payload inclui id, text, title, icon, color, textColor, background, opacity, borderColor, borderOpacity, x, y, scale, stack. Wait(0) mantém atualização por frame enquanto houver bubbles, inclusive invisíveis. Não depende diretamente de ESX/QBCore; depende do runtime Cfx e consumidor UI.

EN-US: The loop uses GetGameTimer, PlayerPedId, GetEntityCoords, HasEntityClearLosToEntity, GetPedBoneCoords (31086), GetOffsetFromEntityInWorldCoords and GetScreenCoordFromWorldCoord. Peds use head bone plus offsetZ; other entities use offsetZ + 0.65. Viewer ped bypasses LOS; others respect wallDetection. Only coordinates strictly inside (0,1) on both axes are sent. x/y are percentages; scale = clamp(scale * (1.12 - distance/50), 0.55, 1.5). stack starts at zero per entity, with no guaranteed ordering (pairs). Payload includes id, text, title, icon, color, textColor, background, opacity, borderColor, borderOpacity, x, y, scale, stack. Wait(0) updates each frame while bubbles exist, including invisible ones. No direct ESX/QBCore dependency; requires Cfx runtime and UI consumer.

## Lua example / Exemplo Lua

Client / Cliente; static review only / somente revisão estática.

```lua
local owner = GetCurrentResourceName()
local id = owner .. ':status'
TriggerEvent('pr_bridge:notifyBubble:show', owner, {
    id = id, description = 'Ready', type = 'success',
    entity = PlayerPedId(), duration = 5000
})
SetTimeout(2000, function()
    TriggerEvent('pr_bridge:notifyBubble:hide', id)
end)
```

PT-BR: ID explícito permite remoção posterior; evento não retorna ID ao chamador. Exemplo complementar, não substitui exemplos testados. Compatibilidade de fachadas existentes preservada.

EN-US: Explicit ID enables later removal; event does not return ID to caller. Supplemental example, not a replacement for tested examples. Existing facade compatibility preserved.

Coverage / Cobertura: full static source review; 14 individually recorded contracts; website integration, public catalog reconciliation and runtime verification pending / revisão estática integral; 14 contratos registrados individualmente; integração ao site, reconciliação do catálogo público e validação runtime pendentes.
