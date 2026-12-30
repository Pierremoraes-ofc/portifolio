# PR Bridge 1.4.16 — Compatibility dispatcher / Despachante de compatibilidade

Sources / Fontes: [bridge/compat/loader.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/compat/loader.lua), blob `9860b5b0febf9af21e27b8ef5995fabc1860d9c1`; [fxmanifest.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/fxmanifest.lua), blob `16451bce0e7e07e370cc9c168fc015ce52aa99b4`.

## Coverage / Cobertura

| ID | Load target | Predicate | Context |
|---|---|---|---|
| compat-loader:1 | bridge.compat.ox_lib.ox_host | Config.compatOx_lib == true | Client + server |
| compat-loader:2 | bridge.compat.esx.host | Config.compatFramework truthy and not 'off' | Client + server |
| compat-loader:3 | bridge.compat.qb.host | Predicate 2 and Config.compatQBCore ~= false | Client + server |
| compat-loader:4 | bridge.compat.qbx.host | Predicate 2 and ActiveBridges exists and ActiveBridges.frameworks == 'forge' | Client + server |

Four dispatch branches, zero declared callable signatures, aliases or exports in this file. Do not increment the 1,341 signature count. / Quatro ramos de despacho, zero assinaturas invocáveis, aliases ou exports declarados neste arquivo. Não incrementar a contagem de 1.341 assinaturas.

## PT-BR

O manifesto executa o loader como último script explicitamente listado tanto no cliente quanto no servidor. O despachante depende de Config e PRCore.load já disponíveis. ActiveBridges é consultado condicionalmente. A ordem de chamadas é ox, ESX, QB e QBX. A primeira condição exige booleano true; a segunda aceita qualquer valor truthy diferente da string 'off'; a terceira só exclui false, portanto nil não desativa QB. A condição QBX é independente de compatQBCore, mas subordinada à condição de framework. O loader não declara funções nem captura retornos de PRCore.load; não contém tratamento explícito de erros. O comportamento interno dos hosts e do carregador exige auditoria própria.

As identidades provide do manifesto (ox_lib, ox_target, es_extended, qb-core, qbx_core) são estáticas, não condicionadas por Config. Os comentários do manifesto orientam desabilitar as identidades correspondentes ao usar recursos originais em paralelo. Desativar um host em runtime não remove automaticamente um provide. Não confundir identidade de recurso com export ou garantia de equivalência de API. A fachada ESX não é condicionada diretamente ao framework ativo; preservar os contratos e exemplos existentes, inclusive o uso em QBCore confirmado pelo mantenedor.

## EN-US

The manifest executes the loader as the last explicitly listed script on both client and server. The dispatcher requires Config and PRCore.load to be available already. ActiveBridges is consulted conditionally. Call order is ox, ESX, QB, then QBX. The first condition requires boolean true; the second accepts any truthy value other than the string 'off'; the third excludes only false, so nil does not disable QB. The QBX condition is independent of compatQBCore but nested under the framework condition. The loader declares no functions and captures no PRCore.load return values; it contains no explicit error handling. Host internals and loader semantics require separate audits.

Manifest provide identities (ox_lib, ox_target, es_extended, qb-core, qbx_core) are static, not conditional on Config. Manifest comments instruct disabling matching identities when deploying original resources alongside PR Bridge. Disabling a host at runtime does not automatically remove a provide. Resource identity is not an export or a guarantee of API equivalence. The ESX facade is not directly gated by the active framework; preserve existing contracts and examples, including QBCore usage confirmed by the maintainer.

## Lua — diagnostic illustration / Ilustração diagnóstica

```lua
-- Internal context after Config initialization / Contexto interno após inicialização
local frameworkEnabled = Config.compatFramework and Config.compatFramework ~= 'off'
print('ESX host requested:', not not frameworkEnabled)
print('QB host requested:', not not (frameworkEnabled and Config.compatQBCore ~= false))
print('QBX host requested:', not not (frameworkEnabled and ActiveBridges and ActiveBridges.frameworks == 'forge'))
```

Static review; diagnostic is illustrative, not runtime-tested. No functional code or existing examples changed. Public catalog integration and host-level audit remain pending. / Revisão estática; diagnóstico ilustrativo, sem teste em runtime. Nenhum código funcional ou exemplo existente alterado. Integração ao catálogo público e auditoria dos hosts pendentes.
