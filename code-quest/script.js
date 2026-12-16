/* ==========================================================================
   CODE QUEST: A JORNADA DO PROGRAMADOR — script.js
   Motor do jogo: salvamento, progressão, telas, batalhas e recompensas.
   ========================================================================== */
"use strict";

/* ==========================================================================
   1. CONFIGURAÇÕES E SALVAMENTO (LocalStorage)
   ========================================================================== */
const CHAVE = "codequest_v1";
const CHAVE_CONFIG = "codequest_config_v1";
const CHAVE_RANK = "codequest_ranking_v1";

const Armazem = {
  ler(k, padrao) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? padrao; } catch { return padrao; } },
  gravar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
  apagar(k) { try { localStorage.removeItem(k); } catch { /* armazenamento indisponível */ } },
};

const Config = {
  musica: 0.5, efeitos: 0.7, mudo: false, calmo: matchMedia("(prefers-reduced-motion: reduce)").matches, textoRapido: false,
  carregar() { const d = Armazem.ler(CHAVE_CONFIG, {}); for (const k of ["musica", "efeitos", "mudo", "calmo", "textoRapido"]) if (typeof d[k] === typeof this[k]) this[k] = d[k]; this.aplicar(); },
  salvar() { const { musica, efeitos, mudo, calmo, textoRapido } = this; Armazem.gravar(CHAVE_CONFIG, { musica, efeitos, mudo, calmo, textoRapido }); this.aplicar(); },
  aplicar() { Object.assign(Som.vol, { musica: this.musica, efeitos: this.efeitos, mudo: this.mudo }); Som.aplicar(); document.documentElement.classList.toggle("calmo", this.calmo); Cenario.modoCalmo(this.calmo); Efeitos.modoCalmo(this.calmo); },
};

const novoSave = () => ({ nome: "", moedas: 0, xp: 0, fases: {}, conquistas: {}, itens: { vida: 0, tempo: 0 }, skins: ["ciano"], skin: "ciano", andamento: null, ultima: 1, temas: {}, stats: { acertos: 0, erros: 0, dicas: 0, ganhas: 0, oficina: 0, moedasTotal: 0, comboMax: 0 } });
const Save = {
  d: novoSave(),
  carregar() { const s = Armazem.ler(CHAVE, null), n = novoSave(); if (s && typeof s === "object") { this.d = { ...n, ...s, itens: { ...n.itens, ...s.itens }, stats: { ...n.stats, ...s.stats } }; } },
  gravar() { if (!Armazem.gravar(CHAVE, this.d) && !this.avisou) { this.avisou = true; Aviso.mostrar("Este navegador bloqueou o salvamento. O progresso vale só até fechar a aba."); } },
  existe() { return !!this.d.nome; },
  fase(n) { return this.d.fases[n]; },
  liberada(n) { return n === 1 || (n >= 1 && n <= FASES.length && !!this.d.fases[n - 1]); },
  concluidas() { return Object.keys(this.d.fases).length; },
  estrelas() { return Object.values(this.d.fases).reduce((s, f) => s + f.estrelas, 0); },
  pontos() { return Object.values(this.d.fases).reduce((s, f) => s + f.pontos, 0); },
  proxima() { for (let i = 1; i <= FASES.length; i++) if (!this.d.fases[i]) return i; return FASES.length; },
  moedas(v) { this.d.moedas += v; if (v > 0) this.d.stats.moedasTotal += v; },
};

/* Níveis: cada um pede um pouco mais de XP que o anterior. */
const TITULOS = ["Aprendiz", "Curioso", "Explorador", "Montador de blocos", "Depurador", "Lógico", "Tecelão de laços", "Arquiteto", "Engenheiro da Rede", "Mestre programador"];
function nivelDe(xp) { let n = 1, custo = 100, base = 0; while (xp >= base + custo) { base += custo; n++; custo = 100 + (n - 1) * 45; } return { n, atual: xp - base, custo, titulo: TITULOS[Math.min(n, TITULOS.length) - 1] }; }

/* ==========================================================================
   2. CONQUISTAS E RANKING
   ========================================================================== */
const CONQUISTAS = [
  { id: "inicio", nome: "Olá, mundo", desc: "Conclua a fase 1.", ok: (s) => s.fases[1] },
  { id: "m1", nome: "Base sólida", desc: "Recupere o Fragmento da Sequência.", ok: (s) => s.fases[5] },
  { id: "m2", nome: "Senhor das portas", desc: "Vença o Guardião das Condições.", ok: (s) => s.fases[10] },
  { id: "m3", nome: "Condição de parada", desc: "Vença a Serpente Loop.", ok: (s) => s.fases[15] },
  { id: "m4", nome: "O teclado é seu", desc: "Vença o Mestre dos Algoritmos.", ok: (s) => s.fases[20] },
  { id: "perfeita", nome: "Sem bugs", desc: "Conclua uma fase com 3 estrelas.", ok: (s) => Object.values(s.fases).some((f) => f.estrelas === 3) },
  { id: "perf10", nome: "Código limpo", desc: "Tenha 3 estrelas em 10 fases.", ok: (s) => Object.values(s.fases).filter((f) => f.estrelas === 3).length >= 10 },
  { id: "perf20", nome: "Constelação", desc: "Reúna as 60 estrelas.", ok: (s) => Object.values(s.fases).reduce((a, f) => a + f.estrelas, 0) === 60 },
  { id: "combo8", nome: "Em sequência", desc: "Acerte 8 desafios seguidos.", ok: (s) => s.stats.comboMax >= 8 },
  { id: "triz", nome: "Por um triz", desc: "Vença uma fase com 1 vida restante.", ok: (s) => s.stats.triz },
  { id: "chefeSolo", nome: "Sem cola", desc: "Vença um chefe sem usar dicas.", ok: (s) => s.stats.chefeSolo },
  { id: "volta", nome: "Tentar de novo", desc: "Vença uma fase depois de ter sido derrotado nela.", ok: (s) => s.stats.volta },
  { id: "rico", nome: "Cofre cheio", desc: "Ganhe 500 moedas no total.", ok: (s) => s.stats.moedasTotal >= 500 },
  { id: "nivel5", nome: "Subindo de versão", desc: "Chegue ao nível 5.", ok: (s) => nivelDe(s.xp).n >= 5 },
  { id: "oficina", nome: "Código próprio", desc: "Execute um programa seu na Oficina.", ok: (s) => s.stats.oficina >= 1 },
  { id: "estilo", nome: "Pintura nova", desc: "Compre uma cor para o Bit.", ok: (s) => s.skins.length > 1 },
];
function verificarConquistas() {
  const novas = CONQUISTAS.filter((c) => !Save.d.conquistas[c.id] && c.ok(Save.d));
  novas.forEach((c, i) => { Save.d.conquistas[c.id] = Date.now(); Save.moedas(10); setTimeout(() => { Aviso.mostrar(`Conquista: ${c.nome}`, "medalha", "+10 moedas"); Som.tocar("conquista"); }, 500 + i * 900); });
  if (novas.length) Save.gravar(); return novas;
}

const RIVAIS = [["Mestre dos Algoritmos", 18500], ["Vega", 14800], ["Íris", 11500], ["Guardião das Condições", 7600], ["Serpente Loop", 4800], ["Bit (modelo antigo)", 1500]];
const Ranking = {
  lista() {
    const salvos = Armazem.ler(CHAVE_RANK, []).filter((r) => r && r.nome && r.pontos > 0).map((r) => ({ ...r, tipo: "antiga" }));
    return [...RIVAIS.map(([nome, pontos]) => ({ nome, pontos, tipo: "npc" })), ...salvos, ...(Save.existe() ? [{ nome: Save.d.nome, pontos: Save.pontos(), fases: Save.concluidas(), tipo: "voce" }] : [])].sort((a, b) => b.pontos - a.pontos || (a.tipo === "voce" ? -1 : 1));
  },
  arquivar() { if (!Save.existe() || !Save.pontos()) return; const r = Armazem.ler(CHAVE_RANK, []); r.push({ nome: Save.d.nome, pontos: Save.pontos(), fases: Save.concluidas() }); r.sort((a, b) => b.pontos - a.pontos); Armazem.gravar(CHAVE_RANK, r.slice(0, 10)); },
};

