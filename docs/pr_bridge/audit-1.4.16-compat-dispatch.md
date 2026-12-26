# PR Bridge 1.4.16 — Compatibility dispatcher / Despachante de compatibilidade

Sources / Fontes: `bridge/compat/loader.lua` blob `9860b5b0febf9af21e27b8ef5995fabc1860d9c1`; `fxmanifest.lua` blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## PT-BR

O manifesto executa o despachante no final das listas de scripts cliente e servidor, em vez de iniciar diretamente cada adapter opcional. O despachante não declara funções nem exports próprios. Os quatro registros abaixo são chamadas de carregamento, não novas assinaturas do catálogo.

| ID | Módulo carregado | Condição |
|---|---|---|
| CD01 | `bridge.compat.ox_lib.ox_host` | `Config.compatOx_lib == true` |
| CD02 | `bridge.compat.esx.host` | `Config.compatFramework` verdadeiro em Lua e diferente de `'off'` |
| CD03 | `bridge.compat.qb.host` | condição CD02 e `Config.compatQBCore ~= false` (inclusive nil) |
| CD04 | `bridge.compat.qbx.host` | condição CD02, `ActiveBridges` verdadeiro e `ActiveBridges.frameworks == 'forge'` |

A ordem é CD01, CD02, CD03, CD04, quando habilitados. Cada chamada passa uma string de caminho pontuado para `PRCore.load`; o despachante não utiliza seu retorno. A fachada ESX não exige que o framework ativo seja ESX. Não confundir a condição de carregamento com garantia de compatibilidade de cada método. A compatibilidade ESX sobre QBCore confirmada pelo mantenedor deve ser preservada.

As identidades `provide` do manifesto são estáticas: `ox_lib`, `ox_target`, `es_extended`, `qb-core`, `qbx_core`. O manifesto orienta desativar as identidades correspondentes quando se utilizam os recursos originais; mudar Config em runtime não altera `provide`. Não se deve interpretar esses aliases como dependências obrigatórias.

## EN-US

The manifest runs the dispatcher last in both client and server script lists instead of directly starting each optional adapter. The dispatcher declares no functions or exports of its own. The four records below are loading call sites, not new catalog signatures.

| ID | Loaded module | Condition |
|---|---|---|
| CD01 | `bridge.compat.ox_lib.ox_host` | `Config.compatOx_lib == true` |
| CD02 | `bridge.compat.esx.host` | `Config.compatFramework` is Lua-truthy and differs from `'off'` |
| CD03 | `bridge.compat.qb.host` | CD02 condition and `Config.compatQBCore ~= false` (including nil) |
| CD04 | `bridge.compat.qbx.host` | CD02 condition, truthy `ActiveBridges`, and `ActiveBridges.frameworks == 'forge'` |

The order is CD01, CD02, CD03, CD04 when enabled. Each call passes a dotted module path string to `PRCore.load`; the dispatcher does not consume its return value. The ESX facade does not require ESX to be the active framework. Do not confuse loading conditions with guarantees about individual method compatibility. Preserve maintainer-confirmed ESX-on-QBCore compatibility.

Manifest `provide` identities are static: `ox_lib`, `ox_target`, `es_extended`, `qb-core`, `qbx_core`. The manifest instructs operators to disable corresponding identities when using original resources; changing runtime Config does not alter `provide`. These aliases are not mandatory dependencies.

## Coverage / Cobertura

- `bridge/compat/loader.lua`: complete static review of four loading call sites; zero declared signatures / revisão estática integral de quatro chamadas; zero assinaturas declaradas.
- Manifest identities: five reviewed / cinco revisadas.
- Runtime, individual host contracts, catalog reconciliation and website integration: pending / pendentes.
- No functional changes or runtime tests / sem alterações funcionais ou testes em runtime.

## Configuration cross-check / Conferência da configuração

Source / Fonte: `bridge/config.lua` blob `839ae910b6a3598feff7e225b3dd960546f81ab7`.

PT-BR: CD04 independe de CD03: desabilitar compatQBCore não impede o carregamento QBX quando o backend ativo é Forge. Os padrões são compatFramework = 'forge', compatOx_lib = true e compatQBCore = true. A convar `forge:kernel` igual à string `true` força Config.Framework para `forge` quando GetConvar existe. Isso não altera diretamente as condições CD01–CD04. O exemplo abaixo desativa os quatro pontos de carregamento, mas não os provides estáticos; é ilustrativo, não testado em runtime.

EN-US: CD04 is independent of CD03: disabling compatQBCore does not prevent QBX loading when Forge is active. Defaults are compatFramework = 'forge', compatOx_lib = true and compatQBCore = true. The `forge:kernel` convar equal to the string `true` forces Config.Framework to `forge` when GetConvar exists. This does not directly change the CD01–CD04 conditions. The example below disables all four loading sites but not static provides; illustrative, not runtime-tested.

```lua
Config.compatFramework = 'off'
Config.compatOx_lib = false
```
