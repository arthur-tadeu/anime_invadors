// =====================================================================
// DADOS DO JOGO — espelho de /docs. Se mudar algo aqui, mude lá também.
// =====================================================================

const CONFIG = {
  HIT_INTERVALO: 1, // segundos entre um ataque e outro
  NIVEL_MAX: 40,
  CRESCIMENTO_DANO: 1.15, // +15% por nível, composto: base × 1,15^(nível − 1)
  CURVA_XP: 1.5,          // PROVISÓRIO: expoente da curva de XP por nível
  SHINY_MULT: 2,
  CRIT_MULT: 3,
};

const RARIDADES = {
  comum:    { nome: "Comum",    xp40: 47250,  tempo: "30 min" },
  raro:     { nome: "Raro",     xp40: 94500,  tempo: "1 h" },
  epico:    { nome: "Épico",    xp40: 189000, tempo: "2 h" },
  lendario: { nome: "Lendário", xp40: 330750, tempo: "3h30" },
  mitico:   { nome: "Mítico",   xp40: 661500, tempo: "7 h" },
  secreto:  { nome: "Secreto",  xp40: 945000, tempo: "10 h" },
};

const MUNDOS = [
  {
    id: "guerreiros_z",
    nome: "Guerreiros Z",
    personagens: [
      { id: "krilin",        nome: "Krilin",        raridade: "comum",    dano: 3,   hits: 4, mult: 5 },
      { id: "yanshu",        nome: "Yanshu",        raridade: "comum",    dano: 5,   hits: 5, mult: 6 },
      { id: "goharu",        nome: "Goharu",        raridade: "raro",     dano: 8,   hits: 9, mult: 9 },
      { id: "farmador_aura", nome: "Farmador Aura", raridade: "epico",    dano: 12,  hits: 8, mult: 5 },
      { id: "nappar",        nome: "Nappar",        raridade: "lendario", dano: 23,  hits: 3, mult: 2.5 },
      { id: "koku",          nome: "Koku",          raridade: "mitico",   dano: 35,  hits: 5, mult: 3.5 },
      { id: "vegu",          nome: "Vegu",          raridade: "secreto",  dano: 110, hits: 7, mult: 10 },
    ],
  },
  { id: "ninjas_ocultos", nome: "Ninjas Ocultos", personagens: [] },
  { id: "piratas",        nome: "Piratas",        personagens: [] },
];

// Ascensões (PROPOSTA, só no site). `base` = id do personagem; cada uma exige a anterior + a receita do personagem.
const RECEITAS_ASCENSAO = {
  krilin: [["comum", 50], ["raro", 25], ["epico", 10], ["lendario", 1]],
  yanshu: [["comum", 25], ["raro", 35], ["epico", 15], ["lendario", 2]],
};
const ASCENSOES = [
  { base: "krilin", asc: 1, dano: 10, hits: 5,  mult: 5,  foco: "Equilibrado",
    texto: "Mais forte que um Raro normal, mas mais fraco que um Épico normal." },
  { base: "krilin", asc: 2, dano: 11, hits: 30, mult: 90, foco: "Dano explosivo",
    texto: "Carregamento extremamente demorado, compensado por uma ult devastadora." },
  { base: "krilin", asc: 3, dano: 20, hits: 5,  mult: 5,  foco: "DPS constante",
    texto: "Dano constante e consistente, no nível de um Lendário normal." },
  { base: "yanshu", asc: 1, dano: 12, hits: 5,  mult: 5,  foco: "Equilibrado",
    texto: "Mais forte que o Krilin Ascensão 1 e que um Épico normal." },
  { base: "yanshu", asc: 2, dano: 13, hits: 30, mult: 100, foco: "Dano explosivo",
    texto: "Demora muito para carregar, mas a ult é devastadora." },
  { base: "yanshu", asc: 3, dano: 23, hits: 5,  mult: 5,  foco: "DPS constante",
    texto: "Dano constante e consistente, acima de um Lendário normal." },
];

// Faixas da tier list, da mais forte para a mais fraca. `vagas` = quantas unidades cabem.
const TIERS = [
  { id: "topo",  nome: "Mais forte",   sub: "a nº 1 do jogo", vagas: 1 },
  { id: "meta",  nome: "Meta (S)",     sub: "as 5 seguintes", vagas: 5 },
  { id: "forte", nome: "Forte",        sub: "as 10 seguintes", vagas: 10 },
  { id: "gasto", nome: "Dá pro gasto", sub: "as 20 seguintes", vagas: 20 },
  { id: "meh",   nome: "Meh",          sub: "o resto", vagas: Infinity },
];

