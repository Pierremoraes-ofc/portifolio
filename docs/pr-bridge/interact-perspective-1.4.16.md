# Interact — perspectiva / perspective (1.4.16)

Fonte / Source: [bridge/interact/perspective.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/interact/perspective.lua), blob `4826e4d38873352a2934df9bde9128d48647251c`. Manifest version / versão: 1.4.16.

## Registro de cobertura / Coverage ledger

Contexto: cliente, carregado por PRCore.load("bridge.interact.perspective")() no runtime de Interact. Nenhum export, evento ou alias público. Cinco contratos internos, não adicionados ao total público de 1.341.
Context: client, loaded by PRCore.load("bridge.interact.perspective")() in the Interact runtime. No public export, event or alias. Five internal contracts, not added to the public total of 1,341.

| ID | Signature | Return | PT-BR | EN-US |
|---|---|---|---|---|
| IP01 | finite(value:any, fallback:any?) | number or fallback | Converte com tonumber; rejeita nil, NaN e infinitos. | Converts with tonumber; rejects nil, NaN and infinities. |
| IP02 | bounded(value:any, fallback:number, minimum:number, maximum:number) | number | Limita o valor finito ou fallback ao intervalo. | Clamps finite value or fallback to interval. |
| IP03 | factory() | table | Cria sampler independente com estado privado e métodos reset/update. | Creates independent sampler with private state and reset/update methods. |
| IP04 | sampler.reset() | number (0) | Limpa yaw inicial e tempo; zera ângulo e alvo. | Clears initial yaw and time; zeros angle and target. |
| IP05 | sampler.update(config:table, yaw:number|string, now:number|string) | number | Calcula inclinação visual em graus, arredondada a três casas. | Computes visual tilt in degrees, rounded to three decimals. |

## Configuração / Configuration

| Field | Default | Range | PT-BR / EN-US |
|---|---|---|---|
| perspectiveEnabled | — | true | Somente true habilita / Only true enables |
| perspectiveMaxAngle | 25 | 0–35 | Limite angular em graus / Angular cap in degrees |
| perspectiveSensitivity | 1 | 0.1–3 | Multiplicador de deslocamento / Displacement multiplier |
| perspectiveSmoothing | 120 | 0–400 | Constante de suavização em ms / Smoothing time constant in ms |

PT-BR: yaw e now devem ser finitos; now usa milissegundos no consumidor. Config deve ser tabela, sem proteção contra nil. A primeira amostra estabelece referência neutra. Desativação, amostras inválidas ou relógio regressivo zeram a inclinação (relógio regressivo estabelece nova referência). Tempo igual preserva ângulo limitado, sem atualizar alvo. Deslocamento angular é normalizado em [-180,180); 45 graus com sensibilidade 1 alcançam o limite do alvo. Yaw decrescente produz inclinação positiva. Suavização positiva aplica resposta de primeira ordem a alvo linearmente variável; zero aplica alvo diretamente. O resultado é limitado e valores absolutos inferiores a 0,01 são zerados no caminho de tempo positivo.

EN-US: yaw and now must be finite; now uses milliseconds in the consumer. Config must be a table, with no nil guard. First sample establishes neutral reference. Disabling, invalid samples or a backwards clock zero tilt (backwards clock establishes a new reference). Equal time preserves the clamped angle without updating target. Angular displacement is normalized to [-180,180); 45 degrees at sensitivity 1 reaches the target cap. Decreasing yaw produces positive tilt. Positive smoothing applies a first-order response to a linearly varying target; zero applies target directly. Output is clamped and absolute values below 0.01 are zeroed on the positive elapsed-time path.

## Exemplo Lua / Lua example

Exemplo interno, não API pública de recursos consumidores. / Internal example, not a public consumer-resource API.

```lua
local sampler = PRCore.load("bridge.interact.perspective")()
local config = {
    perspectiveEnabled = true,
    perspectiveMaxAngle = 25,
    perspectiveSensitivity = 1,
    perspectiveSmoothing = 0
}
print(sampler.update(config, 90, 1000)) -- 0
print(sampler.update(config, 45, 1016)) -- 25
print(sampler.reset()) -- 0
```

## Dependências e portabilidade / Dependencies and portability

PT-BR: implementação matemática Lua sem natives, leitura de controles, movimento de câmera ou despacho de ações. O runtime cliente fornece yaw da câmera e tempo, usa o retorno como tiltY no payload NUI e chama reset quando necessário. Independente de ESX, QBCore e QBX; não altera fachadas nem contratos existentes.

EN-US: Lua mathematical implementation without natives, control reads, camera movement or action dispatch. Client runtime supplies camera yaw and time, uses return as tiltY in NUI payload and calls reset as needed. Independent of ESX, QBCore and QBX; does not alter facades or existing contracts.

Validação / Validation: revisão estática integral da fonte; exemplo não executado no FiveM. Integração ao site, reconciliação pública e build pendentes. / Full static source review; example not executed in FiveM. Website integration, public reconciliation and build pending.