/* ==========================================================================
   3. AVISOS, JANELAS E TROCA DE TELA
   ========================================================================== */
const Aviso = {
  mostrar(t, ic = "dica", sub = "") { const a = el("div.aviso", { html: `${icone(ic)}<span><b>${Interp.esc(t)}</b>${sub ? `<small>${Interp.esc(sub)}</small>` : ""}</span>` }); const r = $("#avisos"); while (r.children.length > 2) r.firstChild.remove(); r.append(a); const dura = innerWidth < 700 ? 2300 : 3200; setTimeout(() => a.classList.add("sai"), dura); setTimeout(() => a.remove(), dura + 400); },
};

const Modal = {
  aberto: false,
  abrir({ titulo, corpo, acoes = [], cls = "", fechavel = true }) {
    this.fechar(); this.aberto = true; this.foco = document.activeElement;
    const botoes = acoes.map(([t, f, c]) => el("button", { type: "button", class: c || "botao", onclick: () => { this.fechar(); f && f(); } }, t));
    const j = el("div.janela", { role: "dialog", "aria-modal": "true", "aria-label": titulo, class: cls }, el("h2", {}, titulo), el("div.janela-corpo", {}, typeof corpo === "string" ? el("div", { html: corpo }) : corpo), botoes.length ? el("div.janela-acoes", {}, botoes) : null);
    const v = el("div.veu", { onclick: (e) => { if (e.target === v && fechavel) this.fechar(); } }, j); $("#modal-raiz").replaceChildren(v);
    this.tecla = (e) => {
      if (e.key === "Escape" && fechavel) { e.stopPropagation(); this.fechar(); }
      if (e.key === "Tab") { const f = $$("button:not(:disabled),input,select,textarea,summary", j); if (!f.length) return; const a = f[0], b = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); } else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); } }
    };
    addEventListener("keydown", this.tecla, true); const p = $("input,[data-foco]", j) || botoes[botoes.length - 1]; p && p.focus({ preventScroll: true }); return j;
  },
  fechar() { if (!this.aberto) return; this.aberto = false; removeEventListener("keydown", this.tecla, true); $("#modal-raiz").replaceChildren(); this.foco && this.foco.isConnected && this.foco.focus({ preventScroll: true }); },
};

const Tela = {
  atual: null, ocupada: false,
  async ir(nome, arg) {
    if (this.ocupada) return; this.ocupada = true; Modal.fechar(); const t = $("#transicao");
    if (!Config.calmo && this.atual) { t.className = "fecha"; await espera(330); }
    this.atual = nome; const app = $("#app"); app.className = "tela-" + nome; app.replaceChildren(); this.ocupada = false;
    try { Telas[nome](app, arg); } finally { scrollTo(0, 0); app.focus({ preventScroll: true }); if (t.className === "fecha") { t.className = "abre"; setTimeout(() => { if (t.className === "abre") t.className = ""; }, 400); } }
  },
};
const ambiente = (cena, musica) => { Cenario.trocar(cena); Som.musica(musica); };
const cabecalho = (titulo, voltar = "menu", extra) => el("header.cab-tela", {}, el("button.botao.icone", { type: "button", "aria-label": "Voltar", html: icone("voltar"), onclick: () => Tela.ir(voltar) }), el("h1", {}, titulo), extra || null);
const carteira = () => el("div.carteira", {}, el("span.ficha-info", { html: icone("moeda") + `<b>${Save.d.moedas}</b>`, title: "Moedas" }), el("span.ficha-info", { html: icone("estrela") + `<b>${Save.estrelas()}</b><small>/60</small>`, title: "Estrelas" }));
const estrelasHTML = (n) => `<span class="estrelas" role="img" aria-label="${n} de 3 estrelas">${[1, 2, 3].map((i) => `<i class="${i <= n ? "on" : ""}">${icone("estrela")}</i>`).join("")}</span>`;

/** Conversa entre personagens, com texto digitado letra a letra. */
function dialogo(falas, aoFim) {
  let i = -1, timer = null, completo = false, alvo = ""; const ret = el("div.retrato"), nome = el("div.fala-nome"), txt = el("p.fala-texto", { "aria-live": "polite" });
  const caixa = el("div.dialogo", {}, ret, el("div.fala", {}, nome, txt, el("div.fala-acoes", {}, el("button.botao.fraco", { type: "button", onclick: () => fim() }, "Pular conversa"), el("button.tecla.pequena", { type: "button", "data-avancar": true, onclick: () => avancar() }, "Continuar"))));
  const tecla = (e) => { if (!caixa.isConnected) { removeEventListener("keydown", tecla); return; } if (Modal.aberto || e.target.closest("button")) return; if (e.key === "Enter" || e.key === " ") { e.preventDefault(); avancar(); } };
  addEventListener("keydown", tecla); let acabou = false;
  function fim() { if (acabou) return; acabou = true; clearInterval(timer); removeEventListener("keydown", tecla); aoFim(); }
  function avancar() {
    if (!completo && i >= 0) { clearInterval(timer); txt.textContent = alvo; completo = true; return; }
    if (++i >= falas.length) return fim(); const [q, t] = falas[i], p = PERSONAGENS[q]; alvo = t.replaceAll("{nome}", Save.d.nome); completo = false;
    if (ret.dataset.q !== q) { ret.dataset.q = q; ret.innerHTML = retrato(q); ret.classList.remove("entra"); void ret.offsetWidth; ret.classList.add("entra"); }
    nome.innerHTML = `<b>${p.nome}</b> <span>${p.papel}</span>`; if (Config.textoRapido || Config.calmo) { txt.textContent = alvo; completo = true; return; }
    let k = 0; txt.textContent = ""; clearInterval(timer); timer = setInterval(() => { k += 2; txt.textContent = alvo.slice(0, k); if (k % 6 === 0) Som.tocar("tique"); if (k >= alvo.length) { clearInterval(timer); completo = true; } }, 26);
  }
  setTimeout(avancar, 60); return caixa;
}

/* ==========================================================================
   4. TELAS FORA DA PARTIDA
   ========================================================================== */
