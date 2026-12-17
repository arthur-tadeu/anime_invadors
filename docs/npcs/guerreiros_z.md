# NPCs: Guerreiros Z (mundo 1)

- **ID do mundo:** `guerreiros_z`
- **Status:** aprovado (vida, gold e tempos-alvo). Quantidade por zona e posições: PROVISÓRIO.
- **NPCs:** 10 tipos em 6 níveis de dificuldade.

## Regras
- NPCs ficam **parados** no mapa e servem para farmar gold e XP de soco.
- O **gold** vai inteiro para **todo jogador que causou dano** no NPC (seu soco ou seu time).
- Ao morrer, o NPC volta depois do tempo de **respawn**, com a vida cheia, no mesmo lugar.
- Quanto mais forte o NPC, mais gold ele dá **por ponto de vida**: sempre compensa avançar.

## Níveis de dificuldade
| ID | Nome | Cor |
|---|---|---|
| `muito_fraco` | Muito fraco | cinza |
| `fraco` | Fraco | verde |
| `intermediario` | Intermediário | azul |
| `forte` | Forte | roxo |
| `mini_boss` | Mini boss | laranja |
| `boss` | Boss | vermelho |

## Atributos
| ID | Nome | Nível | Vida | Gold | Respawn | No mapa |
|---|---|---|---|---|---|---|
| `saibaimen_filhote` | Saibaimen Filhote | Muito fraco | 35 | 10 | 5 s | 4 |
| `saibaimen` | Saibaimen | Muito fraco | 175 | 55 | 5 s | 4 |
| `soldado_frizo` | Soldado de Frizo | Fraco | 380 | 120 | 5 s | 3 |
| `soldado_elite` | Soldado de Elite | Fraco | 770 | 255 | 5 s | 3 |
| `kiwo` | Kiwo | Intermediário | 1.500 | 510 | 5 s | 2 |
| `dodorio` | Dodorio | Intermediário | 2.100 | 735 | 5 s | 2 |
| `zarbo` | Zarbo | Forte | 3.600 | 1.300 | 5 s | 2 |
| `rikum` | Rikum | Forte | 4.700 | 1.750 | 5 s | 2 |
| `capitao_ginyo` | Capitão Ginyo | Mini boss | 7.800 | 3.000 | 2 min | 1 |
| `frizo` | Frizo | Boss | 25.000 | 10.500 | 10 min | 1 |

## Tempo para matar (como a vida foi calculada)
Vida = DPS do **time de referência** × tempo-alvo. DPS pela fórmula de [config_jogo.md](../config_jogo/config_jogo.md):
1 hit por segundo, versões normais, sem buffs e sem crítico. Cada raridade usa a média dos personagens dela no mundo.

| NPC | Time de referência | DPS | Tempo |
|---|---|---|---|
| Saibaimen Filhote | 1 comum nv 1 | 7,3 | ~5 s |
| Saibaimen | 3 comuns nv 1 | 21,9 | ~8 s |
| Soldado de Frizo | **3 comuns nv 5** | 38,2 | **~10 s** |
| Soldado de Elite | 3 comuns nv 10 | 76,9 | ~10 s |
| Kiwo | 1 raro + 2 comuns nv 10 | 101,9 | ~15 s |
| Dodorio | 1 épico nv 7 + 1 raro nv 10 + 1 comum nv 10 | 116,4 | ~18 s |
| Zarbo | 1 épico + 2 raros nv 10 | 162,3 | ~22 s |
| Rikum | 2 épicos + 1 raro nv 10 | 172,6 | ~27 s |
| Capitão Ginyo | **2 épicos nv 10 + 1 lendário nv 7** | 195,1 | **~40 s** |
| Frizo | 2 lendários + 1 épico nv 10 | 283,5 | ~88 s |

> Esses tempos contam **só o time**. Com o soco do jogador perto de 25% do time
> (ver [soco.md](../combate/soco.md)), o tempo real cai cerca de 20%.

## Onde ficam no mapa (PROVISÓRIO)
Do spawn (ilha ao sul) até o boss (extremo norte da floresta). Coordenadas X, Z do centro de cada zona;
os NPCs do mesmo tipo ficam em círculo em volta dela.

| NPC | Zona (X, Z) |
|---|---|
| Saibaimen Filhote | -25, 395 |
| Saibaimen | -55, 330 |
| Soldado de Frizo | 0, 205 |
| Soldado de Elite | -60, 165 |
| Kiwo | -90, 100 |
| Dodorio | -150, 55 |
| Zarbo | -100, -35 |
| Rikum | -200, -60 |
| Capitão Ginyo | -150, -130 |
| Frizo | -195, -185 |

## Luau
```lua
-- ReplicatedStorage/Jogo/Config (trecho)
Config.NPCs = {
	{ Id = "saibaimen_filhote", Nome = "Saibaimen Filhote", Nivel = "muito_fraco",   Vida = 35,    Gold = 10,    Respawn = 5,   Qtd = 4 },
	{ Id = "saibaimen",         Nome = "Saibaimen",         Nivel = "muito_fraco",   Vida = 175,   Gold = 55,    Respawn = 5,   Qtd = 4 },
	{ Id = "soldado_frizo",     Nome = "Soldado de Frizo",  Nivel = "fraco",         Vida = 380,   Gold = 120,   Respawn = 5,   Qtd = 3 },
	{ Id = "soldado_elite",     Nome = "Soldado de Elite",  Nivel = "fraco",         Vida = 770,   Gold = 255,   Respawn = 5,   Qtd = 3 },
	{ Id = "kiwo",              Nome = "Kiwo",              Nivel = "intermediario", Vida = 1500,  Gold = 510,   Respawn = 5,   Qtd = 2 },
	{ Id = "dodorio",           Nome = "Dodorio",           Nivel = "intermediario", Vida = 2100,  Gold = 735,   Respawn = 5,   Qtd = 2 },
	{ Id = "zarbo",             Nome = "Zarbo",             Nivel = "forte",         Vida = 3600,  Gold = 1300,  Respawn = 5,   Qtd = 2 },
	{ Id = "rikum",             Nome = "Rikum",             Nivel = "forte",         Vida = 4700,  Gold = 1750,  Respawn = 5,   Qtd = 2 },
	{ Id = "capitao_ginyo",     Nome = "Capitão Ginyo",     Nivel = "mini_boss",     Vida = 7800,  Gold = 3000,  Respawn = 120, Qtd = 1 },
	{ Id = "frizo",             Nome = "Frizo",             Nivel = "boss",          Vida = 25000, Gold = 10500, Respawn = 600, Qtd = 1 },
}
```
