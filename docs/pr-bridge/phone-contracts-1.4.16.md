# Phone adapters — 1.4.16

Source: [bridge/phones](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/phones). Ten files, five providers. Direct contracts before normalization. All mutations below discard native returns unless specified; no implicit confirmation.

## Client contracts

| Method | Default | LB | Okok | QS | Y |
|---|---|---|---|---|---|
| InPhone() | false | IsOpen() | LocalPlayer.state['okokPhone:isOpen'] | InPhone() | IsOpen() |
| SetCanOpenPhone(bool) | no-op | ToggleDisabled(not bool) | replicated state okokPhone:isDisable = not bool | SetCanOpenPhone(bool) | ToggleDisabled(not bool) |
| ClosePhone() | no-op | ToggleOpen(false) | closePhone() | ClosePhone() | ToggleOpen(false) |
| IsInCamera() | false | IsWalkingCamEnabled() or IsSelfieCam() | false | IsInCamera() | false |
| CreateCall(name,number,image,anonymous) | no-op | CreateCall({number=number,hideNumber=anonymous}) | createCall(number) | createCall(all four args) | CreateCall(number,{anonymous=anonymous}) |
| GetCall() | nil | {InCall=IsInCall()} | {InCall=isInCall()} | getCall() | {InCall=inCall,CallId=callId} from IsInCall() |
| EndCall() | no-op | checks IsInCall but does not end | endCall() | endCall() | CancelCall() |
| IsInCall() | false | IsInCall() | isInCall() | isInCall() | first IsInCall result |
| SetSOS(bool) | no-op | no-op | no-op | setSOS(bool) | no-op |

Native query results are not normalized. LB and Y ignore name/image; Okok ignores name/image/anonymous. Default no-op methods return no values. LB close event lb-phone:phoneToggled emits bridge:phone:handleClosePhone with {} when falsy open. Okok watches okokPhone:isOpen on any state bag (nil bag filter), emits same event with {} when falsy value, no local player filter. QS forwards qs-smartphone-pro:handleClosePhone meta unchanged. Y and Default register no close forwarding.

## Server contracts

| Method | Default | LB | Okok | QS | Y |
|---|---|---|---|---|---|
| GetPhoneNames() | {} | {} | {} | getPhoneNames() | {} |
| GetPhoneNumberFromIdentifier(identifier,mustBePhoneOwner) | false | GetEquippedPhoneNumber(source) | nil for string, else getPhoneNumberFromSource(source) | GetPhoneNumberFromIdentifier(both args) | GetEquippedPhoneNumber(source) if export member truthy, else nil |
| GetMetaFromSource(source) | false | GetSettings(number); numeric source first resolved via GetEquippedPhoneNumber | getImeiFromSource then getPhoneDataFromImei; false if no IMEI | getMetaFromSource(source) | attempts number lookup, always false |
| HasEmailAccount(source) | false | GetEmailAddress(phoneNumber) ~= nil | getEmailAddressFromSource(source) ~= nil | hasEmailAccount(source) | false |
| SetInJobDuty(source) | no-op | no-op | no-op | setInJobDuty(source) | no-op |
| RemoveFromJobDuty(source) | no-op | no-op | no-op | removeFromJobDuty(source) | no-op |
| IsInJobDuty(source) | false | false | false | isInJobDuty(source) | false |

Only QS forwards mustBePhoneOwner. LB email argument is phone number, not source; false native email counts as present in LB/Okok. Y export member truthiness is not reliable readiness validation; no pcall.

### SendSOSMessage(first,job,coords,messageType)

Default no-op. LB first=source; EmergencyNotification(source,{title='Emergency Alert',content='Emergency request from '..job,icon='warning'}); ignores coords/type. Okok first=source; emergencyNotify(source,coords), ignores job/type. QS first=phoneNumber; table coords JSON encoded, other values unchanged; sendSOSMessage(phoneNumber,job,coords,messageType). Y first=source; SendNotification({app='emergency',title='Emergency: '..job,text='Location: '..json.encode(coords),timeout=5000,icon='warning'},'source',source), ignores messageType.

### SendNewMessageFromApp(first,phoneNumber,message,appName)

Default no-op. LB first=target; SendNotification(target,{app=appName,title=appName,content=message}), ignores phoneNumber. Okok ignores first; pushNotifyViaPhoneNumber(phoneNumber,{app=appName,title=appName,message=message,type='normal'}). QS forwards all four args to sendNewMessageFromApp. Y first=target; string target selects phoneNumber routing, otherwise source; SendNotification({app=appName,title=appName,text=message,timeout=3000},toType,target), ignores second arg. No delivery confirmation.

## Default Forge NPWD context (server only)

GetActiveContext(source) converts via tonumber, rejects absent or <=0; checks forge-npwd state contains start (including starting). Protected getActivePhoneContext(source) returns table only on successful call, otherwise nil. No integer or finite check. GetActiveOwnerIdentifier(source) returns context.ownerIdentifier or nil. GetActiveDeviceId(source) returns context.deviceId or nil. Both independently query context, no cache. These methods are not directly declared in other four adapters.

## Activation

Non-default pairs guard ActiveBridges.phone exact adapter key and log localized server detection. Resource mappings lb_phone -> lb-phone, okok_phone -> okokPhone, qs_smartphone -> qs-smartphone-pro, y_phone -> yseries. Default no guard. No explicit aliases. Nine client names, twelve server names (including three Default context methods), 21 distinct names. External exports and event security not independently tested.

## Notas PT-BR

As assinaturas não são semanticamente idênticas: identificador, source e número variam por provider. LB EndCall não encerra chamada; Okok e Y não detectam câmera; apenas QS implementa diretamente SOS client e duty server. Y retorna false em metadata mesmo após consulta. Default consulta contexto Forge NPWD com pcall. Notificações e mutações não confirmam entrega ou sucesso. O evento de fechamento Okok não filtra o state bag local. Auditoria estática dos dez arquivos concluída; sem alteração funcional ou teste FiveM.
