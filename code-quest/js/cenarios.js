/* ==========================================================================
   CODE QUEST — cenarios.js
   Arte do jogo: cenários em canvas, partículas, personagens, inimigos e ícones.
   Tudo é desenhado por código; não há imagens externas.
   ========================================================================== */
"use strict";

/* ---------- Ícones ---------- */
const ICONES = {
  coracao: '<path fill="currentColor" stroke="none" d="M12 20.5 4 12.6A5 5 0 0 1 11 5.5l1 1 1-1a5 5 0 0 1 7 7.1z"/>',
  moeda: '<path fill="currentColor" stroke="none" d="M8 3h8l5 5v8l-5 5H8l-5-5V8z"/><path stroke="#0b0722" d="m10 9-3 3 3 3M14 9l3 3-3 3"/>',
  dica: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5.9 1.1.9 1.9h5.2c0-.8.3-1.4.9-1.9A6 6 0 0 0 12 3z"/>',
  pausa: '<path d="M8 5v14M16 5v14" stroke-width="3"/>',
  estrela: '<path fill="currentColor" stroke="none" d="m12 2.5 2.9 6.2 6.8.8-5 4.7 1.3 6.7-6-3.3-6 3.3 1.3-6.7-5-4.7 6.8-.8z"/>',
  cadeado: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  certo: '<path d="m5 13 4.5 4.5L19 7" stroke-width="2.6"/>',
  errado: '<path d="M6 6l12 12M18 6 6 18" stroke-width="2.6"/>',
  ajustes: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/>',
  trofeu: '<path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H4c0 3 1 5 3.4 5M17 6h3c0 3-1 5-3.4 5M12 15v4M8 20h8"/>',
  medalha: '<circle cx="12" cy="15" r="5.5"/><path d="M8.5 10.5 6 3h4l2 5 2-5h4l-2.5 7.5"/>',
  loja: '<path d="M4 9 6 4h12l2 5M4 9v11h16V9M4 9h16M9 20v-6h6v6"/>',
  codigo: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/>',
  mapa: '<path d="M4 6.5 9 4l6 2.5L20 4v13.5L15 20l-6-2.5L4 20zM9 4v13.5M15 6.5V20"/>',
  jogar: '<path fill="currentColor" d="M7 4.5v15l12-7.5z"/>',
  som: '<path fill="currentColor" d="M4 9.5v5h3.5L12 18V6L7.500 9.500z"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',
  mudo: '<path fill="currentColor" d="M4 9.5v5h3.5L12 18V6L7.500 9.500z"/><path d="m16 9.500 5 5M21 9.500l-5 5"/>',
  voltar: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  livro: '<path d="M12 6C9 4 6 4 3.500 5v14c2.500-1 5.500-1 8.500 1 3-2 6-2 8.500-1V5C18 4 15 4 12 6zM12 6v14"/>',
  reiniciar: '<path d="M5 5v5h5M5.500 10A7.500 7.500 0 1 1 4.500 14"/>',
  av: '<path d="M12 20V5M6 11l6-6 6 6" stroke-width="2.600"/>',
  dir: '<path d="M6 20v-6a5 5 0 0 1 5-5h8M14 4l5 5-5 5" stroke-width="2.600"/>',
  esq: '<path d="M18 20v-6a5 5 0 0 0-5-5H5M10 4 5 9l5 5" stroke-width="2.600"/>',
  pegar: '<path fill="currentColor" stroke="none" d="M13.500 2 5 13.500h5.500L9.500 22 19 9.500h-6z"/>',
  rep: '<path d="M17 3l3 3-3 3M4 11V9a3 3 0 0 1 3-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 0 1-3 3H4"/>',
  se: '<path d="M12 21v-6M12 15 5 8V3M12 15l7-7V3M2.500 5.500 5 3l2.500 2.500M16.500 5.500 19 3l2.500 2.500"/>',
  func: '<rect x="3.500" y="5" width="17" height="14" rx="3"/><path d="M8 12h8M13 9l3 3-3 3"/>',
  tempo: '<path d="M6 3h12M6 21h12M7 3c0 5 10 6 10 9s-10 4-10 9M17 3c0 5-10 6-10 9s10 4 10 9"/>',
  ajuda: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.600 2.600 0 1 1 3.600 2.400c-.8.4-1.100.9-1.100 1.800M12 17v.01"/>',
  mais: '<path d="M12 5v14M5 12h14" stroke-width="2.600"/>', menos: '<path d="M5 12h14" stroke-width="2.600"/>',
  sobe: '<path d="m6 15 6-6 6 6"/>', desce: '<path d="m6 9 6 6 6-6"/>',
  pega: '<path d="M9 6v.01M15 6v.01M9 12v.01M15 12v.01M9 18v.01M15 18v.01" stroke-width="3"/>',
  fragmento: '<path fill="currentColor" fill-opacity=".25" d="m12 2 7 6-3 12-8 2-4-11z"/><path d="m12 2-2 9 6 9M10 11l-6 0M10 11l9-3"/>',
};
const icone = (n, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[n] || ""}</svg>`;

/* ---------- Personagens ---------- */
const CORES_BIT = {
  ciano: ["#5ff0ff", "#1aa5d8", "#0b5f96"], violeta: ["#b79bff", "#7a4dff", "#4520b8"],
  rosa: ["#ff9fd6", "#e64aa6", "#931e6a"], prata: ["#eef1ff", "#a3abd6", "#5d6596"], noite: ["#5566c9", "#2b3384", "#141a4d"],
};
function svgBit(cor = "ciano") {
  const [a, b, c] = CORES_BIT[cor] || CORES_BIT.ciano;
  return `<svg viewBox="0 0 120 140" class="arte bit" aria-hidden="true">
    <ellipse cx="60" cy="133" rx="30" ry="5" fill="#000" opacity=".4"/>
    <g class="flutua"><path d="M60 24V9" stroke="${b}" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="8" r="5.500" fill="#fff" class="pisca"/>
    <path d="M14 66c-9 4-10 20-4 26M106 66c9 4 10 20 4 26" stroke="${c}" stroke-width="8" stroke-linecap="round" fill="none"/>
    <path d="M42 104h36l-6 18a12 12 0 0 1-24 0z" fill="${c}"/><circle cx="60" cy="122" r="6" fill="#0b0722"/><circle cx="60" cy="122" r="2.500" fill="${a}"/>
    <path d="M24 30h72a10 10 0 0 1 10 9l5 58a11 11 0 0 1-11 12H20A11 11 0 0 1 9 97l5-58a10 10 0 0 1 10-9z" fill="${c}"/>
    <path d="M28 24h64a11 11 0 0 1 11 10l3 46a11 11 0 0 1-11 12H25a11 11 0 0 1-11-12l3-46a11 11 0 0 1 11-10z" fill="${b}"/>
    <path d="M30 27h60a9 9 0 0 1 9 8l.6 8H20.400l.6-8a9 9 0 0 1 9-8z" fill="${a}" opacity=".75"/>
    <rect x="25" y="36" width="70" height="46" rx="11" fill="#0b0722"/>
    <g class="olhos" fill="${a}"><rect x="39" y="48" width="10" height="17" rx="5"/><rect x="71" y="48" width="10" height="17" rx="5"/></g>
    <path class="boca" d="M53 70q7 5 14 0" stroke="${a}" stroke-width="3" fill="none" stroke-linecap="round"/></g></svg>`;
}
const svgBitTopo = (cor = "ciano") => {
  const [a, b, c] = CORES_BIT[cor] || CORES_BIT.ciano;
  return `<svg viewBox="0 0 60 60" aria-hidden="true"><rect x="9" y="11" width="42" height="42" rx="11" fill="${c}"/><rect x="11" y="8" width="38" height="38" rx="10" fill="${b}"/><path d="M30 13l10 12H20z" fill="#0b0722"/><path d="M30 16.500 36 23.500H24z" fill="${a}"/><rect x="19" y="31" width="22" height="8" rx="4" fill="${a}" opacity=".7"/></svg>`;
};

const ARTE = {
  iris: () => `<svg viewBox="0 0 160 180" class="arte" aria-hidden="true">
    <path d="M18 180c2-34 22-50 46-54h32c24 4 44 20 46 54z" fill="#2a1f74"/><path d="M62 126h36l-8 34H70z" fill="#4e3bc4"/><path d="M80 180l-13-50h26z" fill="#171043"/>
    <path d="M30 96C22 40 50 12 82 12s58 26 50 88c-2 20-12 32-20 38l4-40-70-2 2 40c-10-8-16-22-18-40z" fill="#6f4bff"/>
    <path d="M64 108h32v22q-16 12-32 0z" fill="#c98f7e"/><path d="M46 66c0-26 14-38 34-38s34 12 34 38c0 30-14 52-34 52S46 96 46 66z" fill="#e8b29c"/>
    <path d="M42 70c0-34 18-48 40-48 24 0 36 16 36 46-10-4-18-12-22-22-10 14-34 22-54 24z" fill="#8a68ff"/>
    <path d="M44 66h72l-4 18a8 8 0 0 1-8 6H88l-8-7-8 7H56a8 8 0 0 1-8-6z" fill="#0b0722"/><path d="M50 70h60l-2 8H52z" fill="#3df0ff" class="pisca"/>
    <path d="M70 103q10 7 20 0" stroke="#8c4a4a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="80" cy="150" r="6" fill="#3df0ff"/></svg>`,
  vega: () => `<svg viewBox="0 0 160 180" class="arte" aria-hidden="true">
    <path d="M16 180c4-36 24-50 48-54h32c24 4 44 18 48 54z" fill="#7a1f78"/><path d="M62 124l18 22 18-22 12 8-16 48H66l-16-48z" fill="#b8339a"/>
    <path d="M64 106h32v24l-16 14-16-14z" fill="#6e4233"/><path d="M47 64c0-26 14-38 33-38s33 12 33 38c0 30-14 50-33 50S47 94 47 64z" fill="#8d5844"/>
    <path d="M40 74C32 30 58 8 88 12c24 2 36 22 32 58l-8-22c-14 2-30-2-40-10-8 12-16 18-20 22l-2 18z" fill="#130c33"/><path d="M88 12c24 2 36 22 32 58l-8-22c-8 1-16 0-24-3z" fill="#3df0ff"/>
    <path d="M56 62l14-3M90 59l14 3" stroke="#130c33" stroke-width="4" stroke-linecap="round"/><ellipse cx="65" cy="72" rx="5" ry="6" fill="#fff"/><ellipse cx="95" cy="72" rx="5" ry="6" fill="#fff"/><circle cx="66" cy="73" r="3" fill="#130c33"/><circle cx="94" cy="73" r="3" fill="#130c33"/>
    <path d="M71 97q12 5 19-4" stroke="#3c1c18" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="114" cy="84" r="4" fill="#ff5fc0"/></svg>`,
  guardiao: () => `<svg viewBox="0 0 220 200" class="arte" aria-hidden="true"><ellipse cx="110" cy="193" rx="86" ry="6" fill="#000" opacity=".45"/>
    <g class="respira"><path d="M30 190V70l26-40h108l26 40v120z" fill="#1c2a86"/><path d="M30 70l26-40h108l26 40-18 10H48z" fill="#3d7bff"/>
    <path d="M48 190V84h62v106z" fill="#111a5c"/><path d="M110 190V84h62v106z" fill="#0d144b"/>
    <path d="M110 84v106" stroke="#3df0ff" stroke-width="4" class="pisca"/>
    <path d="M14 96h22v62H20a10 10 0 0 1-10-10v-44zM206 96h-22v62h16a10 10 0 0 0 10-10v-44z" fill="#2f55d6"/>
    <path d="M56 104h44l-6 30H62z" fill="#06040f"/><path d="M120 104h44l-6 30h-32z" fill="#06040f"/>
    <path d="M66 112h26l-3 14H69z" fill="#3df0ff" class="olho"/><path d="M128 112h26l-3 14h-20z" fill="#a06bff" class="olho"/>
    <path d="M62 160h96" stroke="#5f8dff" stroke-width="5" stroke-dasharray="12 9"/><path d="M86 30l24-22 24 22z" fill="#7aa2ff"/><circle cx="110" cy="54" r="11" fill="#06040f"/><circle cx="110" cy="54" r="5" fill="#fff" class="pisca"/></g></svg>`,
  serpente: () => `<svg viewBox="0 0 220 200" class="arte" aria-hidden="true"><ellipse cx="110" cy="193" rx="74" ry="6" fill="#000" opacity=".45"/>
    <g class="gira"><circle cx="110" cy="104" r="66" fill="none" stroke="#3b168a" stroke-width="36"/><circle cx="110" cy="104" r="66" fill="none" stroke="#8a3dff" stroke-width="26"/>
    <circle cx="110" cy="104" r="66" fill="none" stroke="#d09bff" stroke-width="8" stroke-dasharray="14 12"/></g>
    <g class="respira"><path d="M104 14c34-10 62 6 66 30 2 18-12 30-30 30-14 0-22-8-40-8-10 0-16-8-14-20s8-28 18-32z" fill="#a95cff"/><path d="M100 66c18 0 26 8 40 8 12 0 22-5 27-14-18 4-34-4-58-6-8 0-14-2-18-4 0 8 2 16 9 16z" fill="#5d1fc0"/>
    <path d="M118 34l20-6 6 14-20 4z" fill="#06040f"/><path d="M126 36l10-3 3 7-10 2z" fill="#3df0ff" class="olho"/><path d="M94 58l-12 10 4-14z" fill="#fff"/><path d="M108 60l-4 14-6-14z" fill="#fff"/><path d="M150 16l14-12 2 18zM132 10l8-10 8 12z" fill="#d09bff"/></g></svg>`,
  mestre: () => `<svg viewBox="0 0 220 200" class="arte" aria-hidden="true"><ellipse cx="110" cy="193" rx="62" ry="6" fill="#000" opacity=".45"/>
    <g class="gira" style="--d:26s"><circle cx="110" cy="84" r="80" fill="none" stroke="#3df0ff" stroke-width="2" stroke-dasharray="40 14 6 14" opacity=".7"/></g>
    <g class="flutua"><path d="M110 30c34 0 46 26 48 56l22 100c-18-8-28 4-40-2-10-6-20 6-30 6s-20-12-30-6c-12 6-22-6-40 2L62 86c2-30 14-56 48-56z" fill="#1b1260"/>
    <path d="M110 30c34 0 46 26 48 56l8 38c-18 14-94 14-112 0l8-38c2-30 14-56 48-56z" fill="#3c2bb8"/><path d="M110 46c22 0 32 18 32 38 0 18-12 34-32 34S78 102 78 84c0-20 10-38 32-38z" fill="#06040f"/>
    <path d="M92 78l14 5-14 5zM128 78l-14 5 14 5z" fill="#3df0ff" class="olho"/><path d="M102 100h16" stroke="#3df0ff" stroke-width="3" stroke-linecap="round"/>
    <g fill="#8f7bff"><path d="M70 22h20l3 18H68zM98 12h24l3 20H95zM130 22h20l2 18h-25z"/></g><g fill="#fff" font-family="monospace" font-size="11" font-weight="700" text-anchor="middle"><text x="80" y="35">if</text><text x="110" y="27">for</text><text x="140" y="35">[ ]</text></g>
    <path d="M60 134l100 0M66 150h88M74 166h72" stroke="#6b5cff" stroke-width="4" stroke-dasharray="18 8 6 8"/></g></svg>`,
};
function svgInimigo(forma, cor) {
  if (ARTE[forma]) return ARTE[forma]();
  const olhos = (x1, x2, y, r = 8) => `<g class="olhos"><ellipse cx="${x1}" cy="${y}" rx="${r}" ry="${r * 1.2}" fill="#fff"/><ellipse cx="${x2}" cy="${y}" rx="${r}" ry="${r * 1.2}" fill="#fff"/><circle cx="${x1 - 2}" cy="${y + 2}" r="${r * .5}" fill="#0b0722"/><circle cx="${x2 - 2}" cy="${y + 2}" r="${r * .5}" fill="#0b0722"/><path d="M${x1 - r - 3} ${y - r - 5}l${r * 2} 5M${x2 + r + 3} ${y - r - 5}l${-r * 2} 5" stroke="#0b0722" stroke-width="4" stroke-linecap="round"/></g>`;
  const F = {
    gosma: `<path d="M22 126C14 84 34 36 72 34c40-2 58 48 50 92-8 6-14-6-22 0s-16 4-24 0-16 6-26 0-18 8-28 0z" fill="${cor}"/><path d="M34 84c2-22 14-38 32-42" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".5"/>${olhos(58, 88, 76)}<path d="M60 104q13-9 26 0" stroke="#0b0722" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="#0b0722" opacity=".35"><rect x="40" y="112" width="16" height="5"/><rect x="92" y="60" width="18" height="5"/></g>`,
    novelo: `<circle cx="72" cy="80" r="50" fill="${cor}"/><g fill="none" stroke="#0b0722" stroke-width="4" opacity=".45"><path d="M28 60c30-20 64-14 90 12M24 84c34-22 70-16 94 10M40 40c10 34 8 60 2 78M72 30c14 30 16 66 6 100M100 40c8 26 8 54-4 80"/></g><path d="M120 92c18 4 14 26-2 24s-16 18 2 20" stroke="${cor}" stroke-width="7" fill="none" stroke-linecap="round"/>${olhos(58, 88, 74, 10)}<path d="M62 106h22" stroke="#0b0722" stroke-width="6" stroke-linecap="round"/>`,
    cubos: `<g><path d="M30 84h38v42H30z" fill="${cor}"/><path d="M76 78h42v48H76z" fill="${cor}" opacity=".75"/><path d="M44 34h56v54H44z" fill="${cor}"/><path d="M44 34h56v12H44z" fill="#fff" opacity=".35"/><path d="M76 92h42v8H76zM30 92h38v6H30z" fill="#0b0722" opacity=".3"/><path d="M104 22h16v16h-16zM22 54h14v14H22z" fill="${cor}" opacity=".6"/></g>${olhos(61, 84, 62)}<path d="M62 80h22" stroke="#0b0722" stroke-width="5" stroke-dasharray="5 4"/>`,
    fantasma: `<path d="M26 128V76c0-30 20-48 46-48s46 18 46 48v52l-15-12-15 12-16-12-16 12-15-12z" fill="${cor}" opacity=".88"/><path d="M38 74c0-20 12-34 28-36" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".6"/>${olhos(58, 88, 72, 9)}<ellipse cx="73" cy="98" rx="8" ry="10" fill="#0b0722"/>`,
    prisma: `<path d="M72 18l50 78-50 36-50-36z" fill="${cor}"/><path d="M72 18l50 78-50 4z" fill="#fff" opacity=".22"/><path d="M72 100l50-4-50 36-50-36z" fill="#0b0722" opacity=".25"/>${olhos(58, 86, 74)}<path d="M62 94l10 6 10-6" stroke="#0b0722" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    enxame: [[44, 50, 1], [96, 44, .8], [72, 86, 1.25], [34, 100, .75], [112, 98, .85]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22-8l10 6M-24 4h12M-20 16l10-6M22-8l-10 6M24 4H12M20 16 10 10" stroke="${cor}" stroke-width="4" stroke-linecap="round"/><ellipse rx="14" ry="17" cy="3" fill="${cor}"/><path d="M0-12v31" stroke="#0b0722" stroke-width="3"/><circle cx="-5" cy="-8" r="3.500" fill="#fff"/><circle cx="5" cy="-8" r="3.500" fill="#fff"/></g>`).join(""),
  };
  return `<svg viewBox="0 0 144 144" class="arte" aria-hidden="true"><ellipse cx="72" cy="137" rx="44" ry="5" fill="#000" opacity=".4"/><g class="respira">${F[forma] || F.gosma}</g></svg>`;
}
const retrato = (id) => id === "bit" ? svgBit(typeof Save !== "undefined" ? Save.d.skin : "ciano") : ARTE[id]();

