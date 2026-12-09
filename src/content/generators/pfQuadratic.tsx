import { tx, type Tx } from '../../i18n/lang';
import type { Generator, Level, Problem } from './types';
import type { Rng } from '../../core/random';
import { F, add, div, ftex, mul, sub, type Frac } from '../../core/frac';
import { P, domainAvoiding, lin, linPar, linTex, lnAbsStr, lnAbsTex, padd, peval, pmul, pscale, ptex, sumTex, type Poly } from '../prim';
import { autoY, finalStep, fnOf, letterOver, numField, primField, r, ratStr, xrAround } from './common';
import type { Step } from '../../core/StepReveal';

/** Q = (x − h)² + k² ; textos útiles */
function quad(h: number, k: number) {
  const Q = padd(pmul(lin(h), lin(h)), P(k * k));
  const sq = h === 0 ? `x^2 + ${k * k}` : `${linPar(h)}^2 + ${k * k}`;
  const atanArg = k === 1 ? linTex(h) : `\\frac{${linTex(h)}}{${k}}`;
  const atanTex = `\\arctan${k === 1 && h !== 0 ? `(${atanArg})` : k === 1 ? ' x' : atanArg}`;
  const atanStr = `atan((x - (${h}))/${k})`;
  return { Q, sq, atanTex, atanStr };
}

/**
 * ∫ (Bx + C)/Q con Q = (x−h)²+k²: Bx + C = (B/2)(2x − 2h) + (C + Bh)
 * Devuelve términos de la primitiva y un paso explicativo.
 */
function linOverQuad(B: Frac, C: Frac, h: number, k: number) {
  const { Q, sq, atanTex, atanStr } = quad(h, k);
  const half = div(B, F(2));
  const rest = add(C, mul(B, F(h)));
  const atanCoef = div(rest, F(k));
  const lnQ = `\\ln(${ptex(Q)})`;
  const terms: [Frac, string][] = [[half, lnQ], [atanCoef, atanTex]];
  const str = `(${half.n}/${half.d})*ln(${'(x - (' + h + '))^2 + ' + k * k}) + (${atanCoef.n}/${atanCoef.d})*${atanStr}`;
  const dQ = ptex(P(2, -2 * h));
  const numT = ptex([B, C]);
  const split = sumTex([[half, `(${dQ})`], [rest, '']]);
  const complete = h === 0 ? '' : r`$${ptex(Q)} = ${sq}$ (completando el cuadrado). `;
  const completeCa = h === 0 ? '' : r`$${ptex(Q)} = ${sq}$ (completant el quadrat). `;
  const formula = `\\int \\frac{dx}{${sq}} = ${k === 1 ? '' : `\\frac{1}{${k}}`}${atanTex}`;
  const step: Tx = tx(
    r`${complete}La derivada del denominador es $${dQ}$; la «fabricamos» en el numerador: $$${numT} = ${split}.$$ La primera parte da $\ln(${ptex(Q)})$ (positivo, sin valor absoluto) y la segunda un arcotangente, $${formula}$: $$\int \frac{${numT}}{${ptex(Q)}}\,dx = ${sumTex(terms)}.$$`,
    r`${completeCa}La derivada del denominador és $${dQ}$; la «fabriquem» al numerador: $$${numT} = ${split}.$$ La primera part dona $\ln(${ptex(Q)})$ (positiu, sense valor absolut) i la segona una arctangent, $${formula}$: $$\int \frac{${numT}}{${ptex(Q)}}\,dx = ${sumTex(terms)}.$$`,
  );
  return { Q, terms, str, step };
}

function simple(B: number, C: number, h: number, k: number): Problem {
  const { Q, terms, str, step } = linOverQuad(F(B), F(C), h, k);
  const N = P(B, C);
  const fTex = `\\frac{${ptex(N)}}{${ptex(Q)}}`;
  const resTex = sumTex(terms);
  const fStr = ratStr(N, Q);
  const domain = domainAvoiding([]);
  const f = fnOf(fStr), Fn = fnOf(str);
  const xr: [number, number] = [h - 7, h + 7];
  const disc = Q[1].n ** 2 - 4 * Q[2].n;
  const steps: Step[] = [
    tx(r`El denominador no tiene raíces reales (discriminante $${disc} < 0$): no se descompone. Separamos el numerador en «derivada del denominador» + constante.`, r`El denominador no té arrels reals (discriminant $${disc} < 0$): no es descompon. Separem el numerador en «derivada del denominador» + constant.`),
    step,
    finalStep(resTex, f, Fn, xr, autoY([f, Fn], xr)),
  ];
  return { statement: tx(r`Calcula $$\int ${fTex}\,dx$$`, r`Calcula $$\int ${fTex}\,dx$$`), fields: [primField(fStr, str, domain, resTex)], steps, meta: { f: fStr, F: str, domain } };
}

