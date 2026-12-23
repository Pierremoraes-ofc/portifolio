# Minigames — contracts (1.4.16)

Source: [bridge/minigames](https://github.com/Pierremoraes-ofc/pr_bridge/tree/main/bridge/minigames). Four adapters, eight Lua files. All server files return empty tables.

## Default
SkillCheck(difficulties,keys,options) returns boolean; concurrent check returns false. String difficulty lowercased; easy area72 speed0.8, medium50/1, hard34/1.3; unknown string retains label but medium values. Custom table label/difficulty/custom, areaSize or zoneSize clamped 10–90, speedMultiplier or speed clamped 0.15–5. Single custom table recognized only with areaSize or zoneSize; otherwise array expected. Default rounds easy,easy,hard. Keys string or array lowercased via tostring, empty removed; fallback w,a,s,d.
Options timeout milliseconds minimum3000 default60000, label default TESTE DE HABILIDADE, position from options or Bridge.settings.get("interface",{}).layout.skillCheck or bottom-center. Sets active state before focus and UI dispatch. Token resource:gameTimer:sequence. Events pr_bridge:ui:setKeyboardFocus and pr_bridge:ui:send action skillcheck:open with __resource,token,rounds,keys,timeout,label,position. Awaits promise. Result event pr_bridge:ui:skillcheck:result(resource,token,result,reason) accepts matching active resource/token only; literal true success. onResourceStop matching resource ends false. Timer timeout+1000 ends false; stale timer ignored. Finish clears active, sends skillcheck:close with token, clears keyboard focus, resolves promise; debug logs non-success reason. No protected setup or finish, so errors can strand state/promise. No server validation.
CancelSkillCheck() false if inactive, otherwise finishes false and returns true. SkillCheckActive() boolean. Aliases skillCheck,cancelSkillCheck,skillCheckActive share original functions.
Start(config,mode) normalizes non-table config to {}, uses difficulties/difficulty and keys, optional dificultMinigame table chooses vehiParked for parked or vehiCarjack (Lua and/or fallback if parked missing), overrides fields from selected table, passes entire config as options.

## Glitch
Start(config,mode) uses config or {}, selects dificultMinigame.vehiParked for parked else vehiCarjack, fallback {} (parked missing falls through). game defaults Lockpick, case-sensitive. Resolves glitch-minigames then glitch-minigame only exact started; missing raises error even for unknown game. No ActiveBridges guard. Every game returns literal native true as success; unknown false. All arguments below are fields of selected data unless quoted or noted.
| Game | Export | Ordered arguments |
| --- | --- | --- |
| BarHit | StartBarHitGame | rounds,speed,zoneSize,maxFailures,timeLimit |
| SkillCheck | StartSkillCheckGame | speed,timeLimit,zoneSize,perfectZoneSize,maxFailures,randomizeZone |
| NumberUp | StartNumberUpGame | count,timeLimit,gridCols,maxMistakes |
| ComboInput | StartComboInputGame | rounds,comboLength,timePerCombo,maxFailures,lengthIncrease |
| HoldZone | StartHoldZoneGame | "E",rounds,speed,zoneSize,perfectZoneSize,maxFailures,max(3,floor((timeLimit or 10000)/1000)) |
| WireConnect | StartWireConnectGame | wireCount,timeLimit |
| SimonSays | StartSimonSaysGame | rounds,flashSpeed,flashGap,timeLimit,maxMistakes |
| AimTest | StartAimTestGame | targetsToHit,maxMisses,targetLifetime,targetSize,timeLimit |
| CircleClick | StartCircleClickGame | rounds,rotationSpeed,targetZoneSize,maxFailures,speedIncrease,randomizeDirection |
| Lockpick | StartLockpickGame | rounds,sweetSpotSize,maxFailures,shakeRange,lockTime |
| Keymash | StartSurgeOverride | keyPressValue,decayRate |
| Untangle | StartUntangleGame | nodeCount,timeLimit |
| Pairs | StartPairsGame | gridSize,timeLimit,maxAttempts |
| MemoryColors | StartMemoryColorsGame | gridSize,memorizeTime,answerTime,rounds |
| Fingerprint | StartFingerprintGame | timeLimit,showAlignedCount,showCorrectIndicator |
| CodeCrack | StartCodeCrackGame | timeLimit,digitCount,maxAttempts |
| FirewallPulse | StartFirewallPulse | requiredHacks,initialSpeed,maxSpeed,timeLimit |
| BackdoorSequence | StartBackdoorSequence | totalStages,keysPerStage,timeLimit |
| Rhythm | StartCircuitRhythm | lanes,noteSpeed,noteSpawnRate,requiredNotes,maxWrongKeys,maxMissedNotes |
| Memory | StartMemoryGame | gridSize,squareCount,rounds,showTime,maxWrongPresses |
| SequenceMemory | StartSequenceMemoryGame | gridSize,rounds,showTime,delayBetween,maxWrongPresses |
| VerbalMemory | StartVerbalMemoryGame | maxStrikes,wordsToShow,wordDuration |
| NumberedSequence | StartNumberedSequenceGame | gridSize,sequenceLength,rounds,showTime,guessTime,maxWrongPresses |
| SymbolSearch | StartSymbolSearchGame | gridSize,shiftInterval,timeLimit,minKeyLength,maxKeyLength |
| VarHack | StartVarHack | blocks,speed |
| PipePressure | StartPipePressureGame | gridSize,timeLimit |
| WordCrack | StartWordCrackGame | timeLimit,wordLength,maxAttempts |
| Balance | StartBalanceGame | timeLimit,driftSpeed,sensitivity,greenZoneWidth,yellowZoneWidth,driftRandomness,maxDangerTime |
| BruteForce | StartBruteForce | numLives |
| DataCrack | StartDataCrack | difficulty |
| CircuitBreaker | StartCircuitBreaker | levelNumber,difficultyLevel,delayStartMs,minFailureDelayTimeMs,maxFailureDelayTimeMs,disconnectChance,disconnectCheckRateMs,minReconnectTimeMs,maxReconnectTimeMs |
| FleecaDrilling | StartDrilling | none |
| PlasmaDrilling | StartPlasmaDrilling | difficulty numeric default5 clamped1–10 |

Plasma requests anim@heists@fleeca_bank@drilling and hei_prop_heist_drill via pr_lib, warms VAULT_LASER scaleform for up to 10000ms polling50ms, releases scaleform on timeout and raises. Protected export call releases scaleform then rethrows on failure. Model/animation release not implemented here. Helper contains Fleeca branch but actual Fleeca dispatch directly calls zero-argument export. Other exports unprotected; no independent timeout/cancel. External parameter units/ranges not established except explicit transformations.

## MHacking
Module nil unless ActiveBridges.minigames == mhacking. Start(config,mode) selects data as Glitch, lowercases game default lockpick. Maps lockpick->Lockpick, chopping->Chopping, pincracker->PinCracker, roofrunning->RoofRunning, thermite->Thermite, terminal->Terminal. Each receives entire data table, literal true success, unknown false. No per-call resource state check or pcall. External schema not established.

## Ox Lib
Module nil unless ActiveBridges.minigames == ox_lib. Start(config,mode) reads difficulties/difficulty and keys; if dificultMinigame truthy, selected parked/carjack overrides only singular difficulty and keys. Calls lib.skillCheck(difficulties or {easy,easy,hard},keys or {w,a,s,d}); returns literal true comparison. No options forwarding, per-call availability check or pcall. Does not expose direct cancel/active methods.

## Example
```lua
-- Loaded Default adapter reference
local success = minigame.SkillCheck({
  "easy", { areaSize = 40, speedMultiplier = 1.2 }, "hard"
}, {"w","a","s","d"}, {timeout=30000,label="Skill check"})
```
## PT-BR
Quatro adapters e oito arquivos auditados. Default possui quatro métodos e três aliases, normalização de dificuldade, foco NUI, token de sessão, timeout e cancelamento. Glitch possui 33 modalidades com parâmetros ordenados na tabela; MHacking seis; Ox Lib encaminha Skill Check. Todos normalizam sucesso para true literal. Nenhum método server-side nesses arquivos; resultados client-side não constituem validação autoritativa. Contratos externos e testes FiveM pendentes. Nenhuma alteração funcional.
