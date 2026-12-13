# Config do jogo — multiplicadores globais

## Valores iniciais do jogador
Todo jogador começa com **1x** em tudo:

| Stat          | Inicial | O que afeta |
|---------------|---------|-------------|
| damage        | 1x      | dano de todos os hits e ults |
| luck          | 1x      | chance de raridades melhores / shiny no giro |
| xp            | 1x      | XP ganho (sacrifício/evolução) |
| drop          | 1x      | quantidade/chance de drops |
| crit_chance   | base (definir, ex.: 0%) | chance de um hit ser crítico |
| crit_damage   | **3x** fixo | crítico **triplica** o dano |

## Como os buffs se combinam
1. **Buffs do mesmo stat SOMAM entre si** (bônus aditivo em cima do 1x).
   `multStat = 1 + soma(bônus)`
   Ex.: buff +0,5x damage e buff +1x damage → `1 + 0,5 + 1 = 2,5x`.
2. **O total resultante MULTIPLICA o valor base.**
   `valorFinal = valorBase × multStat`

> Se no futuro existir buff "multiplicativo" (ex.: gamepass 2x), ele entra como camada separada:
> `multStat = (1 + soma(bônus aditivos)) × produto(multiplicadores especiais)`.

## Fórmula de dano (ordem de aplicação)
```
danoHit   = danoBase(nível) × (isShiny ? 2 : 1)
se for ult: danoHit = danoHit × multUlt
danoHit   = danoHit × multDamage
se crítico (random < critChance): danoHit = danoHit × 3
```

## Crítico
- `critChance` também é stat buffável (soma de bônus, limitar a 100%).
- Multiplicador crítico = **3x** (constante).
- Ult pode critar? → **decidir** (padrão sugerido: sim).

## Dados prontos (Luau)
```lua
-- ReplicatedStorage/Config/ConfigJogo
return {
	StatsIniciais = { damage = 1, luck = 1, xp = 1, drop = 1, critChance = 0 },
	CRIT_MULT  = 3,
	SHINY_MULT = 2,
	HIT_INTERVALO = 1, -- segundos
}

-- uso: mult = 1 + soma dos bônus do stat
local function calcMult(bonuses)
	local total = 1
	for _, b in ipairs(bonuses) do total += b end
	return total
end
```
