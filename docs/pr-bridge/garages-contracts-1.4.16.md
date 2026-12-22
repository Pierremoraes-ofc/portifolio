# Garages — 1.4.16

Source: [bridge/garages](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/garages). Static audit of both files. Client and server factories accept api. This layer manages property garages, not general vehicle ownership or persistence.

## Provider selection (both contexts)

getProvider() reads GetConvar('pr_bridge:garage','auto') each call. Priority: forge-garage, jg-advancedgarages, qbx_garages, qb-garages. Exact started state required. Forced value must exactly match supported resource; no fallback if forced resource unavailable. Returns resource name or no value. No cached selection or aliases.

## Client

### createPropertyGarage(options,done)

Forge: registers forge_garage:client:propertyGarageCreated listener and calls native createPropertyGarage(options,callback). Either completion removes listener and invokes done(result) once, adding provider to result.draft when present. Returns native started result; falsy removes listener without calling done. No timeout, correlation ID or protected export call; concurrent unrelated events may complete wrong request.

Other providers: requires selected provider and options.placeCoords function, otherwise false. Calls placeCoords(); non-table -> done({success=false,cancelled=true}), returns true. Table -> done({success=true,draft={provider=selected,coords=coords,label=options.label}}), returns true. No coordinate validation at this stage. done must be callable.

### commitPropertyGarageDraft(options)

Uses options.draft or {}; selected=draft.provider or getProvider(). Requires selected resource started, else {success=false,message='O sistema de garagem selecionado não está iniciado.'}. Does not check draft provider against supported list. Forge calls native commitPropertyGarageDraft(options); on truthy result.success replaces result.data with {provider=selected,name=result.garage,public=true}; returns native result. Others require draft.coords x/y/z convertible by tonumber, else {success=false,message='Posição de garagem inválida.'}. Returns {success=true,data={provider=selected,name='property-'..propertyId..'-garage',x=c.x,y=c.y,z=c.z,h=c.h or 0,length=c.length or 3,width=c.width or 5}}. Preserves original coordinate values; no persistence operation or finite/range validation here.

### registerProperty(options)

Uses current provider (not data.provider), options.data or {}. No provider or Forge -> no return; Forge owns saved zones. Requires x/y/z convertible to numbers; constructs vec4 from original values and h default 0. Name defaults property-<propertyId>-garage.

* JG: api.target.addBoxZone with size (width default 5,length default 3,3.5), rotation heading. Two options, distance 3, canInteract=options.canAccess; onSelect rechecks canAccess then dispatches jg-advancedgarages:client:open-garage(name,'car',coords) or jg-advancedgarages:client:store-vehicle(name,'car'). Returns {provider,target}.
* QBX: calls options.registerServer() if present, ignores return; returns {provider}.
* QB: triggers qb-garages:client:addHouseGarage(propertyId,{takeVehicle=coords,type='house',label=options.label}); api.zones.box size (length+5,width+5,3.5), heading; enter/exit dispatch qb-garages:client:setHouseGarage(propertyId,true/false). Returns {provider,zone,propertyId}. No explicit canAccess check in QB branch.

### unregisterProperty(handle)

Nil handle -> no operation. Removes target via api.target.removeZone, zone via zone:remove(), QB house garage via qb-garages:client:removeHouseGarage(propertyId). No return. No explicit QBX server unregister or Forge deletion.

## Server

### registerProperty(options)

Only selected qbx_garages; otherwise false. Requires options.data and truthy x/y/z (zero valid); no numeric conversion/validation. Calls RegisterGarage('housegarage-'..propertyId,{label=options.label,vehicleType='car',accessPoints={{coords=vec4(...),spawn=same}},canAccess=options.canAccess}). Returns true after call, discards native result. No protected call or persistence confirmation.

### validateLink(propertyId,data)

Non-table or data.provider differs from current provider -> false. Forge reads exports['forge-garage']:Garage(), indexes data.name, requires entry.propertyGarage and stringified id equality. Other providers require x,y,z,h convertible to number, not NaN and abs <=20000; returns selected~=nil. No existence, ownership or permission validation for non-Forge links. Heading is required here even though client draft defaults it. No pcall.

## Example / Exemplo

Given installed server API G and property data:
```lua
local provider = G.getProvider()
local valid = G.validateLink(propertyId, data)
```
G denotes installed table, not a global. Authorization and persistence must be handled by responsible server resource.

## Notas PT-BR

Cinco funções client e três server, incluindo getProvider em ambos (sete nomes distintos). Seleção dinâmica por convar e estado started. Forge possui fluxo próprio de criação e commit; demais providers geram dados de vínculo. JG usa target, QB usa zonas, QBX registra no servidor. Validação de vínculo Forge confere propriedade registrada; demais apenas validam coordenadas e provider. Não há garantia de persistência, propriedade veicular ou autorização geral. Listener Forge não tem correlação ou timeout; registro QBX ignora retorno nativo. Nenhum código funcional alterado; exports externos e execução FiveM não testados.
