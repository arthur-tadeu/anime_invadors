# Progressão de XP

Nível máximo: **40**. Custo total por **raridade** (não é taxa fixa igual para todos).

## Faixas de nível
| Faixa    | Níveis |
|----------|--------|
| Fase 1   | 1–10   |
| Fase 2   | 11–20  |
| Fase 3   | 21–30  |
| Endgame  | 31–40  |

## XP total acumulado do nível 1 ao 40
| Raridade | Normal     | Shiny (2x)  | Tempo-alvo |
|----------|------------|-------------|------------|
| Comum    | 47.250     | 94.500      | 30 min     |
| Raro     | 94.500     | 189.000     | 1 h        |
| Épico    | 189.000    | 378.000     | 2 h        |
| Lendário | 330.750    | 661.500     | 3h30       |
| Mítico   | 661.500    | 1.323.000   | 7 h        |
| Secreto  | 945.000    | 1.890.000   | 10 h       |

## Premissas do cálculo
- Ritmo: **3 giros a cada 2 s** = **5.400 giros/hora**.
- Cada giro = 1 carta Comum usada como material.
- XP médio de Comum do **primeiro mundo: 12,5**.
- XP médio de Comum do **último mundo: 17,5** (+40%; não usar +80%/+100% por fase).
- Último mundo: 5.400 × 17,5 = **94.500 XP/hora**.
- **Fórmula:** `XP necessário = 5400 × horas × 17,5`
  (ex.: Lendário = 5400 × 3,5 × 17,5 = 330.750 ✔)

## Sacrifício
- Carta normal → XP base da carta.
- Carta Shiny → **2x** o XP da normal correspondente.
- Comum 1º mundo = 12,5 XP / Comum último mundo = 17,5 XP.
- Raro ou superior: **ainda não balanceado**.
- Multiplicador `xp` do jogador (ver `config_jogo`) aplica sobre o XP ganho.

## Dados prontos (Luau)
```lua
-- ReplicatedStorage/Config/XP
return {
	NIVEL_MAX = 40,
	XPTotalAte40 = {
		Comum = 47250, Raro = 94500, Epico = 189000,
		Lendario = 330750, Mitico = 661500, Secreto = 945000,
	},
	XPSacrificio = { ComumPrimeiroMundo = 12.5, ComumUltimoMundo = 17.5 },
	-- custo Shiny = XPTotalAte40[raridade] * SHINY_MULT
}
```

## Pendências
- **Curva por nível** (como dividir o total entre os 40 níveis) ainda não definida.
  Sugestão para quando for implementar: curva exponencial leve,
  `xpNivel(n) = total × (n^1.5) / soma(k^1.5, k=1..39)`, garantindo que a soma bata o total.
- XP de sacrifício de Raro+.
