# PR Bridge 1.4.16 — Compatibility dispatcher / Despachante de compatibilidade

Source / Fonte: [bridge/compat/loader.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/compat/loader.lua), blob `9860b5b0febf9af21e27b8ef5995fabc1860d9c1`. Manifest / Manifesto: `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## PT-BR

O manifesto executa este despachante por último nas listas client e server, após os shared scripts. Não carrega diretamente os hosts opcionais. O módulo depende de Config e PRCore.load; ActiveBridges é consultado com proteção contra nil/false. Não declara funções, exports, eventos, aliases ou retornos próprios. As quatro chamadas abaixo são referências delegadas, não novas assinaturas públicas.

| ID | Argumento string de PRCore.load | Condição |
|---|---|---|
| CL01 | bridge.compat.ox_lib.ox_host | Config.compatOx_lib == true |
| CL02 | bridge.compat.esx.host | Config.compatFramework truthy e diferente de 'off' |
| CL03 | bridge.compat.qb.host | CL02 habilitado e Config.compatQBCore ~= false |
| CL04 | bridge.compat.qbx.host | CL02 habilitado e ActiveBridges truthy com frameworks == 'forge' |

A ordem é ox, ESX, QB, QBX. O gate ox é independente do gate de framework. O gate QBX não depende de compatQBCore; desabilitar QB não desabilita QBX em Forge. O teste de QB aceita nil, pois apenas false explícito desativa. Os resultados das chamadas são descartados; erros não são tratados localmente. O contrato de retorno de PRCore.load pertence ao core. O despachante não distingue client/server; os hosts devem implementar suas próprias particularidades. O carregamento ESX não exige framework ativo ESX, portanto não contradiz a portabilidade ESX sobre QBCore confirmada pelo mantenedor. Isso não comprova isoladamente todos os contratos dos hosts.

Exemplo de configuração ilustrativo (não executar o despachante manualmente):

```lua
Config.compatOx_lib = true
Config.compatFramework = 'on'
Config.compatQBCore = false
```

Pelos gates deste arquivo, ox e ESX são solicitados, QB não, e QBX somente se ActiveBridges.frameworks for 'forge'. O valor 'on' ilustra apenas a condição local; a validade global dos valores deve ser conferida no config/core. As identidades provide do manifesto são estáticas e devem ser alinhadas à implantação: desabilitar um host não remove automaticamente seu alias de resource.

## EN-US

The manifest runs this dispatcher last in both client and server script lists, after shared scripts. It does not directly start optional hosts from the manifest. The module depends on Config and PRCore.load; ActiveBridges is checked against nil/false before indexing. It declares no functions, exports, events, aliases or own return values. The four calls below are delegated references, not new public signatures.

| ID | PRCore.load string argument | Condition |
|---|---|---|
| CL01 | bridge.compat.ox_lib.ox_host | Config.compatOx_lib == true |
| CL02 | bridge.compat.esx.host | Config.compatFramework truthy and not 'off' |
| CL03 | bridge.compat.qb.host | CL02 enabled and Config.compatQBCore ~= false |
| CL04 | bridge.compat.qbx.host | CL02 enabled and ActiveBridges truthy with frameworks == 'forge' |

Order is ox, ESX, QB, QBX. The ox gate is independent of the framework gate. The QBX gate does not depend on compatQBCore; disabling QB does not disable QBX on Forge. The QB check accepts nil because only explicit false disables it. Call results are discarded; errors are not handled locally. The return contract of PRCore.load belongs to the core. The dispatcher does not distinguish client/server; hosts must implement their own context-specific behavior. ESX loading does not require ESX as the active framework, consistent with maintainer-confirmed ESX portability over QBCore. This alone does not establish every host contract.

Illustrative configuration (do not run the dispatcher manually):

```lua
Config.compatOx_lib = true
Config.compatFramework = 'on'
Config.compatQBCore = false
```

Under this file's gates, ox and ESX are requested, QB is not, and QBX is requested only when ActiveBridges.frameworks is 'forge'. The value 'on' illustrates only the local condition; global configuration validity must be checked against config/core. Manifest provide identities are static and must match deployment: disabling a host does not automatically remove its resource alias.

## Coverage / Cobertura

Module fully reviewed statically / Módulo integralmente revisado estaticamente. Context: client and server. Four delegated call sites CL01–CL04; zero declared signatures, exports, events or aliases. No additions to the 1,341 public catalog entries. Example not runtime-tested / Exemplo não executado. Site integration and global reconciliation pending / Integração ao site e reconciliação global pendentes.