// NPCs por mundo — espelho de /docs/npcs.
// time: personagens de referência; cada raridade usa a média dos personagens dela no mundo.
const NIVEIS_NPC = [
  { id: "muito_fraco",   nome: "Muito fraco" },
  { id: "fraco",         nome: "Fraco" },
  { id: "intermediario", nome: "Intermediário" },
  { id: "forte",         nome: "Forte" },
  { id: "mini_boss",     nome: "Mini boss" },
  { id: "boss",          nome: "Boss" },
];

const NPCS = {
  guerreiros_z: [
    { nome: "Saibaimen Filhote",   nivel: "muito_fraco",   vida: 35,    gold: 10,    respawn: "5 s",    time: [["comum", 1, 1]] },
    { nome: "Saibaimen",           nivel: "muito_fraco",   vida: 175,   gold: 55,    respawn: "5 s",    time: [["comum", 1, 3]] },
    { nome: "Soldado de Frizo",    nivel: "fraco",         vida: 380,   gold: 120,   respawn: "5 s",    time: [["comum", 5, 3]] },
    { nome: "Soldado de Elite",    nivel: "fraco",         vida: 770,   gold: 255,   respawn: "5 s",    time: [["comum", 10, 3]] },
    { nome: "Kiwo",                nivel: "intermediario", vida: 1500,  gold: 510,   respawn: "5 s",    time: [["raro", 10, 1], ["comum", 10, 2]] },
    { nome: "Dodorio",             nivel: "intermediario", vida: 2100,  gold: 735,   respawn: "5 s",    time: [["epico", 7, 1], ["raro", 10, 1], ["comum", 10, 1]] },
    { nome: "Zarbo",               nivel: "forte",         vida: 3600,  gold: 1300,  respawn: "5 s",    time: [["epico", 10, 1], ["raro", 10, 2]] },
    { nome: "Rikum",               nivel: "forte",         vida: 4700,  gold: 1750,  respawn: "5 s",    time: [["epico", 10, 2], ["raro", 10, 1]] },
    { nome: "Capitão Ginyo",       nivel: "mini_boss",     vida: 7800,  gold: 3000,  respawn: "2 min",  time: [["epico", 10, 2], ["lendario", 7, 1]] },
    { nome: "Frizo",               nivel: "boss",          vida: 25000, gold: 10500, respawn: "10 min", time: [["lendario", 10, 2], ["epico", 10, 1]] },
  ],
};

// Soco do jogador — espelho de /docs/combate/soco.md (PROVISÓRIO)
const SOCO = { POR_SEGUNDO: 2, CRESCIMENTO: 1.12, XP_FATOR: 540 };

// =====================================================================
// FÓRMULAS — iguais às de /docs/config_jogo e /docs/xp
// =====================================================================

const limitarNivel = (n) => Math.min(CONFIG.NIVEL_MAX, Math.max(1, Math.round(n)));

function danoNoNivel(p, nivel, shiny) {
  const escala = Math.pow(CONFIG.CRESCIMENTO_DANO, nivel - 1);
  return p.dano * escala * (shiny ? CONFIG.SHINY_MULT : 1);
}

// Ciclo: `hits` ataques normais carregam a ult; o ataque seguinte é a ult. Um ataque a cada CONFIG.HIT_INTERVALO segundos.
function dpsMedio(p, dano) {
  return (p.hits * dano + dano * p.mult) / (p.hits + 1) / CONFIG.HIT_INTERVALO;
}

// Dano somado em `segundos` atacando sem parar, começando com a ult descarregada.
function danoEmTempo(p, dano, segundos) {
  const ataques = Math.floor(segundos / CONFIG.HIT_INTERVALO);
  const ults = Math.floor(ataques / (p.hits + 1));
  return (ataques - ults) * dano + ults * dano * p.mult;
}

// Personagens de todos os mundos + ascensões (a ascensão herda a raridade do personagem).
function todasUnidades() {
  const normais = MUNDOS.flatMap((m) => m.personagens);
  return normais.concat(ASCENSOES.map((a) => {
    const base = normais.find((p) => p.id === a.base);
    return { ...a, id: `${a.base}_asc${a.asc}`, nome: base.nome, raridade: base.raridade };
  }));
}

