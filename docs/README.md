# Anime Invaders — Documentação de design

Jogo para **Roblox** (Luau). Estes arquivos são a **fonte da verdade** do balanceamento.
Status: **Fase 1 — base de balanceamento (versão de trabalho)**.

## Como ler (ordem recomendada)
1. [config_jogo/config_jogo.md](config_jogo/config_jogo.md) — status do jogador, buffs, crítico, Shiny e **a fórmula de dano completa**.
2. [xp/progressao_xp.md](xp/progressao_xp.md) — nível máximo, XP por raridade, curva de XP por nível e crescimento de dano por nível.
3. [personagens/](personagens/) — um arquivo por **mundo**, com os personagens daquele mundo.
4. [npcs/](npcs/) — um arquivo por **mundo**, com os NPCs, vida, gold e respawn.
5. [combate/soco.md](combate/soco.md) — soco do jogador (nível de soco), time que segue o jogador e fusão.
6. [pendencias.md](pendencias.md) — tudo o que ainda não foi decidido. **Não invente valores para esses itens**: use a proposta marcada como PROVISÓRIO ou pergunte.

## Estrutura
```
docs/
├── README.md                ← este arquivo (índice + glossário + convenções)
├── pendencias.md            ← decisões em aberto
├── config_jogo/config_jogo.md
├── xp/progressao_xp.md
├── combate/soco.md          ← soco do jogador, time e fusão
├── npcs/
│   └── guerreiros_z.md      ← mundo 1 (10 NPCs)
└── personagens/
    ├── guerreiros_z.md      ← mundo 1 (7 personagens)
    ├── ninjas_ocultos.md    ← mundo 2 (vazio)
    └── piratas.md           ← mundo 3 (vazio)
```

## Glossário
| Termo | Significado |
|---|---|
| Mundo | Agrupamento de personagens (Guerreiros Z, Ninjas Ocultos, Piratas). |
| Personagem / unidade / carta | A mesma coisa: algo que o jogador obtém girando e que ataca. |
| Raridade | Comum, Raro, Épico, Lendário, Mítico, Secreto (nesta ordem). |
| Shiny | Variante de um personagem: 2x dano, 2x custo de XP, 2x XP ao sacrificar. |
| Hit | Um ataque. Ocorre a cada **1 segundo**. |
| Ult | Ataque especial. Carrega com `hitsUlt` hits normais. |
| Giro | Uma rolagem para obter carta. Ritmo: 3 giros a cada 2 s. |
| Sacrifício | Usar uma carta como material para dar XP a outra. |
| Buff | Bônus em um status do jogador (damage, luck, xp, drop, critChance). |
| Soco | Ataque do próprio jogador. Tem nível próprio (nível de soco), que sobe com o dano causado. |
| Time | Até 3 personagens equipados que seguem o jogador e atacam o alvo dele. |
| Fusão | Usar cartas como material para dar XP a outra (o mesmo que sacrifício). |
| NPC | Inimigo parado no mapa; dá gold a quem causou dano. Níveis: muito fraco, fraco, intermediário, forte, mini boss, boss. |

## Convenções para implementação
- **IDs** em `snake_case` sem acento: `farmador_aura`, `guerreiros_z`, `lendario`.
- **Nomes exibidos** com acento: "Farmador Aura", "Lendário".
- Dados normais são a base; Shiny é **flag** (`isShiny`) que aplica `SHINY_MULT`, nunca um personagem duplicado.
- Toda constante numérica fica em um ModuleScript de config, nunca espalhada pelo código.
- No Roblox (place "Invasores de Anime"): `ReplicatedStorage/Jogo/Config` e `ReplicatedStorage/Jogo/Formulas`
  concentram as constantes e fórmulas destas docs; o servidor fica em `ServerScriptService/Jogo`.

## Site de consulta
`/front` é um site estático (deploy na Vercel) que mostra estes dados.
Os dados do site ficam em `front/script.js` e **espelham** estes documentos:
ao alterar um valor aqui, altere também lá, e vice-versa.
