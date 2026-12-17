# Mundo: Guerreiros Z

- **ID do mundo:** `guerreiros_z`
- **Ordem:** 1º mundo
- **Personagens:** 7

Valores das versões **normais no nível 1**. Para outros níveis, Shiny, buffs e crítico,
aplique a fórmula de [config_jogo.md](../config_jogo/config_jogo.md).

## Atributos
| ID | Nome | Raridade | `danoBase` | `hitsUlt` | `multUlt` | Ult no nv 1 | Ult no nv 40 |
|---|---|---|---|---|---|---|---|
| `krilin` | Krilin | Comum | 3 | 4 | 5 | 15 | 3.494 |
| `yanshu` | Yanshu | Comum | 5 | 5 | 6 | 30 | 6.988 |
| `goharu` | Goharu | Raro | 8 | 9 | 9 | 72 | 16.771 |
| `farmador_aura` | Farmador Aura | Épico | 12 | 8 | 5 | 60 | 13.975 |
| `nappar` | Nappar | Lendário | 23 | 3 | 2.5 | 57,5 | 13.393 |
| `koku` | Koku | Mítico | 35 | 5 | 3.5 | 122,5 | 28.533 |
| `vegu` | Vegu | Secreto | 110 | 7 | 10 | 1.100 | 256.217 |

> Nv 40 = base × 1,15^39 ≈ 232,92x. Shiny: dobrar tudo.

## Modelo no Roblox Studio
Os modelos em `ReplicatedStorage/Gacha/Modelos` têm outros nomes; o jogo mostra o nome destas docs.

| ID | Modelo no Studio |
|---|---|
| `krilin` | Kuririn |
| `yanshu` | Tenshinhan |
| `goharu` | Gohan |
| `farmador_aura` | Piccolo |
| `nappar` | Nappa |
| `koku` | Goku |
| `vegu` | Vegeta |

## Identidade de combate
| Personagem | Perfil |
|---|---|
| Krilin, Yanshu | Comuns; ults frequentes; unidades iniciais. |
| Goharu | Demora para carregar a ult, mas o multiplicador é alto. |
| Farmador Aura | Calculista; espera mais para achar uma oportunidade de ataque. |
| Nappar | Impulsivo; carrega a ult rápido, multiplicador menor. |
| Koku | Equilibrado; dano consistente. |
| Vegu | Maior dano base e ult muito forte; maior impacto individual. |

## Luau
```lua
-- ReplicatedStorage/Config/Mundos/guerreiros_z
return {
	id = "guerreiros_z",
	nome = "Guerreiros Z",
	ordem = 1,
	personagens = {
		krilin        = { nome = "Krilin",        raridade = "comum",    danoBase = 3,   hitsUlt = 4, multUlt = 5   },
		yanshu        = { nome = "Yanshu",        raridade = "comum",    danoBase = 5,   hitsUlt = 5, multUlt = 6   },
		goharu        = { nome = "Goharu",        raridade = "raro",     danoBase = 8,   hitsUlt = 9, multUlt = 9   },
		farmador_aura = { nome = "Farmador Aura", raridade = "epico",    danoBase = 12,  hitsUlt = 8, multUlt = 5   },
		nappar        = { nome = "Nappar",        raridade = "lendario", danoBase = 23,  hitsUlt = 3, multUlt = 2.5 },
		koku          = { nome = "Koku",          raridade = "mitico",   danoBase = 35,  hitsUlt = 5, multUlt = 3.5 },
		vegu          = { nome = "Vegu",          raridade = "secreto",  danoBase = 110, hitsUlt = 7, multUlt = 10  },
	},
}
```
