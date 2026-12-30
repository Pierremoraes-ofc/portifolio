# PR Bridge 1.4.16 — Compatibility bootstrap / Inicialização de compatibilidade

Sources / Fontes: [dispatcher](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/compat/loader.lua) blob `9860b5b0febf9af21e27b8ef5995fabc1860d9c1`; [manifest](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/fxmanifest.lua) blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## PT-BR
O manifesto carrega o dispatcher por último nas listas cliente e servidor. Os scripts compartilhados são declarados na ordem core, locale, config, debug, init, player_lifecycle e notifications/cl_events. O dispatcher não declara funções próprias nem exports; delega a PRCore.load. As condições abaixo descrevem apenas a solicitação de carregamento, não garantem sucesso do host.

| ID | Host | Condição |
|---|---|---|
| D01 | bridge.compat.ox_lib.ox_host | Config.compatOx_lib == true |
| D02 | bridge.compat.esx.host | Config.compatFramework truthy e diferente de 'off' |
| D03 | bridge.compat.qb.host | D02 e Config.compatQBCore ~= false (nil também passa) |
| D04 | bridge.compat.qbx.host | D02 e ActiveBridges existente com frameworks == 'forge' |

D04 não depende de D03. A fachada ESX não exige que o framework ativo seja ESX; preservar exemplos existentes em QBCore conforme confirmação do mantenedor. Não confundir fachada com framework original. As identidades provide são estáticas: ox_lib, ox_target, es_extended, qb-core, qbx_core. Alterar Config não desativa provide; ao coexistir com originais, revisar as declarações correspondentes conforme comentários do manifesto. Não há declaração dependency explícita nesse manifesto; isso não implica ausência de dependências em runtime. A página NUI é interface/loader/index.html; o manifesto inclui assets Vue e Svelte.

## EN-US
The manifest loads the dispatcher last in both client and server script lists. Shared scripts are declared in this order: core, locale, config, debug, init, player_lifecycle and notifications/cl_events. The dispatcher declares no functions or exports of its own; it delegates to PRCore.load. The following conditions describe load requests, not successful host initialization.

| ID | Host | Condition |
|---|---|---|
| D01 | bridge.compat.ox_lib.ox_host | Config.compatOx_lib == true |
| D02 | bridge.compat.esx.host | Config.compatFramework truthy and not 'off' |
| D03 | bridge.compat.qb.host | D02 and Config.compatQBCore ~= false (nil also passes) |
| D04 | bridge.compat.qbx.host | D02 and ActiveBridges exists with frameworks == 'forge' |

D04 does not depend on D03. The ESX facade does not require ESX as the active framework; preserve existing QBCore examples as confirmed by the maintainer. A facade is not the original framework. Static provide identities are ox_lib, ox_target, es_extended, qb-core and qbx_core. Changing Config does not disable provides; when coexisting with original resources, review the corresponding declarations as instructed by manifest comments. No explicit dependency declaration appears in this manifest; runtime dependencies may still exist. The NUI page is interface/loader/index.html; Vue and Svelte assets are included.

## Coverage ledger / Registro de cobertura

| Module | Context | Reviewed definitions | New catalog signatures | Status |
|---|---|---:|---:|---|
| bridge/compat/loader.lua | client + server | 0 | 0 | Complete static dispatcher review / revisão estática completa do dispatcher |
| fxmanifest.lua | manifest | 0 | 0 | Bootstrap and provides reviewed / inicialização e provides revisados |

D01–D04 are branch identifiers, not API signatures. Host internals and PRCore.load require separate reconciliation. / D01–D04 identificam ramos, não assinaturas de API. Internos dos hosts e PRCore.load exigem conciliação separada.

Static audit only; no runtime, build, navigation or deployment validation claimed. / Auditoria estática; sem alegação de validação em runtime, build, navegação ou publicação.
