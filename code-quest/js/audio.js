/* ==========================================================================
   CODE QUEST — audio.js
   Música e efeitos gerados em tempo real pela Web Audio API.
   Nenhum arquivo de som é necessário.
   ========================================================================== */
"use strict";

const Som = (() => {
  let ctx = null, busMusica, busEfeitos, relogio = null, atual = null, passo = 0, proximo = 0;
  const vol = { musica: 0.5, efeitos: 0.7, mudo: false };

  const hz = (n) => 440 * 2 ** ((n - 69) / 12);

  /* Cada tema: notas do baixo por compasso, escala do arpejo, andamento e timbre. */
  const TEMAS = {
    menu:  { bpm: 76,  baixo: [45, 41, 48, 43], acorde: [[0, 7, 12, 16], [0, 7, 12, 16], [0, 7, 12, 16], [0, 7, 11, 14]], onda: "sine", padrao: [0, 2, 1, 3, 2, 1, 3, 2] },
    m1:    { bpm: 92,  baixo: [45, 45, 41, 43], acorde: [[0, 3, 7, 12], [0, 3, 7, 10], [0, 4, 7, 12], [0, 4, 7, 11]], onda: "triangle", padrao: [0, 1, 2, 3, 2, 1, 2, 3] },
    m2:    { bpm: 104, baixo: [38, 41, 36, 43], acorde: [[0, 3, 7, 14], [0, 4, 7, 11], [0, 4, 7, 14], [0, 4, 10, 12]], onda: "triangle", padrao: [0, 3, 1, 3, 2, 3, 1, 3] },
    m3:    { bpm: 98,  baixo: [40, 36, 43, 38], acorde: [[0, 3, 7, 10], [0, 4, 7, 11], [0, 4, 7, 14], [0, 4, 7, 12]], onda: "sine", padrao: [3, 2, 1, 0, 3, 2, 1, 0] },
    m4:    { bpm: 84,  baixo: [37, 33, 40, 35], acorde: [[0, 3, 7, 14], [0, 4, 7, 11], [0, 4, 7, 11], [0, 3, 7, 10]], onda: "triangle", padrao: [0, 2, 3, 1, 2, 3, 0, 3] },
    chefe: { bpm: 132, baixo: [33, 33, 34, 31], acorde: [[0, 3, 7, 12], [0, 3, 6, 12], [0, 4, 7, 11], [0, 4, 7, 10]], onda: "square", padrao: [0, 1, 3, 0, 2, 3, 1, 2], bateria: true },
  };

  function iniciar() {
    if (ctx) { if (ctx.state === "suspended") ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    const comp = ctx.createDynamicsCompressor(); comp.connect(ctx.destination);
    busMusica = ctx.createGain(); busEfeitos = ctx.createGain();
    busMusica.connect(comp); busEfeitos.connect(comp);
    aplicar();
    if (atual) { const t = atual; atual = null; musica(t); }
  }
  function aplicar() {
    if (!ctx) return;
    busMusica.gain.setTargetAtTime(vol.mudo ? 0 : vol.musica * 0.32, ctx.currentTime, 0.05);
    busEfeitos.gain.setTargetAtTime(vol.mudo ? 0 : vol.efeitos * 0.55, ctx.currentTime, 0.02);
  }
  function nota(f, t, dur, { onda = "sine", ganho = 0.3, bus = busEfeitos, fim = null, ataque = 0.006 } = {}) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = onda; o.frequency.setValueAtTime(f, t);
    if (fim) o.frequency.exponentialRampToValueAtTime(fim, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(ganho, t + ataque);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.02);
  }
  let bufRuido = null;
  function ruido(t, dur, ganho, freq, bus = busEfeitos) {
    if (!bufRuido) {
      bufRuido = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
      const d = bufRuido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = bufRuido; f.type = "bandpass"; f.frequency.value = freq;
    g.gain.setValueAtTime(ganho, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(bus); s.start(t); s.stop(t + dur);
  }

  function agendar() {
    const T = TEMAS[atual]; if (!T || !ctx) return;
    const colcheia = 60 / T.bpm / 2;
    while (proximo < ctx.currentTime + 0.25) {
      const compasso = Math.floor(passo / 16) % T.baixo.length, i = passo % 8, raiz = T.baixo[compasso];
      if (passo % 16 === 0) {
        nota(hz(raiz), proximo, colcheia * 15, { onda: "triangle", ganho: 0.5, bus: busMusica, ataque: 0.05 });
        T.acorde[compasso].forEach((a) => nota(hz(raiz + 12 + a), proximo, colcheia * 16, { onda: "sine", ganho: 0.1, bus: busMusica, ataque: 0.6 }));
      }
      if (T.bateria) {
        if (passo % 4 === 0) nota(120, proximo, 0.16, { fim: 40, ganho: 0.8, bus: busMusica });
        if (passo % 4 === 2) ruido(proximo, 0.08, 0.35, 6500, busMusica);
        nota(hz(raiz), proximo, colcheia * 0.8, { onda: "sawtooth", ganho: 0.13, bus: busMusica });
      }
      if (T.bateria || passo % 2 === 0 || i === 5) {
        const n = raiz + 24 + T.acorde[compasso][T.padrao[i]];
        nota(hz(n), proximo, colcheia * 1.8, { onda: T.onda, ganho: T.onda === "square" ? 0.05 : 0.16, bus: busMusica });
        nota(hz(n), proximo + colcheia * 1.5, colcheia * 1.2, { onda: "sine", ganho: 0.04, bus: busMusica });
      }
      passo++; proximo += colcheia;
    }
  }
  function musica(nome) {
    if (atual === nome) return;
    atual = nome; if (!ctx) return;
    clearInterval(relogio); passo = 0; proximo = ctx.currentTime + 0.08;
    if (nome) relogio = setInterval(agendar, 60);
  }

  const EFEITOS = {
    tecla: (t) => { nota(520, t, 0.05, { onda: "square", ganho: 0.09 }); ruido(t, 0.03, 0.25, 2600); },
    pegar: (t) => nota(380, t, 0.06, { fim: 560, onda: "triangle", ganho: 0.25 }),
    soltar: (t) => nota(560, t, 0.07, { fim: 330, onda: "triangle", ganho: 0.25 }),
    passo: (t) => nota(240, t, 0.06, { fim: 320, onda: "square", ganho: 0.08 }),
    energia: (t) => [72, 79, 84].forEach((n, i) => nota(hz(n), t + i * 0.05, 0.14, { onda: "triangle", ganho: 0.25 })),
    certo: (t) => [67, 71, 74, 79].forEach((n, i) => nota(hz(n), t + i * 0.07, 0.28, { onda: "triangle", ganho: 0.3 })),
    errado: (t) => { nota(210, t, 0.3, { fim: 90, onda: "sawtooth", ganho: 0.16 }); nota(160, t + 0.08, 0.35, { fim: 70, onda: "square", ganho: 0.08 }); },
    golpe: (t) => { ruido(t, 0.2, 0.7, 900); nota(300, t, 0.2, { fim: 60, onda: "square", ganho: 0.2 }); },
    raio: (t) => nota(300, t, 0.25, { fim: 1500, onda: "sawtooth", ganho: 0.1 }),
    estrela: (t) => [84, 91].forEach((n, i) => nota(hz(n), t + i * 0.06, 0.4, { ganho: 0.25 })),
    moeda: (t) => [83, 88].forEach((n, i) => nota(hz(n), t + i * 0.07, 0.18, { onda: "square", ganho: 0.08 })),
    vitoria: (t) => [60, 64, 67, 72, 76, 79, 84].forEach((n, i) => nota(hz(n), t + i * 0.09, 0.5, { onda: "triangle", ganho: 0.28 })),
    derrota: (t) => [62, 59, 55, 50].forEach((n, i) => nota(hz(n), t + i * 0.18, 0.45, { onda: "triangle", ganho: 0.28 })),
    tique: (t) => nota(900, t, 0.03, { onda: "square", ganho: 0.06 }),
    conquista: (t) => [72, 76, 79, 84, 88].forEach((n, i) => nota(hz(n), t + i * 0.06, 0.5, { ganho: 0.22 })),
  };
  function tocar(nome) { if (ctx && ctx.state === "running" && !vol.mudo && EFEITOS[nome]) EFEITOS[nome](ctx.currentTime + 0.005); }
  function notaTecla(i) { if (ctx && !vol.mudo) nota(hz([57, 60, 64, 67, 69, 72, 76, 79, 81][i % 9]), ctx.currentTime, 0.5, { onda: "triangle", ganho: 0.3 }); }

  document.addEventListener("visibilitychange", () => { if (!ctx) return; if (document.hidden) ctx.suspend(); else ctx.resume(); });

  return { iniciar, musica, tocar, notaTecla, vol, aplicar };
})();