/* ---------- Cenários ---------- */
const Cenario = (() => {
  let cv, c, base, bc, W = 0, H = 0, dpr = 1, cena = 0, pts = [], calmo = false, t0 = 0, mx = 0;
  // Gerador pseudoaleatório fixo: o cenário é sempre o mesmo em cada mundo.
  const semente = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;

  function ceu(cores) { const g = bc.createLinearGradient(0, 0, 0, H); cores.forEach(([p, k]) => g.addColorStop(p, k)); bc.fillStyle = g; bc.fillRect(0, 0, W, H); }
  function brilho(x, y, r, cor, a) { const g = bc.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, cor + a); g.addColorStop(1, cor + "00"); bc.fillStyle = g; bc.fillRect(x - r, y - r, r * 2, r * 2); }
  function estrelas(n, r, ate = 1) { for (let i = 0; i < n; i++) { bc.globalAlpha = .25 + r() * .7; bc.fillStyle = r() > .85 ? "#3df0ff" : "#dcd6ff"; const s = r() * 1.6 + .4; bc.fillRect(r() * W, r() * H * ate, s, s); } bc.globalAlpha = 1; }
  function tecla(x, y, w, h, topo, lado, frente) { // torre em forma de tecla
    const q = w * .12; bc.fillStyle = frente; bc.beginPath(); bc.moveTo(x, y + q); bc.lineTo(x + w, y + q); bc.lineTo(x + w + q, y + h); bc.lineTo(x - q, y + h); bc.fill();
    bc.fillStyle = lado; bc.beginPath(); bc.roundRect(x, y, w, w * .5, w * .1); bc.fill();
    bc.fillStyle = topo; bc.beginPath(); bc.roundRect(x + w * .07, y + w * .03, w * .86, w * .36, w * .08); bc.fill();
  }

  const CENAS = [
    function inicio(r) {
      ceu([[0, "#05030f"], [.55, "#120b3d"], [.8, "#24147a"], [1, "#0a0622"]]); estrelas(W * H / 5200, r, .7);
      // aurora
      bc.globalCompositeOperation = "lighter";
      [["#3df0ff", .30, .16], ["#6d3bff", .40, .24], ["#2f6bff", .22, .18]].forEach(([cor, y0, a], k) => {
        for (let x = 0; x < W; x += 3) {
          const y = H * (y0 + .07 * Math.sin(x / W * 5 + k * 2) + .03 * Math.sin(x / W * 17 + k)), h = H * (.2 + .1 * Math.sin(x / W * 9 + k * 3)), g = bc.createLinearGradient(0, y - h, 0, y);
          const f = a * (.55 + .45 * Math.sin(x / W * 23 + k * 5)); g.addColorStop(0, cor + "00"); g.addColorStop(1, cor + Math.round(Math.max(.02, f) * 255).toString(16).padStart(2, "0"));
          bc.fillStyle = g; bc.fillRect(x, y - h, 3, h);
        }
      });
      bc.globalCompositeOperation = "source-over";
      for (let k = 0; k < 3; k++) { const w = Math.max(44, W * .05) * (1 + k * .35); for (let x = -w; x < W + w; x += w * 1.22) { const centro = Math.abs(x + w / 2 - W / 2) / (W / 2), h = H * (.08 + r() * .11 + centro * .12) * (1 - k * .18); tecla(x + r() * 8, H - h - (2 - k) * H * .05, w, h + H * .2, ["#3a2a9e", "#2c2088", "#1d1562"][k], ["#251a75", "#1b1362", "#130d47"][k], ["#150e4a", "#0f0a39", "#090627"][k]); } }
      brilho(W / 2, H, W * .5, "#3df0ff", "22");
    },
    function laboratorio(r) {
      ceu([[0, "#0a0726"], [.7, "#1a1260"], [1, "#0b0728"]]);
      for (let i = 0; i < 9; i++) { bc.fillStyle = i % 2 ? "#150f4c" : "#110c40"; bc.fillRect(i * W / 8 - 8, 0, W / 8 - 10, H * .74); }
      for (let i = 0; i < 5; i++) { bc.strokeStyle = ["#2a2186", "#35279c", "#221a70"][i % 3]; bc.lineWidth = 10 + r() * 14; const y = 20 + i * H * .045; bc.beginPath(); bc.moveTo(0, y); bc.lineTo(W * (.2 + r() * .5), y); bc.lineTo(W * (.3 + r() * .4) + 80, y + 40); bc.lineTo(W, y + 40); bc.stroke(); }
      const n = Math.max(4, Math.round(W / 190));
      for (let i = 0; i < n; i++) {
        const w = Math.min(96, W / n * .52), x = (i + .5) * W / n - w / 2, h = H * (.34 + r() * .16), y = H * .74 - h, cor = ["#3df0ff", "#6d3bff", "#2f6bff"][i % 3], nivel = h * (.25 + r() * .5);
        brilho(x + w / 2, y + h * .7, w * 2, cor, "40"); bc.fillStyle = "#241a78"; bc.fillRect(x - 8, y - 14, w + 16, 16); bc.fillRect(x - 12, y + h, w + 24, 22);
        bc.fillStyle = "#0b0830"; bc.globalAlpha = .75; bc.fillRect(x, y, w, h); bc.globalAlpha = .55; bc.fillStyle = cor; bc.fillRect(x, y + h - nivel, w, nivel); bc.globalAlpha = .9; bc.fillRect(x, y + h - nivel, w, 3);
        bc.globalAlpha = .22; bc.fillStyle = "#fff"; bc.fillRect(x + w * .12, y, w * .1, h); bc.globalAlpha = 1;
      }
      const g = bc.createLinearGradient(0, H * .76, 0, H); g.addColorStop(0, "#1c1462"); g.addColorStop(1, "#07041a"); bc.fillStyle = g; bc.fillRect(0, H * .76, W, H * .24);
    },
    function cidade(r) {
      ceu([[0, "#070521"], [.6, "#182a86"], [.85, "#3a2fb0"], [1, "#0a0728"]]); estrelas(W * H / 9000, r, .5);
      brilho(W * .76, H * .22, H * .42, "#8fb4ff", "44"); bc.fillStyle = "#cfdcff"; bc.beginPath(); bc.arc(W * .76, H * .22, H * .075, 0, 7); bc.fill();
      for (let k = 0; k < 3; k++) for (let x = -20; x < W;) {
        const w = (34 + r() * 60) * (1 + k * .4), h = H * (.2 + r() * .32) * (1 - k * .14), y = H * (.78 + k * .07) - h; bc.fillStyle = ["#1b1f74", "#12124f", "#0a0930"][k]; bc.fillRect(x, y, w, H - y);
        if (r() > .6) bc.fillRect(x + w / 2 - 2, y - 26, 4, 26);
        for (let yy = y + 10; yy < H * .9; yy += 13) for (let xx = x + 7; xx < x + w - 8; xx += 12) if (r() > .6) { bc.globalAlpha = .25 + r() * .6; bc.fillStyle = r() > .75 ? "#3df0ff" : r() > .5 ? "#a98bff" : "#6f9bff"; bc.fillRect(xx, yy, 5, 6); }
        bc.globalAlpha = 1; x += w + 5;
      }
    },
    function orbita(r) {
      ceu([[0, "#05030f"], [1, "#1a0b45"]]); estrelas(W * H / 3200, r); brilho(W * .2, H * .25, W * .35, "#6d3bff", "30");
      const R = Math.max(H * .42, W * .22), x = W * .7, y = H * .62; brilho(x, y, R * 1.7, "#7a4dff", "55");
      const anel = (a, b, i, f) => { for (let k = 0; k < 7; k++) { bc.strokeStyle = ["#3df0ff", "#a06bff", "#5d7bff"][k % 3]; bc.globalAlpha = .18 + .1 * (k % 4); bc.lineWidth = 3 + k % 3 * 4; bc.beginPath(); bc.ellipse(x, y, R * (1.3 + k * .09), R * (.26 + k * .022), -.28, i, f); bc.stroke(); } bc.globalAlpha = 1; };
      anel(0, 0, Math.PI, Math.PI * 2); const g = bc.createLinearGradient(x - R, y - R, x + R, y + R); g.addColorStop(0, "#8a5cff"); g.addColorStop(.5, "#3a1c9c"); g.addColorStop(1, "#0c0630"); bc.fillStyle = g; bc.beginPath(); bc.arc(x, y, R, 0, 7); bc.fill();
      bc.save(); bc.clip(); for (let i = 0; i < 9; i++) { bc.globalAlpha = .12; bc.fillStyle = i % 2 ? "#fff" : "#0b0722"; bc.beginPath(); bc.ellipse(x, y - R + i * R * .25, R * 1.1, R * .05 + r() * R * .06, -.28, 0, 7); bc.fill(); } bc.restore(); bc.globalAlpha = 1; anel(0, 0, 0, Math.PI);
      const s = Math.min(W, H) * .13, sx = W * .44, sy = H * .3; bc.lineWidth = s * .16; bc.strokeStyle = "#3a2c9e"; bc.beginPath(); bc.arc(sx, sy, s, 0, 7); bc.stroke(); bc.lineWidth = s * .05; bc.strokeStyle = "#3df0ff"; bc.setLineDash([s * .12, s * .1]); bc.beginPath(); bc.arc(sx, sy, s, 0, 7); bc.stroke(); bc.setLineDash([]); bc.fillStyle = "#3a2c9e"; bc.fillRect(sx - s, sy - s * .05, s * 2, s * .1); bc.fillRect(sx - s * .05, sy - s, s * .1, s * 2); bc.fillStyle = "#6b5cff"; bc.beginPath(); bc.arc(sx, sy, s * .28, 0, 7); bc.fill();
    },
    function nucleo(r) {
      ceu([[0, "#04020c"], [.5, "#0c0a3a"], [1, "#04020c"]]); const cx = W / 2, cy = H * .44; brilho(cx, cy, Math.max(W, H) * .55, "#2f6bff", "55"); brilho(cx, cy, H * .28, "#3df0ff", "66");
      for (let k = 9; k >= 1; k--) { const f = k / 9, w = W * .07 * (1.3 - f) * 2.2 + 8; for (const lado of [-1, 1]) { const x = cx + lado * W * .52 * Math.pow(1.12 - f, 1) + lado * 30, h = H * (1.25 - f) * 1.05; bc.fillStyle = `rgb(${14 + f * 24},${12 + f * 30},${46 + f * 92})`; bc.fillRect(x - (lado < 0 ? w : 0), cy - h * .62, w, h * 1.25);
        for (let i = 0; i < 14; i++) { bc.globalAlpha = .25 + r() * .6; bc.fillStyle = ["#3df0ff", "#6d3bff", "#5d9bff"][Math.floor(r() * 3)]; bc.fillRect(x - (lado < 0 ? w : 0) + w * .15, cy - h * .58 + i * h * .085, w * (.15 + r() * .5), Math.max(1.5, h * .008)); } bc.globalAlpha = 1; } }
      bc.strokeStyle = "#3d5bff"; for (let i = -14; i <= 14; i++) { bc.globalAlpha = .3; bc.beginPath(); bc.moveTo(cx + i * 10, H * .62); bc.lineTo(cx + i * W * .11, H); bc.stroke(); } for (let i = 0; i < 9; i++) { const y = H * .62 + H * .38 * (i / 9) ** 1.8; bc.beginPath(); bc.moveTo(0, y); bc.lineTo(W, y); bc.stroke(); } bc.globalAlpha = 1;
      bc.fillStyle = "#e9fdff"; bc.beginPath(); bc.moveTo(cx, cy - H * .1); bc.lineTo(cx + H * .045, cy); bc.lineTo(cx, cy + H * .1); bc.lineTo(cx - H * .045, cy); bc.fill();
    },
  ];

  function pintar() {
    if (!W || !H) return;
    const r = semente(977 + cena * 131); bc.setTransform(dpr, 0, 0, dpr, 0, 0); bc.clearRect(0, 0, W, H); CENAS[cena](r); quadro(performance.now(), true);
  }
  function novasParticulas() {
    const n = calmo ? 0 : Math.min(46, Math.round(W / 28));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, v: .12 + Math.random() * .4, s: 1 + Math.random() * 2.4, f: Math.random() * 7, g: Math.random() > .86 ? "{}[]01=+;".charAt(Math.floor(Math.random() * 9)) : "" }));
  }
  function tamanho() {
    W = innerWidth; H = innerHeight; dpr = Math.min(devicePixelRatio || 1, 1.5);
    for (const k of [cv, base]) { k.width = W * dpr; k.height = H * dpr; }
    novasParticulas(); pintar();
  }
  function quadro(t, forcar) {
    c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(base, 0, 0); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.font = "700 13px 'Red Hat Mono', monospace";
    for (const p of pts) {
      if (!forcar) { if (cena === 3) { p.x -= p.v * 1.1; if (p.x < -10) { p.x = W + 10; p.y = Math.random() * H; } } else { p.y -= p.v; if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; } } }
      c.globalAlpha = .28 + .35 * Math.sin(t / 900 + p.f) ** 2; c.fillStyle = p.f > 4 ? "#3df0ff" : "#a98bff";
      if (p.g) c.fillText(p.g, p.x, p.y); else c.fillRect(p.x, p.y, p.s, p.s);
    }
    c.globalAlpha = 1;
  }
  function laco(t) { if (!calmo && !document.hidden && t - t0 > 30) { t0 = t; quadro(t); } requestAnimationFrame(laco); }

  function iniciar(canvas) {
    cv = canvas; c = cv.getContext("2d"); base = document.createElement("canvas"); bc = base.getContext("2d");
    tamanho(); let esp; addEventListener("resize", () => { clearTimeout(esp); esp = setTimeout(tamanho, 120); }); requestAnimationFrame(laco);
  }
  return { iniciar, trocar(n) { if (n !== cena) { cena = n; pintar(); } }, modoCalmo(v) { calmo = v; if (cv) { novasParticulas(); quadro(performance.now(), true); } } };
})();

