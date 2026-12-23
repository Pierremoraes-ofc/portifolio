# Developer tools — PR Bridge 1.4.16
Static reference: editorCamera/client.lua (36ceed9), gizmo/client.lua (670b0e4), devlaser/client.lua (0547356), devtools/client.lua (3147a34); editorCamera/server.lua and gizmo/server.lua return empty tables. Client-only functionality. This is a public method inventory and selected contract review, not an exhaustive audit of every internal rendering algorithm.

## Editor Camera
getCameraTargetPosition(): vector3 or nil, prefers gizmo position. updateCameraPosition(), handleCameraControls(), cursorLock(), smoothTransitionToEntity(entity,targetRadius): no explicit return. start(targetEntity): boolean, false invalid entity. stop(): boolean, delegates active freecam stop. startFreecam(options): state; playerPed defaults local, coords/heading optional, cameraHeight12, cameraPitch-70,fov60,lookAt,transitionMs,moveSpeed .6,mouseSensitivity8. updateFreecam(state,moveSpeed): state, including inactive state. getFreecamTargetCoords(state,options): coords,hit,entity; invalid state nil,false,nil; distance200,flags1,ignoreEntity-1, miss returns destination,false,nil. stopFreecam(state,immediate): boolean. isFreecamActive(): boolean. MirrorOffset and MirrorRotation are auxiliary globals, not table methods.

## Gizmo
start(entity,callback,offset,options): session or false; options-table overload start(entity,options), or options in offset slot if not vector-like. Invalid entity/attachment false. Existing active session stopped. Defaults translate/local, zero offset, editor camera enabled, radius2, precisionSpeed1, managedControls/managedPrecision/restoreOnCancel/autoStop/UI enabled, preview disabled, inputDelay180ms. Options followAttachment, onUpdate,onConfirm,onCancel,onFinish,precisionModeProvider,onPrecisionModeChange,onFreeCameraModeChange,handlePrecisionToggle,freeCameraMode,allowFreeCameraToggle,useEditorCamera/editorCamera,editorCameraRadius,showPreview,previewTitle,title,precisionMode,precisionSpeed,managedControls,managedPrecision,restoreOnCancel,autoStop,ui/showUi,inputDelay.
await(entity,callback,offset,options): confirmed result,result or nil,result; start failure nil,{confirmed=false,cancelled=true,reason='start_failed'}. Alias use. finish(confirmed,reason): result or previous result; cancellation restores original transform by default, including attachment local transform; missing attachment forces attachment_lost. Calls onConfirm/onCancel then onFinish, autoStop after75ms. confirm(reason) default enter; cancel(reason) default backspace. stop() no explicit return. Result fields confirmed,cancelled,reason,entity,coords/position,rotation,heading,offset,mode,space,precision,precisionSpeed,attachment. getResult() last result. isActive() enabled and existing entity, not necessarily active session. NUI update throttled80ms; runAction debounced90ms. Frame loop protected per operation. Ordinary entity disappearance and attachment loss are not handled identically; attachment loss explicitly cancels. No server authorization implied.
getDisplayBasis(): three vectors; getGizmoPosition(): world position; setOffset(off) no return; getOffset() vector; getGizmoWorldPosition() vector/nil. focusEditorCamera(silent),releaseEditorCamera(silent): boolean. getAttachmentTransform(): copied position/rotation table or nil; setAttachmentTransform(position,rotation): boolean. setBeforeTransformCallback(callback),setPrecisionModeProvider(callback): no explicit return. isPrecisionMode(),isFreeCameraMode(): boolean; setFreeCameraMode(enabled,silent),toggleFreeCameraMode(),setPrecisionMode(enabled,silent),togglePrecisionMode(): resulting boolean (freecam can reject). getPrecisionSpeed(),setPrecisionSpeed(value),adjustPrecisionSpeed(delta): number. toggleMode(): mode. getSpeedModifier(): .1 or1. getMousePosition(): x,y. getAxisDirection(axis,keepSign),getPlaneNormal(plane): vector; getRotationRingBasis(axis): three vectors; getColorAlpha(axisName,colorSet): RGBA. checkPointNearMouse,checkLineSegment,checkLineSegmentNearMouse,checkPlane,checkCenterSquare: hit,distance (miss999). setCoords(x,y,z),placeEntityOnGround(): boolean. HandlePropControls returns seven updated input values; HandlePrecisionRotation returns rotation,rotated. getPreviewData(): table/nil; buildPreviewText/buildEntityInfoText(): string/nil. Other drawing/update methods primarily side effects, not independent session APIs. config is live GizmoConfig reference.

