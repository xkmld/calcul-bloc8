import { tx } from '../../i18n/lang';
import type { Generator, Level, Problem } from './types';
import type { Rng } from '../../core/random';
import { F, div } from '../../core/frac';
import { kc } from './pfLinear';
import { P, domainAvoiding, lin, linPar, linTex, lnAbsStr, lnAbsTex, padd, peval, pmul, pscale, ptex, sumTex, type Poly } from '../prim';
import { autoY, finalStep, fnOf, fracOver, primField, r, ratStr, xrAround } from './common';
import type { Field } from '../../core/AnswerBox';
import type { Step } from '../../core/StepReveal';
import { LongDivisionWidget } from '../teach';
import { L, S } from '../shared';


const exprField = (lbl: [string, string], pre: string, p: Poly): Field => ({
  kind: 'expr', label: tx(lbl[0], lbl[1]), prefixTex: pre, want: (x) => peval(p, x), domain: [{ a: -5, b: 5 }], wantTex: ptex(p),
});

const rule = tx(
  r`Grado del numerador $\ge$ grado del denominador: **primero dividimos**, $\dfrac{P}{Q} = c(x) + \dfrac{r(x)}{Q}$.`,
  r`Grau del numerador $\ge$ grau del denominador: **primer dividim**, $\dfrac{P}{Q} = c(x) + \dfrac{r(x)}{Q}$.`,
);

/** ∫ de un polinomio en LaTeX: términos c·x^{k+1}/(k+1) */
function polyIntTerms(c: Poly): [ReturnType<typeof F>, string][] {
  const d = c.length - 1;
  return c.map((a, i) => {
    const k = d - i + 1;
    return [div(a, F(k)), k === 1 ? 'x' : `x^{${k}}`] as [ReturnType<typeof F>, string];
  });
}
const polyIntStr = (c: Poly) => { const d = c.length - 1; return c.map((a, i) => `(${a.n}/${a.d * (d - i + 1)})*x^${d - i + 1}`).join(' + '); };

/** (px + q)/(x − a) = p + R/(x − a) */
function level1(rng: Rng): Problem {
  for (;;) {
    const a = rng.int(-5, 5), p = rng.intNZ(-5, 5), q = rng.int(-10, 10);
    const R = q + p * a;
    if (R === 0) continue;
    const N = P(p, q), D = lin(a);
    const fTex = `\\frac{${ptex(N)}}{${linTex(a)}}`;
    const resTex = sumTex([[p, 'x'], [R, lnAbsTex(a)]]);
    const FStr = `${p}*x + ${R}*${lnAbsStr(a)}`;
    const fStr = ratStr(N, D);
    const domain = domainAvoiding([a]);
    const f = fnOf(fStr), Fn = fnOf(FStr);
    const xr = xrAround([a]);
    const steps: Step[] = [
      rule,
      tx(r`Aquí basta con «sumar y restar» para que aparezca el denominador: $$${ptex(N)} = ${kc(p)}${linPar(a)} ${R < 0 ? '-' : '+'} ${Math.abs(R)} \quad\Rightarrow\quad ${fTex} = ${p} ${R < 0 ? '-' : '+'} \frac{${Math.abs(R)}}{${linTex(a)}}.$$ Cociente $${p}$, resto $${R}$.`,
        r`Aquí n’hi ha prou de «sumar i restar» perquè aparegui el denominador: $$${ptex(N)} = ${kc(p)}${linPar(a)} ${R < 0 ? '-' : '+'} ${Math.abs(R)} \quad\Rightarrow\quad ${fTex} = ${p} ${R < 0 ? '-' : '+'} \frac{${Math.abs(R)}}{${linTex(a)}}.$$ Quocient $${p}$, residu $${R}$.`),
      finalStep(resTex, f, Fn, xr, autoY([f, Fn], xr)),
    ];
    return {
      statement: tx(r`Calcula $$\int ${fTex}\,dx$$`, r`Calcula $$\int ${fTex}\,dx$$`),
      fields: [exprField(['Cociente de la división:', 'Quocient de la divisió:'], 'c(x) =', P(p)), primField(fStr, FStr, domain, resTex)],
      steps, meta: { f: fStr, F: FStr, domain },
    };
  }
}