/* ---------- Efeitos: explosões e chuva de código ---------- */
const Efeitos = (() => {
  let cv, c, ps = [], vivo = false, calmo = false;
  const CORES = ["#3df0ff", "#6d3bff", "#a98bff", "#2f6bff", "#ffffff"];
  function iniciar(canvas) { cv = canvas; c = cv.getContext("2d"); const f = () => { cv.width = innerWidth; cv.height = innerHeight; }; f(); addEventListener("resize", f); }
  function rodar() {
    c.clearRect(0, 0, cv.width, cv.height);
    ps = ps.filter((p) => p.vida > 0);
    for (const p of ps) { p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= .985; p.vida -= p.q; p.a += p.va; c.globalAlpha = Math.min(1, p.vida * 1.6); c.fillStyle = p.cor; c.save(); c.translate(p.x, p.y); c.rotate(p.a); if (p.t) { c.font = `700 ${p.s * 4}px 'Red Hat Mono', monospace`; c.fillText(p.t, 0, 0); } else c.fillRect(-p.s, -p.s, p.s * 2, p.s * 2); c.restore(); }
    c.globalAlpha = 1;
    if (ps.length) requestAnimationFrame(rodar); else { vivo = false; c.clearRect(0, 0, cv.width, cv.height); }
  }
  const acordar = () => { if (!vivo) { vivo = true; requestAnimationFrame(rodar); } };
  function explosao(x, y, n = 26, cor) {
    if (calmo) return;
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 2 + Math.random() * 6; ps.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: .12, vida: 1, q: .018 + Math.random() * .02, s: 1.5 + Math.random() * 3, a: 0, va: .1, cor: cor || CORES[i % 5] }); } acordar();
  }
  function chuva(n = 120) {
    if (calmo) return;
    const S = ["{", "}", "0", "1", "if", "for", "=", "[ ]", "( )", ";"];
    for (let i = 0; i < n; i++) ps.push({ x: Math.random() * innerWidth, y: -20 - Math.random() * innerHeight * .7, vx: Math.random() * 2 - 1, vy: 2 + Math.random() * 2.5, g: .015, vida: 2.2, q: .009, s: 3 + Math.random() * 2, a: Math.random() - .5, va: (Math.random() - .5) * .06, t: i % 2 ? S[i % S.length] : "", cor: CORES[i % 5] }); acordar();
  }
  const em = (elm, n, cor) => { if (!elm) return; const r = elm.getBoundingClientRect(); explosao(r.left + r.width / 2, r.top + r.height / 2, n, cor); };
  return { iniciar, explosao, chuva, em, modoCalmo(v) { calmo = v; } };
})();