### Complete declared Gizmo method index (86)
- `Gizmo.getDisplayBasis()`
- `Gizmo.getGizmoPosition()`
- `Gizmo.setOffset(off)`
- `Gizmo.getOffset()`
- `Gizmo.getGizmoWorldPosition()`
- `Gizmo.focusEditorCamera(silent)`
- `Gizmo.releaseEditorCamera(silent)`
- `Gizmo.getAttachmentTransform()`
- `Gizmo.setAttachmentTransform(position, rotation)`
- `Gizmo.getResult()`
- `Gizmo.isActive()`
- `Gizmo.buildResult(confirmed, reason)`
- `Gizmo.updateNui(force)`
- `Gizmo.openModalUi()`
- `Gizmo.closeModalUi()`
- `Gizmo.finish(confirmed, reason)`
- `Gizmo.confirm(reason)`
- `Gizmo.cancel(reason)`
- `Gizmo.runAction(action, reason)`
- `Gizmo.handleSessionInput()`
- `Gizmo.await(entity, callback, offset, options)`
- `Gizmo.start(entity, callback, offset, options)`
- `Gizmo.stop()`
- `Gizmo.setBeforeTransformCallback(callback)`
- `Gizmo.ResetPrecisionKeys()`
- `Gizmo.HasPrecisionRotationInput()`
- `Gizmo.isPrecisionMode()`
- `Gizmo.isFreeCameraMode()`
- `Gizmo.setFreeCameraMode(enabled, silent)`
- `Gizmo.toggleFreeCameraMode()`
- `Gizmo.applyControlLocks()`
- `Gizmo.setPrecisionMode(enabled, silent)`
- `Gizmo.togglePrecisionMode()`
- `Gizmo.setPrecisionModeProvider(callback)`
- `Gizmo.getPrecisionSpeed()`
- `Gizmo.setPrecisionSpeed(value)`
- `Gizmo.adjustPrecisionSpeed(delta)`
- `Gizmo.handlePrecisionToggleInput()`
- `Gizmo.handlePrecisionSpeedInput()`
- `Gizmo.handleInstructionalActions()`
- `Gizmo.toggleMode()`
- `Gizmo.getSpeedModifier()`
- `Gizmo.getMousePosition()`
- `Gizmo.getAxisDirection(axis, keepSign)`
- `Gizmo.getPlaneNormal(plane)`
- `Gizmo.getRotationRingBasis(axis)`
- `Gizmo.getColorAlpha(axisName, colorSet)`
- `Gizmo.checkPointNearMouse(worldPoint, mx, my)`
- `Gizmo.checkLineSegment(from, to, mx, my, samples)`
- `Gizmo.checkLineSegmentNearMouse(from, to, mx, my, threshold)`
- `Gizmo.checkPlane(mx, my, center, planeName)`
- `Gizmo.checkCenterSquare(mx, my, center)`
- `Gizmo.updateHover(mx, my)`
- `Gizmo.beginAxisDrag(axis, mx, my)`
- `Gizmo.setCoords(x, y, z)`
- `Gizmo.placeEntityOnGround()`
- `Gizmo.updateAxisDrag(mx, my)`
- `Gizmo.beginPlaneDrag(plane, mx, my)`
- `Gizmo.beginFreeDrag(mx, my)`
- `Gizmo.updateFreeDrag(mx, my)`
- `Gizmo.updatePlaneDrag(mx, my)`
- `Gizmo.beginRotationDrag(axis, mx, my)`
- `Gizmo.updateRotationDrag(mx, my)`
- `Gizmo.drawArrow(origin, axis, colorSet)`
- `Gizmo.drawPlaneSquare(origin, plane, colorSet, isFacing)`
- `Gizmo.drawCenterSquare(origin)`
- `Gizmo.drawRotationHandle(point, color)`
- `Gizmo.drawRotationArrow(origin, dir, color)`
- `Gizmo.drawRotationAxisGuides(origin)`
- `Gizmo.drawRotationRing(origin, axis, colorSet, distance)`
- `Gizmo.drawViewRotationRing(origin)`
- `Gizmo.drawActiveRotation(origin)`
- `Gizmo.drawDragLine()`
- `Gizmo.handleTranslation(dx, dy)`
- `Gizmo.draw()`
- `Gizmo.updatePrecision()`
- `Gizmo.update()`
- `Gizmo.HandlePropControls(offsetForward, offsetRight, offsetZ, rotX, rotY, rotZ, manualZ, precisionMode, speedMultiplier)`
- `Gizmo.HandlePrecisionRotation(rotation, rotSpeed, normalizeFn)`
- `Gizmo.getPreviewData()`
- `Gizmo.buildPreviewText()`
- `Gizmo.buildEntityInfoText()`
- `Gizmo.drawPreview(force)`
- `Gizmo.hidePreview()`
- `Gizmo.invalidateKeybinds()`
- `Gizmo.drawKeybinds()`