/** (m·Q + e)/Q con Q = (x−h)² + k² irreducible (como 3a) */
function level2(rng: Rng): Problem {
  const h = rng.intNZ(-4, 4), k = rng.int(1, 3), m = rng.intNZ(-3, 3), e = rng.intNZ(-6, 6);
  const Q = padd(pmul(lin(h), lin(h)), P(k * k));
  const N = padd(pscale(Q, m), P(e));
  const fTex = `\\frac{${ptex(N)}}{${ptex(Q)}}`;
  const atanArg = k === 1 ? `(${linTex(h)})` : `\\frac{${linTex(h)}}{${k}}`;
  const coef = div(F(e), F(k));
  const resTex = sumTex([[m, 'x'], [coef, `\\arctan${atanArg}`]]);
  const FStr = `${m}*x + (${coef.n}/${coef.d})*atan((x - (${h}))/${k})`;
  const fStr = ratStr(N, Q);
  const domain = domainAvoiding([]);
  const f = fnOf(fStr), Fn = fnOf(FStr);
  const xr: [number, number] = [h - 7, h + 7];
  const sq = `${linPar(h)}^2 + ${k * k}`;
  const steps: Step[] = [
    rule,
    tx(r`Grados iguales. El numerador es ${m === 1 ? 'el denominador' : `$${m}$ veces el denominador`} más una constante: $$${ptex(N)} = ${m === 1 ? '' : m === -1 ? '-' : m}(${ptex(Q)}) ${e < 0 ? '-' : '+'} ${Math.abs(e)} \quad\Rightarrow\quad ${fTex} = ${m} ${e < 0 ? '-' : '+'} \frac{${Math.abs(e)}}{${ptex(Q)}}.$$`,
      r`Graus iguals. El numerador és ${m === 1 ? 'el denominador' : `$${m}$ vegades el denominador`} més una constant: $$${ptex(N)} = ${m === 1 ? '' : m === -1 ? '-' : m}(${ptex(Q)}) ${e < 0 ? '-' : '+'} ${Math.abs(e)} \quad\Rightarrow\quad ${fTex} = ${m} ${e < 0 ? '-' : '+'} \frac{${Math.abs(e)}}{${ptex(Q)}}.$$`),
    tx(r`Completamos el cuadrado: $${ptex(Q)} = ${sq}$ (discriminante negativo). Con $\int \frac{dx}{(x-h)^2 + k^2} = \frac{1}{k}\arctan\frac{x-h}{k}$: $$\int \frac{${e}}{${sq}}\,dx = ${sumTex([[coef, `\\arctan${atanArg}`]])}.$$`,
      r`Completem el quadrat: $${ptex(Q)} = ${sq}$ (discriminant negatiu). Amb $\int \frac{dx}{(x-h)^2 + k^2} = \frac{1}{k}\arctan\frac{x-h}{k}$: $$\int \frac{${e}}{${sq}}\,dx = ${sumTex([[coef, `\\arctan${atanArg}`]])}.$$`),
    finalStep(resTex, f, Fn, xr, autoY([f, Fn], xr)),
  ];
  return {
    statement: tx(r`Calcula $$\int ${fTex}\,dx$$`, r`Calcula $$\int ${fTex}\,dx$$`),
    fields: [exprField(['Cociente de la división:', 'Quocient de la divisió:'], 'c(x) =', P(m)), primField(fStr, FStr, domain, resTex)],
    steps, meta: { f: fStr, F: FStr, domain },
  };
}

