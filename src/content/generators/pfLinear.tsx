import { tx } from '../../i18n/lang';
import type { Generator, Level, Problem } from './types';
import type { Rng } from '../../core/random';
import { F, div, ftex, val, type Frac } from '../../core/frac';
import { P, domainAvoiding, lin, lnAbsStr, lnAbsTex, padd, peval, pmul, pscale, ptex, sumTex, type Poly } from '../prim';
import { autoY, factorsTex, finalStep, fnOf, letterOver, numField, primField, r, ratStr, xrAround } from './common';
import type { Step } from '../../core/StepReveal';
import { CoverUpWidget, LongDivisionWidget } from '../teach';
import { L, S } from '../shared';


const NAMES = ['A', 'B', 'C'];
/** coeficiente delante de una letra: 1 → '', −1 → '-' */
export const kc = (k: number) => (k === 1 ? '' : k === -1 ? '-' : String(k));

/** Caso con raíces simples `roots` y numerador N (grado < nº de raíces) */
export function simpleRootsProblem(roots: number[], N: Poly, expanded: boolean): Problem {
  const D = roots.reduce<Poly>((acc, a) => pmul(acc, lin(a)), P(1));
  // coeficientes por «tapado»: c_i = N(r_i) / ∏_{j≠i}(r_i − r_j)
  const prods = roots.map((a, i) => roots.reduce((p, b, j) => (j === i ? p : p * (a - b)), 1));
  const cs: Frac[] = roots.map((a, i) => div(F(peval(N, a)), F(prods[i])));
  const facT = factorsTex(roots.map((a) => [a, 1]));
  const denT = expanded ? ptex(D) : facT;
  const fTex = `\\frac{${ptex(N)}}{${denT}}`;
  const decompT = roots.map((a, i) => letterOver(NAMES[i], a)).join(' + ');
  const restT = roots.map((a, i) => `${NAMES[i]}${factorsTex(roots.filter((_, j) => j !== i).map((b) => [b, 1]))}`).join(' + ');
  const coverRows = roots.map((a, i) => {
    const Na = peval(N, a);
    return `x = ${a}:&\\quad ${Na} = ${kc(prods[i])}${NAMES[i]} &&\\Rightarrow ${NAMES[i]} = ${ftex(cs[i])}`;
  }).join(' \\\\ ');
  const resTex = sumTex(roots.map((a, i) => [cs[i], lnAbsTex(a)]));
  const FStr = roots.map((a, i) => `(${cs[i].n}/${cs[i].d})*${lnAbsStr(a)}`).join(' + ');
  const fStr = ratStr(N, D);
  const domain = domainAvoiding(roots);
  const f = fnOf(fStr), Fn = fnOf(FStr);
  const xr = xrAround(roots);

  const steps: Step[] = [];
  if (expanded) {
    if (roots.length === 2) {
      const [a, b] = roots;
      const s = a + b, p = a * b;
      steps.push(tx(
        r`Factorizamos el denominador: $${ptex(D)} = 0 \iff x = \dfrac{${s} \pm \sqrt{${s * s} ${-4 * p >= 0 ? '+' : '-'} ${Math.abs(4 * p)}}}{2} = \dfrac{${s} \pm ${Math.abs(a - b)}}{2}$, es decir $x = ${Math.max(a, b)}$ y $x = ${Math.min(a, b)}$: $$${ptex(D)} = ${facT}.$$`,
        r`Factoritzem el denominador: $${ptex(D)} = 0 \iff x = \dfrac{${s} \pm \sqrt{${s * s} ${-4 * p >= 0 ? '+' : '-'} ${Math.abs(4 * p)}}}{2} = \dfrac{${s} \pm ${Math.abs(a - b)}}{2}$, és a dir $x = ${Math.max(a, b)}$ i $x = ${Math.min(a, b)}$: $$${ptex(D)} = ${facT}.$$`,
      ));
    } else {
      const [a, ...rest] = roots;
      const c = D.map(val);
      const b1 = c[1] + a, b2 = c[2] + a * b1;
      steps.push(tx(
        r`Factorizamos el denominador de grado 3. Las raíces enteras dividen al término independiente $${c[3]}$; probando, $x = ${a}$ lo anula. **Ruffini:** $$\begin{array}{c|rrrr} & 1 & ${c[1]} & ${c[2]} & ${c[3]} \\ ${a} & & ${a} & ${a * b1} & ${a * b2} \\ \hline & 1 & ${b1} & ${b2} & 0 \end{array}$$ y $${ptex(P(1, b1, b2))} = ${factorsTex(rest.map((x) => [x, 1]))}$, luego $$${ptex(D)} = ${facT}.$$`,
        r`Factoritzem el denominador de grau 3. Les arrels enteres divideixen el terme independent $${c[3]}$; provant, $x = ${a}$ l’anul·la. **Ruffini:** $$\begin{array}{c|rrrr} & 1 & ${c[1]} & ${c[2]} & ${c[3]} \\ ${a} & & ${a} & ${a * b1} & ${a * b2} \\ \hline & 1 & ${b1} & ${b2} & 0 \end{array}$$ i $${ptex(P(1, b1, b2))} = ${factorsTex(rest.map((x) => [x, 1]))}$, per tant $$${ptex(D)} = ${facT}.$$`,
      ));
    }
  }
  steps.push(tx(
    r`Raíces simples $\Rightarrow$ una fracción $\frac{\text{cte}}{x - a}$ por raíz: $$\frac{${ptex(N)}}{${facT}} = ${decompT}$$ Quitamos denominadores: $$${ptex(N)} = ${restT}$$`,
    r`Arrels simples $\Rightarrow$ una fracció $\frac{\text{cte}}{x - a}$ per arrel: $$\frac{${ptex(N)}}{${facT}} = ${decompT}$$ Traiem denominadors: $$${ptex(N)} = ${restT}$$`,
  ));
  steps.push(tx(
    r`Damos a $x$ el valor de cada raíz (se anulan todos los términos menos uno): $$\begin{aligned} ${coverRows} \end{aligned}$$`,
    r`Donem a $x$ el valor de cada arrel (s’anul·len tots els termes menys un): $$\begin{aligned} ${coverRows} \end{aligned}$$`,
  ));
  steps.push(S(L.tryCover, <CoverUpWidget N={N} terms={roots.map((_, i) => ({ name: NAMES[i], factors: roots.filter((_, j) => j !== i).map((b) => [b, 1] as [number, number]) }))} xs={roots} />));
  steps.push(tx(
    r`Cada fracción da un logaritmo, $\int \frac{dx}{x-a} = \ln|x-a|$: $$\int ${fTex}\,dx = ${resTex} + C$$`,
    r`Cada fracció dona un logaritme, $\int \frac{dx}{x-a} = \ln|x-a|$: $$\int ${fTex}\,dx = ${resTex} + C$$`,
  ));
  steps.push(finalStep(resTex, f, Fn, xr, autoY([f, Fn], xr)));
  return {
    statement: tx(r`Calcula $$\int ${fTex}\,dx$$`, r`Calcula $$\int ${fTex}\,dx$$`),
    fields: [
      ...roots.map((a, i) => numField(NAMES[i], cs[i], i === 0 ? tx(`Coeficientes de $\\displaystyle ${decompT}$:`, `Coeficients de $\\displaystyle ${decompT}$:`) : undefined)),
      primField(fStr, FStr, domain, resTex),
    ],
    steps,
    meta: { f: fStr, F: FStr, domain },
  };
}