## DevLaser
inspectEntity(entity): entity data from readEntityData; getTarget(): live target; requestControl(entity,timeout): delegates network control helper; logEntityAction(action,entity,value,extra): payload; moveWithGizmo(entity): boolean; isActive(): boolean; start(options): true, idempotent when active; stop(silent): false inactive or true, protected onStop callback; toggle(options): delegates start/stop. Options pointOnly, distance, onStop. Raycast branch defaults12 or1000 depending implementation. Aliases Start,Stop,Toggle,IsActive,GetTarget,InspectEntity,MoveWithGizmo; drawEntityBox references bounding box renderer. Client tools that mutate entities require trusted developer access; no server authorization guaranteed by module name or admin-mode log.

## DevTools
drawModelBoxAtCoords(options): true, coords/position,type/placementType default object, heading/rotation0, model/modelHash, entityCentered, RGBA defaults34,197,94,230. drawPedBox(coords,heading,model,options): true, mutates options, type ped, entityCentered default true.
stop(): boolean, false if no active session.
drawPolyzone3D(options,cb): boolean start; cb or options.callback, result,zoneBounds on completion or nil on cancellation. freezePlayer default true, heightStep .25, minimumHeight .5, selectionRadius .65, wallHeight2.5,moveSpeed .6.
drawSphereZone3D(options,cb): boolean start; callback result or nil; freezePlayer default true,moveSpeed .6,radius2,minRadius .25,maxRadius200,radiusStep .25,heightOffset0.
startEntityPlacement(placementType,modelName,maxSlots,cb,options): boolean start, callback result or nil. Defaults object, prop_barrel_02a; vehicle pounder; ped a_m_m_business_01. options type/model/maxSlots/callback,freezePlayer default true,models,scrollAdjustsHeight,modelCycleWithArrows,preview default true,animations,animationIndex default1. placeVehicle/placePed/placeObject(modelName,maxSlots,cb,options) delegate. placeAnimatedPed(modelName,maxSlots,animations,cb,options) sets animations, showPlacementGuides default false, delegates ped placement. Aliases DrawPolyzone3D,DrawSphereZone3D,DrawModelBoxAtCoords,DrawPedBox,StartEntityPlacement,PlaceAnimatedPed,createPolyzone,createSphereZone,drawSphereZone,drawModelBox,drawPedWireframe,createPlacement. Boolean start is not completion confirmation.
## Example
```lua
local result, status = pr_lib.fivem.gizmo.await(entity, {
    restoreOnCancel = true,
    precisionMode = true
})
if result then print(result.coords, result.rotation) end
```
## PT-BR
Inventário dos métodos declarados e contratos principais de câmera, gizmo, laser e ferramentas de posicionamento. Seis arquivos identificados; revisão estática parcial das implementações internas. Sem alteração funcional, testes de execução, sincronização do catálogo ou build.
