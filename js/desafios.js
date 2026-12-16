/* ==========================================================================
   CODE QUEST — desafios.js
   Os 15 tipos de desafio. Cada um desenha sua interface e sabe se corrigir.

   Desafios[tipo](spec, raiz, api) devolve um objeto com:
     verificar()  -> { ok, porque, resposta, raciocinio } | null (incompleto)
     rotulo       texto do botão principal (opcional)
     gratis       quantos testes sem custo de vida existem (opcional)
   api: { pronto(bool), aviso(texto), concluir(resultado), tempoExtra }
   ========================================================================== */
"use strict";

/* ---------- Utilidades de interface ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
function el(tag, attrs = {}, ...filhos) {
  const [nome, ...cls] = tag.split("."), e = document.createElement(nome || "div");
  if (cls.length) e.className = cls.join(" ");
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined) continue;
    if (/^(aria|data)-/.test(k)) { e.setAttribute(k, String(v)); continue; }
    if (v === false) continue;
    if (k === "html") e.innerHTML = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (k === "class") e.className += " " + v;
    else e.setAttribute(k, v === true ? "" : v);
  }
  for (const f of filhos.flat(9)) if (f !== null && f !== undefined && f !== false) e.append(f.nodeType ? f : document.createTextNode(f));
  return e;
}
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const embaralhar = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
/** Texto com **negrito** e `código`. */
const rico = (t) => Interp.esc(t).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/`([^`]+)`/g, "<code>$1</code>");
const inline = (t) => `<code>${Interp.esc(String(t))}</code>`;

/** Bloco de código com números de linha. */
function blocoCodigo(codigo, { simples = false, clic = null, cls = "" } = {}) {
  const d = el("div.codigo", { class: cls + (simples ? " simples" : "") });
  codigo.split("\n").forEach((l, i) => {
    const html = `<span class="num">${i + 1}</span><span class="txt">${simples ? Interp.esc(l) : Interp.realcar(l) || " "}</span>`;
    d.append(clic ? el("button.linha", { type: "button", "data-l": i + 1, html, onclick: () => clic(i + 1) }) : el("div.linha", { "data-l": i + 1, html }));
  });
  return d;
}
function terminal(linhas, titulo = "Tela") {
  return el("div.terminal", {}, el("div.terminal-titulo", {}, titulo),
    el("pre", {}, linhas.length ? linhas.map((l) => el("span", { class: l.entrada ? "entrada" : "" }, (l.t ?? l) + "\n")) : el("span.vazio", {}, "(nada apareceu)")));
}
const entradasHTML = (ent) => ent && ent.length ? el("p.entradas", { html: "A pessoa digita: " + ent.map(inline).join(" e depois ") }) : null;

/** Tabela com a execução linha a linha, usada nas explicações. */
function tabelaExecucao(codigo, entradas) {
  const r = Interp.executar(codigo, { entradas }), ps = r.passos.slice(0, 22);
  return `<details class="execucao"><summary>Ver a execução linha a linha</summary><ol>${ps.map((p) => `<li><b>Linha ${p.linha}</b> ${Interp.esc(p.nota)}</li>`).join("")}${r.passos.length > 22 ? "<li>…</li>" : ""}${r.erro ? `<li><b>Linha ${r.erro.linha}</b> ${Interp.esc(r.erro.msg)}</li>` : ""}</ol></details>`;
}

/** Arrastar com mouse, toque ou caneta. Um toque sem mover vira clique normal. */
function arrastavel(e, { alvos, soltar, inicio }) {
  e.addEventListener("pointerdown", (ev) => {
    if (ev.button || ev.target.closest("[data-nao-arrasta]")) return;
    const x0 = ev.clientX, y0 = ev.clientY; let fantasma = null, sobre = null;
    const achar = (m) => { const a = document.elementFromPoint(m.clientX, m.clientY); return a && a.closest(alvos); };
    const mover = (m) => {
      if (!fantasma && Math.hypot(m.clientX - x0, m.clientY - y0) > 7) {
        fantasma = e.cloneNode(true); fantasma.classList.add("fantasma"); const b = e.getBoundingClientRect(); fantasma.style.width = b.width + "px";
        document.body.append(fantasma); e.classList.add("origem"); Som.tocar("pegar"); if (inicio) inicio();
      }
      if (fantasma) {
        m.preventDefault(); fantasma.style.left = m.clientX + "px"; fantasma.style.top = m.clientY + "px";
        const a = achar(m); if (a !== sobre) { sobre && sobre.classList.remove("sobre"); sobre = a; a && a.classList.add("sobre"); }
      }
    };
    const fim = (m) => {
      removeEventListener("pointermove", mover); removeEventListener("pointerup", fim); removeEventListener("pointercancel", fim);
      if (!fantasma) return;
      fantasma.remove(); e.classList.remove("origem"); sobre && sobre.classList.remove("sobre");
      const barrar = (k) => { k.stopPropagation(); k.preventDefault(); }; addEventListener("click", barrar, { capture: true, once: true }); setTimeout(() => removeEventListener("click", barrar, { capture: true }), 30);
      const a = m.type === "pointerup" ? achar(m) : null; if (a) soltar(a, m);
    };
    addEventListener("pointermove", mover, { passive: false }); addEventListener("pointerup", fim); addEventListener("pointercancel", fim);
  });
}
const saidaIgual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
const PULO = "▢";

/* ========================================================================== */
const Desafios = {

  /* ---------------------------------------------------- Múltipla escolha */
  quiz(s, raiz, api) {
    let sel = null;
    if (s.code) raiz.append(blocoCodigo(s.code));
    const ops = embaralhar(s.o.map((o, i) => ({ t: o[0], i }))), g = el("div.opcoes", { role: "radiogroup" });
    ops.forEach((o) => g.append(el("button.opcao", { type: "button", role: "radio", "aria-checked": "false", "data-op": o.i, class: s.mono ? "mono" : "", onclick: (e) => {
      sel = o.i; Som.tocar("tecla"); $$(".opcao", g).forEach((b) => b.setAttribute("aria-checked", b === e.currentTarget)); api.pronto(true);
    } }, o.t)));
    raiz.append(g);
    return { verificar: () => sel === null ? null : { ok: sel === 0, porque: sel === 0 ? s.o[0][1] : `Você escolheu “${s.o[sel][0].replace(/\.$/, "")}”. ${s.o[sel][1]}`, resposta: Interp.esc(s.o[0][0]), raciocinio: rico(s.p) } };
  },

  /* ---------------------------------------------------- Prever a saída */
  predict(s, raiz, api) {
    const r = Interp.executar(s.code, { entradas: s.entradas }), certo = r.linhas;
    const ta = el("textarea.digitar", { rows: Math.max(2, Math.min(5, certo.length)), spellcheck: "false", autocapitalize: "off", autocomplete: "off", "aria-label": "Sua previsão da saída", placeholder: "Digite aqui o que vai aparecer", oninput: () => api.pronto(!!ta.value.trim()) });
    raiz.append(el("div.duas", {}, el("div", {}, blocoCodigo(s.code), entradasHTML(s.entradas)), el("div.terminal.editavel", {}, el("div.terminal-titulo", {}, "Sua previsão da tela"), ta)));
    const norm = (t) => t.trim().replace(/^["']|["']$/g, "").replace(/\s+/g, " ").toLowerCase();
    return { verificar() {
      let dado = ta.value.split("\n").map(norm).filter(Boolean); if (!dado.length) return null;
      const alvo = certo.map(norm);
      if (dado.length === 1 && alvo.length > 1) { const p = dado[0].split(/[\s,;]+/); if (p.length === alvo.length) dado = p; }
      const ok = saidaIgual(dado, alvo); let porque = "O computador mostra exatamente isso.";
      if (!ok) {
        const i = alvo.findIndex((x, k) => x !== dado[k]);
        porque = i < 0 ? `Você escreveu ${dado.length} linhas, mas o código mostra ${alvo.length}.` : dado[i] === undefined ? `Faltou a linha ${i + 1} da saída: o código mostra ${alvo.length} linha(s) e você escreveu ${dado.length}.` : `Na linha ${i + 1} da saída você previu ${inline(dado[i])}, mas aparece ${inline(certo[i])}.`;
      }
      return { ok, porque, porqueHTML: true, resposta: `<pre>${Interp.esc(certo.join("\n"))}</pre>`, raciocinio: rico(s.p) + tabelaExecucao(s.code, s.entradas) };
    } };
  },

  /* ---------------------------------------------------- Completar código */
  fill(s, raiz, api) {
    const n = s.sol.length, slots = Array(n).fill(null); let ativo = 0;
    const bloco = blocoCodigo(s.code); let k = 0;
    $$(".txt", bloco).forEach((t) => { t.innerHTML = t.innerHTML.replace(/<span class="c-op">▢<\/span>|▢/g, () => `<button type="button" class="lacuna" data-i="${k++}"></button>`); });
    const fichas = embaralhar(s.banco.map((t, i) => ({ t, i }))), banco = el("div.banco", { "aria-label": "Peças disponíveis" });
    const testes = (s.entradas && Array.isArray(s.entradas[0]) ? s.entradas : [s.entradas || []]);
    const montar = (vals) => { let j = 0; return s.code.replace(/▢/g, () => vals[j++]); };
    const pintar = () => {
      $$(".lacuna", bloco).forEach((b, i) => { b.innerHTML = slots[i] === null ? "" : Interp.realcar(s.banco[slots[i]]); b.classList.toggle("cheia", slots[i] !== null); b.classList.toggle("ativa", slots[i] === null && i === ativo); b.setAttribute("aria-label", slots[i] === null ? `Lacuna ${i + 1}, vazia` : `Lacuna ${i + 1}: ${s.banco[slots[i]]}. Toque para retirar`); });
      $$(".ficha", banco).forEach((f) => { f.disabled = slots.includes(+f.dataset.f); });
      api.pronto(slots.every((x) => x !== null));
    };
    const por = (f, i) => { const j = slots.indexOf(f); if (j >= 0) slots[j] = null; slots[i] = f; ativo = slots.indexOf(null); Som.tocar("soltar"); pintar(); };
    fichas.forEach((f) => {
      const b = el("button.ficha", { type: "button", "data-f": f.i, html: Interp.realcar(f.t), onclick: () => { if (ativo < 0) ativo = slots.indexOf(null); if (ativo >= 0) por(f.i, ativo); } });
      arrastavel(b, { alvos: ".lacuna", soltar: (a) => por(f.i, +a.dataset.i) }); banco.append(b);
    });
    $$(".lacuna", bloco).forEach((b, i) => b.addEventListener("click", () => { slots[i] = null; ativo = i; Som.tocar("pegar"); pintar(); }));
    raiz.append(bloco, el("p.ajudinha", {}, "Toque em uma peça para encaixar, ou arraste até a lacuna. Toque na lacuna para retirar."), banco); pintar();
    return { verificar() {
      if (slots.includes(null)) return null;
      const meu = montar(slots.map((i) => s.banco[i])), bom = montar(s.sol); let porque = "O programa rodou e a saída bateu em todos os testes.", ok = true;
      for (const t of testes) {
        const a = Interp.executar(meu, { entradas: t }), b = Interp.executar(bom, { entradas: t }), com = t.length ? `Com a entrada ${t.map(inline).join(" e ")}, ` : "";
        if (a.erro) { ok = false; porque = `${com ? com + "o" : "O"} programa parou na linha ${a.erro.linha}: ${Interp.esc(a.erro.msg)}`; break; }
        if (!saidaIgual(a.linhas, b.linhas)) { ok = false; porque = `${com ? com + "seu" : "Seu"} código mostrou ${inline(a.linhas.join(" / ") || "nada")}, mas deveria mostrar ${inline(b.linhas.join(" / "))}.`; break; }
      }
      return { ok, porque, porqueHTML: true, resposta: blocoCodigo(bom).outerHTML, raciocinio: rico(s.p) };
    } };
  },

  /* ---------------------------------------------------- Organizar instruções */
  order(s, raiz, api) {
    let ordem = s.linhas.map((_, i) => i);
    do ordem = embaralhar(ordem); while (ordem.every((x, i) => x === i));
    const ul = el("ol.ordenar"); api.pronto(true);
    const mover = (li, d) => { const v = d < 0 ? li.previousElementSibling : li.nextElementSibling; if (!v) return; d < 0 ? v.before(li) : v.after(li); Som.tocar("soltar"); };
    ordem.forEach((i) => {
      const t = s.linhas[i], li = el("li", { "data-i": i, class: s.codigo ? "mono" : "" },
        el("span.pega", { html: icone("pega") }), el("span.texto", { html: s.codigo ? Interp.realcar(t) : Interp.esc(t) }),
        el("span.setas", {}, el("button", { type: "button", "aria-label": `Subir: ${t.trim()}`, html: icone("sobe"), onclick: (e) => { mover(li, -1); e.currentTarget.focus(); } }), el("button", { type: "button", "aria-label": `Descer: ${t.trim()}`, html: icone("desce"), onclick: (e) => { mover(li, 1); e.currentTarget.focus(); } })));
      li.addEventListener("pointerdown", (ev) => {
        if (ev.button || ev.target.closest("button") || (ev.pointerType !== "mouse" && !ev.target.closest(".pega"))) return;
        ev.preventDefault(); li.classList.add("arrastando"); Som.tocar("pegar");
        const m = (e) => { for (const o of $$("li", ul)) { if (o === li) continue; const b = o.getBoundingClientRect(); if (e.clientY > b.top && e.clientY < b.bottom) { const antes = li.compareDocumentPosition(o) & 2; if (antes && e.clientY < b.top + b.height * .6) o.before(li); else if (!antes && e.clientY > b.top + b.height * .4) o.after(li); break; } } };
        const f = () => { removeEventListener("pointermove", m); removeEventListener("pointerup", f); removeEventListener("pointercancel", f); li.classList.remove("arrastando"); Som.tocar("soltar"); };
        addEventListener("pointermove", m); addEventListener("pointerup", f); addEventListener("pointercancel", f);
      });
      ul.append(li);
    });
    raiz.append(el("p.ajudinha", {}, "Arraste pela alça ou use as setas. A primeira linha é executada primeiro."), ul);
    return { verificar() {
      const o = $$("li", ul).map((l) => +l.dataset.i); let ok = true, porque = "Cada passo prepara o seguinte.";
      if (s.codigo) {
        porque = "O programa rodou e a tela mostrou o resultado esperado.";
        for (const t of s.entradas || [[]]) {
          const a = Interp.executar(o.map((i) => s.linhas[i]).join("\n"), { entradas: t }), b = Interp.executar(s.linhas.join("\n"), { entradas: t });
          if (a.erro) { ok = false; porque = `O programa parou na linha ${a.erro.linha}: ${Interp.esc(a.erro.msg)}`; break; }
          if (!saidaIgual(a.linhas, b.linhas)) { ok = false; porque = `Nesta ordem a tela mostrou ${inline(a.linhas.join(" / ") || "nada")}, mas deveria mostrar ${inline(b.linhas.join(" / "))}.`; break; }
        }
      } else for (const [a, b, msg] of s.regras) if (o.indexOf(a) > o.indexOf(b)) { ok = false; porque = Interp.esc(msg); break; }
      return { ok, porque, porqueHTML: true, resposta: s.codigo ? blocoCodigo(s.linhas.join("\n")).outerHTML : `<ol>${s.linhas.map((l) => `<li>${Interp.esc(l)}</li>`).join("")}</ol>`, raciocinio: rico(s.p) };
    } };
  },

  /* ---------------------------------------------------- Separar em caixas */
  sort(s, raiz, api) {
    let sel = null;
    if (s.code) raiz.append(blocoCodigo(s.code));
    const bandeja = el("div.bandeja", { "data-cx": -1 }), caixas = s.caixas.map((c, i) => el("div.caixa", { "data-cx": i, role: "button", tabindex: 0, "aria-label": `Caixa ${c}` }, el("h4", {}, c), el("div.conteudo")));
    const por = (f, cx) => { (cx < 0 ? bandeja : $(".conteudo", caixas[cx])).append(f); sel && sel.classList.remove("sel"); sel = null; Som.tocar("soltar"); api.pronto(!$(".ficha", bandeja)); raiz.classList.remove("escolhendo"); };
    embaralhar(s.itens.map((_, i) => i)).forEach((i) => {
      const f = el("button.ficha", { type: "button", "data-f": i, class: s.mono ? "mono" : "texto", html: s.mono ? s.itens[i][0].split("\n").map(Interp.realcar).join("\n") : Interp.esc(s.itens[i][0]), onclick: (e) => {
        e.stopPropagation(); if (sel === f) { f.classList.remove("sel"); sel = null; raiz.classList.remove("escolhendo"); return; }
        sel && sel.classList.remove("sel"); sel = f; f.classList.add("sel"); Som.tocar("pegar"); raiz.classList.add("escolhendo");
      } });
      arrastavel(f, { alvos: "[data-cx]", soltar: (a) => por(f, +a.dataset.cx) }); bandeja.append(f);
    });
    caixas.forEach((c, i) => { c.addEventListener("click", () => sel && por(sel, i)); c.addEventListener("keydown", (e) => { if (e.target === c && (e.key === "Enter" || e.key === " ") && sel) { e.preventDefault(); por(sel, i); } }); });
    raiz.append(el("p.ajudinha", {}, "Arraste cada peça para uma caixa, ou toque na peça e depois na caixa."), bandeja, el("div.caixas", { style: `--n:${caixas.length}` }, caixas));
    return { verificar() {
      if ($(".ficha", bandeja)) return null;
      const erros = $$(".ficha", raiz).filter((f) => { const e = +f.closest("[data-cx]").dataset.cx !== s.itens[f.dataset.f][1]; f.classList.toggle("errada", e); return e; });
      return { ok: !erros.length, porqueHTML: true, porque: erros.length ? `<ul>${erros.map((f) => { const it = s.itens[f.dataset.f]; return `<li>${inline(it[0].replace(/\n\s*/g, " ⏎ "))} pertence a <b>${Interp.esc(s.caixas[it[1]])}</b>. ${Interp.esc(it[2])}</li>`; }).join("")}</ul>` : "Cada peça está na caixa certa.",
        resposta: s.caixas.map((c, i) => `<p><b>${Interp.esc(c)}:</b> ${s.itens.filter((x) => x[1] === i).map((x) => inline(x[0].replace(/\n\s*/g, " ⏎ "))).join(", ")}</p>`).join(""), raciocinio: rico(s.p) };
    } };
  },

  /* ---------------------------------------------------- Achar e corrigir o erro */
  bug(s, raiz, api) {
    let linha = null, fase = 1, sel = null; const L = s.code.split("\n");
    const bloco = blocoCodigo(s.code, { simples: s.simples, cls: "clicavel", clic: (n) => { if (fase > 1) return; linha = n; Som.tocar("tecla"); $$(".linha", bloco).forEach((b) => b.classList.toggle("marcada", +b.dataset.l === n)); api.pronto(true); } });
    const lado = el("div");
    if (!s.simples) { const r = Interp.executar(s.code, { entradas: s.entradas, maxPassos: 200 }); const out = r.saida.slice(0, 6); if (r.saida.length > 6) out.push({ t: "…" }); lado.append(terminal(out, "O que aparece agora")); if (r.erro) lado.append(el("p.erro-exec", {}, `Linha ${r.erro.linha}: ${r.erro.msg}`)); }
    lado.append(el("p.deve", { html: `Deveria ser: <b>${Interp.esc(s.deve)}</b>` }));
    const zona = el("div"); raiz.append(el("p.ajudinha", {}, "Toque na linha que tem o erro."), el("div.duas", {}, bloco, lado), zona);
    const res = (ok, porque) => ({ ok, porque, porqueHTML: true, resposta: `A linha ${s.linha}, ${inline(L[s.linha - 1].trim())}. Correção: ${inline(s.fix[0])}`, raciocinio: rico(s.p) });
    const obj = { rotulo: "Confirmar linha", verificar() {
      if (fase === 1) {
        if (!linha) return null;
        if (linha !== s.linha) return res(false, `A linha ${linha}, ${inline(L[linha - 1].trim())}, está correta. O problema está em outra.`);
        fase = 2; bloco.classList.add("travado"); Som.tocar("energia");
        const g = el("div.opcoes", { role: "radiogroup" });
        embaralhar(s.fix.map((t, i) => ({ t, i }))).forEach((o) => g.append(el("button.opcao", { type: "button", role: "radio", "aria-checked": "false", "data-op": o.i, class: s.simples ? "" : "mono", onclick: (e) => { sel = o.i; Som.tocar("tecla"); $$(".opcao", g).forEach((b) => b.setAttribute("aria-checked", b === e.currentTarget)); api.pronto(true); } }, o.t)));
        zona.append(el("h3.sub", {}, `Você achou: é a linha ${s.linha}. Como corrigir?`), g); g.scrollIntoView({ block: "nearest" });
        return { parcial: true, rotulo: "Aplicar correção" };
      }
      return sel === null ? null : res(sel === 0, sel === 0 ? "Linha encontrada e corrigida." : `A linha está certa, mas a correção não: ${Interp.esc(s.fixp[sel])}`);
    } };
    return obj;
  },

  /* ---------------------------------------------------- Robô com blocos */
  robot(s, raiz, api) {
    const DEF = {
      av: ["Avançar", "av", "avancar()"], dir: ["Virar à direita", "dir", "virar_direita()"], esq: ["Virar à esquerda", "esq", "virar_esquerda()"], pegar: ["Pegar energia", "pegar", "pegar()"], rotina: ["Chamar rotina", "func", "rotina()"],
      rep: ["Repetir", "rep", null, 1], enq_livre: ["Enquanto houver caminho", "rep", "while caminho_livre():", 1], enq_nao: ["Enquanto não chegou", "rep", "while not chegou():", 1], se_livre: ["Se há caminho / senão", "se", "if caminho_livre():", 2], se_dir: ["Se há caminho à direita", "se", "if livre_direita():", 1],
    };
    const M = s.mapa.map((l) => [...l]), R = M.length, C = M[0].length, V = { d: [0, 1], b: [1, 0], e: [0, -1], c: [-1, 0] }, ORD = "dbec";
    let ini; M.forEach((l, i) => l.forEach((x, j) => { if (x === "S") ini = { r: i, c: j }; }));
    const usaF = s.blocos.includes("rotina"), prog = [], func = []; let cur = { lista: prog, pos: 0 }, rodando = false, rapido = false, linhas = [];

    const gerar = (p, f) => {
      const out = [], map = [], put = (t, b, r) => { out.push("    ".repeat(r) + t); map.push(b); };
      const andar = (l, r) => { if (!l.length) put("pass", null, r); l.forEach((b) => { if (b.t === "rep") put(`for vez in range(${b.n}):`, b, r); else put(DEF[b.t][2], b, r); if (b.c) { andar(b.c[0], r + 1); if (b.c[1]) { put("else:", b, r); andar(b.c[1], r + 1); } } }); };
      if (usaF) { put("def rotina():", null, 0); andar(f, 1); } if (p.length) andar(p, 0); return { code: out.join("\n"), map };
    };
    const contar = (l) => l.reduce((n, b) => n + 1 + (b.c ? b.c.reduce((m, x) => m + contar(x), 0) : 0), 0);
    const deSol = (a) => a.map((x) => typeof x === "string" ? { t: x } : x[0] === "rep" ? { t: "rep", n: x[1], c: [deSol(x[2])] } : { t: x[0], c: x.slice(1).map(deSol) });

    // tabuleiro
    const tab = el("div.tabuleiro", { style: `--c:${C};--r:${R}` }), casas = {};
    M.forEach((l, i) => l.forEach((x, j) => { const k = el("div.casa", { class: x === "#" ? "vazio" : x === "G" ? "portal" : x === "*" ? "celula" : "chao", html: x === "*" ? icone("pegar") : x === "G" ? "<i></i>" : "" }); casas[i + "," + j] = k; tab.append(k); }));
    const bot = el("div.bot-topo", { html: svgBitTopo(Save.d.skin) }); tab.append(bot);
    const por = (r, c, g) => { bot.style.transform = `translate(${c * 100}%, ${r * 100}%) rotate(${g}deg)`; };
    const reset = () => { por(ini.r, ini.c, ORD.indexOf(s.dir) * 90 + 90); $$(".pega", tab).forEach((x) => x.classList.remove("pega")); tab.classList.remove("bateu", "chegou"); };

    // programa
    const area = el("div.programa"), info = el("span.conta"), pyt = el("div");
    const cursor = () => el("div.cursor", { "aria-hidden": "true" });
    function desenhar() {
      const recs = [];
      const lista = (l) => {
        recs.push(l); const d = el("div.recipiente", { "data-rec": recs.length - 1 });
        l.forEach((b, i) => {
          if (cur.lista === l && cur.pos === i) d.append(cursor());
          const x = el("div.bloco", { class: `b-${DEF[b.t][3] ? "laco" : "acao"} t-${b.t}` }), cab = el("div.cab", {},
            el("button.nome", { type: "button", html: icone(DEF[b.t][1]) + `<span>${b.t === "se_livre" ? "Se há caminho" : DEF[b.t][0]}</span>`, onclick: () => { cur = b.c ? { lista: b.c[0], pos: b.c[0].length } : { lista: l, pos: i + 1 }; desenhar(); } }),
            b.t === "rep" && el("span.vezes", {}, el("button", { type: "button", "aria-label": "Menos repetições", html: icone("menos"), onclick: () => { b.n = Math.max(1, b.n - 1); desenhar(); } }), el("b", {}, b.n + "×"), el("button", { type: "button", "aria-label": "Mais repetições", html: icone("mais"), onclick: () => { b.n = Math.min(20, b.n + 1); desenhar(); } })),
            el("button.tirar", { type: "button", "aria-label": "Remover bloco", html: icone("errado"), onclick: () => { l.splice(i, 1); cur = { lista: l, pos: i }; Som.tocar("soltar"); desenhar(); } }));
          x.append(cab); b.el = x;
          if (b.c) { x.append(lista(b.c[0])); if (b.c[1]) x.append(el("button.senao", { type: "button", onclick: () => { cur = { lista: b.c[1], pos: b.c[1].length }; desenhar(); } }, "Senão"), lista(b.c[1])); }
          d.append(x);
        });
        if (cur.lista === l && cur.pos >= l.length) d.append(cursor());
        if (!l.length) d.append(el("span.vaga", {}, "coloque blocos aqui"));
        d.addEventListener("click", (e) => { if (e.target === d || e.target.classList.contains("vaga")) { cur = { lista: l, pos: l.length }; desenhar(); } });
        return d;
      };
      const topo = (t, l) => [el("button.raiz", { type: "button", onclick: () => { cur = { lista: l, pos: l.length }; desenhar(); } }, t), lista(l)];
      area.replaceChildren(...(usaF ? topo("def rotina()", func) : []), ...topo("programa", prog)); area._recs = recs;
      const n = contar(prog) + contar(func); info.textContent = `${n} de ${s.max} blocos`; info.classList.toggle("cheio", n >= s.max);
      const g = gerar(prog, func); linhas = g.map; pyt.replaceChildren(el("details.execucao", pyt.firstChild && pyt.firstChild.open ? { open: true } : {}, el("summary", {}, "Ver este programa em Python"), blocoCodigo(g.code || "# vazio")));
      api.pronto(prog.length > 0 && !rodando);
    }
    function adicionar(t, onde) {
      if (rodando) return; if (contar(prog) + contar(func) >= s.max) { api.aviso(`O limite é de ${s.max} blocos. Remova algum ou procure um padrão.`); return; }
      if (onde) cur = onde;
      const b = { t }; if (DEF[t][3]) b.c = Array.from({ length: DEF[t][3] }, () => []); if (t === "rep") b.n = 2;
      cur.lista.splice(cur.pos, 0, b); cur = b.c ? { lista: b.c[0], pos: 0 } : { lista: cur.lista, pos: cur.pos + 1 }; Som.tocar("soltar"); desenhar();
    }
    const paleta = el("div.paleta"); s.blocos.forEach((t) => { const b = el("button.peca", { type: "button", "data-b": t, class: DEF[t][3] ? "p-laco" : "", html: icone(DEF[t][1]) + `<span>${DEF[t][0]}</span>`, onclick: () => adicionar(t) }); arrastavel(b, { alvos: ".recipiente", soltar: (a) => { const l = area._recs[+a.dataset.rec]; adicionar(t, { lista: l, pos: l.length }); } }); paleta.append(b); });
    raiz.append(el("div.robo", {}, el("div.lado-mapa", {}, tab, el("button.liga-rapido", { type: "button", "aria-pressed": "false", onclick: (e) => { rapido = !rapido; e.currentTarget.setAttribute("aria-pressed", rapido); } }, "Velocidade rápida")),
      el("div.lado-prog", {}, paleta, el("div.prog-topo", {}, info, el("button.limpar", { type: "button", onclick: () => { if (rodando) return; prog.length = func.length = 0; cur = { lista: prog, pos: 0 }; reset(); desenhar(); } }, "Limpar")), area, pyt)));
    reset(); if (usaF) cur = { lista: func, pos: 0 }; desenhar();

    function simular(codigo) {
      const p = { ...ini, d: ORD.indexOf(s.dir) }, pegos = new Set(), log = []; let atual = 0;
      const livre = (g) => { const [dr, dc] = V[ORD[(p.d + g + 4) % 4]], x = (M[p.r + dr] || [])[p.c + dc]; return x !== undefined && x !== "#"; };
      const falha = (m) => { const e = new Error(m); e.bit = m; throw e; }; let quebra = null;
      const passo = (k) => log.push({ k, r: p.r, c: p.c, d: p.d });
      const H = {
        avancar() { if (!livre(0)) { passo("bate"); quebra = "Bit bateu: não havia caminho à frente dele."; falha(quebra); } const [dr, dc] = V[ORD[p.d]]; p.r += dr; p.c += dc; passo("av"); },
        virar_direita() { p.d = (p.d + 1) % 4; passo("dir"); }, virar_esquerda() { p.d = (p.d + 3) % 4; passo("esq"); },
        pegar() { const k = p.r + "," + p.c; if (M[p.r][p.c] !== "*" || pegos.has(k)) { passo("bate"); quebra = "Bit tentou pegar energia onde não havia nenhuma."; falha(quebra); } pegos.add(k); passo("pega"); },
        caminho_livre: () => livre(0), livre_direita: () => livre(1), chegou: () => M[p.r][p.c] === "G",
      };
      const r = Interp.executar(codigo, { hospede: H, maxPassos: 900 });
      const total = M.flat().filter((x) => x === "*").length; let porque = null;
      if (quebra) porque = quebra; else if (r.erro) porque = r.erro.tipo === "infinito" ? "O programa entrou em laço infinito: o Bit repete sem nunca cumprir a condição de parada." : r.erro.msg;
      else if (M[p.r][p.c] !== "G") porque = "O programa terminou, mas o Bit ainda não está no portal."; else if (pegos.size < total) porque = `Bit chegou ao portal, mas deixou ${total - pegos.size} célula(s) de energia para trás.`;
      return { log, porque, ok: !porque, passos: r.passos, total: atual };
    }
    const sol = gerar(deSol(s.sol), deSol(s.solF || []));
    return { rotulo: "Executar programa", gratis: 2, simular, sol, async verificar() {
      if (!prog.length) return null;
      rodando = true; api.pronto(false); reset(); tab.scrollIntoView({ block: "nearest" }); const g = gerar(prog, func), res = simular(g.code); let ang = ORD.indexOf(s.dir) * 90 + 90;
      const acoes = res.passos.filter((p) => /comando/.test(p.nota)); let ia = 0; await espera(250);
      for (const a of res.log.slice(0, 160)) {
        const dt = rapido || Config.calmo ? 90 : res.log.length > 30 ? 190 : 290; bot.style.transitionDuration = dt + "ms";
        $$(".ativo", area).forEach((x) => x.classList.remove("ativo")); const ln = acoes[ia] ? acoes[ia].linha : 0; const b = linhas[ln - 1]; b && b.el && b.el.classList.add("ativo"); 
        // chamadas de função geram um "comando executado" próprio, sem ação no tabuleiro
        ia++; while (acoes[ia] && linhas[acoes[ia].linha - 1] && linhas[acoes[ia].linha - 1].t === "rotina") ia++;
        if (a.k === "dir") ang += 90; if (a.k === "esq") ang -= 90; por(a.r, a.c, ang);
        if (a.k === "pega") { casas[a.r + "," + a.c].classList.add("pega"); Som.tocar("energia"); Efeitos.em(casas[a.r + "," + a.c], 12, "#3df0ff"); } else if (a.k === "bate") { tab.classList.add("bateu"); Som.tocar("golpe"); } else Som.tocar("passo");
        await espera(dt + 20); if (!tab.isConnected) return { cancelado: true };
      }
      $$(".ativo", area).forEach((x) => x.classList.remove("ativo")); if (res.ok) { tab.classList.add("chegou"); Som.tocar("energia"); Efeitos.em(casas[[...Object.keys(casas)].find((k) => casas[k].classList.contains("portal"))], 24); await espera(350); }
      rodando = false; api.pronto(true);
      return { ok: res.ok, porque: res.ok ? `Bit chegou ao portal com ${contar(prog) + contar(func)} blocos.` : res.porque, resposta: blocoCodigo(sol.code).outerHTML, respostaOculta: true, raciocinio: rico(s.p) };
    } };
  },

  /* ---------------------------------------------------- Circuito lógico */
  circuit(s, raiz, api) {
    const val = Object.fromEntries(s.ent.map((k) => [k, false])), desenhos = [];
    const chaves = el("div.chaves"); s.ent.forEach((k) => { const b = el("button.chave", { type: "button", role: "switch", "aria-checked": "false", "data-k": k, onclick: () => { val[k] = !val[k]; b.setAttribute("aria-checked", val[k]); $("em", b).textContent = val[k] ? "True" : "False"; Som.tocar("tecla"); $$(".ligado", raiz).forEach((x) => x.classList.remove("ligado")); $$(".lampada", raiz).forEach((x) => x.classList.remove("acesa")); } }, el("b", {}, k), el("i"), el("em", {}, "False")); chaves.append(b); });
    raiz.append(chaves);
    s.saidas.forEach(([nome, ex]) => {
      const ast = Interp.analisar("x = " + ex)[0].e; let y = 0; const nos = []; const ALT = 46;
      const lay = (n) => { if (n.k === "var") { const o = { n, d: 0, y: y++ * ALT + 26, t: n.nome }; nos.push(o); return o; } const f = n.k === "nao" ? [lay(n.a)] : [lay(n.a), lay(n.b)]; const o = { n, d: Math.max(...f.map((z) => z.d)) + 1, y: f.reduce((m, z) => m + z.y, 0) / f.length, f, t: n.k === "nao" ? "not" : n.k === "e" ? "and" : "or" }; nos.push(o); return o; };
      const topo = lay(ast), LARG = 104, X = (o) => 30 + o.d * LARG, w = X(topo) + 150, h = y * ALT + 8; let svg = "";
      nos.forEach((o, i) => { o.id = i; }); const fio = (a, x2, y2) => `<path class="fio" data-n="${a.id}" d="M${X(a) + (a.f ? 30 : 16)} ${a.y}H${x2 - 36}L${x2 - 22} ${y2}H${x2}"/>`;
      nos.forEach((o) => (o.f || []).forEach((z, i) => { svg += fio(z, X(o) - 28, o.y + (o.f.length > 1 ? (i ? 8 : -8) : 0)); })); svg += `<path class="fio" data-n="${topo.id}" d="M${X(topo) + 30} ${topo.y}H${w - 78}"/>`;
      nos.forEach((o) => { svg += o.f ? `<g class="porta p-${o.t}" data-n="${o.id}"><rect x="${X(o) - 30}" y="${o.y - 17}" width="60" height="34" rx="8"/><text x="${X(o)}" y="${o.y + 5}">${o.t}</text></g>` : `<g class="terminal-no" data-n="${o.id}"><circle cx="${X(o)}" cy="${o.y}" r="16"/><text x="${X(o)}" y="${o.y + 5}">${o.t}</text></g>`; });
      const lamp = el("div.lampada", {}, el("i"), el("span", {}, nome)), d = el("div.circuito", {}, el("div.expr", { html: Interp.realcar(`${nome} = ${ex}`) }), el("div.placa", {}, el("div.rolar", { html: `<svg viewBox="0 0 ${w - 70} ${h}" style="width:${w - 70}px" role="img" aria-label="Circuito: ${ex}">${svg}</svg>` }), lamp));
      raiz.append(d); desenhos.push({ nos, d, lamp, topo, ex, nome });
    });
    raiz.append(el("p.ajudinha", {}, "Toque nas chaves para alternar entre True e False. Depois ligue a energia.")); api.pronto(true);
    const calc = (n) => n.k === "var" ? val[n.nome] : n.k === "nao" ? !calc(n.a) : n.k === "e" ? calc(n.a) && calc(n.b) : calc(n.a) || calc(n.b);
    const solucao = () => { for (let i = 0; i < 2 ** s.ent.length; i++) { const v = Object.fromEntries(s.ent.map((k, j) => [k, !!(i >> j & 1)])); if (s.saidas.every(([, ex, q]) => Interp.avaliar(ex, v) === q)) return v; } };
    return { rotulo: "Ligar energia", gratis: 1, solucao, async verificar() {
      api.pronto(false); const max = Math.max(...desenhos.map((d) => d.topo.d));
      for (let k = 0; k <= max; k++) { desenhos.forEach((d) => d.nos.filter((o) => o.d === k).forEach((o) => { if (calc(o.n)) $$(`[data-n="${o.id}"]`, d.d).forEach((x) => x.classList.add("ligado")); })); Som.tocar("tique"); await espera(Config.calmo ? 60 : 230); }
      const ruins = desenhos.filter((d, i) => { const v = calc(d.topo.n); d.lamp.classList.toggle("acesa", v); return v !== s.saidas[i][2]; }); await espera(250); api.pronto(true);
      const b = (v) => v ? "True" : "False"; const sol = solucao();
      return { ok: !ruins.length, porqueHTML: true, porque: ruins.length ? ruins.map((d) => { const t = d.topo.n, p = t.k === "nao" ? "o not inverteu um True em False" : t.k === "e" ? "o and final recebeu pelo menos um False" : "o or final recebeu só False"; return `${Interp.esc(d.nome)} ficou apagada: ${p}.`; }).join(" ") : "A energia passou por todas as portas.", resposta: s.ent.map((k) => `<b>${k}</b> = ${inline(b(sol[k]))}`).join(", "), respostaOculta: true, raciocinio: rico(s.p) };
    } };
  },

  /* ---------------------------------------------------- Contra o tempo */
  blitz(s, raiz, api) {
    const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), um = (a) => a[rnd(0, a.length - 1)], REL = ["==", "!=", ">", "<", ">=", "<="];
    const conta = () => um([() => `${rnd(1, 9)}`, () => `${rnd(2, 9)} + ${rnd(1, 9)}`, () => `${rnd(2, 5)} * ${rnd(2, 5)}`, () => `${rnd(8, 15)} - ${rnd(1, 7)}`])();
    const G = { rel: () => `${conta()} ${um(REL)} ${conta()}`, log() { const b = () => um(["True", "False"]); return um([() => `${b()} and ${b()}`, () => `${b()} or ${b()}`, () => `not ${b()}`, () => `${b()} and not ${b()}`, () => `not ${b()} or ${b()}`, () => `${rnd(1, 9)} > ${rnd(1, 9)} and ${b()}`])(); }, misto: () => um([G.rel, G.log, () => `${rnd(1, 9)} ${um(REL)} ${rnd(1, 9)} and ${rnd(1, 9)} ${um(REL)} ${rnd(1, 9)}`, () => `not ${rnd(1, 9)} ${um(REL)} ${rnd(1, 9)}`, () => `${rnd(10, 20)} % ${rnd(2, 4)} == ${rnd(0, 1)}`])() };
    const total = Math.round(s.seg * (api.tempoExtra ? 1.5 : 1)); let resta = total, pts = 0, atual = null, ativo = false, erros = [], ultimo = 0, anterior = null;
    const barra = el("div.tempo", {}, el("i")), ex = el("div.expressao", {}, "Preparado?"), placar = el("div.placar", {}, `0 de ${s.meta}`), seg = el("span.seg", {}, total + " s");
    const bt = (v, r) => el("button.tecla", { type: "button", class: v ? "sim" : "nao", "data-v": v, disabled: true, onclick: () => responder(v) }, r, el("small", {}, v ? "tecla V" : "tecla F")), bs = [bt(true, "True"), bt(false, "False")];
    raiz.append(el("div.relampago", {}, el("div.topo", {}, placar, seg), barra, ex, el("div.vf", {}, bs)));
    const nova = () => { let q, v, i = 0; const quer = Math.random() > .5; do { q = G[s.gerar](); v = Interp.avaliar(q); } while ((v !== quer || q === anterior) && i++ < 40); anterior = q; atual = { q, v }; ex.innerHTML = `<span>${Interp.realcar(q)}</span>`; ex.className = "expressao entra"; void ex.offsetWidth; };
    const pintar = () => { $("i", barra).style.transform = `scaleX(${Math.max(0, resta / total)})`; seg.textContent = Math.ceil(Math.max(0, resta)) + " s"; barra.classList.toggle("pouco", resta < 12); };
    function fim(ok) {
      ativo = false; removeEventListener("keydown", tecla); bs.forEach((b) => { b.disabled = true; });
      const e = erros.slice(-3).map((x) => `<li>${inline(x.q)} é <b>${x.v ? "True" : "False"}</b></li>`).join("");
      api.concluir({ ok, porqueHTML: true, porque: ok ? `${pts} acertos com ${Math.ceil(resta)} segundos sobrando.` : `O tempo acabou com ${pts} de ${s.meta} acertos.${e ? ` Estas escaparam:<ul>${e}</ul>` : ""}`, resposta: e ? `<ul>${e}</ul>` : `A última era ${inline(atual.q)}, que é <b>${atual.v ? "True" : "False"}</b>.`, raciocinio: rico(s.p) });
    }
    function responder(v) { if (!ativo) return; if (v === atual.v) { pts++; Som.tocar("moeda"); placar.textContent = `${pts} de ${s.meta}`; ex.parentNode.classList.add("bom"); } else { resta -= 3; erros.push(atual); Som.tocar("errado"); ex.parentNode.classList.add("mau"); } setTimeout(() => ex.parentNode.classList.remove("bom", "mau"), 180); pintar(); if (pts >= s.meta) fim(true); else nova(); }
    function tecla(e) { if (Modal.aberto || e.repeat) return; if (/^[vt]$/i.test(e.key) || e.key === "ArrowLeft") responder(true); if (/^f$/i.test(e.key) || e.key === "ArrowRight") responder(false); }
    function laco(t) { if (!ativo) return; if (!raiz.isConnected) { ativo = false; removeEventListener("keydown", tecla); return; } const dt = Math.min(.25, (t - ultimo) / 1000); ultimo = t; if (!Modal.aberto && !document.hidden) { const a = Math.ceil(resta); resta -= dt; if (resta < 6 && Math.ceil(resta) !== a) Som.tocar("tique"); pintar(); } if (resta <= 0) return fim(false); requestAnimationFrame(laco); }
    api.pronto(true);
    return { rotulo: "Começar", proprio: true, verificar() { if (ativo) return null; ativo = true; api.pronto(false); bs.forEach((b) => { b.disabled = false; }); nova(); pintar(); addEventListener("keydown", tecla); ultimo = performance.now(); requestAnimationFrame(laco); return { iniciado: true }; }, atual: () => atual };
  },

  /* ---------------------------------------------------- Teste de mesa */
  trace(s, raiz, api) {
    const r = Interp.executar(s.code), P = r.passos; let fotos;
    if (s.volta) { fotos = []; let v = 0; P.forEach((p, i) => { if (p.linha === s.volta && i > 0 && P[i - 1].linha > s.volta) fotos.push({ nome: `Volta ${++v}`, v: P[i - 1].vars }); }); } else fotos = s.linhas.map((l) => ({ nome: `Depois da linha ${l}`, v: P.filter((p) => p.linha === l).pop().vars }));
    const linhas = fotos.map((f, i) => ({ nome: f.nome, cel: s.cols.map((c) => ({ certo: f.v[c] ?? "", pronto: i === 0 && fotos.length > 2, c })) }));
    const ins = []; const tb = el("table.mesa", {}, el("thead", {}, el("tr", {}, el("th"), s.cols.map((c) => el("th", {}, c)))), el("tbody", {}, linhas.map((l) => el("tr", {}, el("th", {}, l.nome), l.cel.map((c) => { if (c.pronto) return el("td.dado", {}, c.certo); const i = el("input", { type: "text", inputmode: "text", autocomplete: "off", "aria-label": `${c.c}, ${l.nome}`, oninput: () => { i.classList.remove("errada"); api.pronto(ins.every((x) => x.i.value.trim())); } }); ins.push({ i, c, l }); return el("td", {}, i); })))));
    raiz.append(el("div.duas", {}, blocoCodigo(s.code), el("div", {}, linhas[0].cel[0].pronto ? el("p.ajudinha", {}, "A primeira linha já está preenchida como exemplo.") : null, tb)));
    ins.forEach((x, k) => x.i.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); ins[k + 1] && ins[k + 1].i.focus(); } }));
    return { verificar() {
      if (!ins.every((x) => x.i.value.trim())) return null;
      const ruins = ins.filter((x) => { const e = x.i.value.trim().replace(/"/g, "") !== x.c.certo.replace(/"/g, ""); x.i.classList.toggle("errada", e); return e; }), p = ruins[0];
      return { ok: !ruins.length, porqueHTML: true, porque: p ? `Em “${p.l.nome}”, você colocou ${inline(p.i.value.trim())} para ${inline(p.c.c)}, mas o valor é ${inline(p.c.certo)}.` : "Você executou o programa de cabeça, linha por linha.", resposta: `<table class="mesa"><tr><th></th>${s.cols.map((c) => `<th>${c}</th>`).join("")}</tr>${linhas.map((l) => `<tr><th>${l.nome}</th>${l.cel.map((c) => `<td>${Interp.esc(c.certo)}</td>`).join("")}</tr>`).join("")}</table>`, raciocinio: rico(s.p) + tabelaExecucao(s.code) };
    }, linhas };
  },

  /* ---------------------------------------------------- Tocar posições */
  cells(s, raiz, api) {
    const mat = Array.isArray(s.m[0]), M = mat ? s.m : [s.m], alvo = s.alvo.map((a) => mat ? a : [0, a]), sel = []; const ch = (a) => a.join(",");
    const g = el("div.blocos-mem", { style: `--c:${M[0].length}`, class: mat ? "matriz" : "vetor" }); if (mat) g.append(el("span.canto")); M[0].forEach((_, j) => g.append(el("span.idx", {}, j)));
    const pintar = () => $$(".mem", g).forEach((b) => { const i = sel.indexOf(b.dataset.p); b.setAttribute("aria-pressed", i >= 0); b.dataset.ordem = s.ordem && i >= 0 ? i + 1 : ""; });
    M.forEach((l, i) => { if (mat) g.append(el("span.idx", {}, i)); l.forEach((v, j) => g.append(el("button.mem", { type: "button", "aria-pressed": "false", "data-p": i + "," + j, "aria-label": mat ? `Linha ${i}, coluna ${j}: ${v}` : `Índice ${j}: ${v}`, onclick: (e) => { const p = e.currentTarget.dataset.p, k = sel.indexOf(p); k >= 0 ? sel.splice(k, 1) : sel.push(p); Som.tocar("tecla"); pintar(); api.pronto(sel.length > 0); } }, v))); });
    raiz.append(el("div.duas", {}, blocoCodigo(s.code), el("div.memoria", {}, el("p.rot", { html: `${inline(s.nome)} na memória` + (mat ? ": linhas à esquerda, colunas no topo" : ": índices no topo") }), g)));
    const nomeP = (p) => { const [i, j] = p.split(","); return inline(mat ? `${s.nome}[${i}][${j}]` : `${s.nome}[${j}]`); };
    return { verificar() {
      if (!sel.length) return null; const A = alvo.map(ch); let porque = "Os blocos certos responderam.", ok;
      if (s.ordem) { ok = saidaIgual(sel, A); if (!ok) { const i = A.findIndex((x, k) => x !== sel[k]); porque = i < 0 ? "Você tocou em blocos a mais." : sel[i] ? `O ${i + 1}º bloco visitado é ${nomeP(A[i])}, e você tocou em ${nomeP(sel[i])}.` : `Faltou o ${i + 1}º bloco, ${nomeP(A[i])}.`; } }
      else { const mais = sel.filter((x) => !A.includes(x)), falta = A.filter((x) => !sel.includes(x)); ok = !mais.length && !falta.length; if (!ok) porque = mais.length ? `${nomeP(mais[0])} não é acessado por este código.` : `Faltou marcar ${nomeP(falta[0])}.`; }
      return { ok, porque, porqueHTML: true, resposta: A.map((p) => { const [i, j] = p.split(","); return `${nomeP(p)} (${Interp.esc(String(M[i][j]))})`; }).join(s.ordem ? ", depois " : ", "), raciocinio: rico(s.p) };
    } };
  },

  /* ---------------------------------------------------- Regra de triagem */
  rule(s, raiz, api) {
    const n = s.sol.length > 3 ? 2 : 1, [sim, nao] = s.rot || ["Entra", "Fica de fora"], campos = Object.fromEntries(s.campos);
    const sl = (cls, ops, v) => el("select", { class: cls, "aria-label": cls }, ops.map((o) => el("option", { value: o, selected: o === v }, o)));
    const conds = Array.from({ length: n }, () => { const d = el("span.cond"), c = sl("campo", Object.keys(campos)); let o, v; const refaz = () => { const b = campos[c.value] === "bool"; o = sl("operador", b ? ["==", "!="] : ["==", "!=", ">", "<", ">=", "<="]); v = sl("valor", b ? ["True", "False"] : campos[c.value]); d.replaceChildren(c, o, v); }; c.addEventListener("change", refaz); refaz(); return { d, txt: () => `${c.value} ${o.value} ${v.value}` }; });
    const lig = sl("ligacao", ["and", "or"]), regra = () => conds.map((c) => c.txt()).join(` ${lig.value} `);
    const fila = el("ul.fila", {}, s.casos.map(([nome, v, q]) => el("li", {}, el("b", {}, nome), el("span.dados", {}, Object.entries(v).map(([k, x]) => `${k} = ${x === true ? "True" : x === false ? "False" : x}`).join(", ")), el("span.quer", {}, "Esperado: " + (q ? sim : nao)), el("span.res"))));
    raiz.append(el("div.regra", {}, el("span.c-res", {}, "if"), conds[0].d, n > 1 ? [lig, conds[1].d] : null, el("span.c-op", {}, ":")), el("p.ajudinha", {}, "Monte a condição e teste com todos os casos abaixo."), fila); api.pronto(true);
    return { rotulo: "Testar regra", gratis: 1, regra, async verificar() {
      api.pronto(false); const ex = regra(), ruins = []; $$("li", fila).forEach((l) => { l.className = ""; $(".res", l).textContent = ""; });
      for (const [i, [nome, v, q]] of s.casos.entries()) { const r = Interp.avaliar(ex, v), l = fila.children[i]; l.className = r === q ? "ok" : "ruim"; $(".res", l).textContent = r ? sim : nao; Som.tocar(r === q ? "tique" : "golpe"); if (r !== q) ruins.push([nome, v, q, r]); await espera(Config.calmo ? 60 : 260); if (!fila.isConnected) return { cancelado: true }; }
      api.pronto(true); const p = ruins[0];
      return { ok: !ruins.length, porqueHTML: true, porque: p ? `Com ${Object.entries(p[1]).map(([k, x]) => inline(`${k} = ${x === true ? "True" : x === false ? "False" : x}`)).join(" e ")}, sua regra deu ${inline(p[3] ? "True" : "False")}, mas deveria dar ${inline(p[2] ? "True" : "False")}.` : "A regra acertou todos os casos.", resposta: inline(`if ${s.sol.join(" ")}:`), respostaOculta: true, raciocinio: rico(s.p) };
    } };
  },

  /* ---------------------------------------------------- Laboratório do range */
  lab(s, raiz, api) {
    const v = [...s.ini], nomes = ["início", "fim", "passo"], seq = ([a, b, c]) => { const r = []; if (c) for (let i = a; c > 0 ? i < b : i > b; i += c) r.push(i); return r; }, alvo = seq(s.sol);
    const pain = el("div.paineis", {}, Array.from({ length: s.n }, (_, i) => el("div.painel-solar", { "data-i": i, class: alvo.includes(i) ? "alvo" : "" }, el("i", {}, alvo.includes(i) ? alvo.indexOf(i) + 1 + "º" : ""), el("b", {}, i)))), cod = el("div");
    const pintar = () => { cod.replaceChildren(blocoCodigo(`for i in range(${v.join(", ")}):\n    abrir(i)`)); $$(".passador b", ctl).forEach((b, i) => { b.textContent = v[i]; }); };
    const ctl = el("div.passadores", {}, nomes.map((n, i) => el("div.passador", {}, el("span", {}, n), el("button", { type: "button", "aria-label": `Diminuir ${n}`, html: icone("menos"), onclick: () => mud(i, -1) }), el("b", {}, v[i]), el("button", { type: "button", "aria-label": `Aumentar ${n}`, html: icone("mais"), onclick: () => mud(i, 1) }))));
    const mud = (i, d) => { v[i] = Math.max(i === 2 ? -6 : -2, Math.min(i === 2 ? 6 : s.n + 2, v[i] + d)); if (i === 2 && v[2] === 0) v[2] += d; Som.tocar("tecla"); $$(".aberto,.indevido", pain).forEach((x) => x.classList.remove("aberto", "indevido")); pintar(); };
    raiz.append(pain, cod, ctl); pintar(); api.pronto(true);
    return { rotulo: "Executar laço", gratis: 1, valores: v, async verificar() {
      api.pronto(false); $$(".aberto,.indevido", pain).forEach((x) => x.classList.remove("aberto", "indevido")); const r = seq(v); let fora = null;
      for (const [k, i] of r.entries()) { const p = pain.children[i]; if (!p || i < 0) { fora = i; break; } p.classList.add(alvo[k] === i ? "aberto" : "indevido"); Som.tocar(alvo[k] === i ? "energia" : "golpe"); await espera(Config.calmo ? 50 : 210); if (!pain.isConnected) return { cancelado: true }; }
      api.pronto(true); const ok = saidaIgual(r, alvo);
      return { ok, porqueHTML: true, porque: ok ? `O laço gerou ${inline(alvo.join(", "))}, exatamente o pedido.` : !r.length ? "Com esses números o laço não dá nenhuma volta: o início já passou do fim." : `Seu range gerou ${inline(r.slice(0, 14).join(", "))}, mas o alvo é ${inline(alvo.join(", "))}.${fora !== null ? ` O painel ${fora} nem existe.` : ""}`, resposta: inline(`range(${s.sol.join(", ")})`), respostaOculta: true, raciocinio: rico(s.p) };
    } };
  },

  /* ---------------------------------------------------- Sequência / enigma */
  seq(s, raiz, api) {
    const ins = s.resp.map((_, i) => el("input", { type: "text", inputmode: "numeric", pattern: "[0-9-]*", autocomplete: "off", maxlength: 5, "aria-label": `${i + 1}º número que falta`, oninput: () => api.pronto(ins.every((x) => x.value.trim())), onkeydown: (e) => { if (e.key === "Enter" && ins[i + 1]) { e.preventDefault(); ins[i + 1].focus(); } } }));
    raiz.append(el("div.cofre", {}, s.mostra.map((x) => el("span.tecla-num", {}, x)), ins));
    return { verificar() { if (!ins.every((x) => x.value.trim())) return null; const i = ins.findIndex((x, k) => +x.value !== s.resp[k]); return { ok: i < 0, porqueHTML: true, porque: i < 0 ? "Você descobriu a regra." : `O ${i + 1}º número que falta não é ${inline(ins[i].value)}. Compare com a regra da sequência.`, resposta: `${s.mostra.join(", ")}, <b>${s.resp.join(", ")}</b>`, raciocinio: rico(s.p) }; } };
  },

  /* ---------------------------------------------------- Escrever código */
  write(s, raiz, api) {
    const ed = el("textarea.editor", { spellcheck: "false", autocapitalize: "off", autocomplete: "off", rows: Math.max(7, s.ini.split("\n").length + 3), "aria-label": "Editor de código" }); ed.value = s.ini; prepararEditor(ed);
    const res = el("ul.testes"); ed.addEventListener("input", () => api.pronto(!!ed.value.trim()));
    raiz.append(ed, teclasDoEditor(ed), res); api.pronto(true);
    const rod = (c, t) => Interp.executar(c + (t.x ? "\n" + t.x : ""), { entradas: t.i });
    return { rotulo: "Executar testes", gratis: 2, editor: ed, verificar() {
      const c = ed.value; let ok = true, porque = "Seu código passou em todos os testes."; res.replaceChildren();
      for (const t of s.testes) {
        const a = rod(c, t), b = rod(s.sol, t), bom = !a.erro && saidaIgual(a.linhas, b.linhas), nome = t.x ? inline(t.x) : t.i ? `Entrada ${t.i.map(inline).join(", ")}` : "Execução";
        res.append(el("li", { class: bom ? "ok" : "ruim", html: `${icone(bom ? "certo" : "errado")} ${nome}: ${a.erro ? Interp.esc(a.erro.msg) : "mostrou " + inline(a.linhas.join(" / ") || "nada")}${bom ? "" : `, esperado ${inline(b.linhas.join(" / "))}`}` }));
        if (!bom && ok) { ok = false; porque = a.erro ? `O programa parou na linha ${Math.min(a.erro.linha, c.split("\n").length)}: ${Interp.esc(a.erro.msg)}` : `No teste ${nome}, o resultado foi ${inline(a.linhas.join(" / ") || "nada")}, mas o esperado era ${inline(b.linhas.join(" / "))}.`; }
      }
      const semTexto = c.replace(/#.*$/gm, "").replace(/"[^"]*"/g, '""');
      if (ok) for (const [re, m] of s.usa || []) if (!new RegExp(re).test(semTexto)) { ok = false; porque = `A saída está certa, mas falta uma parte do objetivo. ${m}`; break; }
      return { ok, porque, porqueHTML: true, resposta: blocoCodigo(s.sol).outerHTML, respostaOculta: true, raciocinio: rico(s.p) };
    } };
  },
};

/* ---------- Editor: Tab, recuo automático e teclas de apoio ---------- */
function inserir(ed, t) { ed.focus(); ed.setRangeText(t, ed.selectionStart, ed.selectionEnd, "end"); ed.dispatchEvent(new Event("input")); }
function prepararEditor(ed) {
  ed.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { ed.dataset.sair = "1"; return; }
    if (e.key === "Tab" && !ed.dataset.sair && !e.shiftKey) { e.preventDefault(); inserir(ed, "    "); }
    else if (e.key === "Enter" && !e.ctrlKey) { const ini = ed.value.slice(0, ed.selectionStart).split("\n").pop(), rec = ini.match(/^ */)[0] + (/:\s*$/.test(ini) ? "    " : ""); e.preventDefault(); inserir(ed, "\n" + rec); }
    else if (e.key === "Backspace" && ed.selectionStart === ed.selectionEnd) { const ini = ed.value.slice(0, ed.selectionStart).split("\n").pop(); if (ini.length >= 4 && /^ +$/.test(ini)) { e.preventDefault(); const p = ed.selectionStart; ed.setRangeText("", p - 4, p, "end"); ed.dispatchEvent(new Event("input")); } }
    if (e.key !== "Tab") delete ed.dataset.sair;
  });
}
function teclasDoEditor(ed) {
  return el("div.teclas-apoio", { "aria-label": "Atalhos de digitação" }, [["recuo", "    "], [":"], ["="], ["+="], [">"], ["<"], ["("], [")"], ["["], ["]"], ['"'], ["if "], ["for "], ["in "], ["range("], ["print("], ["return "]].map(([r, t]) => el("button", { type: "button", onpointerdown: (e) => e.preventDefault(), onclick: () => inserir(ed, t || r) }, r.trim())));
}

/* ---------- Depurador usado nos exemplos e na Oficina ---------- */
function depurador(codigo, entradas) {
  const r = Interp.executar(codigo, { entradas }); let p = 0, timer = null; const bloco = blocoCodigo(codigo), mem = el("div.memoria-vars"), tela = el("div"), nota = el("p.nota", { "aria-live": "polite" });
  const passos = r.passos.length + (r.erro ? 1 : 0);
  const b1 = el("button.tecla.pequena", { type: "button", onclick: () => { parar(); ir(p + 1); } }, "Próximo passo"), b2 = el("button.botao", { type: "button", onclick: () => { if (timer) return parar(); if (p >= passos) ir(0); b2.textContent = "Pausar"; timer = setInterval(() => { if (p >= passos || !bloco.isConnected) return parar(); ir(p + 1); }, 650); } }, "Executar tudo"), b3 = el("button.botao", { type: "button", onclick: () => { parar(); ir(0); } }, "Recomeçar");
  const parar = () => { clearInterval(timer); timer = null; b2.textContent = "Executar tudo"; };
  function ir(n) {
    p = Math.max(0, Math.min(passos, n)); const errou = r.erro && p === passos, s = r.passos[Math.min(p, r.passos.length) - 1]; if (p) Som.tocar("tique");
    $$(".linha", bloco).forEach((l) => { l.classList.toggle("atual", p > 0 && +l.dataset.l === (errou ? r.erro.linha : s.linha)); l.classList.toggle("falhou", !!errou && +l.dataset.l === r.erro.linha); }); nota.classList.toggle("erro-exec", !!errou);
    nota.textContent = !p ? "Aperte “Próximo passo” para executar a primeira linha." : errou ? `Erro na linha ${r.erro.linha}: ${r.erro.msg}` : `Linha ${s.linha}: ${s.nota}.`;
    const vs = s && p ? Object.entries(s.vars) : [], ant = p > 1 ? r.passos[Math.min(p, r.passos.length) - 2]?.vars || {} : {};
    mem.replaceChildren(el("div.terminal-titulo", {}, "Memória"), vs.length ? el("dl", {}, vs.map(([k, v]) => el("div", { class: ant[k] !== v ? "mudou" : "" }, el("dt", {}, k), el("dd", {}, v)))) : el("span.vazio", {}, "(vazia)"));
    tela.replaceChildren(terminal(p ? r.saida.slice(0, errou ? undefined : s.nSaida) : [])); b1.disabled = p >= passos;
  }
  ir(0); return el("div.depurador", {}, el("div.duas", {}, el("div", {}, bloco, nota), el("div", {}, mem, tela)), el("div.controles", {}, b1, b2, b3));
}
