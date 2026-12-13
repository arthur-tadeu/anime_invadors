// =====================================================================
// DADOS DO JOGO — espelho de /docs. Se mudar algo aqui, mude lá também.
// =====================================================================

const CONFIG = {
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

// =====================================================================
// FÓRMULAS — iguais às de /docs/config_jogo e /docs/xp
// =====================================================================

const limitarNivel = (n) => Math.min(CONFIG.NIVEL_MAX, Math.max(1, Math.round(n)));

function danoNoNivel(p, nivel, shiny) {
  const escala = Math.pow(CONFIG.CRESCIMENTO_DANO, nivel - 1);
  return p.dano * escala * (shiny ? CONFIG.SHINY_MULT : 1);
}

// Ciclo: `hits` ataques normais carregam a ult; o ataque seguinte é a ult. 1 ataque por segundo.
function dpsMedio(p, dano) {
  return (p.hits * dano + dano * p.mult) / (p.hits + 1);
}

// XP acumulado desde o nível 1 até chegar em `nivel`.
function xpAcumulado(raridade, nivel, shiny) {
  const total = RARIDADES[raridade].xp40 * (shiny ? CONFIG.SHINY_MULT : 1);
  return Math.round(total * Math.pow((nivel - 1) / (CONFIG.NIVEL_MAX - 1), CONFIG.CURVA_XP));
}

// =====================================================================
// INTERFACE
// =====================================================================

const estado = { mundo: "guerreiros_z", nivel: 1, shiny: false };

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
        </div>
        <span class="nv">Nv ${nivel}</span>
      </div>

      <dl class="stats">
        <div><dt>Dano</dt><dd>${fmt(dano)}</dd></div>
        <div><dt>Ult</dt><dd>${fmt(dano * p.mult)}</dd></div>
        <div><dt>DPS médio</dt><dd>${fmt(dpsMedio(p, dano))}</dd></div>
        <div><dt>Carga</dt><dd>${p.hits}<small> hits</small></dd></div>
      </dl>

      <div class="xp">
        <div class="xp-linha">
          <span>XP acumulado</span>
          <span>${fmt(xpAtual)} / ${fmt(xpTotal)}</span>
        </div>
        <div class="progresso"><i style="width:${pct}%"></i></div>
        <small>${xpProx ? `Próximo nível: ${fmt(xpProx)} XP` : "Nível máximo"}</small>
      </div>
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
