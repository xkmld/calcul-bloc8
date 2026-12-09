import { F, add, ftex, mul, neg, val, type Frac } from '../core/frac';
import { polyTex } from '../core/format';

/** Utilidades para construir primitivas (generadores y tests) */

export type Poly = Frac[]; // coeficientes, grado ALTO primero

const fr = (c: number | Frac): Frac => (typeof c === 'number' ? F(c) : c);
export const P = (...cs: (number | Frac)[]): Poly => trim(cs.map(fr));

export function trim(p: Poly): Poly {
  let i = 0;
  while (i < p.length - 1 && p[i].n === 0) i++;
  return p.slice(i);
}
export function padd(a: Poly, b: Poly): Poly {
  const n = Math.max(a.length, b.length);
  const A = [...Array(n - a.length).fill(F(0)), ...a], B = [...Array(n - b.length).fill(F(0)), ...b];
  return trim(A.map((c, i) => add(c, B[i])));
}
export function pscale(a: Poly, k: number | Frac): Poly { return trim(a.map((c) => mul(c, fr(k)))); }
export function pmul(a: Poly, b: Poly): Poly {
  const out: Frac[] = Array(a.length + b.length - 1).fill(F(0));
  a.forEach((x, i) => b.forEach((y, j) => { out[i + j] = add(out[i + j], mul(x, y)); }));
  return trim(out);
}
export function peval(p: Poly, x: number): number { return p.reduce((s, c) => s * x + val(c), 0); }
export const deg = (p: Poly) => trim(p).length - 1;
/** x − a */
export const lin = (a: number | Frac): Poly => P(1, neg(fr(a)));
export const ptex = (p: Poly) => polyTex(p);
/** Polinomio en texto plano para mathjs */
export function pstr(p: Poly): string {
  const d = p.length - 1;
  return p.map((c, i) => `(${c.n}/${c.d})*x^${d - i}`).join(' + ');
}

/** «x − a» en LaTeX sin paréntesis (x si a = 0) */
export function linTex(a: number | Frac, v = 'x'): string {
  const f = fr(a);
  if (f.n === 0) return v;
  return f.n > 0 ? `${v} - ${ftex(f)}` : `${v} + ${ftex(neg(f))}`;
}
/** «(x − a)» con paréntesis (o x) */
export const linPar = (a: number | Frac, v = 'x') => (fr(a).n === 0 ? v : `(${linTex(a, v)})`);

/** Suma de términos c·body con signos bien puestos. body '' = término independiente */
export function sumTex(terms: [number | Frac, string][]): string {
  let out = '';
  for (const [c0, body] of terms) {
    const c = fr(c0);
    if (c.n === 0) continue;
    const abs = F(Math.abs(c.n), c.d);
    const coef = body && abs.n === 1 && abs.d === 1 ? '' : ftex(abs);
    const sep = /^\d/.test(body) ? '\\cdot ' : /^[a-z(]/i.test(body) ? '' : '\\,';
    const sign = c.n < 0 ? '-' : '+';
    out += out === '' ? (c.n < 0 ? '-' : '') : ` ${sign} `;
    out += coef + (coef && body ? sep : '') + body;
  }
  return out === '' ? '0' : out;
}

/** Coeficiente suelto en LaTeX entre paréntesis si es negativo (para «A·(…)») */
export const par = (c: number | Frac) => (fr(c).n < 0 ? `\\left(${ftex(fr(c))}\\right)` : ftex(fr(c)));

/** Tramos donde muestrear, evitando los polos */
export function domainAvoiding(poles: number[], m = 0.25, span = 6): { a: number; b: number }[] {
  const ps = [...new Set(poles)].sort((a, b) => a - b);
  if (ps.length === 0) return [{ a: -span, b: span }];
  const out: { a: number; b: number }[] = [{ a: ps[0] - span, b: ps[0] - m }];
  for (let i = 0; i + 1 < ps.length; i++) out.push({ a: ps[i] + m, b: ps[i + 1] - m });
  out.push({ a: ps[ps.length - 1] + m, b: ps[ps.length - 1] + span });
  return out;
}

export const fstrP = (c: Frac) => `(${c.n}/${c.d})`;

/** ln|x − a| en LaTeX y en texto */
export const lnAbsTex = (a: number | Frac) => `\\ln|${linTex(a)}|`;
export const lnAbsStr = (a: number | Frac) => { const f = fr(a); return `ln(abs(x - (${f.n}/${f.d})))`; };

export const binom = (n: number, k: number): number => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };
