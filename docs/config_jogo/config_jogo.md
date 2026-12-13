# Config do jogo

Regras globais: status do jogador, buffs, crítico, Shiny e cálculo de dano.

## Constantes
| Constante | Valor | Status |
|---|---|---|
| `HIT_INTERVALO` | 1 segundo | definido |
| `CRIT_MULT` | 3 (crítico triplica o dano) | definido |
| `SHINY_MULT` | 2 | definido |
| `NIVEL_MAX` | 40 | definido |
| `CRESCIMENTO_DANO` | 1.15 (+15% por nível, composto) | definido — ver [progressao_xp.md](../xp/progressao_xp.md) |
| `CRIT_CHANCE_INICIAL` | — | ABERTO |

## Status iniciais do jogador
Todo jogador começa com **1x** em tudo.

| Status | Inicial | Afeta |
|---|---|---|
| `damage` | 1x | dano de hits e ults |
| `luck` | 1x | chance de raridades melhores e de Shiny ao girar (detalhe ABERTO) |
| `xp` | 1x | XP recebido ao evoluir/sacrificar |
| `drop` | 1x | drops (detalhe ABERTO) |
| `critChance` | ABERTO | chance de um ataque ser crítico (máx. 100%) |

## Buffs: somam, depois multiplicam
1. Bônus do **mesmo status somam** entre si sobre a base 1.
2. O total **multiplica** o valor que o status afeta.

```
multStatus = 1 + soma(bônus do status)
valorFinal = valorBase × multStatus
```
Ex.: +0,5x e +1x de damage → `1 + 0,5 + 1 = 2,5x`.

Se um dia existir multiplicador especial (ex.: gamepass 2x), ele entra como camada separada:
`multStatus = (1 + soma(bônus)) × produto(multiplicadores especiais)`.

## Shiny
| Atributo | Shiny |
|---|---|
| Dano base | 2x |
| Hits para ultar | igual |
| Multiplicador da ult | igual (o dano da ult dobra porque o base dobra) |
| XP para evoluir | 2x |
| XP ao ser sacrificada | 2x |

## Ult
- Cada hit normal soma 1 na carga.
- Ao atingir `hitsUlt`, o **próximo** ataque é a ult e a carga volta a 0. (PROVISÓRIO)
- Um ciclo completo dura `hitsUlt + 1` segundos.

## Fórmula de dano (aplicar nesta ordem)
```
dano = danoBase                                  -- do personagem (ver personagens/)
dano = dano × CRESCIMENTO_DANO ^ (nivel - 1)
se isShiny:  dano = dano × SHINY_MULT
se for ult:  dano = dano × multUlt
dano = dano × multDamage                         -- buffs do jogador
se crítico:  dano = dano × CRIT_MULT             -- random() < critChance
```

DPS médio (sem buffs e sem crítico), usado no site:
```
dpsMedio = (hitsUlt × dano + dano × multUlt) / (hitsUlt + 1)
```

## Luau
```lua
-- ReplicatedStorage/Config/ConfigJogo
local ConfigJogo = {
	HIT_INTERVALO = 1,
	CRIT_MULT = 3,
	SHINY_MULT = 2,
	NIVEL_MAX = 40,
	CRESCIMENTO_DANO = 1.15, -- +15% por nível, composto
	StatusIniciais = { damage = 1, luck = 1, xp = 1, drop = 1, critChance = 0 }, -- critChance ABERTO
}

function ConfigJogo.mult(bonus: { number }): number
	local total = 1
	for _, b in bonus do total += b end
	return total
end

function ConfigJogo.dano(p, nivel: number, isShiny: boolean, isUlt: boolean, multDamage: number, critChance: number): number
	local d = p.danoBase * ConfigJogo.CRESCIMENTO_DANO ^ (nivel - 1)
	if isShiny then d *= ConfigJogo.SHINY_MULT end
	if isUlt then d *= p.multUlt end
	d *= multDamage
	if math.random() < critChance then d *= ConfigJogo.CRIT_MULT end
	return d
end

return ConfigJogo
```
