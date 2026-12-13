# Personagens — Fase 1 (Base de balanceamento, versão de trabalho)

Atributos-base das versões **normais no nível 1**.
Cada hit ocorre a cada **1 segundo**.

## Tabela de atributos

| ID (código)    | Nome          | Raridade | Dano base | Hits p/ ultar | Mult. ult | Dano da ult (nv1) |
|----------------|---------------|----------|-----------|---------------|-----------|-------------------|
| krilin         | Krilin        | Comum    | 3         | 4             | 5x        | 15                |
| yanshu         | Yanshu        | Comum    | 5         | 5             | 6x        | 30                |
| goharu         | Goharu        | Raro     | 8         | 9             | 9x        | 72                |
| farmador_aura  | Farmador Aura | Épico    | 12        | 8             | 5x        | 60                |
| nappar         | Nappar        | Lendário | 23        | 3             | 2,5x      | 57,5              |
| koku           | Koku          | Mítico   | 35        | 5             | 3,5x      | 122,5             |
| vegu           | Vegu          | Secreto  | 110       | 7             | 10x       | 1100              |

> Dano da ult = dano base × multiplicador da ult (antes de buffs/crítico).

## Regra de funcionamento da ult (como implementar)
- Cada hit normal soma +1 na carga.
- Quando a carga chega em `hitsParaUltar`, o **próximo ataque** é a ult (ou a ult substitui o hit que completa a carga — **decidir**; padrão sugerido: o hit de número N+1 é a ult) e a carga zera.
- Dano da ult = `danoBase × multUlt` → depois aplica buffs e crítico (ver `config_jogo`).

## Identidade de combate
- **Krilin / Yanshu (Comum):** ults frequentes; unidades iniciais.
- **Goharu (Raro):** demora para carregar, multiplicador alto.
- **Farmador Aura (Épico):** calculista; espera a oportunidade.
- **Nappar (Lendário):** impulsivo; carrega rápido, multiplicador menor.
- **Koku (Mítico):** equilibrado, dano consistente.
- **Vegu (Secreto):** maior dano-base e ult muito forte; alto impacto individual.

## Versões Shiny
| Atributo             | Shiny vs Normal |
|----------------------|-----------------|
| Dano base            | **2x**          |
| Hits p/ ultar        | igual           |
| Multiplicador da ult | igual (logo, dano final da ult também dobra) |
| XP para evoluir      | **2x**          |
| XP ao ser sacrificada| **2x**          |

Implementação: guardar só os dados normais; Shiny = flag `isShiny` que aplica `SHINY_MULT = 2` em dano, custo de XP e XP de sacrifício.

## Dados prontos (Luau) — para virar ModuleScript no Roblox Studio
```lua
-- ReplicatedStorage/Config/Personagens/Fase1
return {
	krilin        = { nome = "Krilin",        raridade = "Comum",    danoBase = 3,   hitsUlt = 4, multUlt = 5   },
	yanshu        = { nome = "Yanshu",        raridade = "Comum",    danoBase = 5,   hitsUlt = 5, multUlt = 6   },
	goharu        = { nome = "Goharu",        raridade = "Raro",     danoBase = 8,   hitsUlt = 9, multUlt = 9   },
	farmador_aura = { nome = "Farmador Aura", raridade = "Epico",    danoBase = 12,  hitsUlt = 8, multUlt = 5   },
	nappar        = { nome = "Nappar",        raridade = "Lendario", danoBase = 23,  hitsUlt = 3, multUlt = 2.5 },
	koku          = { nome = "Koku",          raridade = "Mitico",   danoBase = 35,  hitsUlt = 5, multUlt = 3.5 },
	vegu          = { nome = "Vegu",          raridade = "Secreto",  danoBase = 110, hitsUlt = 7, multUlt = 10  },
}
```

## Pendências
- Crescimento de dano por nível (1 → 40) ainda não definido.