// XP acumulado desde o nível 1 até chegar em `nivel`.
function xpAcumulado(raridade, nivel, shiny) {
  const total = RARIDADES[raridade].xp40 * (shiny ? CONFIG.SHINY_MULT : 1);
  return Math.round(total * Math.pow((nivel - 1) / (CONFIG.NIVEL_MAX - 1), CONFIG.CURVA_XP));
}

function dpsTime(mundo, time) {
  return time.reduce((total, [raridade, nivel, qtd]) => {
    const lista = mundo.personagens.filter((p) => p.raridade === raridade);
    const media = lista.reduce((s, p) => s + dpsMedio(p, danoNoNivel(p, nivel, false)), 0) / lista.length;
    return total + media * qtd;
  }, 0);
}

// =====================================================================
// INTERFACE
// =====================================================================

const estado = { mundo: "guerreiros_z", mundoNpc: "guerreiros_z", nivel: 1, shiny: false };

const $ = (s) => document.querySelector(s);
const fmt = (n) => n.toLocaleString("pt-BR", { maximumFractionDigits: n < 1000 ? 1 : 0 });

function cardPersonagem(p) {
  const { nivel, shiny } = estado;
  const dano = danoNoNivel(p, nivel, shiny);
  const xpAtual = xpAcumulado(p.raridade, nivel, shiny);
  const xpTotal = xpAcumulado(p.raridade, CONFIG.NIVEL_MAX, shiny);
  const xpProx = nivel < CONFIG.NIVEL_MAX ? xpAcumulado(p.raridade, nivel + 1, shiny) - xpAtual : 0;
  const pct = (xpAtual / xpTotal) * 100;

  return `
    <article class="card r-${p.raridade} ${shiny ? "shiny" : ""}">
      <div class="card-topo">
        <div class="avatar">${p.nome[0]}</div>
        <div>
          <h3>${p.nome}</h3>
          <span class="tag">${RARIDADES[p.raridade].nome}</span>
          ${p.asc ? `<span class="tag tag-asc">Ascensão ${p.asc}</span>` : ""}
        </div>
        <span class="nv">Nv ${nivel}</span>
      </div>

      <dl class="stats">
        <div><dt>Dano</dt><dd>${fmt(dano)}</dd></div>
        <div><dt>Vel. de ataque</dt><dd>${fmt(1 / CONFIG.HIT_INTERVALO)}<small> /s</small></dd></div>
        <div><dt>Hits</dt><dd>${p.hits}</dd></div>
        <div><dt>Ult</dt><dd>x${fmt(p.mult)}</dd></div>
        <div><dt>Dano da ult</dt><dd>${fmt(dano * p.mult)}</dd></div>
        <div><dt>DPS médio</dt><dd>${fmt(dpsMedio(p, dano))}</dd></div>
      </dl>

      <div class="xp">
        <div class="xp-linha">
          <span>XP acumulado</span>
          <span>${fmt(xpAtual)} / ${fmt(xpTotal)}</span>
        </div>
        <div class="progresso"><i style="width:${pct}%"></i></div>
        <small>${xpProx ? `Próximo nível: ${fmt(xpProx)} XP` : "Nível máximo"}</small>
      </div>
      ${p.asc ? `
      <div class="asc">
        <p><b>${p.foco}.</b> ${p.texto}</p>
        <b>Requisitos</b>
        <ul>
          <li>1 ${p.nome}${p.asc > 1 ? ` Ascensão ${p.asc - 1}` : ""}</li>
          ${RECEITAS_ASCENSAO[p.base].map(([r, q]) => `<li class="r-${r}">${q} <span class="tag">${RARIDADES[r].nome}</span></li>`).join("")}
        </ul>
      </div>` : ""}
    </article>`;
}

function desenharMundos() {
  $("#lista-mundos").innerHTML = MUNDOS.map((m) =>
    `<button data-mundo="${m.id}" class="${m.id === estado.mundo ? "ativo" : ""}">${m.nome}</button>`
  ).join("");

  const mundo = MUNDOS.find((m) => m.id === estado.mundo);
  $("#resumo").textContent =
    `${mundo.nome} · ${mundo.personagens.length} personagens · Nível ${estado.nivel} · ${estado.shiny ? "Shiny" : "Normal"}`;
  $("#versao").textContent = estado.shiny ? "✦ Shiny" : "Normal";

  $("#cards").innerHTML = mundo.personagens.length
    ? mundo.personagens.map(cardPersonagem).join("")
    : `<div class="vazio">Nenhum personagem cadastrado neste mundo ainda.</div>`;
  desenharAscensoes();
}

