import fs from 'fs';
const { MAKEFUN_INPUT_DIR: I = '/input', MAKEFUN_OUTPUT_DIR: O = '/output' } = process.env;
const E = c => ({ e: c }), isE = v => v && v.e, th = e => { throw e };
const A = E('#DIV/0!'), V = E('#VALUE!'), K = E('#REF!'), Y = E('#NAME?'), J = E('#N/A'), H = E('#NUM!');
const TOK = /\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const EP = Date.UTC(1899, 11, 30), NR = /^\s*([+-]?\d+\.?\d*(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N = v => typeof v == 'number' || typeof v == 'boolean' ? +v : v == null ? 0 : (m => m ? +m[1] / (m[2] ? 100 : 1) : th(V))(NR.exec(v));
const S = v => Array.isArray(v) ? th(V) : typeof v == 'string' ? v : v == null ? '' : typeof v == 'boolean' ? v ? 'TRUE' : 'FALSE' : '' + +v.toPrecision(15);
const L = v => Array.isArray(v) ? th(V) : typeof v == 'boolean' ? v : v == null ? false : typeof v == 'number' ? v != 0 : { TRUE: true, FALSE: false }[v.toUpperCase()] ?? th(V);
const rk = v => typeof v == 'number' ? 0 : typeof v == 'string' ? 1 : 2;
const z = v => typeof v == 'number' ? 0 : typeof v == 'string' ? '' : false;
const ord = (a, b) => { a ??= b == null ? 0 : z(b); b ??= z(a); const x = rk(a), y = rk(b); if (x != y) return x - y; if (x == 1) { const s = a.toLowerCase(), t = b.toLowerCase(); return (s > t) - (s < t); } return a - b; };
const fin = x => isFinite(x) ? x : th(H);
const bin = (op, a, b) => { if (Array.isArray(a) || Array.isArray(b)) throw V; if (op == '&') return S(a) + S(b); if ('=<>'.includes(op[0])) { const o = ord(a, b); return { '=': o == 0, '<>': o != 0, '<': o < 0, '>': o > 0, '<=': o <= 0, '>=': o >= 0 }[op]; } const x = N(a), y = N(b); if (op == '/') return y == 0 ? th(A) : fin(x / y); if (op != '^') return fin({ '+': x + y, '-': x - y, '*': x * y }[op]); if (x == 0) return y == 0 ? th(H) : y < 0 ? th(A) : 0; const p = x ** y; return p != p ? th(H) : fin(p); };
const W = t => {
  const P = s => {
    const T = [...s.matchAll(TOK)];
    let i = 0;
    const o = v => T[i]?.[5] == v;
    const C = m => { let l = U(), p; while (T[i]?.[5] && (p = '=<>&+-*/^'.indexOf(T[i][5][0])) >= m) { const x = T[i++][5], r = C(p + 1), q = l; l = () => bin(x, q(), r()); } return l; };
    const R = () => {
      const t = T[i++];
      if (t[1]) return () => +t[1];
      if (t[2]) return () => t[2].slice(1, -1);
      if (t[3]) { const [p, q = p] = t[3].replaceAll('$', '').split(':').map(x => [x.charCodeAt() - 64, +x.slice(1)]); const a = Math.min(p[0], q[0]), b = Math.min(p[1], q[1]), c = Math.max(p[0], q[0]), d = Math.max(p[1], q[1]); return a == c && b == d ? () => gv(a, b) : () => [a, b, c, d]; }
      if (t[4]) { const w = t[4].toUpperCase(); if (o('(')) { const a = []; for (i++; !o(')'); o(',') && i++) a.push(C(0)); i++; return () => (FN[w] || (() => Y))(a); } return w == 'TRUE' || w == 'FALSE' ? () => w == 'TRUE' : () => Y; }
      const q = C(0); i++; return q;
    };
    const U = () => {
      if (o('-')) { i++; const q = U(); return () => -N(q()) || 0; }
      if (o('+')) { i++; return U(); }
      let a = R();
      for (; o('%'); i++) { const q = a; a = () => N(q()) / 100; }
      return a;
    };
    return C(0);
  };
  const M = {}, Z = [];
  for (const l of t.split('\n')) { if (!l) continue; const [g, s] = l.split('\t'), x = { c: g.charCodeAt() - 64, r: +g.slice(1), f: g }; if (s[0] == '=') { x.a = P(s.slice(1)); Z.push(x); } else x.v = s[0] == "'" ? s.slice(1) : s == 'TRUE' ? true : s == 'FALSE' ? false : s == +s ? +s : s; M[x.r * 32 + x.c] = x; }
  const G = (c, r) => { const x = M[r * 32 + c]; if (!x) return null; if (x.b) return E('#CIRC!'); if (x.a && x.v == undefined) { x.b = 1; try { x.v = x.a() ?? 0; } catch (e) { x.v = e?.e ? e : V; } x.b = 0 } return x.v };
  const gv = (c, r) => (v => isE(v) ? th(v) : v)(G(c, r));
  const co = q => { const o = []; for (let r = q[1]; r <= q[3]; r++) for (let c = q[0]; c <= q[2]; c++) o.push(G(c, r)); return o };
  const nm = a => { const o = []; for (const f of a) { const v = f(); for (const x of Array.isArray(v) ? co(v) : [N(v)]) { if (isE(x)) throw x; typeof x == 'number' && o.push(x); } } return o };
  const sm = x => x.reduce((s, y) => s + y, 0), ct = (a, l, h) => a.length >= l && a.length <= h;
  const wv = f => N(f()) | 0;
  const lk = (v, w, t) => { let f = -1; for (const [k, x] of w.entries()) { if (x === null || isE(x) || rk(x) != rk(v)) continue; const o = ord(x, v); if (o == 0 && !t) return k; if (!t) continue; if (o > 0) break; f = k; } return f };
  const sd = (a, l) => { if (!ct(a, 1, 2)) throw V; const t = S(a[0]()); const n = a[1] ? wv(a[1]) : 1; if (n < 0) throw V; return l ? t.slice(0, n) : t.slice(t.length - n); };
  const pt = (a, k) => { if (!ct(a, 1, 1)) throw V; let n = wv(a[0]); if (n < 61 || n > 2958465) throw H; const d = new Date(EP + n * 864e5); return [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()][k]; };
  const ag = (a, m) => { const x = nm(a); if (m < 2) return m ? x.length ? fin(sm(x) / x.length) : th(A) : fin(sm(x)); return x.length ? Math[m == 2 ? 'min' : 'max'](...x) : 0 };
  const FN = {
    SUM: a => ag(a, 0),
    AVERAGE: a => ag(a, 1),
    MIN: a => ag(a, 2),
    MAX: a => ag(a, 3),
    COUNT: a => { let n = 0; for (const f of a) { const v = f(); if (Array.isArray(v)) { for (const x of co(v)) typeof x == 'number' && n++; } else if (typeof v == 'number' || typeof v == 'boolean' || (typeof v == 'string' && NR.test(v))) n++; } return n; },
    IF: a => { if (!ct(a, 2, 3)) throw V; const c = L(a[0]()); return c ? a[1]() : a[2] ? a[2]() : false; },
    VLOOKUP: a => { if (!ct(a, 3, 4)) throw V; const v = a[0]() ?? J; const q = a[1](); if (!Array.isArray(q)) throw V; const c = wv(a[2]); const p = a[3] ? L(a[3]()) : true; if (c < 1) throw V; if (c > q[2] - q[0] + 1) throw K; const k = lk(v, co([q[0], q[1], q[0], q[3]]), p ? 1 : 0); if (k < 0) throw J; return gv(q[0] + c - 1, q[1] + k); },
    INDEX: a => { if (!ct(a, 2, 3)) throw V; const q = a[0](); if (!Array.isArray(q)) throw V; let r = wv(a[1]); let c = 1; if (a[2]) c = wv(a[2]); if (r < 1 || c < 1) throw V; if (r > q[3] - q[1] + 1 || c > q[2] - q[0] + 1) throw K; return gv(q[0] + c - 1, q[1] + r - 1); },
    MATCH: a => { if (!ct(a, 2, 3)) throw V; const v = a[0]() ?? J; const q = a[1](); if (!Array.isArray(q)) throw V; let t = 1; if (a[2]) t = wv(a[2]); if (q[1] != q[3] && q[0] != q[2]) throw J; const k = lk(v, co(q), t); if (k < 0) throw J; return k + 1; },
    CONCAT: a => { let s = ''; for (const f of a) { const v = f(); for (const x of Array.isArray(v) ? co(v) : [v]) { if (isE(x)) throw x; s += S(x); } } return s; },
    LEFT: a => sd(a, 1),
    RIGHT: a => sd(a, 0),
    LEN: a => { if (!ct(a, 1, 1)) throw V; return S(a[0]()).length; },
    DATE: a => { if (!ct(a, 3, 3)) throw V; const [y, m, d] = a.map(wv); if (y >= 0 && y < 100) throw H; const s = (Date.UTC(y, m - 1, d) - EP) / 864e5; if (s < 61 || s > 2958465 || s != s) throw H; return s; },
    YEAR: a => pt(a, 0),
    MONTH: a => pt(a, 1),
    DAY: a => pt(a, 2),
  };
  const fm = v => isE(v) ? v.e : typeof v == 'string' ? JSON.stringify(v) : typeof v == 'boolean' ? v ? 'TRUE' : 'FALSE' : '' + (v || 0);
  return Z.map(x => `${x.f}\t${fm(G(x.c, x.r))}\n`).join('');
};
for (const id of fs.readdirSync(I)) { const d = `${O}/${id}`; fs.mkdirSync(d, {recursive:true}); fs.writeFileSync(`${d}/values.txt`, W(fs.readFileSync(`${I}/${id}/workbook.txt`, 'utf8'))); }