const Telas = {

  inicio(app) {
    ambiente(0, "menu");
    const letras = [..."CODE", ..."QUEST"], T = letras.map((l, i) => el("button.tecla-titulo", { type: "button", tabindex: -1, "aria-hidden": "true", style: `--i:${i}`, onclick: (e) => { Som.iniciar(); Som.notaTecla(i); Efeitos.em(e.currentTarget, 8); } }, l));
    const tecla = (e) => { if (!T[0].isConnected) return removeEventListener("keydown", tecla); if (Modal.aberto) return; T.forEach((t, i) => { if (t.textContent === e.key.toUpperCase()) { Som.iniciar(); Som.notaTecla(i); t.classList.add("apertada"); setTimeout(() => t.classList.remove("apertada"), 160); } }); }; addEventListener("keydown", tecla);
    const comecar = () => { Som.iniciar(); Som.tocar("tecla"); Save.existe() ? Tela.ir("menu") : pedirNome(() => Tela.ir("prologo")); };
    app.append(el("div.capa", {}, el("h1.logo", { "aria-label": "Code Quest: A Jornada do Programador" }, el("span.linha-teclas", {}, T.slice(0, 4)), el("span.linha-teclas", {}, T.slice(4)), el("span.subtitulo", { "aria-hidden": "true" }, "A jornada do programador")),
      el("p.chamada", {}, "A Rede Aurora travou no mesmo segundo. Aprenda a programar e coloque o mundo digital para andar de novo."), el("button.tecla.grande", { type: "button", onclick: comecar }, "INICIAR JOGO"), el("div.capa-bit", { html: svgBit(Save.d.skin) })));
  },

  prologo(app) { ambiente(0, "menu"); app.append(el("div.palco-dialogo", {}, dialogo([["iris", "Sinal estabelecido. Olá, {nome}."], ["iris", "Antes de começar: aqui ninguém nasce sabendo. Cada fase ensina primeiro e desafia depois."], ["bit", "E eu vou junto! Se você errar, a gente descobre o porquê e tenta outra vez."]], () => Tela.ir("mapa", 1)))); },

  menu(app) {
    ambiente(0, "menu"); const s = Save.d, nv = nivelDe(s.xp), a = s.andamento, feitas = Save.concluidas(), prox = Save.proxima();
    const item = (ic, t, d, f) => el("button.item-menu", { type: "button", onclick: () => { Som.tocar("tecla"); f(); } }, el("span.item-ic", { html: icone(ic) }), el("span", {}, el("b", {}, t), el("small", {}, d)));
    const cont = a ? [`Continuar a fase ${a.n}`, `Desafio ${a.idx + 1} de ${FASES[a.n - 1].desafios.length}, ${a.vidas} ${a.vidas === 1 ? "vida" : "vidas"}`, () => Tela.ir("fase", { n: a.n, retomar: true })] : feitas === 20 ? ["Jogar de novo", "Todas as fases concluídas. Busque as 60 estrelas.", () => Tela.ir("mapa")] : [feitas ? "Continuar a jornada" : "Começar a jornada", `Fase ${prox}: ${FASES[prox - 1].nome}`, () => Tela.ir("mapa", FASES[prox - 1].mundo)];
    app.append(el("div.menu", {},
      el("section.perfil", {}, el("div.perfil-bit", { html: svgBit(s.skin) }), el("div", {}, el("h1", {}, s.nome), el("p", {}, `Nível ${nv.n}, ${nv.titulo}`), el("div.barra-xp", { role: "img", "aria-label": `${nv.atual} de ${nv.custo} XP` }, el("i", { style: `width:${nv.atual / nv.custo * 100}%` })), el("small", {}, `${nv.atual} de ${nv.custo} XP para o nível ${nv.n + 1}`)), carteira()),
      el("button.tecla.continuar", { type: "button", onclick: () => { Som.iniciar(); Som.tocar("tecla"); cont[2](); } }, el("span", {}, cont[0], el("small", {}, cont[1])), el("span", { html: icone("jogar") })),
      el("div.progresso-geral", {}, el("span", {}, `${feitas} de 20 fases concluídas`), el("div.barra-fases", { "aria-hidden": "true" }, FASES.map((f) => el("i", { class: Save.fase(f.n) ? "ok" : Save.liberada(f.n) ? "agora" : "" })))),
      el("nav.itens", { "aria-label": "Menu principal" }, item("mapa", "Mapa dos mundos", "Escolha qualquer fase liberada", () => Tela.ir("mapa")), item("loja", "Loja do Téo", "Itens e cores para o Bit", () => Tela.ir("loja")), item("codigo", "Oficina", "Escreva e execute seus programas", () => Tela.ir("oficina")), item("medalha", "Conquistas", `${Object.keys(s.conquistas).length} de ${CONQUISTAS.length} medalhas`, () => Tela.ir("conquistas")), item("trofeu", "Ranking", `${Save.pontos().toLocaleString("pt-BR")} pontos`, () => Tela.ir("ranking")), item("ajuda", "Como jogar", "Regras, estrelas e vidas", () => Tela.ir("ajuda")), item("ajustes", "Configurações", "Som, animações e progresso", () => Tela.ir("config")))));
  },

  mapa(app, mundo) {
    const andando = FASES[Save.proxima() - 1]; let m = mundo || FASES[Save.d.ultima - 1].mundo, sel = null;
    const abas = el("div.abas", { role: "tablist" }), palco = el("div.trilha"), ficha = el("aside.ficha-fase", { "aria-live": "polite" });
    app.append(cabecalho("Mapa dos mundos", "menu", carteira()), abas, el("div.mapa", {}, palco, ficha));
    const POS = [[[10, 76], [30, 46], [50, 70], [70, 38], [89, 62]], [[10, 40], [28, 72], [50, 48], [70, 76], [89, 42]], [[10, 70], [29, 38], [49, 60], [69, 78], [88, 44]], [[10, 46], [30, 74], [50, 42], [71, 70], [89, 36]]];
    const itensEscolhidos = { vida: false, tempo: false };
    function abrir(w) {
      m = w; ambiente(w, "m" + w); const W = MUNDOS[w - 1], fs = FASES.filter((f) => f.mundo === w), P = POS[w - 1];
      abas.replaceChildren(...MUNDOS.map((x) => { const l = FASES.filter((f) => f.mundo === x.n), ok = l.filter((f) => Save.fase(f.n)).length, aberto = Save.liberada(l[0].n); return el("button.aba", { type: "button", role: "tab", "aria-selected": x.n === w, class: aberto ? "" : "fechada", onclick: () => { Som.tocar("tecla"); abrir(x.n); } }, el("b", {}, `Mundo ${x.n}`), el("span", {}, x.nome), el("span.aba-prog", { html: aberto ? [1, 2, 3, 4, 5].map((i) => `<i class="${i <= ok ? "ok" : ""}"></i>`).join("") : icone("cadeado"), "aria-label": `${ok} de 5 fases` })); }));
      const tracado = (ps) => ps.map(([x, y], i) => i ? `S${x - 9} ${y} ${x} ${y}` : `M${x} ${y}`).join(" "), d = tracado(P), feitas = fs.filter((f) => Save.fase(f.n)).length;
      palco.replaceChildren(el("div.lugar", {}, el("h2", {}, W.lugar), el("p", {}, W.desc)), el("div.caminho", { html: `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" class="rastro"/>${feitas ? `<path d="${tracado(P.slice(0, feitas + 1))}" class="rastro feito"/>` : ""}</svg>` }));
      const cam = $(".caminho", palco); fs.forEach((f, i) => { const ok = Save.fase(f.n), lib = Save.liberada(f.n), b = el("button.no", { type: "button", "data-n": f.n, style: `left:${P[i][0]}%;top:${P[i][1]}%`, class: (ok ? "ok " : lib ? "agora " : "trancada ") + (f.chefe ? "chefe" : ""), "aria-label": `Fase ${f.n}, ${f.nome}, ${ok ? "concluída" : lib ? "disponível" : "bloqueada"}`, html: `<span class="cap">${lib ? f.n : icone("cadeado")}</span>${ok ? estrelasHTML(ok.estrelas) : ""}`, onclick: () => { Som.tocar("tecla"); escolher(f, i); } }); cam.append(b); });
      const bit = el("div.bit-mapa", { html: svgBit(Save.d.skin) }); cam.append(bit);
      const ini = fs.find((f) => f.n === (andando.mundo === w ? andando.n : Save.d.ultima)) || fs[0]; escolher(ini, fs.indexOf(ini), true);
    }
    function escolher(f, i, semFoco) {
      sel = f; $$(".no", palco).forEach((b) => b.classList.toggle("sel", +b.dataset.n === f.n)); const ok = Save.fase(f.n), lib = Save.liberada(f.n), p = POS[m - 1][i], bit = $(".bit-mapa", palco); bit.style.left = p[0] + "%"; bit.style.top = p[1] + "%";
      const R = recompensaBase(f), it = Save.d.itens; itensEscolhidos.vida = itensEscolhidos.tempo = false; const temBlitz = f.desafios.some((d) => d.k === "blitz");
      const usa = (k, t) => it[k] > 0 && lib && (k !== "tempo" || temBlitz) ? el("label.usar", {}, el("input", { type: "checkbox", onchange: (e) => { itensEscolhidos[k] = e.target.checked; } }), `${t} (você tem ${it[k]})`) : null;
      ficha.replaceChildren(...[el("div.ff-topo", {}, el("span.ff-num", {}, f.n), el("div", {}, el("h3", {}, f.nome), el("span.status", { class: ok ? "ok" : lib ? "agora" : "" }, ok ? "Concluída" : lib ? "Disponível" : "Bloqueada"))), el("p", {}, f.desc),
        el("dl.ff-dados", {}, el("div", {}, el("dt", {}, "Dificuldade"), el("dd", { html: `<span class="dif" role="img" aria-label="${f.dif} de 5">${[1, 2, 3, 4, 5].map((x) => `<i class="${x <= f.dif ? "on" : ""}"></i>`).join("")}</span>` })), el("div", {}, el("dt", {}, "Recompensa"), el("dd", {}, `até ${R.xp} XP e ${R.moedas} moedas`)), el("div", {}, el("dt", {}, "Desafios"), el("dd", {}, `${f.desafios.length}, com ${f.vidas || 3} vidas`)), ok ? el("div", {}, el("dt", {}, "Seu melhor"), el("dd", { html: `${estrelasHTML(ok.estrelas)} ${ok.pontos.toLocaleString("pt-BR")} pts` })) : null, f.n % 5 === 0 ? el("div", {}, el("dt", {}, "Prêmio"), el("dd", {}, MUNDOS[m - 1].fragmento)) : null),
        usa("vida", "Usar Núcleo de vida"), usa("tempo", "Usar Ampulheta"), lib ? el("button.tecla", { type: "button", "data-jogar": true, onclick: () => { Som.iniciar(); Som.tocar("tecla"); Tela.ir("fase", { n: f.n, itens: { ...itensEscolhidos } }); } }, ok ? "Jogar de novo" : f.chefe ? "Enfrentar o chefe" : "Jogar fase") : el("p.trava", { html: icone("cadeado") + `<span>Conclua a fase ${f.n - 1} para liberar.</span>` })].filter(Boolean));
      if (!semFoco && innerWidth < 900) ficha.scrollIntoView({ behavior: Config.calmo ? "auto" : "smooth", block: "nearest" });
    }
    abrir(m);
  },

  fase(app, arg) { Jogo.iniciar(app, arg); },

  conquistas(app) {
    ambiente(0, "menu"); const tem = Save.d.conquistas;
    app.append(cabecalho("Conquistas", "menu", el("span.ficha-info", {}, `${Object.keys(tem).length} de ${CONQUISTAS.length}`)), el("div.painel", {}, el("ul.medalhas", {}, CONQUISTAS.map((c) => el("li", { class: tem[c.id] ? "tem" : "" }, el("span.med", { html: icone(tem[c.id] ? "medalha" : "cadeado") }), el("div", {}, el("b", {}, c.nome), el("small", {}, c.desc)))))));
  },

  ranking(app) {
    ambiente(0, "menu"); const l = Ranking.lista();
    app.append(cabecalho("Ranking"), el("div.painel", {}, el("p.nota-rank", {}, "Os personagens da história têm pontuações fixas: são suas metas. Partidas reiniciadas neste aparelho continuam na lista."), el("ol.ranking", {}, l.map((r, i) => el("li", { class: r.tipo }, el("span.pos", {}, i + 1), el("span.rn", {}, r.nome, el("small", {}, r.tipo === "npc" ? "personagem" : r.tipo === "voce" ? `você, ${r.fases} de 20 fases` : `partida anterior, ${r.fases} fases`)), el("b", {}, r.pontos.toLocaleString("pt-BR")))))));
  },

  loja(app) {
    ambiente(0, "menu"); const corpo = el("div.painel");
    const ITENS = [["vida", "Núcleo de vida", "Comece uma fase com 1 vida a mais.", 60, "coracao"], ["tempo", "Ampulheta", "50% mais tempo nos desafios cronometrados de uma fase.", 40, "tempo"]], CORES = [["ciano", "Ciano original", 0], ["violeta", "Violeta aurora", 80], ["rosa", "Rosa néon", 120], ["prata", "Prata lunar", 160], ["noite", "Azul meia-noite", 200]];
    const pintar = () => { const s = Save.d; corpo.replaceChildren(el("p.teo", {}, "“Vendo peças, conserto antenas e não dou conselhos. Moeda nova só se ganha jogando.” Téo, mecânico da Rede"), el("div.loja-saldo", {}, carteira()), el("h2", {}, "Itens"), el("div.prateleira", {}, ITENS.map(([id, n, d, p, ic]) => el("div.produto", {}, el("span.prod-ic", { html: icone(ic) }), el("div", {}, el("b", {}, n), el("small", {}, d), el("small.tenho", {}, `Você tem ${s.itens[id]}`)), comprar(p, "Comprar", () => { s.itens[id]++; })))),
      el("h2", {}, "Cores do Bit"), el("div.prateleira.cores", {}, CORES.map(([id, n, p]) => el("div.produto.cor", { class: s.skin === id ? "em-uso" : "" }, el("div.prod-bit", { html: svgBit(id) }), el("b", {}, n), s.skins.includes(id) ? el("button.botao", { type: "button", disabled: s.skin === id, onclick: () => { s.skin = id; Save.gravar(); Som.tocar("soltar"); pintar(); } }, s.skin === id ? "Em uso" : "Usar") : comprar(p, "Comprar", () => { s.skins.push(id); s.skin = id; }))))); };
    const comprar = (p, t, f) => el("button.botao.preco", { type: "button", "aria-label": `${t} por ${p} moedas`, html: `${icone("moeda")} ${p}`, onclick: () => { if (Save.d.moedas < p) return Aviso.mostrar(`Faltam ${p - Save.d.moedas} moedas.`, "moeda", "Conclua fases e melhore suas estrelas para ganhar mais."); Save.moedas(-p); f(); Save.gravar(); Som.tocar("moeda"); verificarConquistas(); pintar(); } });
    app.append(cabecalho("Loja do Téo"), corpo); pintar();
  },

  oficina(app) {
    ambiente(0, "menu"); const EX = { "Olá, mundo": `nome = "${Save.d.nome}"\nprint("Olá,", nome)`, Tabuada: `n = 7\nfor i in range(1, 11):\n    print(n, "x", i, "=", n * i)`, "Par ou ímpar": `n = int(input("Número: "))\nif n % 2 == 0:\n    print("par")\nelse:\n    print("ímpar")`, "Maior da lista": `def maior(lista):\n    m = lista[0]\n    for x in lista:\n        if x > m:\n            m = x\n    return m\n\nprint(maior([4, 19, 7]))`, Escada: `for i in range(1, 6):\n    print("#" * i)` };
    const ed = el("textarea.editor", { rows: 12, spellcheck: "false", autocapitalize: "off", "aria-label": "Editor de código" }), ent = el("textarea.digitar", { rows: 2, "aria-label": "Entradas para input()", placeholder: "Uma entrada por linha, para o input()" }), sai = el("div.oficina-saida", {}, terminal([], "Tela")); ed.value = Armazem.ler("codequest_oficina", EX["Olá, mundo"]); prepararEditor(ed);
    const entr = () => ent.value.split("\n").filter((x) => x !== ""); const usou = () => { Armazem.gravar("codequest_oficina", ed.value); Save.d.stats.oficina++; Save.gravar(); verificarConquistas(); };
    const roda = () => { const r = Interp.executar(ed.value, { entradas: entr(), maxPassos: 20000 }); sai.replaceChildren(terminal(r.saida.slice(0, 300))); if (r.erro) sai.append(el("p.erro-exec", {}, `Linha ${r.erro.linha}: ${r.erro.msg}`)); Som.tocar(r.erro ? "errado" : "energia"); usou(); };
    app.append(cabecalho("Oficina"), el("div.painel.oficina", {}, el("p", {}, "Um espaço livre para testar ideias. Nada aqui custa vidas."), el("div.modelos", {}, Object.entries(EX).map(([n, c]) => el("button.botao", { type: "button", onclick: () => { ed.value = c; Som.tocar("tecla"); } }, n))), el("div.duas", {}, el("div", {}, ed, teclasDoEditor(ed), ent, el("div.controles", {}, el("button.tecla.pequena", { type: "button", onclick: roda }, "Executar"), el("button.botao", { type: "button", onclick: () => { sai.replaceChildren(depurador(ed.value, entr())); usou(); } }, "Passo a passo"))), sai)));
  },

  ajuda(app) {
    ambiente(0, "menu"); const b = (t, x) => el("section", {}, el("h2", {}, t), el("div", { html: x }));
    app.append(cabecalho("Como jogar"), el("div.painel.ajuda", {},
      b("Cada fase", `<p>Primeiro a história, depois a lição e um exemplo que você executa passo a passo. Só então começam os desafios. Cada acerto tira energia do inimigo, e a fase termina quando a energia dele acaba.</p>`),
      b("Vidas", `<p>Errar custa 1 vida. Você vê o motivo do erro, a resposta e o raciocínio, e tenta de novo. Nos desafios de montar e executar, os primeiros testes são grátis. Sem vidas, a fase recomeça, ou você paga 50 moedas para continuar.</p>`),
      b("Estrelas", `<p>${estrelasHTML(3)} nenhum erro e no máximo 1 dica.</p><p>${estrelasHTML(2)} no máximo 1 erro, ou mais de 1 dica.</p><p>${estrelasHTML(1)} fase concluída.</p>`),
      b("Dicas e moedas", `<p>A primeira dica de cada fase é grátis. As outras custam 15 moedas. Moedas também compram itens e cores na Loja do Téo.</p>`),
      b("Pontos e ranking", `<p>Os pontos dependem da dificuldade, das estrelas, das vidas restantes e do tempo. Vale sempre a sua melhor partida em cada fase.</p>`),
      b("A linguagem", `<p>Os códigos são Python de verdade, então o que você aprende aqui funciona fora do jogo. No lugar de <code>else if</code>, Python usa <code>elif</code>.</p>`),
      b("Controles", `<p>Mouse ou toque para tudo. No teclado: Tab para navegar, Enter para confirmar, V e F nos desafios cronometrados.</p>`)));
  },

  config(app) {
    ambiente(0, "menu"); const faixa = (id, t) => el("label.ajuste", {}, el("span", {}, t), el("input", { type: "range", min: 0, max: 100, value: Math.round(Config[id] * 100), "data-cfg": id, oninput: (e) => { Config[id] = e.target.value / 100; Config.salvar(); Som.iniciar(); }, onchange: () => Som.tocar("moeda") })), chave = (id, t, d) => el("label.ajuste", {}, el("span", {}, t, el("small", {}, d)), el("input.liga", { type: "checkbox", role: "switch", checked: Config[id], "data-cfg": id, onchange: (e) => { Config[id] = e.target.checked; Config.salvar(); Som.tocar("tecla"); } }));
    const nome = el("span.nome-atual", {}, Save.d.nome);
    app.append(cabecalho("Configurações"), el("div.painel.config", {}, el("h2", {}, "Áudio"), chave("mudo", "Silenciar tudo", "Desliga música e efeitos"), faixa("musica", "Música"), faixa("efeitos", "Efeitos sonoros"), el("h2", {}, "Visual"), chave("calmo", "Reduzir animações", "Sem partículas nem transições"), chave("textoRapido", "Texto imediato", "Mostra as falas de uma vez"),
      el("h2", {}, "Jogador"), el("div.ajuste", {}, el("span", {}, "Nome: ", nome), el("button.botao", { type: "button", onclick: () => pedirNome(() => { nome.textContent = Save.d.nome; }, true) }, "Trocar nome")), el("div.ajuste", {}, el("span", {}, "Reiniciar partida", el("small", {}, "Apaga fases, moedas, conquistas e itens")), el("button.botao.perigo", { type: "button", onclick: reiniciarTudo }, "Reiniciar partida"))));
  },
};

