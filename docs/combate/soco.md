# Combate: soco do jogador, time e fusão

Os **personagens são a maior fonte de dano**. O soco do jogador sobe de nível com o dano causado
e fica, como direção (não como regra fixa), perto de **25% do DPS do time equipado**.

## Soco do jogador
| Constante | Valor | Status |
|---|---|---|
| `Soco.INTERVALO` | 0,5 s (2 socos por segundo, clique ou auto) | PROVISÓRIO |
| `Soco.ALCANCE` | 12 studs até a borda do NPC | PROVISÓRIO |
| `Soco.DANO_BASE` | 1 | PROVISÓRIO |
| `Soco.CRESCIMENTO` | 1,12 (+12% por nível, composto) | PROVISÓRIO |
| `Soco.XP_FATOR` | 540 | PROVISÓRIO |
| `Soco.NIVEL_MAX` | 100 | PROVISÓRIO |

```
danoSoco(nivel)   = 1 × 1,12 ^ (nivel − 1)
xpParaProximo(n)  = arredondar(540 × danoSoco(n)²)
```

**De onde vem o XP de soco:** de **todo dano que você e o seu time causam em NPCs**, 1 XP por ponto
(limitado à vida que o NPC ainda tinha, para não contar dano em excesso).

### Por que fica perto de 25%
- O XP vem do dano do **time**: time mais forte → soco sobe mais rápido. O soco acompanha a sua equipe.
- O XP necessário cresce com o **quadrado** do dano do soco. Quando o soco passa do ponto, cada nível
  fica bem mais lento; quando fica para trás, sobe rápido. Ele se equilibra sozinho.
- O soco cresce **12%** por nível e os personagens **15%**: os personagens continuam na frente.

### Simulação (soco sempre batendo, time da referência de cada NPC)
"Soco p/ 25%" = nível em que o soco faz 25% do DPS do time. As colunas da direita mostram o nível e
a parcela real do soco depois de farmar cada etapa por 20 minutos (e por 10 ou 40 min, para comparar).

| Etapa (NPC) | Time | DPS do time | Soco p/ 25% | Após 20 min | 10 min | 40 min |
|---|---|---|---|---|---|---|
| Saibaimen Filhote | 1 comum nv 1 | 7,3 | nv 1 | nv 9 (68%) | 48% | 95% |
| Saibaimen | 3 comuns nv 1 | 21,9 | nv 10 | nv 14 (40%) | 28% | 63% |
| Soldado de Frizo | 3 comuns nv 5 | 38,2 | nv 15 | nv 18 (36%) | 26% | 51% |
| Soldado de Elite | 3 comuns nv 10 | 76,9 | nv 21 | nv 21 (25%) | 18% | 35% |
| Kiwo | 1 raro + 2 comuns nv 10 | 101,9 | nv 23 | nv 23 (24%) | 17% | 37% |
| Dodorio | 1 épico nv 7 + 1 raro + 1 comum nv 10 | 116,4 | nv 25 | nv 25 (26%) | 19% | 37% |
| Zarbo | 1 épico + 2 raros nv 10 | 162,3 | nv 28 | nv 27 (23%) | 15% | 33% |
| Rikum | 2 épicos + 1 raro nv 10 | 172,6 | nv 28 | nv 28 (25%) | 16% | 35% |
| Capitão Ginyo | 2 épicos nv 10 + 1 lendário nv 7 | 195,1 | nv 29 | nv 29 (24%) | 17% | 34% |
| Frizo | 2 lendários + 1 épico nv 10 | 283,5 | nv 32 | nv 30 (19%) | 13% | 27% |

No começo o soco pesa mais (o time ainda é 1 ou 3 comuns fracos); do Soldado de Elite em diante
ele fica entre ~15% e ~37%, conforme o tempo de farm.

### Marcos
| Nível | Dano | DPS (2/s) | XP p/ o próximo | XP acumulado |
|---|---|---|---|---|
| 1 | 1,00 | 2,00 | 540 | 0 |
| 5 | 1,57 | 3,15 | 1.337 | 3.133 |
| 10 | 2,77 | 5,55 | 4.153 | 14.200 |
| 15 | 4,89 | 9,77 | 12.897 | 48.574 |
| 20 | 8,61 | 17,23 | 40.057 | 155.333 |
| 25 | 15,2 | 30,4 | 124.411 | 486.913 |
| 30 | 26,7 | 53,5 | 386.402 | 1.516.750 |
| 35 | 47,1 | 94,3 | 1.200.105 | 4.715.270 |
| 40 | 83,1 | 166,2 | 3.727.344 | 14.649.387 |
| 50 | 258,0 | 516,1 | 35.955.057 | 141.330.647 |

## Time (personagens que seguem o jogador)
- Até **3** personagens equipados (`Time.MAX_EQUIPADOS`). Pode equipar cópias do mesmo personagem.
- Eles **voam atrás do jogador** (como pets de simulator) e, em combate, ficam em volta do alvo.
- **Alvo do time:** o último NPC que você socou, enquanto estiver a até 45 studs (`Time.ALCANCE`).
  Sem alvo, o time ataca sozinho o NPC mais perto a até 20 studs (`Time.ALCANCE_AUTO`).
- Cada personagem ataca **1 vez por segundo**. Depois de `hitsUlt` ataques, o próximo é a **ult**.
  Os 3 atacam espaçados (⅓ s entre eles), não todos no mesmo instante.
- Dano de cada ataque: fórmula de [config_jogo.md](../config_jogo/config_jogo.md).

## Fusão (sacrifício)
- Escolha o personagem que vai **receber** o XP e as cartas que vão **virar XP**.
- Cartas equipadas não podem ser fundidas.
- XP ganho = soma do XP de sacrifício das cartas ([progressao_xp.md](../xp/progressao_xp.md)) × status `xp` do jogador.
- O nível é recalculado pela curva de XP e trava no nível máximo (40).

## Luau
```lua
-- ReplicatedStorage/Jogo/Config (trecho)
Config.Soco = {
	INTERVALO = 0.5, ALCANCE = 12, DANO_BASE = 1,
	CRESCIMENTO = 1.12, XP_FATOR = 540, NIVEL_MAX = 100,
}
Config.Time = { MAX_EQUIPADOS = 3, ALCANCE = 45, ALCANCE_AUTO = 20 }

-- ReplicatedStorage/Jogo/Formulas (trecho)
function Formulas.danoSoco(nivel: number): number
	return Config.Soco.DANO_BASE * Config.Soco.CRESCIMENTO ^ (nivel - 1)
end

function Formulas.xpSocoParaProximo(nivel: number): number
	return math.round(Config.Soco.XP_FATOR * Formulas.danoSoco(nivel) ^ 2)
end
```
