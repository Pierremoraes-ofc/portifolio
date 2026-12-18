# Inventory compatibility installers and service routing — 1.4.16

Sources: [server installer](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/inventories/compat_install.lua), [client installer](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/inventories/compat_client_install.lua), [runtime](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/runtime/compat_services.lua).

## Server installer

install(I,backend,natives) mutates and returns I. natives defaults to {}. Replaces AddItems, RefreshItems, CreatePickup with variadic wrappers calling S.call('inventories',backend,name,natives[name],automatic[name],...). All provider returns including nil holes preserved. Native resolvers are zero-argument functions returning callable or nil,reason. These wrappers do not define a new operation-specific argument schema: configured exports must implement the corresponding normalized contract.

When backend=='ox' and ActiveBridges.frameworks=='qbx', automatic AddItems and RefreshItems route to forge-core exports CompatAddItems and CompatRefreshItems respectively. CreatePickup has no automatic provider. Automatic list captured at installation. GetCompatibilityCapabilities() resolves each operation and returns map of {available=boolean,provider=string}. It does not execute mutation; resolver exceptions are not protected here.

## Client installer

install(I,backend,natives) mutates and returns I. Captures declaration I.displayMetadata or I.DisplayMetadata; if it equals previously installed wrapper, restores previous declaration to avoid recursive wrapping. Native resolver prefers natives.displayMetadata() when present; otherwise accepts callable declaration not marked unavailable. Otherwise returns nil, diagnostic pointing to adapter client.lua. Replaces both capitalization variants with same wrapper; stores {wrapper,declaration} in I._compatDisplayMetadata. GetCompatibilityCapabilities() returns {displayMetadata={available=boolean,provider=string}}. No automatic service list. Reinstallation retains original declaration unless replaced by caller. A supplied native resolver returning nil does not fall back to declaration.

## Runtime functions

| Signature | Contract |
|---|---|
| S.callable(value) | true for function or table metatable with nonnil __call; false/nil otherwise (not strict boolean) |
| S.started(resource) | resource and state=='started'; nil/false possible |
| S.exported(resource,name) | nil unless started and __cfx_export_resource_name discovery returns callable and protected proxy lookup succeeds; returns wrapper calling proxy with exports[resource] receiver |
| S.unavailable(namespace,backend,operation,detail) | Returns function that raises diagnostic; registered in weak-key PRCore.compatUnavailableFunctions |
| S.isUnavailable(fn) | Literal boolean registry membership |
| S.resolve(namespace,backend,operation,native,automatic) | callable,provider label or nil,reason |
| S.call(namespace,backend,operation,native,automatic,...) | Protected resolution and invocation; preserves all successful returns via table.pack/unpack; raises on failure |

Resource maps: frameworks qbx→qbx_core, qb→qb-core, esx→es_extended, nd→ND_Core, ox→ox_core, tmc→core. Inventory ox→ox_inventory, qb→qb-inventory, ps→ps-inventory, core→core_inventory, jaksam→jaksam_inventory, origen→origen_inventory, quasar→qs-inventory, tgiann→tgiann-inventory, ak47→ak47_inventory, codem→codem-inventory.

## Resolution precedence

1. Config.compatServices[namespace][backend][operation], if nonnil.
2. Config.compatServices[namespace]['*'][operation], if nonnil.
3. Automatic provider list in order: starting blocks; started resolves export or blocks if missing; stopped/stopping blocks; other states continue.
4. Native resolver: callable returns native:backend; reason returned when unavailable.
5. No equivalent API diagnostic.

Explicit false disables operation. Explicit descriptor must be table with string resource/export. Invalid or unavailable configured provider blocks fallback. Provider labels configured:resource:export, service:resource:export, native:backend. No retry on false/nil native result or thrown mutation. Discovery uses CFX export event, not mutation execution. No polling/state bags.

## Configuration example

```lua
Config.compatServices = Config.compatServices or {}
Config.compatServices.inventories = {
    ['*'] = {
        RefreshItems = false,
    },
    ox = {
        AddItems = { resource = 'my_inventory_service', export = 'AddItems' },
    },
}
```

Illustrative custom resource/export names, not bundled services. Specific override wins over wildcard. A configured export must be started and implement the normalized operation. AddItems means item definition registration, not giving an item to a player.

## Failure contract

Diagnostic includes namespace.operation, invoking/current resource, active framework and inventory, reason. URLs in reason replaced with [url], reason truncated to 700 characters. Console print throttled per namespace:backend:operation to 30 seconds using GetGameTimer; every failed call still raises error(message,3). S.call catches resolver/provider exceptions and labels provider resolution failed/provider error. Capability query does not catch resolver exceptions. Native false/nil returned normally, not treated as exception.

## PT-BR

Os instaladores substituem as funções de compatibilidade e retornam a tabela original. A configuração específica prevalece sobre wildcard; false desativa explicitamente. O serviço automático Forge para OX/QBox impede fallback quando está iniciando, parado ou sem export. O client mantém a declaração original de displayMetadata para evitar recursão na reinstalação. GetCompatibilityCapabilities consulta disponibilidade atual, não confirma execução ou persistência. Falhas geram exceção; apenas a impressão no console tem limitação de 30 segundos. Não há tentativa de repetir mutações em outro provider. Auditoria estática dos três arquivos; integração em execução e ordem efetiva de bootstrap não revalidadas nesta etapa.
