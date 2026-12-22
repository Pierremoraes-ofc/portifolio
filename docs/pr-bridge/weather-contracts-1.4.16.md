# Weather adapters — 1.4.16

Source: [bridge/weather](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/weather). Static audit of eight Lua files.

## Client contracts

| Backend | GetResourceName() | ToggleSync(toggle) |
|---|---|---|
| default | default | Truthy: clears clock/weather overrides; falsy: overrides clock to 12:00:00 and sets persistent EXTRASUNNY. Optional debug log. No return. |
| cd_easytime | cd_easytime | TriggerEvent('cd_easytime:PauseSync',toggle), unchanged argument; no return |
| qb | qb-weathersync | Truthy triggers qb-weathersync:client:EnableSync, falsy DisableSync; no return |
| renewed | Renewed-Weathersync | Protected ToggleSync export with toggle==true; returns ok,result |

Default is local override logic, not an actual synchronization service. CD passes toggle to PauseSync without inversion; upstream semantics not verified. External client modules guard ActiveBridges.weather against backend; default does not.

Renewed client additionally exposes GetSnapshot(), GetCurrentRegion(), GetRegionFromCoords(coords), GetRegionalWeather() (calls GetCurrentRegionWeather), each returns ok,first native result. OnChange(fn) asserts function, registers pr_bridge:weather:changed and returns handler handle. Export helper requires exact started state, otherwise false,weather_resource_stopped; pcall returns false,error on exception. Native false does not change pcall success flag.

## Server selection

CD and QB server modules guard backend, log localized SUCCESS and return {}. Default server loads Renewed server module or {}; Renewed server has no activation guard, logs detection only when selected renewed. Consequently Default server operations depend on Renewed-Weathersync. No standalone server scheduler.

## Renewed server API

All export calls require exact started state, use pcall, preserve first native result only; return false,weather_resource_stopped or false,error on failure.

| Signature | Contract |
|---|---|
| GetResourceName() | Renewed-Weathersync |
| IsStarted() | exact resource started boolean |
| GetWeatherList() | true,table (non-table normalized to {}), or false,error |
| GetWeeklyForecast() | same normalization |
| GetRegionalWeather(regionId) | ok,result from native export |
| GetSnapshot() | ok,result from native export |
| GetState() | true,assembled state or false,error from list/snapshot |
| SetWeatherType(index,weatherType,match) | ok,result or fallback result; details below |
| SetEventTime(index,duration,match) | ok,result or fallback result; details below |
| AddWeatherEvent(weatherType,duration,index) | true,native truthy result; false,error or add_failed |
| RemoveWeatherEvent(index,match) | true,result or true,already_removed; false,error on removal export exception |
| SetTime(hour,minute) | ok and result~=false,result |
| SetTimeScale(scale) | ok and result~=false,result |
| SetFreezeTime(enabled) | after successful export, verifies snapshot.freezeTime==normalized enabled; returns verification boolean,original result |
| OnChange(fn) | AddEventHandler('pr_bridge:weather:changed',fn); returns handler handle; no explicit type assertion |

GetState returns weatherList,currentWeather=snapshot.weather,currentTime,timeScale,freezeTime and blackOut (literal true checks),splitRegions and regions from snapshot.weather. Snapshot shape assumed; malformed successful payload may raise. No native schema validation.

### Normalization

Index floor(tonumber or 0), below 1 -> nil. Duration floor numeric, clamp 1–1440. Hour clamp 0–23, minute 0–59. Time scale floor numeric, clamp 2000–60000. Boolean preserves boolean, otherwise lowercased tostring equals true/1/yes/sim. Weather type not validated. Units of duration/time scale depend on external provider, not asserted by adapter.

### Event resolution and fallback

resolveIndex first fetches list, prefers valid supplied index; then match table weather and numeric time equality; then first matching weather; otherwise false,weather_not_found. List error propagated by resolver.

SetWeatherType: index 1 calls native SetWeatherType(1,type), returns on truthy result; otherwise retries same export via setCurrentWeather, which accepts nil as success and ignores duration. Other indices resolve existing event; on resolution failure attempts AddWeatherEvent with normalized index and match.time normalized or 10. On resolved update exception returns false,error; on falsy result attempts add at resolved index. Successful add returns true,weatherType.

SetEventTime: index 1 first calls native SetEventTime with normalized duration; on failure gets snapshot and uses match.weather or snapshot.weather.weather to call setCurrentWeather. That helper does not apply duration, so reported success does not guarantee duration changed. Otherwise resolves index; missing event or falsy update can add event when match.weather provided, returning true,normalized duration. Without match returns false,resolution reason or weather_not_found. Resolved update exception returns false,error.

RemoveWeatherEvent: any resolution failure (including provider unavailable) becomes true,already_removed. Falsy native removal result also becomes true,already_removed. Export exception after successful resolution returns false,error. AddWeatherEvent requires truthy native result. SetTime and SetTimeScale accept nil as success if export did not throw. SetFreezeTime verifies snapshot even if native result false; malformed snapshot can raise.

### Aliases

getResourceName, isStarted, getWeatherList, getState, setWeatherType, setEventTime, addWeatherEvent, removeWeatherEvent, setTime, setTimeScale, setFreezeTime, getWeeklyForecast, getRegionalWeather point to corresponding PascalCase methods. No lowercase aliases for GetSnapshot or OnChange directly declared.

## Example / Exemplo

Given selected server adapter W:
```lua
local ok, state = W.GetState()
if ok then
    print(state.currentTime)
end
local changed, result = W.SetTime(18, 30)
```
W is the installed adapter table, not a global. Check availability and actual snapshot before relying on mutation success. No example executed.

## Notas PT-BR

Default client fixa meio-dia e EXTRASUNNY ao desativar sync; não implementa sincronização global. Default server delega ao Renewed. CD encaminha toggle diretamente ao evento PauseSync, sem inverter. Renewed client retorna sucesso de pcall, não necessariamente sucesso operacional. SetEventTime pode retornar sucesso sem alterar duração no fallback do primeiro evento. RemoveWeatherEvent pode mascarar indisponibilidade como already_removed. SetTime/SetTimeScale aceitam nil como sucesso. GetState pressupõe estrutura válida do snapshot. OnChange registra listener e retorna handle; emissão do evento não está implementada nesses arquivos. Auditoria estática dos oito arquivos, sem alteração funcional ou validação dos exports externos.