/** Cúbica entre (x − a)² (como 3b): P = (x + s)(x − a)² + α(x − a) + β */
function level3(rng: Rng): Problem {
  const a = rng.intNZ(-3, 3), s = rng.int(-4, 4), m = rng.pick([1, 1, 2, -1]);
  const al = rng.intNZ(-5, 5), be = rng.intNZ(-6, 6);
  const D = pmul(lin(a), lin(a));
  const c = P(m, s);
  const rem = padd(pscale(lin(a), al), P(be));
  const N = padd(pmul(c, D), rem);
  const fTex = `\\frac{${ptex(N)}}{${linPar(a)}^2}`;
  const resTex = sumTex([...polyIntTerms(c), [al, lnAbsTex(a)], fracOver(F(-be), linTex(a))]);
  const FStr = `${polyIntStr(c)} + ${al}*${lnAbsStr(a)} - (${be})/(x - (${a}))`;
  const fStr = ratStr(N, D);
  const domain = domainAvoiding([a]);
  const f = fnOf(fStr), Fn = fnOf(FStr);
  const xr = xrAround([a]);
  const steps: Step[] = [
    rule,
    tx(r`Dividimos $${ptex(N)}$ entre $${linPar(a)}^2 = ${ptex(D)}$ (división larga; ¡cuidado con los términos que faltan, que van con coeficiente $0$!). Sale $$c(x) = ${ptex(c)}, \qquad r(x) = ${ptex(rem)}.$$ Comprobación: $(${ptex(c)})(${ptex(D)}) + (${ptex(rem)}) = ${ptex(N)}$ ✓`,
      r`Dividim $${ptex(N)}$ entre $${linPar(a)}^2 = ${ptex(D)}$ (divisió llarga; compte amb els termes que falten, que van amb coeficient $0$!). Surt $$c(x) = ${ptex(c)}, \qquad r(x) = ${ptex(rem)}.$$ Comprovació: $(${ptex(c)})(${ptex(D)}) + (${ptex(rem)}) = ${ptex(N)}$ ✓`),
    S(L.tryDiv, <LongDivisionWidget P={N} Q={D} />),
    tx(r`Raíz doble: escribimos el resto en potencias de $${linTex(a)}$, $$${ptex(rem)} = ${kc(al)}${linPar(a)} ${be < 0 ? '-' : '+'} ${Math.abs(be)} \quad\Rightarrow\quad \frac{${ptex(rem)}}{${linPar(a)}^2} = \frac{${al}}{${linTex(a)}} + \frac{${be}}{${linPar(a)}^2}.$$`,
      r`Arrel doble: escrivim el residu en potències de $${linTex(a)}$, $$${ptex(rem)} = ${kc(al)}${linPar(a)} ${be < 0 ? '-' : '+'} ${Math.abs(be)} \quad\Rightarrow\quad \frac{${ptex(rem)}}{${linPar(a)}^2} = \frac{${al}}{${linTex(a)}} + \frac{${be}}{${linPar(a)}^2}.$$`),
    tx(r`$$\int ${fTex}\,dx = \int (${ptex(c)})\,dx + ${al}\int\frac{dx}{${linTex(a)}} + ${be}\int\frac{dx}{${linPar(a)}^2}$$ y $\int\frac{dx}{${linPar(a)}^2} = -\frac{1}{${linTex(a)}}$.`,
      r`$$\int ${fTex}\,dx = \int (${ptex(c)})\,dx + ${al}\int\frac{dx}{${linTex(a)}} + ${be}\int\frac{dx}{${linPar(a)}^2}$$ i $\int\frac{dx}{${linPar(a)}^2} = -\frac{1}{${linTex(a)}}$.`),
    finalStep(resTex, f, Fn, xr, autoY([f, Fn], xr)),
  ];
  return {
    statement: tx(r`Calcula $$\int ${fTex}\,dx$$`, r`Calcula $$\int ${fTex}\,dx$$`),
    fields: [
      exprField(['Cociente de la división:', 'Quocient de la divisió:'], 'c(x) =', c),
      exprField(['Resto:', 'Residu:'], 'r(x) =', rem),
      primField(fStr, FStr, domain, resTex),
    ],
    steps, meta: { f: fStr, F: FStr, domain },
  };
}

export const improperGen: Generator = {
  id: 'improper', block: 2, ex: [3],
  title: tx('Primero dividir', 'Primer dividir'),
  desc: tx(r`Como el ej. 3: fracción impropia $\Rightarrow$ cociente + resto, y después fracciones simples (logaritmo, arcotangente o $-\frac{1}{x-a}$).`, r`Com l’ex. 3: fracció impròpia $\Rightarrow$ quocient + residu, i després fraccions simples (logaritme, arctangent o $-\frac{1}{x-a}$).`),
  gen: (rng, level) => (level === 1 ? level1(rng) : level === 2 ? level2(rng) : level3(rng)),
};