function distinct(rng: Rng, n: number, lo: number, hi: number, noZero = false): number[] {
  const out: number[] = [];
  while (out.length < n) { const v = rng.int(lo, hi); if (!out.includes(v) && !(noZero && v === 0)) out.push(v); }
  return out;
}

function gen(rng: Rng, level: Level): Problem {
  if (level === 1) {
    const [a, b] = distinct(rng, 2, -5, 5);
    const A = rng.intNZ(-6, 6), B = rng.intNZ(-6, 6);
    const N = padd(pscale(lin(b), A), pscale(lin(a), B));
    return simpleRootsProblem([a, b], N, false);
  }
  if (level === 2) {
    for (;;) {
      const [a, b] = distinct(rng, 2, -5, 6);
      const N = P(rng.int(-6, 6), rng.int(-12, 12));
      if (peval(N, a) === 0 || peval(N, b) === 0 || (N.length === 1 && N[0].n === 0)) continue;
      return simpleRootsProblem([a, b], N, true);
    }
  }
  const roots = distinct(rng, 3, -4, 4, true);
  const ks = roots.map(() => rng.intNZ(-4, 4));
  const N = roots.reduce<Poly>((acc, _, i) => padd(acc, pscale(roots.filter((_, j) => j !== i).reduce<Poly>((p, b) => pmul(p, lin(b)), P(1)), ks[i])), P(0));
  // la primera raíz es la que «encontramos» probando divisores: la de menor valor absoluto
  roots.sort((x, y) => Math.abs(x) - Math.abs(y) || y - x);
  return simpleRootsProblem(roots, N, true);
}

export const pfLinearGen: Generator = {
  id: 'pfLinear', block: 1, ex: [1, 2],
  title: tx('Raíces reales simples', 'Arrels reals simples'),
  desc: tx(r`$\int \frac{P(x)}{(x-a)(x-b)\cdots}\,dx$: factorizar, $\frac{A}{x-a} + \frac{B}{x-b} + \cdots$ y logaritmos. Nivel 3: denominador de grado 3 (Ruffini).`, r`$\int \frac{P(x)}{(x-a)(x-b)\cdots}\,dx$: factoritzar, $\frac{A}{x-a} + \frac{B}{x-b} + \cdots$ i logaritmes. Nivell 3: denominador de grau 3 (Ruffini).`),
  gen,
};