function pedirNome(depois, troca) {
  const i = el("input.campo-nome", { type: "text", maxlength: 16, autocomplete: "off", value: Save.d.nome, "aria-label": "Seu nome", placeholder: "Seu nome" }), erro = el("p.erro-exec", { hidden: true }, "Digite um nome com pelo menos 2 letras."), ok = (e) => { e && e.preventDefault(); const n = i.value.trim().replace(/["<>\\{}]/g, ""); if (n.length < 2) { erro.hidden = false; i.focus(); return; } Save.d.nome = n; Save.gravar(); Modal.fechar(); depois(); };
  Modal.abrir({ titulo: troca ? "Trocar nome" : "Como podemos chamar você?", corpo: el("form", { onsubmit: ok }, i, erro, el("button.tecla", { type: "submit" }, troca ? "Salvar nome" : "Entrar na Rede Aurora")) });
}
function reiniciarTudo() {
  Modal.abrir({ titulo: "Reiniciar a partida?", corpo: "<p>Suas fases, moedas, itens e conquistas serão apagados. A pontuação atual continua no ranking deste aparelho. Não dá para desfazer.</p>", acoes: [["Apagar e recomeçar", () => { Ranking.arquivar(); Save.d = novoSave(); Armazem.apagar(CHAVE); Tela.ir("inicio"); }, "botao perigo"], ["Manter partida", null, "tecla pequena"]] });
}

/* ==========================================================================
   5. A PARTIDA
   ========================================================================== */
const recompensaBase = (f) => ({ xp: 40 + f.dif * 20 + 30 + (f.chefe ? 60 : 0), moedas: 15 + f.dif * 5 + 30 + (f.chefe ? 30 : 0) });
const CUSTO_DICA = 15, CUSTO_REVIVER = 50;
const PALMAS = ["Compilou de primeira!", "Boa! Acertou em cheio.", "Lógica impecável.", "É isso aí.", "Mandou bem!", "Raciocínio certeiro."];

const Jogo = {
  iniciar(app, { n, retomar, itens = {} }) {
    if (!Save.liberada(n)) { Aviso.mostrar("Esta fase ainda está bloqueada.", "cadeado"); return Tela.ir("mapa"); }
    const f = FASES[n - 1], a = retomar && Save.d.andamento && Save.d.andamento.n === n ? Save.d.andamento : null; this.app = app; this.f = f;
    let extra = 0; if (!a) { if (itens.vida && Save.d.itens.vida > 0) { Save.d.itens.vida--; extra = 1; } if (itens.tempo && Save.d.itens.tempo > 0) Save.d.itens.tempo--; else itens.tempo = false; }
    this.e = a ? { ...a, temas: { ...a.temas } } : { n, idx: 0, vidas: (f.vidas || 3) + extra, max: (f.vidas || 3) + extra, erros: 0, dicas: 0, combo: 0, seg: 0, temas: {}, tempo: !!itens.tempo, tent: 0, reviveu: false };
    Save.d.ultima = n; Save.gravar(); ambiente(f.mundo, f.chefe ? "chefe" : "m" + f.mundo); this.marco = performance.now();
    if (a) this.montarArena(); else this.narrativa();
  },
  passos(i) { return el("ol.etapas", { "aria-label": "Etapas da fase" }, ["História", "Lição", "Exemplo", "Desafios"].map((t, k) => el("li", { class: k < i ? "feito" : k === i ? "agora" : "" }, t))); },
  topoAula(i) { return el("header.cab-tela", {}, el("button.botao.icone", { type: "button", "aria-label": "Voltar ao mapa", html: icone("voltar"), onclick: () => Tela.ir("mapa", this.f.mundo) }), el("h1", {}, `Fase ${this.f.n}: ${this.f.nome}`), this.passos(i)); },

  narrativa() { this.app.replaceChildren(this.topoAula(0), el("div.palco-dialogo", {}, dialogo(this.f.intro, () => this.licao(0)))); },
  licao(i) {
    const L = this.f.licao, l = L[i]; Som.tocar("soltar");
    this.app.replaceChildren(this.topoAula(1), el("div.painel.aula", {}, this.paginaLicao(l), el("div.aula-nav", {}, el("button.botao", { type: "button", onclick: () => i ? this.licao(i - 1) : this.narrativa() }, "Voltar"), el("span.paginas", { "aria-label": `Página ${i + 1} de ${L.length}` }, L.map((_, k) => el("i", { class: k === i ? "on" : "" }))), el("button.tecla.pequena", { type: "button", "data-avancar": true, onclick: () => i < L.length - 1 ? this.licao(i + 1) : this.exemplo() }, i < L.length - 1 ? "Próxima página" : "Ver exemplo")))); scrollTo(0, 0);
  },
  paginaLicao(l) { const r = l.c && Interp.executar(l.c, { entradas: l.t.includes("Entrada") ? ["Lia"] : ["7"] }); return el("article.licao", {}, el("h2", {}, l.t), el("p", { html: rico(l.x) }), l.c ? el("div.duas", {}, blocoCodigo(l.c), terminal(r.saida, "O que aparece na tela")) : null); },
  exemplo() {
    const x = this.f.exemplo; this.app.replaceChildren(this.topoAula(2), el("div.painel.aula", {}, el("article.licao", {}, el("h2", {}, "Exemplo prático"), el("p", { html: rico(x.x) }), entradasHTML(x.entradas), depurador(x.c, x.entradas)), el("div.aula-nav", {}, el("button.botao", { type: "button", onclick: () => this.licao(this.f.licao.length - 1) }, "Voltar à lição"), el("button.tecla.pequena", { type: "button", "data-avancar": true, onclick: () => this.montarArena() }, this.f.chefe ? "Começar a batalha" : "Começar desafios")))); scrollTo(0, 0);
  },

  /* ---------- Arena ---------- */
  montarArena() {
    const f = this.f, e = this.e; this.marco = performance.now();
    this.hud = el("header.hud", {}, el("button.botao.icone", { type: "button", "aria-label": "Pausar", html: icone("pausa"), onclick: () => this.pausar() }), el("div.hud-fase", {}, el("b", {}, `Fase ${f.n}`), el("span", {}, f.nome)), el("div.hud-vidas", { role: "img" }), el("div.hud-moedas.ficha-info"), el("button.botao.dica", { type: "button", onclick: () => this.dica() }));
    this.palco = el("div.arena", {}, el("div.lutador.bit-l", {}, el("div.corpo", { html: svgBit(Save.d.skin) })), el("div.balao", { hidden: true }), el("div.lutador.ini-l", { class: f.chefe ? "grande" : "" }, el("div.energia-ini", {}, el("span", {}, f.inimigo.nome), el("div.hp", {}, f.desafios.map(() => el("i")))), el("div.corpo", { html: svgInimigo(f.inimigo.forma, f.inimigo.cor) })));
    this.mesa = el("section.mesa-jogo"); this.barra = el("footer.barra-acao"); this.app.replaceChildren(this.hud, this.palco, this.mesa, this.barra); this.atualizarHud(); this.desafio();
  },
  atualizarHud() {
    const e = this.e, v = $(".hud-vidas", this.hud); v.setAttribute("aria-label", `${e.vidas} de ${e.max} vidas`); v.innerHTML = Array.from({ length: e.max }, (_, i) => `<i class="${i < e.vidas ? "on" : ""}">${icone("coracao")}</i>`).join("");
    $(".hud-moedas", this.hud).innerHTML = icone("moeda") + `<b>${Save.d.moedas}</b>`; const d = $(".dica", this.hud); d.innerHTML = icone("dica") + `<span>${e.dicaAtual ? "Rever dica" : e.dicas === 0 ? "Dica grátis" : `Dica: ${CUSTO_DICA}`}</span>`;
    $$(".hp i", this.palco).forEach((x, i) => x.classList.toggle("fora", i >= this.f.desafios.length - e.idx));
  },
  guardar() { const { n, idx, vidas, max, erros, dicas, combo, temas, tempo, tent, reviveu } = this.e; Save.d.andamento = { n, idx, vidas, max, erros, dicas, combo, temas, tempo, tent, reviveu, seg: Math.round(this.e.seg + (performance.now() - this.marco) / 1000) }; Save.gravar(); },

  desafio() {
    const f = this.f, e = this.e, bruto = f.desafios[e.idx], s = bruto.vs ? { tema: bruto.tema, ...bruto.vs[e.tent % bruto.vs.length] } : bruto; this.s = s; e.dicaAtual = false; this.guardar(); this.atualizarHud();
    const et = f.etapas && f.etapas.find((x) => x[0] === e.idx); if (et && e.tent === 0) this.falar(et[2], et[1]);
    const corpo = el("div.desafio", { class: "d-" + s.k }), api = { pronto: (v) => { if (this.bt) this.bt.disabled = !v; }, aviso: (t) => Aviso.mostrar(t), concluir: (r) => this.resultado(r), tempoExtra: e.tempo };
    this.bt = el("button.tecla", { type: "button", "data-acao": true, disabled: true, onclick: () => this.verificar() });
    this.mesa.replaceChildren(el("div.enunciado", {}, el("span.passo-num", {}, `Desafio ${e.idx + 1} de ${f.desafios.length}`), el("h2", { html: rico(s.q) })), corpo); this.d = Desafios[s.k](s, corpo, api); this.gratis = this.d.gratis || 0;
    this.bt.textContent = this.d.rotulo || "Verificar"; this.notaGratis = el("span.nota-gratis"); this.barra.replaceChildren(this.notaGratis, this.bt); this.pintarGratis(); this.mesa.classList.remove("entra"); void this.mesa.offsetWidth; this.mesa.classList.add("entra"); scrollTo(0, 0);
  },
  pintarGratis() { this.notaGratis.textContent = this.d.gratis ? this.gratis > 0 ? `${this.gratis} ${this.gratis === 1 ? "teste grátis" : "testes grátis"} antes de perder vida` : "Agora cada falha custa 1 vida" : ""; },

  async verificar() {
    if (this.ocupado) return; this.ocupado = true; let r;
    try { r = await this.d.verificar(); } finally { this.ocupado = false; }
    if (!r || r.iniciado || r.cancelado || !this.mesa.isConnected) return;
    if (r.parcial) { this.bt.textContent = r.rotulo; this.bt.disabled = true; return; } this.resultado(r);
  },

  async resultado(r) {
    const e = this.e, s = this.s; if (!this.mesa.isConnected) return; this.bt.disabled = true; const tema = s.tema || this.f.tema, T = e.temas[tema] = e.temas[tema] || [0, 0], G = Save.d.temas[tema] = Save.d.temas[tema] || [0, 0];
    if (r.ok) {
      T[0]++; G[0]++; e.combo++; e.tent = 0; Save.d.stats.acertos++; Save.d.stats.comboMax = Math.max(Save.d.stats.comboMax, e.combo); e.idx++; this.guardar(); await this.golpe(true); if (!this.mesa.isConnected) return; this.atualizarHud(); verificarConquistas();
      this.gaveta({ cls: "bom", titulo: PALMAS[Math.floor(Math.random() * PALMAS.length)], sub: e.combo >= 3 ? `${e.combo} acertos seguidos` : "", partes: [["", r.porqueHTML ? r.porque : Interp.esc(r.porque)], ["Raciocínio", r.raciocinio]], botao: e.idx < this.f.desafios.length ? "Próximo desafio" : "Concluir fase", f: () => e.idx < this.f.desafios.length ? this.desafio() : this.vitoria() }); return;
    }
    if (this.gratis > 0) { this.gratis--; this.pintarGratis(); Som.tocar("golpe"); this.gaveta({ cls: "teste", titulo: "Ainda não. Foi só um teste.", partes: [["O que aconteceu", r.porqueHTML ? r.porque : Interp.esc(r.porque)]], botao: "Ajustar", f: () => { this.bt.disabled = false; } }); return; }
    T[1]++; G[1]++; e.erros++; e.combo = 0; e.vidas--; e.tent++; Save.d.stats.erros++; this.guardar(); if (e.vidas <= 0) { Save.d.andamento = null; Save.gravar(); } await this.golpe(false); if (!this.mesa.isConnected) return; this.atualizarHud();
    const fim = e.vidas <= 0, construtor = this.d.gratis;
    this.gaveta({ cls: "mau", titulo: fim ? "Suas vidas acabaram." : `Não foi dessa vez. ${e.vidas === 1 ? "Resta 1 vida." : `Restam ${e.vidas} vidas.`}`, partes: [["Por que não deu certo", r.porqueHTML ? r.porque : Interp.esc(r.porque)], ["Resposta correta", r.respostaOculta ? `<details class="execucao"><summary>Mostrar uma solução</summary>${r.resposta}</details>` : r.resposta], ["Raciocínio", r.raciocinio]], botao: fim ? "Ver resultado" : "Tentar de novo", f: () => { if (fim) return this.derrota(); if (construtor) { this.pintarGratis(); this.bt.disabled = false; } else this.desafio(); } });
  },

  gaveta({ cls, titulo, sub, partes, botao, f }) {
    const b = el("button.tecla", { type: "button", "data-seguir": true, onclick: () => { g.remove(); this.mesa.inert = false; f(); } }, botao), g = el("div.gaveta", { class: cls, role: "alertdialog", "aria-label": titulo }, el("div.gaveta-in", {}, el("h3", { html: `${icone(cls === "bom" ? "certo" : cls === "teste" ? "reiniciar" : "errado")}<span>${titulo}</span>` }), sub ? el("p.sub-combo", {}, sub) : null, el("div.gaveta-corpo", {}, partes.map(([t, h]) => el("div.parte", {}, t ? el("h4", {}, t) : null, el("div", { html: h })))), b));
    this.mesa.inert = true; this.app.append(g); b.focus({ preventScroll: true });
  },

  falar(t, titulo) { const b = $(".balao", this.palco); b.replaceChildren(...(titulo ? [el("b", {}, titulo)] : []), t); b.hidden = false; clearTimeout(this.tb); this.tb = setTimeout(() => { b.hidden = true; }, 5200); },
  async golpe(acerto) {
    const a = $(".bit-l", this.palco), b = $(".ini-l", this.palco), de = acerto ? a : b, para = acerto ? b : a, lento = Config.calmo ? 0 : 1; this.palco.scrollIntoView({ block: "nearest" }); Som.tocar("raio");
    if (lento) { const p = el("div.projetil", { class: acerto ? "" : "inimigo" }, acerto ? ["{ }", "if", "( )", "[ ]", "=="][Math.floor(Math.random() * 5)] : "?!"), R = this.palco.getBoundingClientRect(), x = (n) => { const r = n.getBoundingClientRect(); return r.left - R.left + r.width / 2; }; this.palco.append(p); de.classList.add("ataca"); p.animate([{ transform: `translate(${x(de)}px,0) scale(.6)` }, { transform: `translate(${x(para)}px,0) scale(1.2)` }], { duration: 340, easing: "ease-in", fill: "forwards" }); await espera(340); p.remove(); de.classList.remove("ataca"); }
    Som.tocar(acerto ? "certo" : "errado"); Efeitos.em($(".corpo", para), acerto ? 34 : 18, acerto ? undefined : "#ff5c93"); para.classList.add("apanha"); if (!acerto) this.app.classList.add("treme"); await espera(lento * 380 + 20); para.classList.remove("apanha"); this.app.classList.remove("treme"); if (acerto && this.e.idx >= this.f.desafios.length) b.classList.add("derrotado");
  },

  dica() {
    const e = this.e; if (!this.s || $(".gaveta", this.app)) return; const ver = () => Modal.abrir({ titulo: "Dica do Bit", corpo: el("div.dica-corpo", {}, el("div.dica-bit", { html: svgBit(Save.d.skin) }), el("p", { html: rico(this.s.d) })), acoes: [["Entendi", null, "tecla pequena"]] }); if (e.dicaAtual) return ver();
    const pagar = () => { if (e.dicas > 0) { if (Save.d.moedas < CUSTO_DICA) return Aviso.mostrar(`Uma dica custa ${CUSTO_DICA} moedas. Você tem ${Save.d.moedas}.`, "moeda", "Você pode rever a lição de graça no menu de pausa."); Save.moedas(-CUSTO_DICA); Som.tocar("moeda"); } e.dicas++; e.dicaAtual = true; Save.d.stats.dicas++; this.guardar(); this.atualizarHud(); ver(); };
    if (e.dicas === 1 && Save.d.moedas >= CUSTO_DICA) return Modal.abrir({ titulo: `Usar ${CUSTO_DICA} moedas?`, corpo: "<p>A dica grátis desta fase já foi usada. A partir da segunda dica, a fase vale no máximo 2 estrelas.</p>", acoes: [["Pensar mais um pouco", null], ["Comprar dica", pagar, "tecla pequena"]] }); pagar();
  },
  pausar() {
    const f = this.f; Modal.abrir({ titulo: "Jogo pausado", cls: "pausa", corpo: el("div.lista-pausa", {}, [["jogar", "Continuar", () => Modal.fechar()], ["livro", "Rever a lição", () => this.reverLicao()], [Config.mudo ? "mudo" : "som", Config.mudo ? "Ligar o som" : "Desligar o som", () => { Config.mudo = !Config.mudo; Config.salvar(); this.pausar(); }], ["reiniciar", "Reiniciar a fase", () => this.recomecar()], ["mapa", "Salvar e voltar ao mapa", () => { this.guardar(); Tela.ir("mapa", f.mundo); }]].map(([ic, t, fn], i) => el("button.item-pausa", { type: "button", "data-foco": i === 0, html: icone(ic) + `<span>${t}</span>`, onclick: fn }))) });
  },
  reverLicao() { Modal.abrir({ titulo: "Lição da fase", cls: "larga", corpo: el("div", {}, this.f.licao.map((l) => this.paginaLicao(l))), acoes: [["Voltar ao desafio", null, "tecla pequena"]] }); },
  recomecar() { Save.d.andamento = null; Save.gravar(); Tela.ir("fase", { n: this.f.n }); },

  derrota() {
    const f = this.f, e = this.e; Save.d.andamento = null; Save.d.stats.perdidas = { ...(Save.d.stats.perdidas || {}), [f.n]: 1 }; Save.gravar(); Som.musica(null); Som.tocar("derrota"); const pode = !e.reviveu && Save.d.moedas >= CUSTO_REVIVER, t = Object.entries(e.temas).filter(([, v]) => v[1]).sort((a, b) => b[1][1] - a[1][1])[0];
    this.app.className = "tela-fase fim"; this.app.replaceChildren(el("div.fim-caixa.derrota", {}, el("div.fim-arte", { html: svgBit(Save.d.skin) }), el("h1", {}, "Bit ficou sem energia"), el("p", {}, `Você venceu ${e.idx} de ${f.desafios.length} desafios. ${f.inimigo.nome} ainda está de pé, mas agora você já conhece os golpes.`), t ? el("p.dica-fim", {}, `Assunto para revisar: ${t[0]}.`) : null,
      el("div.fim-acoes", {}, pode ? el("button.tecla", { type: "button", onclick: () => { Save.moedas(-CUSTO_REVIVER); Object.assign(e, { vidas: 2, reviveu: true }); ambiente(f.mundo, f.chefe ? "chefe" : "m" + f.mundo); this.app.className = "tela-fase"; this.montarArena(); } }, `Continuar com 2 vidas por ${CUSTO_REVIVER} moedas`) : null, el("button", { type: "button", class: pode ? "botao" : "tecla", "data-denovo": true, onclick: () => this.recomecar() }, "Tentar a fase de novo"), el("button.botao", { type: "button", onclick: () => this.reverLicao() }, "Rever a lição"), el("button.botao", { type: "button", onclick: () => Tela.ir("mapa", f.mundo) }, "Voltar ao mapa")))); scrollTo(0, 0);
  },

  vitoria() {
    const f = this.f, e = this.e, s = Save.d; if (e.idx < f.desafios.length) return; const seg = Math.round(e.seg + (performance.now() - this.marco) / 1000);
    const estrelas = e.erros === 0 && e.dicas <= 1 ? 3 : e.erros <= 1 ? 2 : 1, ritmo = Math.max(0, 150 - Math.floor(Math.max(0, seg - f.desafios.length * 30) / 4));
    const linhas = [["Dificuldade", f.dif * 100], ["Precisão", Math.max(0, 300 - e.erros * 75 - Math.max(0, e.dicas - 1) * 25)], ["Vidas restantes", e.vidas * 30], ["Ritmo", ritmo], ["Estrelas", estrelas * 50]], pontos = linhas.reduce((a, l) => a + l[1], 0);
    const antes = s.fases[f.n], R = recompensaBase(f), nvAntes = nivelDe(s.xp).n, dE = Math.max(0, estrelas - (antes ? antes.estrelas : 0)), xp = antes ? 5 + dE * 10 : R.xp - 30 + estrelas * 10, moedas = antes ? dE * 10 + 2 : R.moedas - 30 + estrelas * 10, recorde = !antes || pontos > antes.pontos;
    s.fases[f.n] = { estrelas: Math.max(estrelas, antes ? antes.estrelas : 0), pontos: Math.max(pontos, antes ? antes.pontos : 0) }; s.xp += xp; Save.moedas(moedas); s.andamento = null; s.stats.ganhas++; if (e.vidas === 1) s.stats.triz = 1; if (f.chefe && e.dicas === 0) s.stats.chefeSolo = 1; if (s.stats.perdidas && s.stats.perdidas[f.n]) s.stats.volta = 1; s.ultima = Math.min(20, f.n + 1);
    const nv = nivelDe(s.xp), bonus = (nv.n - nvAntes) * 20; if (bonus) Save.moedas(bonus); Save.gravar();
    const mostrar = () => {
      Som.musica("m" + f.mundo); Som.tocar("vitoria"); Efeitos.chuva(f.chefe ? 190 : 110); const prox = FASES[f.n]; this.app.className = "tela-fase fim";
      const E = el("div.estrelas-fim", { role: "img", "aria-label": `${estrelas} de 3 estrelas` }, [1, 2, 3].map((i) => el("i", { html: icone("estrela") }))), frag = f.n % 5 === 0 ? el("div.fragmento", { html: icone("fragmento") + `<span>${antes ? "Você já tem o" : "Você recuperou o"} <b>${MUNDOS[f.mundo - 1].fragmento}</b></span>` }) : null;
      this.app.replaceChildren(el("div.fim-caixa", {}, E, el("h1", {}, f.n === 20 ? "Jornada completa" : f.chefe ? `${f.inimigo.nome}: vencido` : "Fase concluída"), el("p", {}, f.fim.replaceAll("{nome}", s.nome)), frag, el("div.fim-colunas", {}, el("table.pontos", {}, el("tbody", {}, linhas.map(([t, v]) => el("tr", {}, el("th", {}, t), el("td", {}, v))), el("tr.total", {}, el("th", {}, recorde && antes ? "Novo recorde" : "Total"), el("td", {}, pontos.toLocaleString("pt-BR"))))), el("div.ganhos", {}, el("div.ganho", {}, el("b", {}, `+${xp} XP`), el("div.barra-xp", {}, el("i", { style: `width:${nv.atual / nv.custo * 100}%` })), el("small", {}, nv.n > nvAntes ? `Subiu para o nível ${nv.n}, ${nv.titulo}! Bônus de ${bonus} moedas.` : `Nível ${nv.n}, faltam ${nv.custo - nv.atual} XP`)), el("div.ganho", { html: `<b>${icone("moeda")} +${moedas} moedas</b><small>Você tem ${s.moedas}</small>` }))),
        f.n === 20 ? this.boletim() : null, el("div.fim-acoes", {}, prox ? el("button.tecla", { type: "button", "data-proxima": true, onclick: () => prox.mundo !== f.mundo ? Tela.ir("mapa", prox.mundo) : Tela.ir("fase", { n: prox.n }) }, prox.mundo !== f.mundo ? `Entrar no mundo ${prox.mundo}` : "Próxima fase") : el("button.tecla", { type: "button", onclick: () => Tela.ir("ranking") }, "Ver ranking"), el("button.botao", { type: "button", onclick: () => this.recomecar() }, "Jogar de novo"), el("button.botao", { type: "button", onclick: () => Tela.ir("mapa", f.mundo) }, "Mapa")))); scrollTo(0, 0);
      for (let i = 0; i < estrelas; i++) setTimeout(() => { if (!E.isConnected) return; E.children[i].classList.add("on"); Som.tocar("estrela"); Efeitos.em(E.children[i], 14); }, 450 + i * 380); verificarConquistas();
    };
    if (f.epilogo) { Som.musica("menu"); Efeitos.chuva(60); this.app.replaceChildren(el("div.palco-dialogo", {}, dialogo(f.epilogo, mostrar))); } else mostrar();
  },
  boletim() {
    const t = Object.entries(this.e.temas).map(([n, [c, x]]) => ({ n, ok: x === 0, p: Math.round(c / (c + x) * 100) })), onde = (n) => (FASES.find((f) => f.tema === n && !f.chefe) || {}).n, media = Math.round(t.reduce((a, x) => a + x.p, 0) / t.length);
    return el("section.boletim", {}, el("h2", {}, "Seu boletim na batalha final"), el("p", {}, media >= 90 ? `Média de ${media}%. Você domina os fundamentos da lógica de programação.` : media >= 70 ? `Média de ${media}%. Base firme, com alguns pontos para polir.` : `Média de ${media}%. Você chegou ao fim! Revisite as fases indicadas para fixar.`), el("ul", {}, t.map((x) => el("li", {}, el("span", {}, x.n), el("div.barra-xp", {}, el("i", { style: `width:${x.p}%` })), el("small", {}, x.ok ? "dominado" : `rever a fase ${onde(x.n)}`)))));
  },
};

/* ==========================================================================
   6. INÍCIO
   ========================================================================== */
Cenario.iniciar($("#cenario")); Efeitos.iniciar($("#efeitos")); Save.carregar(); Config.carregar();
document.addEventListener("pointerdown", () => Som.iniciar(), { once: true });
addEventListener("pagehide", () => { if (Jogo.mesa && Jogo.mesa.isConnected && Save.d.andamento) Jogo.guardar(); });
Tela.ir("inicio");
if (document.fonts) document.fonts.ready.then(() => Cenario.modoCalmo(Config.calmo));
