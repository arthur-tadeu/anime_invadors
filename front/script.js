// Para adicionar personagens, é só incluir na lista do mundo.
const MUNDOS = {
  "Guerreiros Z": [
    { nome: "Krilin",        raridade: "Comum",    classe: "comum",    dano: 3,   hits: 4, mult: 5 },
    { nome: "Yanshu",        raridade: "Comum",    classe: "comum",    dano: 5,   hits: 5, mult: 6 },
    { nome: "Goharu",        raridade: "Raro",     classe: "raro",     dano: 8,   hits: 9, mult: 9 },
    { nome: "Farmador Aura", raridade: "Épico",    classe: "epico",    dano: 12,  hits: 8, mult: 5 },
    { nome: "Nappar",        raridade: "Lendário", classe: "lendario", dano: 23,  hits: 3, mult: 2.5 },
    { nome: "Koku",          raridade: "Mítico",   classe: "mitico",   dano: 35,  hits: 5, mult: 3.5 },
    { nome: "Vegu",          raridade: "Secreto",  classe: "secreto",  dano: 110, hits: 7, mult: 10 },
  ],
  "Ninjas Ocultos": [],
  "Piratas": [],
};

let mundo = "Guerreiros Z";
let shiny = false;

const $ = (s) => document.querySelector(s);
const num = (n) => n.toLocaleString("pt-BR");

function desenhar() {
  $("#lista-mundos").innerHTML = Object.keys(MUNDOS)
    .map((m) => `<button data-mundo="${m}" class="${m === mundo ? "ativo" : ""}">${m}</button>`)
    .join("");

  $("#versao").textContent = shiny ? "✦ Shiny" : "Normal";

  $("#cards").innerHTML = MUNDOS[mundo].map((p) => {
    const dano = p.dano * (shiny ? 2 : 1);
    return `
      <article class="card ${p.classe} ${shiny ? "shiny" : ""}">
        <h2>${p.nome}</h2>
        <span>${p.raridade}</span>
        <dl>
          <div><dt>Dano</dt><dd>${num(dano)}</dd></div>
          <div><dt>Ult</dt><dd>${num(dano * p.mult)}</dd></div>
        </dl>
        <small>${num(p.mult)}x a cada ${p.hits} hits</small>
      </article>`;
  }).join("") || `<p class="nota">Em breve.</p>`;
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b?.dataset.mundo) mundo = b.dataset.mundo;
  if (b?.dataset.shiny) shiny = b.dataset.shiny === "true";
  if (b?.dataset.tela) {
    document.querySelectorAll("main section").forEach((s) => (s.hidden = s.id !== b.dataset.tela));
    document.querySelectorAll("nav button").forEach((n) => n.classList.toggle("ativo", n === b));
  }
  // fecha o dropdown ao escolher ou clicar fora
  if (b?.dataset.shiny || !e.target.closest(".drop")) $(".drop").open = false;
  desenhar();
});

desenhar();
