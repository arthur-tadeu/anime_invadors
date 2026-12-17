# Progressão: nível e XP

## Nível
- Nível mínimo **1**, máximo **40** (`NIVEL_MAX`). Valores fora disso são travados no limite.
- Faixas: Fase 1 = 1–10 · Fase 2 = 11–20 · Fase 3 = 21–30 · Endgame = 31–40.

### Dano por nível (definido)
Crescimento exponencial fixo de **15% por nível**, igual para todas as raridades.
Cada nível aumenta 15% sobre o dano do nível anterior (acumulativo).
```
dano(nivel) = danoBase × CRESCIMENTO_DANO ^ (nivel - 1)      -- CRESCIMENTO_DANO = 1.15
```
| Nível | 1 | 10 | 20 | 30 | 40 |
|---|---|---|---|---|---|
| Escala | 1x | 3,52x | 14,23x | 57,58x | 232,92x |
| Vegu (110) | 110 | 387 | 1.565 | 6.333 | 25.622 |
| Vegu Shiny | 220 | 774 | 3.130 | 12.666 | 51.244 |

Regras:
- Shiny usa a mesma curva; com o dobro do dano base, tem sempre 2x o dano da normal no mesmo nível.
- O multiplicador da ult não muda com o nível; ele se aplica sobre o dano já escalado.
- A hierarquia entre raridades se mantém, pois todas crescem na mesma taxa.

## XP total do nível 1 ao 40 (definido)
| Raridade | Normal | Shiny (2x) | Tempo-alvo |
|---|---|---|---|
| Comum | 47.250 | 94.500 | 30 min |
| Raro | 94.500 | 189.000 | 1 h |
| Épico | 189.000 | 378.000 | 2 h |
| Lendário | 330.750 | 661.500 | 3h30 |
| Mítico | 661.500 | 1.323.000 | 7 h |
| Secreto | 945.000 | 1.890.000 | 10 h |

Fórmula: `XP até 40 = 5.400 giros/h × horas × 17,5 XP`.

### Premissas
- Ritmo: 3 giros a cada 2 s = **5.400 giros/h**.
- Cada giro = 1 carta Comum usada como material.
- XP de Comum: **12,5** no 1º mundo, **17,5** no último (+40%; não usar +80% ou +100%).
- Último mundo: 5.400 × 17,5 = **94.500 XP/h**.
- Tempo-alvo considera só Comuns normais do último mundo.

## Curva de XP por nível (PROVISÓRIO)
XP **acumulado** desde o nível 1 até chegar ao nível `n`:
```
xpAcumulado(n) = xpAte40[raridade] × ((n - 1) / 39) ^ CURVA_XP     -- CURVA_XP = 1.5
xpParaProximo(n) = xpAcumulado(n + 1) - xpAcumulado(n)
```
Arredondar para inteiro. Garante `xpAcumulado(1) = 0` e `xpAcumulado(40) = total`.
Shiny: multiplicar por `SHINY_MULT`.

Marcos (Normal):
| Raridade | Nv 10 | Nv 20 | Nv 30 | Nv 40 |
|---|---|---|---|---|
| Comum | 5.238 | 16.067 | 30.297 | 47.250 |
| Raro | 10.476 | 32.134 | 60.594 | 94.500 |
| Épico | 20.952 | 64.268 | 121.189 | 189.000 |
| Lendário | 36.666 | 112.469 | 212.080 | 330.750 |
| Mítico | 73.333 | 224.938 | 424.160 | 661.500 |
| Secreto | 104.761 | 321.340 | 605.943 | 945.000 |

## Sacrifício (fusão)
- Normal → XP base da carta. Shiny → 2x.
- O status `xp` do jogador multiplica o XP recebido.
- Como a fusão funciona no jogo: [combate/soco.md](../combate/soco.md#fusão-sacrifício).

| Raridade sacrificada | XP (1º mundo) | Status |
|---|---|---|
| Comum | 12,5 (último mundo: 17,5) | definido |
| Raro | 31,25 | PROVISÓRIO |
| Épico | 125 | PROVISÓRIO |
| Lendário | 593,75 | PROVISÓRIO |
| Mítico | 2.187,5 | PROVISÓRIO |
| Secreto | 12.500 | PROVISÓRIO |

Raro em diante usa a mesma proporção entre raridades da versão anterior do jogo
(Comum 2 · Raro 5 · Épico 20 · Lendário 95 · Mítico 350 · Secreto 2.000), escalada para Comum = 12,5.

## Luau
```lua
-- ReplicatedStorage/Config/XP
local XP = {
	NIVEL_MAX = 40,
	CURVA_XP = 1.5, -- PROVISÓRIO
	XPAte40 = {
		comum = 47250, raro = 94500, epico = 189000,
		lendario = 330750, mitico = 661500, secreto = 945000,
	},
	XPSacrificio = { comumPrimeiroMundo = 12.5, comumUltimoMundo = 17.5 },
	-- 1º mundo; Raro em diante PROVISÓRIO
	XPSacrificioPorRaridade = { comum = 12.5, raro = 31.25, epico = 125, lendario = 593.75, mitico = 2187.5, secreto = 12500 },
}

function XP.acumulado(raridade: string, nivel: number, isShiny: boolean): number
	local total = XP.XPAte40[raridade] * (isShiny and 2 or 1)
	return math.round(total * ((nivel - 1) / (XP.NIVEL_MAX - 1)) ^ XP.CURVA_XP)
end

return XP
```
