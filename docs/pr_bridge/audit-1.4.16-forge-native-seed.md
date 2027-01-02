# PR Bridge 1.4.16 — Forge native seed

Source / Fonte: [bridge/forge_native_seed.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/forge_native_seed.lua), blob `ae5ef24ea3faca2a69906f70a9547e051f5947e8`.

PT-BR: Entrada interna para inicialização física no recurso forge-core, após raw125.Prepare. Não é uma API genérica de framework nem um export Cfx. Não deve ser invocada diretamente por consumidores ESX/QBCore. Isso não altera os contratos das fachadas existentes.

EN-US: Internal physical initialization entry for the forge-core resource after raw125.Prepare. It is neither a generic framework API nor a Cfx export. ESX/QBCore consumers should not invoke it directly. Existing facade contracts are unchanged.

| ID | Signature | PT-BR | EN-US |
|---|---|---|---|
| FNS01 | returned function(raw, options) | Exige raw local preparado, identidade PRCore.forgeRawEntry e RPC correspondente; options tabela com isCurrent função e campos public, nativeCache, events, inventoryBridgeProbe verdadeiros. Retorna os resultados da fábrica native_seed; falhas de assert propagam erro. | Requires prepared local raw entry, matching PRCore.forgeRawEntry and RPC identity; options table with isCurrent function and truthy public, nativeCache, events, inventoryBridgeProbe fields. Returns native_seed factory results; assertion failures propagate. |
| FNS02 | factory(path) | Auxiliar privado: caminho relativo a forge-core; lê, compila em modo texto com _ENV e executa chunk; retorna resultados do chunk; erros propagados. | Private helper: forge-core-relative path; reads, compiles in text mode with _ENV and executes chunk; returns chunk results; errors propagate. |
| FNS03 | isCurrent() | Callback interno: retorna booleano, exige identidade raw atual e options.isCurrent() exatamente true. | Internal callback: returns boolean, requires current raw identity and options.isCurrent() exactly true. |
| FNS04 | getSource() | Callback interno sem parâmetros; retorna valor atual de source, sem conversão. | Internal zero-argument callback; returns current source value without conversion. |
| FNS05 | loadPR(path, environment) | Callback interno; delega a PRCore.load com ambiente fornecido ou _ENV; propaga retornos e erros. | Internal callback; delegates to PRCore.load with supplied environment or _ENV; propagates results and errors. |

## Dependencies / Dependências

PT-BR: Carrega kernel/entry/native_seed.lua e kernel/entry/native_factory_registry.lua de forge-core. Injeta PRCore, raw.RPC, json, _ENV, load, coroutine.running e referências às natives GetCurrentResourceName, IsDuplicityVersion, LoadResourceFile, SaveResourceFile, Wait, CreateThread, SetTimeout, GetGameTimer, GetConvar e GetConvarInt. Não impõe lado cliente/servidor neste arquivo; exige nome do recurso forge-core. Nenhum alias ou export declarado.

EN-US: Loads kernel/entry/native_seed.lua and kernel/entry/native_factory_registry.lua from forge-core. Injects PRCore, raw.RPC, json, _ENV, load, coroutine.running and native references GetCurrentResourceName, IsDuplicityVersion, LoadResourceFile, SaveResourceFile, Wait, CreateThread, SetTimeout, GetGameTimer, GetConvar and GetConvarInt. This file does not enforce client/server side; it requires resource name forge-core. No aliases or exports declared.

## Lua example / Exemplo Lua

Internal precondition illustration only / Apenas ilustração de pré-condições internas; not a standalone invocation / não é chamada independente.

```lua
local function prepared(raw)
    return GetCurrentResourceName() == 'forge-core'
        and PRCore.forgeRawEntry == raw
        and PRCore.forgeOwnedCallbacks == raw.RPC
        and raw.Progress().phase == 'prepared'
end
```

## Coverage / Cobertura

FNS01–FNS05: five distinct callable definitions (one returned entry, one private helper, three injected callbacks), bilingual static review. No runtime test, no public catalog count increment until reconciliation, no functional changes. Downstream factory contracts and public site integration remain pending.

FNS01–FNS05: cinco definições chamáveis distintas (uma entrada retornada, um auxiliar privado, três callbacks injetados), revisão estática bilíngue. Sem teste em runtime, sem incremento no catálogo público até reconciliação, sem alterações funcionais. Contratos das fábricas dependentes e integração ao site público pendentes.
