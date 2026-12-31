# PR Bridge 1.4.16 — Manifest / Manifesto

Source / Fonte: [fxmanifest.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/fxmanifest.lua), blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`. Static review / Revisão estática: 2026-12-31.

## PT-BR

O manifesto declara GTA V, Cerulean, Lua 5.4 e OAL experimental. Não declara dependências obrigatórias por diretiva dependency; isso não implica ausência de dependências dos adapters em runtime.

As identidades estáticas provide são ox_lib, ox_target, es_extended, qb-core e qbx_core. O manifesto não lê Config em runtime. Conforme seus comentários, ao utilizar os recursos originais, desabilite as identidades correspondentes para evitar conflito; para ox_lib/ox_target, considere também compatOx_lib=false. Isso não invalida a utilização de fachadas ESX em QBCore confirmada pelo mantenedor.

Ordem declarada compartilhada: bridge/core.lua → bridge/locale.lua → bridge/config.lua → bridge/debug.lua → bridge/init.lua → bridge/player_lifecycle.lua → bridge/notifications/cl_events.lua.

Servidor: bridge/version.lua → bridge/notifications/bubble_server.lua → bridge/targets/native/runtime_server.lua → interface/server/config.lua → bridge/compat/loader.lua.

Cliente: bridge/targets/native/runtime_client.lua → bridge/targets/native/defaults.lua → bridge/targets/native/compat_qtarget.lua → bridge/interact/runtime_client.lua → bridge/notifications/bubble_client.lua → interface/client/host.lua → bridge/compat/loader.lua.

A página NUI declarada é interface/loader/index.html. O pacote inclui distribuições Vue e Svelte (HTML, JS, CSS, SVG e WebP), imagens PNG de interação, dados JSON da interface e traduções JSON da compatibilidade ox_lib. A inclusão em files não equivale à execução automática. Entradas públicas empacotadas incluem init.lua, imports.lua (ESX), modules/*.lua (QBX), imports e shared/locale.lua (QB).

## EN-US

The manifest declares GTA V, Cerulean, Lua 5.4 and experimental OAL. No mandatory dependency directive is declared; this does not imply that adapters have no runtime dependencies.

Static provide identities are ox_lib, ox_target, es_extended, qb-core and qbx_core. The manifest cannot read runtime Config. As its comments instruct, disable matching identities when deploying original resources to avoid conflicts; for ox_lib/ox_target also consider compatOx_lib=false. This does not invalidate ESX facade usage on QBCore confirmed by the maintainer.

Declared shared order: bridge/core.lua → bridge/locale.lua → bridge/config.lua → bridge/debug.lua → bridge/init.lua → bridge/player_lifecycle.lua → bridge/notifications/cl_events.lua.

Server: bridge/version.lua → bridge/notifications/bubble_server.lua → bridge/targets/native/runtime_server.lua → interface/server/config.lua → bridge/compat/loader.lua.

Client: bridge/targets/native/runtime_client.lua → bridge/targets/native/defaults.lua → bridge/targets/native/compat_qtarget.lua → bridge/interact/runtime_client.lua → bridge/notifications/bubble_client.lua → interface/client/host.lua → bridge/compat/loader.lua.

The declared NUI page is interface/loader/index.html. Packaged assets include Vue and Svelte distributions (HTML, JS, CSS, SVG and WebP), interaction PNGs, interface JSON data and ox_lib compatibility JSON translations. Inclusion in files does not mean automatic execution. Packaged public entrypoints include init.lua, imports.lua (ESX), modules/*.lua (QBX), imports and shared/locale.lua (QB).

## Coverage ledger / Registro de cobertura

| ID | Source | Scope / Escopo | Status |
|---|---|---|---|
| MAN-01 | fxmanifest.lua | Metadata / Metadados | static reviewed |
| MAN-02 | fxmanifest.lua | Static identities / Identidades estáticas | static reviewed |
| MAN-03 | fxmanifest.lua | Shared, server, client load declarations / Declarações de carga | static reviewed |
| MAN-04 | fxmanifest.lua | NUI and packaged files / Arquivos empacotados | static reviewed |

Signature increment / Incremento de assinaturas: **0**. Manifest directives are not PR Bridge Lua API signatures. No runtime tests, public catalog integration, image validation, build or deployment are asserted by this record. / Este registro não comprova testes em runtime, integração ao catálogo público, validação de imagens, build ou publicação.
