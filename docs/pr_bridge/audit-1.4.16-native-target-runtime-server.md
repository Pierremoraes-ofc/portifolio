# PR Bridge 1.4.16 — Native target server runtime / Runtime servidor do target nativo

Source / Fonte: [runtime_server.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/targets/native/runtime_server.lua), blob `b6171de42d7f1027d42026c0836029f46dd04373`; manifest blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## Coverage / Cobertura

| ID | Signature | Context / Contexto | Classification / Classificação |
|---|---|---|---|
| native-server:01 | pr_bridge:target:setEntityHasOptions(netId) | Server | Inbound event / Evento recebido |
| native-server:02 | pr_bridge:target:toggleEntityDoor(netId, door) | Server | Inbound event / Evento recebido |
| native-server:03 | function() | Server | Private cleanup thread / Thread privada de limpeza |
| native-server:04 | pr_bridge:target:toggleEntityDoor(netId, door) | Client owner / Cliente proprietário | Outbound event / Evento emitido |
| native-server:05 | pr_bridge:target:removeEntity(removed) | Client broadcast / Todos os clientes | Outbound event / Evento emitido |

Three local callback declarations and two outbound event contracts; zero exports or aliases declared. Do not count outbound contracts twice when reconciling client receivers or count events as public functions. / Três declarações de callbacks locais e dois contratos de eventos emitidos; nenhum export ou alias declarado. Não duplicar eventos ao reconciliar receptores cliente nem contabilizá-los como funções públicas.

## PT-BR

O módulo é carregado pelo manifest no servidor e encerra imediatamente se ActiveBridges.target não for native. Mantém uma tabela privada tracked indexada por ID de rede.

- **01:** netId é convertido com tonumber; valores ausentes, não numéricos ou não positivos são descartados. Resolve a entidade de rede e exige handle válido e entidade existente. Define a state bag prTargetOptions como true com replicação e registra a entidade em tracked. Não retorna valor nem confirma entrega. Não verifica propriedade ou distância neste handler.
- **02:** netId e door são convertidos com tonumber; rejeita valores ausentes e door fora do intervalo 0–7. Não exige explicitamente índice inteiro. Exige entidade existente, ped do remetente diferente de zero e distância máxima de 8 unidades. Encaminha o evento 04 somente se o proprietário de rede for positivo. Não retorna valor nem confirma a execução. Não altera diretamente a porta.
- **03:** thread sem parâmetros ou retorno público; a cada 10.000 ms percorre tracked, remove registros cuja entidade deixou de existir ou cuja state bag prTargetOptions não é true. Se houver remoções, emite 05. Não garante intervalo exato de relógio.
- **04:** netId e door são os números encaminhados ao proprietário da entidade; receptor cliente documentado no módulo defaults.lua. Sem retorno ao servidor.
- **05:** removed é uma lista de IDs de rede removidos de tracked, enviada a todos os clientes (-1). Não representa necessariamente exclusão física da entidade. Sem confirmação de recebimento.

## EN-US

The manifest loads this module on the server; it exits immediately unless ActiveBridges.target is native. It maintains a private tracked table indexed by network ID.

- **01:** netId is converted using tonumber; missing, nonnumeric or nonpositive values are discarded. Resolves the network entity and requires a valid handle and existing entity. Sets the replicated prTargetOptions state bag to true and records the entity in tracked. No return or delivery acknowledgment. This handler does not check ownership or distance.
- **02:** netId and door are converted using tonumber; missing values and door values outside 0–7 are rejected. No explicit integer check. Requires an existing entity, a nonzero sender ped and a maximum distance of 8 units. Forwards event 04 only to a positive network owner. No return or execution acknowledgment. Does not directly modify the door.
- **03:** thread with no parameters or public return; every 10,000 ms scans tracked and removes entries whose entity no longer exists or whose prTargetOptions state bag is not true. Emits 05 if any entries were removed. No exact wall-clock interval guarantee.
- **04:** netId and door are the numbers forwarded to the entity owner; client receiver documented in defaults.lua. No return to the server.
- **05:** removed is a list of network IDs removed from tracked, broadcast to all clients (-1). Does not necessarily indicate physical entity deletion. No receipt acknowledgment.

## Lua — read-only diagnostic / diagnóstico somente leitura

```lua
-- Server / Servidor; existing entity handle / handle existente
local function hasNativeTargetOptions(entity)
    if not DoesEntityExist(entity) then return false end
    return Entity(entity).state.prTargetOptions == true
end
```

The event handlers and cleanup thread are internal runtime contracts, not consumer exports. Prefer the native target API for registering options. / Os handlers e a thread são contratos internos, não exports de consumidor. Prefira a API de target nativo para registrar opções.

Dependencies / Dependências: ActiveBridges, FiveM network entity and state bag APIs, event dispatch and scheduler. No direct framework calls / Sem chamadas diretas a frameworks.

Validation / Validação: static source review only; example not runtime-tested. Public catalog reconciliation, client runtime audit, build and deployment pending. No functional code, layout or existing examples changed. / Revisão estática; exemplo sem teste em runtime. Reconciliação do catálogo público, auditoria do runtime cliente, build e publicação pendentes. Nenhum código funcional, layout ou exemplo existente alterado.