function desenharAscensoes() {
  const mundo = MUNDOS.find((m) => m.id === estado.mundo);
  const lista = todasUnidades().filter((u) => u.asc && mundo.personagens.some((p) => p.id === u.base));
  $("#ascensoes").innerHTML = lista.length ? `
    <h2>Ascensões <span class="pend">(proposta)</span></h2>
    ${[...new Set(lista.map((u) => u.base))].map((b) =>
      `<div class="cards cards-asc">${lista.filter((u) => u.base === b).map(cardPersonagem).join("")}</div>`).join("")}
    <p class="nota">Os materiais são consumidos para sempre. O nível máximo continua ${CONFIG.NIVEL_MAX}.</p>` : "";
}

function desenharTier(alvo, valor, unidade) {
  const lista = todasUnidades().map((u) => ({ u, v: valor(u) })).sort((a, b) => b.v - a.v);
  let pos = 0;
  $(alvo).innerHTML = TIERS.map((t) => {
    const grupo = lista.slice(pos, pos + t.vagas);
    const inicio = pos;
    pos += grupo.length;
    return `
      <div class="tier t-${t.id}">
        <div class="tier-nome"><b>${t.nome}</b><small>${t.sub}</small></div>
        <div class="tier-itens">${grupo.map(({ u, v }, i) => `
          <div class="unidade r-${u.raridade}">
            <span class="pos">${inicio + i + 1}º</span>
            <div>
              <b>${u.nome}</b>${u.asc ? ` <span class="tag tag-asc">Asc ${u.asc}</span>` : ""}
              <small>${unidade(v)}</small>
            </div>
          </div>`).join("") || `<span class="tier-vazio">Ninguém ainda</span>`}</div>
      </div>`;
  }).join("");
}

function desenharTiers() {
  desenharTier("#tier-dano", (u) => u.dano, (v) => `${fmt(v)} de dano`);
  desenharTier("#tier-dps", (u) => danoEmTempo(u, u.dano, 60), (v) => `${fmt(v)} em 1 min · ${fmt(v / 60)} DPS`);
}

function desenharNPCs() {
  $("#lista-mundos-npc").innerHTML = MUNDOS.map((m) =>
    `<button data-mundo-npc="${m.id}" class="${m.id === estado.mundoNpc ? "ativo" : ""}">${m.nome}</button>`
  ).join("");

  const mundo = MUNDOS.find((m) => m.id === estado.mundoNpc);
  const npcs = NPCS[mundo.id] || [];
  if (!npcs.length) {
    $("#npcs-lista").innerHTML = `<div class="cards"><div class="vazio">Nenhum NPC cadastrado neste mundo ainda.</div></div>`;
    return;
  }

  $("#npcs-lista").innerHTML = NIVEIS_NPC.map((n) => {
    const grupo = npcs.filter((npc) => npc.nivel === n.id);
    if (!grupo.length) return "";
    return `
      <h2 class="npc-nivel n-${n.id}">${n.nome}</h2>
      <div class="cards">${grupo.map((npc) => {
        const dps = dpsTime(mundo, npc.time);
        const time = npc.time.map(([r, nv, q]) => `${q}x ${RARIDADES[r].nome} nv ${nv}`).join(" + ");
        return `
          <article class="card n-${n.id}">
            <h3>${npc.nome}</h3>
            <dl class="stats">
              <div><dt>Vida</dt><dd>${fmt(npc.vida)}</dd></div>
              <div><dt>Tempo p/ matar</dt><dd>~${Math.round(npc.vida / dps)}<small> s</small></dd></div>
              <div><dt>Gold</dt><dd>${fmt(npc.gold)}</dd></div>
              <div><dt>Respawn</dt><dd>${npc.respawn}</dd></div>
            </dl>
            <p class="ref"><b>Referência:</b> ${time} · ${fmt(dps)} DPS</p>
          </article>`;
      }).join("")}</div>`;
  }).join("");
}

const danoSoco = (nivel) => Math.pow(SOCO.CRESCIMENTO, nivel - 1);
const xpSocoProx = (nivel) => Math.round(SOCO.XP_FATOR * danoSoco(nivel) ** 2);

