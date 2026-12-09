import { tx } from '../../i18n/lang';
import type { Generator, Level, Problem } from './types';
import type { Rng } from '../../core/random';
import { F, div, type Frac } from '../../core/frac';
import { binom, sumTex } from '../prim';
import { autoY, finalStep, fnOf, primField, r } from './common';
import type { Step } from '../../core/StepReveal';

type Fn = 'sin' | 'cos';

const argT = (k: number) => (k === 1 ? 'x' : `${k}x`);
/** \sin^{p} 3x (p = 1: \sin 3x) */
const powT = (fn: Fn, p: number, k: number) => `\\${fn}${p === 1 ? '' : `^{${p}}`} ${argT(k)}`;

/** Término c·fn^p(kx) como fracción bonita: \frac{\cos^{5} x}{5} */
function termT(c: Frac, fn: Fn, p: number, k: number): [number, string] {
  const n = Math.abs(c.n);
  const body = `${n === 1 ? '' : n}${powT(fn, p, k)}`;
  return [c.n < 0 ? -1 : 1, c.d === 1 ? body : `\\frac{${body}}{${c.d}}`];
}

/** ∫ sin^m(kx) cos^n(kx) dx con m o n impar */
export function trigProblem(m: number, n: number, k: number): Problem {
  const splitSin = m % 2 === 1 && (n % 2 === 0 || m <= n);
  const odd = splitSin ? m : n, e = splitSin ? n : m;
  const j = (odd - 1) / 2;
  const oddFn: Fn = splitSin ? 'sin' : 'cos', uFn: Fn = splitSin ? 'cos' : 'sin';
  const sgn = splitSin ? -1 : 1;
  // integrando en u: Σ C(j,i)(−1)^i u^{e+2i}; primitiva: Σ C(j,i)(−1)^i u^{e+2i+1}/(e+2i+1), por sgn/k
  const idx = Array.from({ length: j + 1 }, (_, i) => i);
  const polyU = sumTex(idx.map((i) => [binom(j, i) * (-1) ** i, e + 2 * i === 0 ? '' : e + 2 * i === 1 ? 'u' : `u^{${e + 2 * i}}`]));
  const intU = sumTex(idx.map((i) => [div(F(binom(j, i) * (-1) ** i), F(e + 2 * i + 1)), e + 2 * i + 1 === 1 ? 'u' : `u^{${e + 2 * i + 1}}`]));
  const cs = idx.map((i) => div(F(sgn * binom(j, i) * (-1) ** i), F(k * (e + 2 * i + 1))));
  const resTex = sumTex(idx.map((i) => termT(cs[i], uFn, e + 2 * i + 1, k)));
  const FStr = idx.map((i) => `(${cs[i].n}/${cs[i].d})*(${uFn}(${k}*x))^${e + 2 * i + 1}`).join(' + ');
  const fStr = `(sin(${k}*x))^${m} * (cos(${k}*x))^${n}`;
  const integrandT = [m ? powT('sin', m, k) : '', n ? powT('cos', n, k) : ''].filter(Boolean).join('\\,');
  const A = argT(k);
  const otherPow = e === 0 ? '' : powT(uFn, e, k);
  const OF = `\\${oddFn}`, UF = `\\${uFn}`;
  const rewriteFix = j === 0
    ? `${integrandT} = ${otherPow}\\,${OF} ${A}`
    : `${integrandT} = (1 - ${powT(uFn, 2, k)})${j === 1 ? '' : `^{${j}}`}${otherPow ? `\\,${otherPow}` : ''}\\,${OF} ${A}`;
  const pre = (s: number) => (k === 1 ? (s < 0 ? '-' : '') : `${s < 0 ? '-' : ''}\\frac{1}{${k}}`);
  const duT = `du = ${sgn < 0 ? '-' : ''}${k === 1 ? '' : k}\\${oddFn} ${A}\\,dx`;
  const dxT = `\\${oddFn} ${A}\\,dx = ${sgn < 0 ? '-' : ''}${k === 1 ? 'du' : `\\frac{du}{${k}}`}`;
  const uPart = `${j === 0 ? '' : `(1 - u^2)${j === 1 ? '' : `^{${j}}`}`}${e === 0 ? '' : e === 1 ? 'u' : `u^{${e}}`}` || '1';
  const expand = j >= 2 || (j >= 1 && e > 0) ? ` = ${pre(sgn)}\\int \\left(${polyU}\\right)du` : '';
  const wrapPre = (t: string) => (pre(sgn) === '' ? t : `${pre(sgn)}\\left(${t}\\right)`);
  const domain = [{ a: -6, b: 6 }];
  const f = fnOf(fStr), Fn_ = fnOf(FStr);
  const xr: [number, number] = [-(2 * Math.PI) / k, (2 * Math.PI) / k];
  const steps: Step[] = [
    tx(r`El $${OF}$ lleva exponente **impar** (${odd}). Separamos un $${OF} ${A}$${j > 0 ? r` y el resto lo pasamos a $${UF}$ con $${OF}^2 ${A} = 1 - ${UF}^2 ${A}$` : ''}: $$${rewriteFix}.$$`,
      r`El $${OF}$ porta exponent **senar** (${odd}). Separem un $${OF} ${A}$${j > 0 ? r` i la resta la passem a $${UF}$ amb $${OF}^2 ${A} = 1 - ${UF}^2 ${A}$` : ''}: $$${rewriteFix}.$$`),
    tx(r`Cambio $u = ${UF} ${A}$, $${duT}$, es decir $${dxT}$${k === 1 ? '' : r` (¡el ${k} de la regla de la cadena!)`}: $$\int ${integrandT}\,dx = ${pre(sgn)}\int ${uPart}\,du${expand} = ${wrapPre(intU)}.$$`,
      r`Canvi $u = ${UF} ${A}$, $${duT}$, és a dir $${dxT}$${k === 1 ? '' : r` (el ${k} de la regla de la cadena!)`}: $$\int ${integrandT}\,dx = ${pre(sgn)}\int ${uPart}\,du${expand} = ${wrapPre(intU)}.$$`),
    tx(r`Deshacemos el cambio $u = ${UF} ${A}$: $$\int ${integrandT}\,dx = ${resTex} + C$$`, r`Desfem el canvi $u = ${UF} ${A}$: $$\int ${integrandT}\,dx = ${resTex} + C$$`),
    finalStep(resTex, f, Fn_, xr, autoY([f, Fn_], xr).map((v) => Math.max(-3, Math.min(3, v))) as [number, number]),
  ];
  return {
    statement: tx(r`Calcula $$\int ${integrandT}\,dx$$`, r`Calcula $$\int ${integrandT}\,dx$$`),
    fields: [primField(fStr, FStr, domain, resTex)],
    steps, meta: { f: fStr, F: FStr, domain },
  };
}

function gen(rng: Rng, level: Level): Problem {
  if (level === 1) {
    const p = rng.int(2, 6);
    const [m, n] = rng.pick([[p, 1], [1, p], [3, 0], [0, 3]] as [number, number][]);
    return trigProblem(m, n, 1);
  }
  const odd = rng.pick([3, 3, 5]), other = rng.pick(level === 2 ? [0, 2, 3, 4] : [0, 1, 2, 4]);
  const k = level === 2 ? 1 : rng.int(2, 5);
  return rng.bool() ? trigProblem(odd, other, k) : trigProblem(other, odd, k);
}

export const trigPowersGen: Generator = {
  id: 'trigPowers', block: 3, ex: [4],
  title: tx('Potencias de seno y coseno', 'Potències de sinus i cosinus'),
  desc: tx(r`Como el ej. 4: $\int \sin^m x\cos^n x\,dx$ con un exponente impar y cambio $u = \cos x$ o $u = \sin x$. Nivel 3: con $\sin kx$, $\cos kx$.`, r`Com l’ex. 4: $\int \sin^m x\cos^n x\,dx$ amb un exponent senar i canvi $u = \cos x$ o $u = \sin x$. Nivell 3: amb $\sin kx$, $\cos kx$.`),
  gen,
};
