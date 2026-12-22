# Housing and Realtor — 1.4.16

Source: [bridge/housing](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/housing). Both files audited. Two complementary provider facades, not interchangeable backends.

## Lifecycle and forwarding

api.lua loads contracts through PRCore.load('@pr_bridge/bridge/housing/contracts'). Availability is cached independently per resource. On first availability query installs one context-specific onServerResourceStart or onClientResourceStart handler, invalidating matching cache entries, and an onResourceStop handler setting matching entries false (same stop event name in both contexts). No unsubscribe or periodic polling. When cache absent, starting returns false without caching; otherwise caches exact started check. Event delivery in each runtime is not tested.

housing.getProvider() returns forge-housing if available, otherwise no value. housing.realtor.getProvider() similarly returns forge-realtor. Each declared operation accepts ... and returns nil,'housing_provider_unavailable' if unavailable; otherwise calls exports[resource][name](provider,...), preserving all arguments and returns. No pcall, validation, authorization, fallback or conversion. Missing exports and native errors propagate. Exact native signatures and schemas require external source verification. Names below indicate intended domain, not verified native semantics.

## Housing client (30 forwarded methods)

| Method | Domain |
|---|---|
| ApplyHousingPhotoDecor | Photo decoration |
| CancelIPLPreview | IPL preview cancellation |
| CanOpenOwnerTablet | Owner tablet availability |
| CanUsePropertyUtility | Utility availability |
| CaptureHygienePoint | Hygiene point capture |
| CloseSecurityCamera | Camera closure |
| CreateTempShell | Temporary shell creation |
| DespawnTempShell | Temporary shell removal |
| DoorRegistrationVersion | Door registration version |
| GetApartment | Apartment lookup |
| GetApartments | Apartment list |
| GetCurrentPropertyUtilities | Current property utilities |
| GetHygieneAnimation | Hygiene animation |
| GetHygieneStatus | Hygiene status |
| GetProperties | Property list |
| GetProperty | Property lookup |
| GetShellData | Shell data |
| GetShells | Shell list |
| HideSecurityPanel | Security panel |
| LoadHousingIPL | IPL loading |
| MoveHygieneWater | Water movement |
| OpenPropertyFurniture | Furniture interface |
| PreviewIPLDecor | IPL decor preview |
| ReceiveIPLDecor | IPL decor reception |
| ResolveHygienePose | Hygiene pose |
| ScaleHygieneWater | Water scaling |
| SetPropertyZoneDebug | Zone debugging |
| StartHygieneWater | Water start |
| StopHygieneWater | Water stop |
| ViewSecurityCamera | Camera viewing |

Additional client-only enterProperty(propertyId,...): if forge-housing unavailable returns false,'housing_provider_unavailable'; otherwise dispatches TriggerServerEvent('forge-housing:server:enterProperty',propertyId,...) and returns true. This confirms dispatch only, not admission, ownership or server authorization.

## Housing server (32 forwarded methods)

| Method | Domain |
|---|---|
| DeleteFurniture | Furniture deletion |
| DeleteFurnitureCategory | Category deletion |
| DeleteRealtorProperty | Realtor property deletion |
| DispatchPoliceForProperty | Police dispatch |
| GetApartments | Apartment list |
| GetFurnitureCatalog | Furniture catalog |
| GetHotelNames | Hotel names |
| GetProperties | Property list |
| GetPropertyWaypoint | Property waypoint |
| GetRealtorPropertySummaries | Realtor property summaries |
| GetRealtorResidents | Resident list |
| GetShells | Shell list |
| HousingServicePrices | Service prices |
| HousingTaxSettings | Tax settings |
| InteriorSelection | Interior selection |
| IsOwner | Ownership check |
| IsPropertyUtilityAvailable | Utility availability |
| ListEnterprises | Enterprise list |
| ManageDoorPairs | Door pair management |
| ManageHygienePoints | Hygiene point management |
| ManageIPLPrices | IPL prices |
| ManagePropertyDoors | Property door management |
| ManageRealtorResident | Resident management |
| PlayerHasPropertyUtility | Player utility access |
| RemovePropertyOwner | Owner removal |
| ReportSecurityDoorBreach | Security breach reporting |
| SaveEnterprise | Enterprise saving |
| SaveRealtorProperty | Property saving |
| UpsertFurniture | Furniture upsert |
| UpsertFurnitureCategory | Category upsert |
| getMainDoor | Main door |
| registerProperty | Property registration |

## Realtor nested API

housing.realtor client: OpenHotelCatalog, OpenOwnerTablet, OpenPropertyDetails.
housing.realtor server: GetPaymentsType, IsPaymentTypeAllowed, ReadGalleryImage, SaveGalleryImage.
All follow same forwarding contract; no direct payment processing or file storage implementation here.

## Example

Given installed client housing table H:
```lua
if H.getProvider() then
    local dispatched, reason = H.enterProperty(propertyId)
end
local realtor = H.realtor.getProvider()
```
H is an illustrative variable, not a new global. No aliases declared. 30+32 housing and 3+4 realtor forwarded context entries = 69; two getProvider functions each available in both contexts and one client enterProperty = 74 context-specific entries. Three housing names occur in both contexts (GetApartments, GetProperties, GetShells).

## Notas PT-BR

Housing e Realtor possuem disponibilidade independente. A API encaminha argumentos e retornos nativos sem validação ou captura de exceções. enterProperty confirma apenas disparo do evento, não entrada efetiva. Persistência, propriedade, permissões, pagamentos, interiores, móveis e segurança são responsabilidades dos recursos externos; seus contratos detalhados não podem ser deduzidos apenas dos nomes. Auditoria estática dos dois arquivos concluída, sem testes FiveM ou alteração funcional.