function desenharSoco() {
  const mundo = MUNDOS[0];
  $("#tabela-etapas").innerHTML = `
    <tr><th>NPC</th><th>Time de referência</th><th class="num">DPS do time</th><th class="num">Soco 25%</th><th class="num">Nível p/ 25%</th></tr>
    ${NPCS[mundo.id].map((npc) => {
      const dps = dpsTime(mundo, npc.time);
      const nivel = Math.max(1, Math.round(1 + Math.log((0.25 * dps) / SOCO.POR_SEGUNDO) / Math.log(SOCO.CRESCIMENTO)));
      const time = npc.time.map(([r, nv, q]) => `${q}x ${RARIDADES[r].nome} nv ${nv}`).join(" + ");
      return `<tr><td>${npc.nome}</td><td>${time}</td><td class="num">${fmt(dps)}</td><td class="num">${fmt(0.25 * dps)}</td><td class="num">${nivel}</td></tr>`;
    }).join("")}`;

  const marcos = [1, 5, 10, 15, 20, 25, 30, 35, 40, 50];
  $("#tabela-soco").innerHTML = `
    <tr><th>Nível</th><th class="num">Dano</th><th class="num">DPS</th><th class="num">XP p/ próximo</th></tr>
    ${marcos.map((n) => `<tr><td>${n}</td><td class="num">${fmt(danoSoco(n))}</td><td class="num">${fmt(danoSoco(n) * SOCO.POR_SEGUNDO)}</td><td class="num">${fmt(xpSocoProx(n))}</td></tr>`).join("")}`;
}

function desenharXP() {
  const marcos = [10, 20, 30, 40];
  $("#tabela-xp").innerHTML = `
    <tr><th>Raridade</th>${marcos.map((n) => `<th class="num">Até nv ${n}</th>`).join("")}<th class="num">Shiny até 40</th><th class="num">Tempo-alvo</th></tr>
    ${Object.entries(RARIDADES).map(([id, r]) => `
      <tr>
        <td class="r-${id}"><span class="tag">${r.nome}</span></td>
        ${marcos.map((n) => `<td class="num">${fmt(xpAcumulado(id, n, false))}</td>`).join("")}
        <td class="num">${fmt(r.xp40 * CONFIG.SHINY_MULT)}</td>
        <td class="num">${r.tempo}</td>
      </tr>`).join("")}`;
}

// ---- Nível: aceita digitação; acima de 40 trava em 40 na hora; abaixo de 1 vira 1 ao sair do campo.
const campoNivel = $("#nivel");
const sliderNivel = $("#nivel-slider");

function definirNivel(n) {
  estado.nivel = limitarNivel(n);
  campoNivel.value = estado.nivel;
  sliderNivel.value = estado.nivel;
  desenharMundos();
}

campoNivel.addEventListener("input", () => {
  const n = parseInt(campoNivel.value, 10);
  if (Number.isNaN(n) || n < 1) return; // ainda digitando
  definirNivel(n);
});
campoNivel.addEventListener("blur", () => definirNivel(parseInt(campoNivel.value, 10) || 1));
campoNivel.addEventListener("keydown", (e) => e.key === "Enter" && campoNivel.blur());
sliderNivel.addEventListener("input", () => definirNivel(+sliderNivel.value));

// ---- Cliques
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  const drop = $(".drop");
  if (!e.target.closest(".drop")) drop.open = false;
  if (!b) return;

  if (b.id === "tema") {
    const novo = document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro";
    document.documentElement.dataset.tema = novo;
    localStorage.setItem("tema", novo);
    iconeTema();
  }
  if (b.dataset.mundo) { estado.mundo = b.dataset.mundo; desenharMundos(); }
  if (b.dataset.mundoNpc) { estado.mundoNpc = b.dataset.mundoNpc; desenharNPCs(); }
  if (b.dataset.passo) definirNivel(estado.nivel + +b.dataset.passo);
  if (b.dataset.shiny) { estado.shiny = b.dataset.shiny === "true"; drop.open = false; desenharMundos(); }
  if (b.dataset.tela) {
    document.querySelectorAll("main > section").forEach((s) => (s.hidden = s.id !== b.dataset.tela));
    document.querySelectorAll("nav button").forEach((n) => n.classList.toggle("ativo", n === b));
  }
});

function iconeTema() {
  $("#tema").textContent = document.documentElement.dataset.tema === "escuro" ? "☀" : "☾";
}
iconeTema();

$("#nivel-max").textContent = CONFIG.NIVEL_MAX;
campoNivel.max = sliderNivel.max = CONFIG.NIVEL_MAX;
definirNivel(1);
desenharXP();
desenharNPCs();
desenharSoco();
desenharTiers();
