# Fuel adapters — 1.4.16

Source: [bridge/fuel](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/fuel). Static audit of eight Lua files, four providers. Contracts describe direct adapter functions before normalization.

## Client API

| Backend | GetResourceName() | GetFuel(vehicle) | SetFuel(vehicle,amount,type) |
|---|---|---|---|
| default | standalone | GetVehicleFuelLevel(vehicle) | Native SetVehicleFuelLevel; clamps numeric amount to 0–100; true after call, false if entity absent |
| cdn | cdn-fuel | exports['cdn-fuel']:GetFuel(vehicle) | exports['cdn-fuel']:SetFuel(vehicle,amount); no return |
| lc_fuel | lc_fuel | exports['lc_fuel']:GetFuel(vehicle) | exports['lc_fuel']:SetFuel(vehicle,amount); no return |
| legacyfuel | LegacyFuel | exports['LegacyFuel']:GetFuel(vehicle) | exports['LegacyFuel']:SetFuel(vehicle,amount); no return |

GetFuel returns 0.0 when DoesEntityExist(vehicle) is false for every provider; otherwise returns native result without normalization. Zero does not distinguish an absent entity from an empty tank. No vehicle-type validation, network ownership check, or protected export call. External SetFuel checks entity existence, returns no values if absent, and discards native return if present. Default SetFuel(vehicle,amount) has only two declared parameters; tonumber(amount) or 0.0 then math.min/max clamps range, adds 0.0 before native call. True indicates call completed, not persistence or replication confirmation.

External SetFuel accepts third optional type argument but never uses it. Comments mention ti_fuel and RON91; no ti_fuel adapter exists in this directory and no fuel-type default is applied by these implementations. External amount is forwarded unchanged. Resource names and capitalization are exact.

## Server API and activation

cdn, lc_fuel and legacyfuel client/server modules return early unless ActiveBridges["fuel"] matches respective backend. Their server modules log SUCCESS with Lang:t('Debug.FuelDetected', {fuel=...}) using CDN Fuel, LC Fuel, Legacy Fuel respectively and return empty tables. Default client has no activation guard in its own file; default server returns {}. No direct server fuel methods, aliases, callbacks, persistence, or consumption implementation in these files. Loader selection and external resource behavior are separate contracts.

## Usage / Utilização

Given an installed client fuel adapter F:

```lua
local resource = F.GetResourceName()
local level = F.GetFuel(vehicle)
F.SetFuel(vehicle, 75.0)
```

F denotes the selected adapter table, not a new global. Do not require a truthy SetFuel result across providers. Validate entity and amount at caller boundary when uniform behavior is required. No runtime example executed.

## Contratos PT-BR

| Função | Comportamento |
|---|---|
| GetResourceName() | Identificador exato do recurso; standalone no Default |
| GetFuel(vehicle) | Nível retornado pelo provider; 0.0 se entidade inexistente |
| SetFuel(vehicle,amount) | Default converte valor, limita entre 0 e 100 e retorna true/false |
| SetFuel(vehicle,amount,type) | CDN, LC e Legacy encaminham vehicle e amount; ignoram type e não retornam confirmação |

Os quatro providers são client-side para operações de combustível. Os módulos server não implementam leitura ou alteração de nível. Não existe confirmação de persistência ou sincronização de rede nesses wrappers. Não confundir comentário sobre ti_fuel com suporte efetivo. Auditoria estática dos oito arquivos; sem testes FiveM ou alteração funcional.