/** N/((x−r)Q) = A/(x−r) + (Bx+C)/Q */
function mixed(rr: number, h: number, k: number, A: number, B: number, C: number): Problem {
  const { Q } = quad(h, k);
  const N = padd(pscale(Q, A), pmul(P(B, C), lin(rr)));
  const D = pmul(lin(rr), Q);
  const fTex = `\\frac{${ptex(N)}}{${linPar(rr)}(${ptex(Q)})}`;
  const part = linOverQuad(F(B), F(C), h, k);
  const resTex = sumTex([[A, lnAbsTex(rr)], ...part.terms]);
  const FStr = `${A}*${lnAbsStr(rr)} + ${part.str}`;
  const fStr = ratStr(N, D);
  const domain = domainAvoiding([rr]);
  const f = fnOf(fStr), Fn = fnOf(FStr);
  const xr = xrAround([rr, h]);
  const decompT = `${letterOver('A', rr)} + \\frac{Bx + C}{${ptex(Q)}}`;
  const Nr = peval(N, rr), Qr = peval(Q, rr);
  const N2 = N.length === 3 ? N[0] : F(0), N1 = N.length >= 2 ? N[N.length - 2] : F(0);
  // [x]: N1 = A·b + C − B·r  (b = coef. de x en Q)
  const b = Q[1];
  const Ccalc = add(sub(N1, mul(F(A), b)), F(B * rr));
  if (Ccalc.n !== C || Ccalc.d !== 1) throw new Error('C mal');
  const xRow = sumTex([[b, 'A'], [-rr, 'B'], [1, 'C']]);
  const steps: Step[] = [
    tx(r`$${ptex(Q)}$ es irreducible (discriminante $${b.n ** 2 - 4 * Q[2].n} < 0$). Al factor lineal le toca $\frac{A}{${linTex(rr)}}$ y al cuadrático un numerador de grado 1: $$${fTex} = ${decompT}$$ $$${ptex(N)} = A(${ptex(Q)}) + (Bx + C)${linPar(rr)}$$`,
      r`$${ptex(Q)}$ és irreductible (discriminant $${b.n ** 2 - 4 * Q[2].n} < 0$). Al factor lineal li toca $\frac{A}{${linTex(rr)}}$ i al quadràtic un numerador de grau 1: $$${fTex} = ${decompT}$$ $$${ptex(N)} = A(${ptex(Q)}) + (Bx + C)${linPar(rr)}$$`),
    tx(r`$$\begin{aligned} x = ${rr}:&\quad ${Nr} = ${sumTex([[Qr, 'A']])} &&\Rightarrow A = ${A} \\ [x^2]:&\quad ${ftex(N2)} = A + B &&\Rightarrow B = ${B} \\ [x]:&\quad ${ftex(N1)} = ${xRow} &&\Rightarrow C = ${C} \end{aligned}$$`,
      r`$$\begin{aligned} x = ${rr}:&\quad ${Nr} = ${sumTex([[Qr, 'A']])} &&\Rightarrow A = ${A} \\ [x^2]:&\quad ${ftex(N2)} = A + B &&\Rightarrow B = ${B} \\ [x]:&\quad ${ftex(N1)} = ${xRow} &&\Rightarrow C = ${C} \end{aligned}$$`),
    tx(r`La parte simple: $${A === 1 ? '' : A === -1 ? '-' : A}\int\frac{dx}{${linTex(rr)}} = ${sumTex([[A, lnAbsTex(rr)]])}$.`, r`La part simple: $${A === 1 ? '' : A === -1 ? '-' : A}\int\frac{dx}{${linTex(rr)}} = ${sumTex([[A, lnAbsTex(rr)]])}$.`),
    part.step,
    finalStep(resTex, f, Fn, xr, autoY([f, Fn], xr)),
  ];
  return {
    statement: tx(r`Calcula $$\int ${fTex}\,dx$$`, r`Calcula $$\int ${fTex}\,dx$$`),
    fields: [numField('A', F(A), tx(`Coeficientes de $\\displaystyle ${decompT}$:`, `Coeficients de $\\displaystyle ${decompT}$:`)), numField('B', F(B)), numField('C', F(C)), primField(fStr, FStr, domain, resTex)],
    steps, meta: { f: fStr, F: FStr, domain },
  };
}

function gen(rng: Rng, level: Level): Problem {
  if (level === 1) return simple(rng.intNZ(-6, 6), rng.intNZ(-10, 10), 0, rng.int(1, 5));
  if (level === 2) {
    for (;;) {
      const h = rng.intNZ(-4, 4), k = rng.int(1, 3), B = rng.intNZ(-5, 5), C = rng.int(-10, 10);
      if (C + B * h === 0) continue;
      return simple(B, C, h, k);
    }
  }
  for (;;) {
    const rr = rng.int(-3, 3), h = rng.int(-3, 3), k = rng.int(1, 2), A = rng.intNZ(-4, 4), B = rng.int(-4, 4), C = rng.int(-5, 5);
    if (B === 0 && C === 0) continue;
    return mixed(rr, h, k, A, B, C);
  }
}

export const pfQuadraticGen: Generator = {
  id: 'pfQuadratic', block: 1, ex: [1, 2],
  title: tx('Factores irreducibles: ln + arctan', 'Factors irreductibles: ln + arctan'),
  desc: tx(r`Como 1c, 2d, 2e: $\int \frac{Bx + C}{(x-h)^2 + k^2}\,dx$ = logaritmo + arcotangente. Nivel 3: con un factor lineal además.`, r`Com 1c, 2d, 2e: $\int \frac{Bx + C}{(x-h)^2 + k^2}\,dx$ = logaritme + arctangent. Nivell 3: amb un factor lineal a més.`),
  gen,
};
