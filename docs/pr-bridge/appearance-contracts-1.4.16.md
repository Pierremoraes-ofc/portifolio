# Appearance API — 1.4.16

Source: [bridge/appearance](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/appearance). Both files audited. This is a single-provider facade, not a multi-provider adapter factory.

## Provider discovery

api.lua loads contracts through PRCore.load("@pr_bridge/bridge/appearance/contracts"). getProvider() lazily subscribes once to onServerResourceStart/Stop or onClientResourceStart/Stop according to PRCore.context. Matching forge-appearance events update cached availability. If availability is nil, queries GetResourceState; starting returns nil without caching; other states cache whether exactly started. Returns "forge-appearance" when available, otherwise no value. Cached availability relies on resource events; no periodic polling or export existence check. No unsubscribe API.

## Forwarding contract

For each name in contracts[PRCore.context], generates api[name](...). If getProvider() unavailable returns nil,"appearance_provider_unavailable". Otherwise resolves exports["forge-appearance"] and calls provider[name](provider,...), preserving arguments and all native returns. No pcall, signature validation, permission enforcement, data conversion or fallback provider. Missing export or native exception propagates. Actual signatures and result schemas belong to forge-appearance; they cannot be inferred from this facade. Context must be client or server.

## Client methods (25)

| Method | Intended domain (name-based, not verified native signature) |
|---|---|
| getPedModel | Ped model |
| getPedComponents | Clothing components |
| getPedProps | Props/accessories |
| getPedHeadBlend | Head blend |
| getPedFaceFeatures | Facial features |
| getPedHeadOverlays | Head overlays |
| getPedHair | Hair |
| getPedAppearance | Appearance aggregate |
| setPlayerModel | Player model |
| setPedHeadBlend | Head blend |
| setPedFaceFeatures | Facial features |
| setPedHeadOverlays | Head overlays |
| setPedHair | Hair |
| setPedEyeColor | Eye color |
| setPedComponent | Single component |
| setPedComponents | Components |
| setPedProp | Single prop |
| setPedProps | Props |
| setPlayerAppearance | Player appearance |
| setPedAppearance | Ped appearance |
| setPedTattoos | Tattoos |
| startPlayerCustomization | Customization flow |
| OpenAdminMenu | Administration menu |
| Reapply | Reapplication |
| GetBaseDecorations | Base decorations |

## Server methods (8)

| Method | Intended domain (name-based) |
|---|---|
| IsAppearanceAdmin | Admin check |
| AppearanceInkStorage | Ink storage |
| ClothingCatalogImage | Catalog image |
| ClothingCatalogReference | Catalog reference |
| ImageGenerationBegin | Image generation start |
| ImageGenerationCheck | Image generation check |
| ImageGenerationFail | Image generation failure |
| ImageGenerationFinish | Image generation completion |

All 33 generated methods have the same forwarding contract above. Exact capitalization matters; no aliases declared. getProvider is available in both contexts. No implementation of image generation, tattoos, persistence or authorization is contained in these two files.

## Example

Given installed appearance API A:
```lua
local provider = A.getProvider()
if not provider then
    print("Appearance unavailable")
end
```
A denotes the installed table, not a new global. Native operation examples require verification against forge-appearance source.

## Notas PT-BR

A API centraliza 25 operações client e 8 server, mais getProvider compartilhada. O provider único é forge-appearance. A disponibilidade é armazenada em cache e atualizada por eventos de início/parada; starting não é armazenado. Ausência retorna nil,appearance_provider_unavailable nas operações encaminhadas. Argumentos e retornos nativos são preservados integralmente; exceções não são capturadas. Os nomes indicam domínio funcional, não comprovam assinaturas, permissões ou formatos de dados. A auditoria dos dois arquivos está completa; contratos nativos do recurso externo e testes FiveM permanecem pendentes. Nenhuma alteração funcional.
