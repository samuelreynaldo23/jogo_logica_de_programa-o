/* ==========================================================================
   CODE QUEST — interpretador.js
   Um mini-interpretador de Python escrito em JavaScript puro.
   É ele que executa de verdade os códigos do jogo: exemplos passo a passo,
   validação dos desafios, robô Bit e Oficina.

   Uso:  Interp.executar(codigo, { entradas, hospede, maxPassos })
   Retorna { saida, passos, erro, vars }
   ========================================================================== */
"use strict";

const Interp = (() => {

  class ErroCodigo extends Error {
    constructor(msg, linha, tipo = "erro") { super(msg); this.linha = linha; this.tipo = tipo; }
  }
  /** Número com casas decimais (float). Inteiros usam o number comum do JS. */
  class Real { constructor(v) { this.v = v; } }
  class Sinal { constructor(tipo, valor) { this.tipo = tipo; this.valor = valor; } }

  const RESERVADAS = new Set(["if", "elif", "else", "while", "for", "in", "def", "return",
    "break", "continue", "pass", "and", "or", "not", "True", "False", "None"]);

  /* ---------- 1. Análise léxica: texto -> linhas de símbolos ---------- */
  function lerLinha(txt, n) {
    const re = /\s*(?:(#.*)|(\d+\.\d+|\d+)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|([A-Za-zÀ-ÿ_][\wÀ-ÿ]*)|(\*\*=?|\/\/=?|[=!<>]=|[+\-*\/%]=|[-+*\/%<>=()\[\],:.]))/y;
    const out = [];
    let p = 0;
    while (p < txt.length) {
      if (/^\s*$/.test(txt.slice(p))) break;
      re.lastIndex = p;
      const m = re.exec(txt);
      if (!m) {
        const c = txt.slice(p).trim()[0];
        throw new ErroCodigo(c === '"' || c === "'" ? "Faltou fechar as aspas do texto." : `Símbolo inesperado: ${c}`, n, "sintaxe");
      }
      p = re.lastIndex;
      if (m[1]) break;
      if (m[2]) out.push({ t: "num", v: m[2].includes(".") ? new Real(+m[2]) : +m[2] });
      else if (m[3]) out.push({ t: "str", v: m[3].slice(1, -1).replace(/\\n/g, "\n").replace(/\\(.)/g, "$1") });
      else if (m[4]) out.push({ t: RESERVADAS.has(m[4]) ? "res" : "id", v: m[4] });
      else out.push({ t: "op", v: m[5] });
    }
    return out;
  }

  /* ---------- 2. Análise sintática: linhas -> árvore de comandos ---------- */
  function analisar(codigo) {
    const linhas = [];
    let abertos = 0; // colchetes e parênteses abertos permitem continuar na linha seguinte
    codigo.replace(/\t/g, "    ").split("\n").forEach((txt, i) => {
      const s = lerLinha(txt, i + 1);
      if (!s.length) return;
      if (abertos > 0) linhas[linhas.length - 1].s.push(...s);
      else linhas.push({ n: i + 1, rec: txt.match(/^ */)[0].length, s });
      for (const x of s) if (x.t === "op") abertos += "([".includes(x.v) ? 1 : ")]".includes(x.v) ? -1 : 0;
    });
    let L = 0, s, i, ln;

    const ver = (v) => s[i] && s[i].t !== "str" && s[i].t !== "num" && s[i].v === v;
    const comer = (v) => ver(v) ? (i++, true) : false;
    const exigir = (v, msg) => { if (!comer(v)) throw new ErroCodigo(msg || `Faltou “${v}” nesta linha.`, ln, "sintaxe"); };

    function lista(fim) {
      const a = [];
      while (!ver(fim)) {
        if (i >= s.length) throw new ErroCodigo(`Faltou fechar com “${fim}”.`, ln, "sintaxe");
        a.push(expr());
        if (!comer(",")) break;
      }
      exigir(fim, `Faltou fechar com “${fim}”.`);
      return a;
    }
    function atomo() {
      const k = s[i++];
      if (!k) throw new ErroCodigo("A expressão está incompleta.", ln, "sintaxe");
      if (k.t === "num" || k.t === "str") return { k: "val", v: k.v };
      if (k.t === "res") {
        if (k.v === "True") return { k: "val", v: true };
        if (k.v === "False") return { k: "val", v: false };
        if (k.v === "None") return { k: "val", v: null };
      }
      if (k.t === "id") return { k: "var", nome: k.v };
      if (k.v === "(" && k.t === "op") { const e = expr(); exigir(")", "Faltou fechar o parêntese."); return e; }
      if (k.v === "[" && k.t === "op") return { k: "lista", itens: lista("]") };
      throw new ErroCodigo(`“${k.v}” não pode aparecer aqui.`, ln, "sintaxe");
    }
    function posfixo() {
      let e = atomo();
      for (;;) {
        if (comer("(")) e = { k: "cham", f: e, args: lista(")") };
        else if (comer("[")) { const ix = expr(); exigir("]", "Faltou fechar o colchete."); e = { k: "ind", alvo: e, ix }; }
        else if (comer(".")) { e = { k: "met", alvo: e, nome: s[i++].v }; exigir("("); e.args = lista(")"); }
        else return e;
      }
    }
    function potencia() { const a = posfixo(); return comer("**") ? { k: "bin", op: "**", a, b: unario() } : a; }
    function unario() { if (comer("-")) return { k: "neg", a: unario() }; if (comer("+")) return unario(); return potencia(); }
    const binaria = (prox, ops) => () => {
      let a = prox();
      for (;;) {
        const op = ops.find((o) => ver(o));
        if (!op) return a;
        i++;
        a = { k: "bin", op, a, b: prox() };
      }
    };
    const termo = binaria(unario, ["*", "//", "/", "%"]);
    const soma = binaria(termo, ["+", "-"]);
    function comparacao() {
      const a = soma(), partes = [];
      for (;;) {
        const op = ["==", "!=", "<=", ">=", "<", ">", "in"].find((o) => ver(o));
        if (!op) break;
        i++;
        partes.push([op, soma()]);
      }
      return partes.length ? { k: "comp", a, partes } : a;
    }
    function nao() { return comer("not") ? { k: "nao", a: nao() } : comparacao(); }
    function e() { let a = nao(); while (comer("and")) a = { k: "e", a, b: nao() }; return a; }
    function expr() { let a = e(); while (comer("or")) a = { k: "ou", a, b: e() }; return a; }

    function fimDaLinha() {
      if (i < s.length) {
        if (ver("=")) throw new ErroCodigo("Um “=” sozinho guarda um valor. Para comparar, use “==”.", ln, "sintaxe");
        throw new ErroCodigo(`Não entendi “${typeof s[i].v === "object" ? s[i].v.v : s[i].v}” neste ponto da linha.`, ln, "sintaxe");
      }
    }
    function cabecalho(nome) {
      if (!comer(":")) {
        if (ver("=")) throw new ErroCodigo("Um “=” sozinho guarda um valor. Para comparar, use “==”.", ln, "sintaxe");
        throw new ErroCodigo(`Faltou “:” no fim da linha do ${nome}.`, ln, "sintaxe");
      }
      fimDaLinha();
    }
    function corpo(recPai, nome) {
      const prox = linhas[L];
      if (!prox || prox.rec <= recPai) throw new ErroCodigo(`Depois do ${nome} é preciso um bloco recuado (com espaços à esquerda).`, ln, "sintaxe");
      return bloco(prox.rec);
    }
    function bloco(rec) {
      const out = [];
      while (L < linhas.length && linhas[L].rec >= rec) {
        const li = linhas[L];
        if (li.rec > rec) throw new ErroCodigo("Esta linha está recuada sem motivo.", li.n, "sintaxe");
        ({ s, n: ln } = li); i = 0; L++;
        out.push(comando(rec));
      }
      if (L < linhas.length && rec > 0 && linhas[L].rec < rec && linhas[L].rec > 0 && !recuos.has(linhas[L].rec))
        throw new ErroCodigo("O recuo desta linha não combina com nenhum bloco.", linhas[L].n, "sintaxe");
      return out;
    }
    const recuos = new Set(linhas.map((l) => l.rec));

    function seguinte(rec, palavra) {
      const li = linhas[L];
      if (li && li.rec === rec && li.s[0].t === "res" && li.s[0].v === palavra) { ({ s, n: ln } = li); i = 1; L++; return true; }
      return false;
    }
    function comando(rec) {
      const n = ln, c = s[0];
      if (c.t === "res") {
        if (c.v === "if") {
          const ramos = []; let senao = null;
          i = 1; let cond = expr(); cabecalho("if");
          ramos.push({ n, cond, corpo: corpo(rec, "if") });
          while (seguinte(rec, "elif")) { const m = ln; cond = expr(); cabecalho("elif"); ramos.push({ n: m, cond, corpo: corpo(rec, "elif") }); }
          if (seguinte(rec, "else")) { const m = ln; cabecalho("else"); senao = { n: m, corpo: corpo(rec, "else") }; }
          return { k: "if", n, ramos, senao };
        }
        if (c.v === "while") { i = 1; const cond = expr(); cabecalho("while"); return { k: "while", n, cond, corpo: corpo(rec, "while") }; }
        if (c.v === "for") {
          i = 1; const v = s[i++];
          if (!v || v.t !== "id") throw new ErroCodigo("Depois do for vem o nome de uma variável.", n, "sintaxe");
          exigir("in"); const it = expr(); cabecalho("for");
          return { k: "for", n, v: v.v, it, corpo: corpo(rec, "for") };
        }
        if (c.v === "def") {
          i = 1; const nome = s[i++]; 
          if (!nome || nome.t !== "id") throw new ErroCodigo("Depois do def vem o nome da função.", n, "sintaxe");
          exigir("("); const ps = [];
          while (!ver(")")) { if (!s[i] || s[i].t !== "id") throw new ErroCodigo("Parâmetros são nomes separados por vírgula.", n, "sintaxe"); ps.push(s[i++].v); if (!comer(",")) break; }
          exigir(")"); cabecalho("def");
          return { k: "def", n, nome: nome.v, ps, corpo: corpo(rec, "def") };
        }
        if (c.v === "return") { i = 1; const e = i < s.length ? expr() : null; fimDaLinha(); return { k: "ret", n, e }; }
        if (c.v === "break" || c.v === "continue" || c.v === "pass") { i = 1; fimDaLinha(); return { k: c.v, n }; }
        if (c.v === "else" || c.v === "elif") throw new ErroCodigo(`Este ${c.v} não tem um if correspondente no mesmo recuo.`, n, "sintaxe");
      }
      const alvo = expr();
      const op = s[i] && s[i].t === "op" && /^(=|\+=|-=|\*=|\/=|\/\/=|%=|\*\*=)$/.test(s[i].v) ? s[i].v : null;
      if (op) {
        if (alvo.k !== "var" && alvo.k !== "ind") throw new ErroCodigo("Só dá para guardar valor em uma variável. O nome dela fica à esquerda do “=”.", n, "sintaxe");
        i++; const e = expr(); fimDaLinha();
        return { k: "atr", n, alvo, op: op.slice(0, -1), e };
      }
      fimDaLinha();
      return { k: "exp", n, e: alvo };
    }
    if (linhas.length && linhas[0].rec > 0) throw new ErroCodigo("A primeira linha não pode começar recuada.", linhas[0].n, "sintaxe");
    const prog = bloco(0);
    return prog;
  }

  /* ---------- 3. Valores ---------- */
  const ehNum = (v) => typeof v === "number" || v instanceof Real || typeof v === "boolean";
  const num = (v) => v instanceof Real ? v.v : Number(v);
  function tipo(v) {
    if (v === null || v === undefined) return "None";
    if (typeof v === "string") return "str";
    if (typeof v === "boolean") return "bool";
    if (typeof v === "number") return "int";
    if (v instanceof Real) return "float";
    if (Array.isArray(v)) return "list";
    return "função";
  }
  function texto(v, dentro) {
    if (v === null || v === undefined) return "None";
    if (typeof v === "string") return dentro ? `'${v}'` : v;
    if (v === true) return "True";
    if (v === false) return "False";
    if (v instanceof Real) return Number.isInteger(v.v) ? v.v + ".0" : String(v.v);
    if (Array.isArray(v)) return "[" + v.map((x) => texto(x, true)).join(", ") + "]";
    if (v && v.k === "func") return `função ${v.nome}`;
    return String(v);
  }
  const mostrar = (v) => typeof v === "string" ? `"${v}"` : texto(v, true);
  const verdade = (v) => Array.isArray(v) ? v.length > 0 : v instanceof Real ? v.v !== 0 : !!v;
  function igual(a, b) {
    if (ehNum(a) && ehNum(b)) return num(a) === num(b);
    if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => igual(x, b[i]));
    return a === b;
  }
  const copiar = (v) => Array.isArray(v) ? v.map(copiar) : v;

  function operar(op, a, b, n) {
    if (ehNum(a) && ehNum(b)) {
      const x = num(a), y = num(b), real = a instanceof Real || b instanceof Real;
      const mk = (r) => real ? new Real(r) : r;
      if ((op === "/" || op === "//" || op === "%") && y === 0) throw new ErroCodigo("Divisão por zero: não existe resultado.", n);
      switch (op) {
        case "+": return mk(x + y);
        case "-": return mk(x - y);
        case "*": return mk(x * y);
        case "/": return new Real(x / y);
        case "//": return mk(Math.floor(x / y));
        case "%": return mk(((x % y) + y) % y);
        case "**": return y < 0 ? new Real(x ** y) : mk(x ** y);
      }
    }
    if (op === "+" && typeof a === "string" && typeof b === "string") return a + b;
    if (op === "+" && Array.isArray(a) && Array.isArray(b)) return a.concat(b);
    if (op === "*" && typeof a === "string" && typeof b === "number") return a.repeat(Math.max(0, b));
    if (op === "*" && typeof b === "string" && typeof a === "number") return b.repeat(Math.max(0, a));
    throw new ErroCodigo(`Não dá para usar “${op}” entre ${tipo(a)} e ${tipo(b)}.`, n, "tipo");
  }
  function comparar(op, a, b, n) {
    if (op === "==") return igual(a, b);
    if (op === "!=") return !igual(a, b);
    if (op === "in") { if (typeof b === "string") return b.includes(a); return b.some((x) => igual(x, a)); }
    if (!((ehNum(a) && ehNum(b)) || (typeof a === "string" && typeof b === "string")))
      throw new ErroCodigo(`Não dá para comparar ${tipo(a)} com ${tipo(b)} usando “${op}”. Converta com int().`, n, "tipo");
    const x = typeof a === "string" ? a : num(a), y = typeof b === "string" ? b : num(b);
    return op === "<" ? x < y : op === ">" ? x > y : op === "<=" ? x <= y : x >= y;
  }

  /* ---------- 4. Execução ---------- */
  function executar(codigo, opc = {}) {
    const entradas = [...(opc.entradas || [])], hospede = opc.hospede || {}, max = opc.maxPassos || 2000;
    const saida = [], passos = [], G = new Map();
    let total = 0, linha = 0, prof = 0;

    const foto = (esc) => {
      const o = {};
      for (const [k, v] of G) if (!(v && v.k === "func")) o[k] = mostrar(v);
      if (esc !== G) for (const [k, v] of esc) if (!(v && v.k === "func")) o[k] = mostrar(v);
      return o;
    };
    const anotar = (n, nota, esc) => {
      if (++total > max) throw new ErroCodigo("O programa não terminou: este laço é infinito.", n, "infinito");
      if (passos.length < 600) passos.push({ linha: n, nota, vars: foto(esc), nSaida: saida.length });
    };

    const inteiro = (v) => {
      if (typeof v === "string") { if (!/^\s*[-+]?\d+\s*$/.test(v)) throw new ErroCodigo(`int() não consegue converter o texto "${v}".`, linha, "tipo"); return parseInt(v, 10); }
      return Math.trunc(num(v));
    };
    const exigeNum = (v, f) => { if (!ehNum(v)) throw new ErroCodigo(`${f}() precisa de números.`, linha, "tipo"); return v; };
    const achatar = (a) => a.length === 1 && Array.isArray(a[0]) ? a[0] : a;
    const NATIVAS = {
      print: (...a) => { saida.push({ t: a.map((x) => texto(x)).join(" ") }); return null; },
      input: (p) => {
        if (!entradas.length) throw new ErroCodigo("O programa pediu uma entrada, mas não há mais nenhuma.", linha, "entrada");
        const v = String(entradas.shift()); saida.push({ t: (p ? texto(p) : "") + v, entrada: true }); return v;
      },
      int: inteiro,
      float: (v) => { const r = typeof v === "string" ? Number(v) : num(v); if (Number.isNaN(r)) throw new ErroCodigo(`float() não consegue converter "${v}".`, linha, "tipo"); return new Real(r); },
      str: (v) => texto(v), bool: (v) => verdade(v),
      len: (v) => { if (typeof v !== "string" && !Array.isArray(v)) throw new ErroCodigo(`len() mede listas e textos, não ${tipo(v)}.`, linha, "tipo"); return v.length; },
      range: (a, b, c) => {
        [a, b, c].forEach((x) => { if (x !== undefined && typeof x !== "number") throw new ErroCodigo("range() só aceita números inteiros.", linha, "tipo"); });
        if (b === undefined) { b = a; a = 0; }
        if (c === undefined) c = 1;
        if (c === 0) throw new ErroCodigo("O passo do range() não pode ser zero.", linha);
        const r = []; for (let x = a; c > 0 ? x < b : x > b; x += c) { r.push(x); if (r.length > 5000) break; } return r;
      },
      max: (...a) => achatar(a).reduce((m, x) => comparar(">", x, m, linha) ? x : m),
      min: (...a) => achatar(a).reduce((m, x) => comparar("<", x, m, linha) ? x : m),
      sum: (a) => a.reduce((m, x) => operar("+", m, exigeNum(x, "sum"), linha), 0),
      abs: (v) => v instanceof Real ? new Real(Math.abs(v.v)) : Math.abs(v),
      type: (v) => tipo(v),
    };

    function buscar(nome, esc) {
      if (esc.has(nome)) return esc.get(nome);
      if (G.has(nome)) return G.get(nome);
      if (Object.hasOwn(hospede, nome)) return { k: "nat", f: hospede[nome], nome };
      if (Object.hasOwn(NATIVAS, nome)) return { k: "nat", f: NATIVAS[nome], nome };
      throw new ErroCodigo(`O nome “${nome}” ainda não existe. Confira se foi criado antes e se está escrito igual.`, linha, "nome");
    }
    function indice(alvo, ix) {
      if (typeof alvo !== "string" && !Array.isArray(alvo)) throw new ErroCodigo(`${tipo(alvo)} não tem posições para acessar com [ ].`, linha, "tipo");
      if (typeof ix !== "number") throw new ErroCodigo("O índice precisa ser um número inteiro.", linha, "tipo");
      const j = ix < 0 ? ix + alvo.length : ix;
      if (j < 0 || j >= alvo.length) throw new ErroCodigo(`O índice ${ix} não existe: as posições vão de 0 a ${alvo.length - 1}.`, linha, "indice");
      return j;
    }
    function chamar(f, args) {
      if (f && f.k === "nat") { const r = f.f(...args); return r === undefined ? null : r; }
      if (!f || f.k !== "func") throw new ErroCodigo("Isto não é uma função, então não pode ser chamado com ( ).", linha, "tipo");
      if (args.length !== f.ps.length) throw new ErroCodigo(`${f.nome}() espera ${f.ps.length} argumento(s), mas recebeu ${args.length}.`, linha, "tipo");
      if (++prof > 60) throw new ErroCodigo("A função chamou a si mesma vezes demais.", linha, "infinito");
      const esc = new Map(); f.ps.forEach((p, i) => esc.set(p, args[i]));
      const volta = linha;
      const r = rodar(f.corpo, esc);
      prof--; linha = volta;
      return r && r.tipo === "ret" ? r.valor : null;
    }
    function av(e, esc) {
      switch (e.k) {
        case "val": return e.v;
        case "var": return buscar(e.nome, esc);
        case "lista": return e.itens.map((x) => av(x, esc));
        case "neg": { const v = av(e.a, esc); if (!ehNum(v)) throw new ErroCodigo(`Não dá para usar “-” em ${tipo(v)}.`, linha, "tipo"); return v instanceof Real ? new Real(-v.v) : -v; }
        case "nao": return !verdade(av(e.a, esc));
        case "e": { const a = av(e.a, esc); return verdade(a) ? av(e.b, esc) : a; }
        case "ou": { const a = av(e.a, esc); return verdade(a) ? a : av(e.b, esc); }
        case "bin": return operar(e.op, av(e.a, esc), av(e.b, esc), linha);
        case "comp": { let a = av(e.a, esc); for (const [op, x] of e.partes) { const b = av(x, esc); if (!comparar(op, a, b, linha)) return false; a = b; } return true; }
        case "ind": { const a = av(e.alvo, esc); return a[indice(a, av(e.ix, esc))]; }
        case "cham": { const f = av(e.f, esc); return chamar(f, e.args.map((x) => av(x, esc))); }
        case "met": {
          const a = av(e.alvo, esc), args = e.args.map((x) => av(x, esc));
          if (Array.isArray(a) && e.nome === "append") { a.push(args[0]); return null; }
          if (Array.isArray(a) && e.nome === "pop") return a.pop();
          if (typeof a === "string" && e.nome === "upper") return a.toUpperCase();
          if (typeof a === "string" && e.nome === "lower") return a.toLowerCase();
          throw new ErroCodigo(`O comando .${e.nome}() não está disponível aqui.`, linha, "nome");
        }
      }
    }
    function rodar(cmds, esc) {
      for (const c of cmds) {
        linha = c.n;
        switch (c.k) {
          case "atr": {
            let v = av(c.e, esc);
            if (c.alvo.k === "var") {
              if (c.op) v = operar(c.op, buscar(c.alvo.nome, esc), v, linha);
              esc.set(c.alvo.nome, v);
              anotar(c.n, `${c.alvo.nome} passa a valer ${mostrar(v)}`, esc);
            } else {
              const a = av(c.alvo.alvo, esc), j = indice(a, av(c.alvo.ix, esc));
              if (typeof a === "string") throw new ErroCodigo("Textos não podem ser alterados por posição.", linha, "tipo");
              if (c.op) v = operar(c.op, a[j], v, linha);
              a[j] = v; anotar(c.n, `a posição ${j} passa a valer ${mostrar(v)}`, esc);
            }
            break;
          }
          case "exp": {
            const antes = saida.length; av(c.e, esc);
            anotar(c.n, saida.length > antes ? `a tela mostra: ${saida.slice(antes).map((x) => x.t).join(" / ")}` : "comando executado", esc);
            break;
          }
          case "if": {
            let feito = false;
            for (const r of c.ramos) {
              linha = r.n; const v = verdade(av(r.cond, esc));
              anotar(r.n, v ? "a condição é True: entra neste bloco" : "a condição é False: pula este bloco", esc);
              if (v) { const x = rodar(r.corpo, esc); if (x) return x; feito = true; break; }
            }
            if (!feito && c.senao) { anotar(c.senao.n, "nenhuma condição foi True: entra no else", esc); const x = rodar(c.senao.corpo, esc); if (x) return x; }
            break;
          }
          case "while": {
            for (;;) {
              linha = c.n; const v = verdade(av(c.cond, esc));
              anotar(c.n, v ? "a condição é True: repete o bloco" : "a condição é False: sai do laço", esc);
              if (!v) break;
              const x = rodar(c.corpo, esc);
              if (x) { if (x.tipo === "break") break; if (x.tipo === "ret") return x; }
            }
            break;
          }
          case "for": {
            const it = av(c.it, esc);
            if (!Array.isArray(it) && typeof it !== "string") throw new ErroCodigo(`O for precisa percorrer um range() ou uma lista, não ${tipo(it)}.`, linha, "tipo");
            let saiu = false;
            for (const v of [...it]) {
              esc.set(c.v, v); anotar(c.n, `${c.v} passa a valer ${mostrar(v)}`, esc);
              const x = rodar(c.corpo, esc);
              if (x) { if (x.tipo === "break") { saiu = true; break; } if (x.tipo === "ret") return x; }
            }
            if (!saiu) anotar(c.n, "acabaram os valores: sai do laço", esc);
            break;
          }
          case "def": esc.set(c.nome, { k: "func", nome: c.nome, ps: c.ps, corpo: c.corpo }); anotar(c.n, `a função ${c.nome} foi criada (ainda não executa)`, esc); break;
          case "ret": {
            const v = c.e ? av(c.e, esc) : null; anotar(c.n, `devolve ${mostrar(v)}`, esc); return new Sinal("ret", v);
          }
          case "break": anotar(c.n, "sai do laço agora", esc); return new Sinal("break");
          case "continue": anotar(c.n, "vai para a próxima volta", esc); return new Sinal("continue");
          case "pass": anotar(c.n, "não faz nada", esc); break;
        }
      }
      return null;
    }

    let erro = null;
    try { rodar(analisar(codigo), G); }
    catch (e) {
      if (e instanceof RangeError) erro = { msg: "O código ficou grande demais para executar.", linha, tipo: "infinito" };
      else if (!(e instanceof ErroCodigo)) erro = { msg: "Não consegui executar esta linha. Revise a escrita do comando.", linha, tipo: "sintaxe", interno: String(e) };
      else erro = { msg: e.message, linha: e.linha || linha, tipo: e.tipo };
    }
    return { saida, passos, erro, vars: foto(G), linhas: saida.filter((x) => !x.entrada).map((x) => x.t) };
  }

  /** Avalia uma expressão simples com um conjunto de variáveis (usado em circuitos e triagens). */
  function avaliar(expressao, vars = {}) {
    const ini = Object.entries(vars).map(([k, v]) => `${k} = ${mostrar(v)}`).join("\n");
    const r = executar(`${ini}\nresposta_ = ${expressao}`);
    return r.erro ? undefined : r.vars.resposta_ === "True" ? true : r.vars.resposta_ === "False" ? false : r.vars.resposta_;
  }

  /* ---------- 5. Realce de sintaxe ---------- */
  const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const FUNCS = /^(print|input|int|float|str|len|range|max|min|sum|bool|avancar|virar_direita|virar_esquerda|pegar|caminho_livre|livre_direita|livre_esquerda|chegou|rotina|ligar)$/;
  function realcar(linha) {
    return linha.replace(/(#.*$)|("(?:[^"\\]|\\.)*"|'[^']*')|(\d+(?:\.\d+)?)|([A-Za-zÀ-ÿ_][\wÀ-ÿ]*)|(\[\[\d+\]\])|([^\w\s])/g, (m, com, str, n, id) => {
      const c = com ? "c-com" : str ? "c-str" : n ? "c-num" : id ? (RESERVADAS.has(id) ? "c-res" : FUNCS.test(id) ? "c-fun" : "") : "c-op";
      return c ? `<span class="${c}">${esc(m)}</span>` : esc(m);
    });
  }

  return { executar, avaliar, realcar, esc, analisar };
})();
