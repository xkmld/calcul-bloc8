import { tx, type Tx } from '../../i18n/lang';
import type { Field } from '../../core/AnswerBox';
import { compile, evalReal } from '../../core/parse/expr';
import { F, ftex, val, type Frac } from '../../core/frac';
import { L, PrimPlot } from '../shared';
import { linPar, linTex, pstr, type Poly } from '../prim';
import type { Step } from '../../core/StepReveal';
import { S } from '../shared';

export const r = String.raw;

/** Función numérica a partir de texto (mathjs) */
export function fnOf(s: string): (x: number) => number {
  const c = compile(s);
  if (!c) throw new Error('bad expr ' + s);
  return (x) => evalReal(c, { x });
}

/** Campo «primitiva» + datos para los tests */
export function primField(fStr: string, FStr: string, domain: { a: number; b: number }[], wantTex: string): Field {
  return { kind: 'primitive', label: L.prim, prefixTex: 'F(x) =', f: fnOf(fStr), want: fnOf(FStr), domain, wantTex: wantTex + ' + C' };
}

export function numField(name: string, c: Frac, label?: Tx): Field {
  return { kind: 'number', label, prefixTex: `${name} =`, want: val(c), wantTex: ftex(c) };
}

/** \frac{|c|}{d·den} (el signo lo pone sumTex) */
export function fracOver(c: Frac, den: string): [number, string] {
  const n = Math.abs(c.n);
  return [c.n < 0 ? -1 : 1, `\\frac{${n}}{${c.d === 1 ? '' : c.d}${c.d === 1 ? den : `(${den})`}}`];
}

/** «\frac{A}{x-a}» con letra */
export const letterOver = (L: string, a: number | Frac, pow = 1) => `\\frac{${L}}{${pow === 1 ? linTex(a) : `${linPar(a)}^{${pow}}`}}`;

/** Producto de factores (x − rᵢ) en LaTeX, con potencias */
export function factorsTex(fs: [number, number][]): string {
  return fs.map(([a, p]) => (p === 1 ? linPar(a) : `${linPar(a)}^{${p}}`)).join('');
}

/** Texto plano del cociente N/D para mathjs */
export const ratStr = (N: Poly, D: Poly) => `(${pstr(N)}) / (${pstr(D)})`;

export const intro = (fTex: string): Tx => tx(r`Calcula $$\int ${fTex}\,dx$$`, r`Calcula $$\int ${fTex}\,dx$$`);

/** Último paso: resultado en caja + gráfica de f y F */
export function finalStep(resTex: string, f: (x: number) => number, Fn: (x: number) => number, xr: [number, number], yr: [number, number]): Step {
  return S(tx(r`$$\boxed{\int f(x)\,dx = ${resTex} + C}$$`, r`$$\boxed{\int f(x)\,dx = ${resTex} + C}$$`), <PrimPlot f={f} F={Fn} xr={xr} yr={yr} />);
}

/** Rango vertical razonable para la gráfica (percentiles de |f| y |F|) */
export function autoY(fs: ((x: number) => number)[], xr: [number, number]): [number, number] {
  const vs: number[] = [];
  for (const g of fs) for (let i = 0; i <= 200; i++) { const v = g(xr[0] + ((xr[1] - xr[0]) * i) / 200); if (isFinite(v)) vs.push(v); }
  vs.sort((a, b) => a - b);
  const lo = vs[Math.floor(vs.length * 0.08)] ?? -5, hi = vs[Math.floor(vs.length * 0.92)] ?? 5;
  const pad = Math.max(1, (hi - lo) * 0.3);
  return [Math.floor(lo - pad), Math.ceil(hi + pad)];
}

export const xrAround = (pts: number[]): [number, number] => {
  const lo = Math.min(...pts, 0), hi = Math.max(...pts, 0);
  return [Math.floor(lo - 3), Math.ceil(hi + 3)];
};

export { F };
