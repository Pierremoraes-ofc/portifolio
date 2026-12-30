# PR Bridge 1.4.16 — Glitch minigames / Minijogos Glitch

Source / Fonte: [bridge/minigames/glitch/client.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/minigames/glitch/client.lua), blob 2a8036b5e2368c5f7d067abaca7ec3b3a4e26784.

## Coverage / Cobertura

| ID | Signature | Context / Contexto | Classification / Classificação |
|---|---|---|---|
| GL01 | getResourceName() | Client | Private helper / Auxiliar privado |
| GL02 | startDrill(glitch, game, difficulty) | Client | Private helper / Auxiliar privado |
| GL03 | minigame.Start(config, mode) | Client | Returned module method / Método do módulo retornado |

No Cfx exports or aliases declared by this file. External exports below are dependencies, not additional PR Bridge signatures. / Nenhum export Cfx ou alias declarado neste arquivo. Exports externos abaixo são dependências, não assinaturas adicionais do PR Bridge.

## GL01

PT-BR: Sem parâmetros. Retorna o nome do primeiro recurso iniciado, priorizando glitch-minigames sobre glitch-minigame; nil se nenhum estiver iniciado.
EN-US: No parameters. Returns the first started resource name, preferring glitch-minigames over glitch-minigame; nil if neither is started.

## GL02

PT-BR: glitch é o proxy de exports, game é string, difficulty é dificuldade encaminhada. Solicita dicionário de animação e modelo via pr_lib, aquece scaleform VAULT_LASER para PlasmaDrilling ou DRILLING nos demais casos, aguarda até 10 segundos em intervalos de 50 ms. Libera scaleform em falha de carregamento ou após chamada protegida do export; propaga erro. Retorna true somente se export retornar true. A rota pública FleecaDrilling não usa este auxiliar.
EN-US: glitch is the exports proxy, game is a string, difficulty is forwarded. Requests animation dictionary and model through pr_lib, warms VAULT_LASER for PlasmaDrilling or DRILLING otherwise, waits up to 10 seconds at 50 ms intervals. Releases scaleform on loading failure or after protected export call; propagates errors. Returns true only if export returns true. The public FleecaDrilling route does not use this helper.

## GL03

PT-BR: config é tabela opcional, mode seleciona vehiParked quando igual a parked e disponível, senão vehiCarjack ou tabela vazia. Preserva grafia dificultMinigame. game padrão Lockpick. Recurso externo precisa estar iniciado, inclusive para nome de jogo desconhecido. Retorna booleano estrito; jogo desconhecido retorna false, erros externos podem propagar. FleecaDrilling chama StartDrilling sem argumentos. PlasmaDrilling usa auxiliar GL02 com dificuldade convertida em número, padrão 5, limitada a 1–10.
EN-US: config is an optional table, mode selects vehiParked when equal to parked and available, otherwise vehiCarjack or an empty table. Preserves dificultMinigame spelling. Default game is Lockpick. External resource must be started even for an unknown game name. Returns strict boolean; unknown game returns false, external errors may propagate. FleecaDrilling calls StartDrilling with no arguments. PlasmaDrilling uses GL02 with numeric difficulty, default 5, clamped to 1–10.

## Dispatch matrix / Matriz de encaminhamento

Argument names refer to fields of the selected difficulty table, in exact forwarding order. External defaults and types are not inferred. / Nomes dos argumentos referem-se aos campos da tabela de dificuldade selecionada, na ordem exata de encaminhamento. Tipos e padrões externos não são inferidos.

| game | External export / Export externo |
|---|---|
| BarHit | `StartBarHitGame(rounds, speed, zoneSize, maxFailures, timeLimit)` |
| SkillCheck | `StartSkillCheckGame(speed, timeLimit, zoneSize, perfectZoneSize, maxFailures, randomizeZone)` |
| NumberUp | `StartNumberUpGame(count, timeLimit, gridCols, maxMistakes)` |
| ComboInput | `StartComboInputGame(rounds, comboLength, timePerCombo, maxFailures, lengthIncrease)` |
| HoldZone | `StartHoldZoneGame("E", rounds, speed, zoneSize, perfectZoneSize, maxFailures, math.max(3, math.floor(((timeLimit or 10000) / 1000))))` |
| WireConnect | `StartWireConnectGame(wireCount, timeLimit)` |
| SimonSays | `StartSimonSaysGame(rounds, flashSpeed, flashGap, timeLimit, maxMistakes)` |
| AimTest | `StartAimTestGame(targetsToHit, maxMisses, targetLifetime, targetSize, timeLimit)` |
| CircleClick | `StartCircleClickGame(rounds, rotationSpeed, targetZoneSize, maxFailures, speedIncrease, randomizeDirection)` |
| Lockpick | `StartLockpickGame(rounds, sweetSpotSize, maxFailures, shakeRange, lockTime)` |
| Keymash | `StartSurgeOverride(keyPressValue, decayRate)` |
| Untangle | `StartUntangleGame(nodeCount, timeLimit)` |
| Pairs | `StartPairsGame(gridSize, timeLimit, maxAttempts)` |
| MemoryColors | `StartMemoryColorsGame(gridSize, memorizeTime, answerTime, rounds)` |
| Fingerprint | `StartFingerprintGame(timeLimit, showAlignedCount, showCorrectIndicator)` |
| CodeCrack | `StartCodeCrackGame(timeLimit, digitCount, maxAttempts)` |
| FirewallPulse | `StartFirewallPulse(requiredHacks, initialSpeed, maxSpeed, timeLimit)` |
| BackdoorSequence | `StartBackdoorSequence(totalStages, keysPerStage, timeLimit)` |
| Rhythm | `StartCircuitRhythm(lanes, noteSpeed, noteSpawnRate, requiredNotes, maxWrongKeys, maxMissedNotes)` |
| Memory | `StartMemoryGame(gridSize, squareCount, rounds, showTime, maxWrongPresses)` |
| SequenceMemory | `StartSequenceMemoryGame(gridSize, rounds, showTime, delayBetween, maxWrongPresses)` |
| VerbalMemory | `StartVerbalMemoryGame(maxStrikes, wordsToShow, wordDuration)` |
| NumberedSequence | `StartNumberedSequenceGame(gridSize, sequenceLength, rounds, showTime, guessTime, maxWrongPresses)` |
| SymbolSearch | `StartSymbolSearchGame(gridSize, shiftInterval, timeLimit, minKeyLength, maxKeyLength)` |
| VarHack | `StartVarHack(blocks, speed)` |
| PipePressure | `StartPipePressureGame(gridSize, timeLimit)` |
| WordCrack | `StartWordCrackGame(timeLimit, wordLength, maxAttempts)` |
| Balance | `StartBalanceGame(timeLimit, driftSpeed, sensitivity, greenZoneWidth, yellowZoneWidth, driftRandomness, maxDangerTime)` |
| BruteForce | `StartBruteForce(numLives)` |
| DataCrack | `StartDataCrack(difficulty)` |
| CircuitBreaker | `StartCircuitBreaker(levelNumber, difficultyLevel, delayStartMs, minFailureDelayTimeMs, maxFailureDelayTimeMs, disconnectChance, disconnectCheckRateMs, minReconnectTimeMs, maxReconnectTimeMs)` |
| FleecaDrilling | `StartDrilling()` |
| PlasmaDrilling | `StartPlasmaDrilling(difficulty)` via GL02 |

HoldZone uses literal E and converts timeLimit from milliseconds to whole seconds, minimum 3, default 10000 ms. / HoldZone usa E literal e converte timeLimit de milissegundos para segundos inteiros, mínimo 3, padrão 10000 ms.

## Lua

Assumes the returned module has already been loaded as minigame in a client coroutine. / Pressupõe módulo retornado já carregado como minigame em coroutine cliente.

```lua
local success = minigame.Start({ game = 'FleecaDrilling' }, 'parked')
local plasma = minigame.Start({
    game = 'PlasmaDrilling',
    dificultMinigame = { vehiParked = { difficulty = 5 } }
}, 'parked')
```

Static review only; no runtime test or public catalog reconciliation. Three named signatures, 33 dispatch routes; do not add routes to the 1,341-signature total. / Revisão estática, sem teste em runtime ou reconciliação do catálogo público. Três assinaturas nomeadas, 33 rotas; não somar rotas ao total de 1.341 assinaturas.
