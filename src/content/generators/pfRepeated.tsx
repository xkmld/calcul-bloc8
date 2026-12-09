import { tx } from '../../i18n/lang';
import type { Generator, Level, Problem } from './types';
import type { Rng } from '../../core/random';
import { F } from '../../core/frac';
import { P, domainAvoiding, lin, linPar, linTex, lnAbsStr, lnAbsTex, padd, peval, pmul, pscale, ptex, sumTex, type Poly } from '../prim';
import { autoY, factorsTex, finalStep, fnOf, fracOver, letterOver, numField, primField, r, ratStr, xrAround } from './common';
import { kc } from './pfLinear';
import type { Step } from '../../core/StepReveal';
import { CoverUpWidget, LongDivisionWidget } from '../teach';
import { L, S } from '../shared';


/** (px+q)/(x−a)² = A/(x−a) + B/(x−a)² */
function single(a: number, A: number, B: number): Problem {
  const N = padd(pscale(lin(a), A), P(B));
  const D = pmul(lin(a), lin(a));
  const den2 = `${linPar(a)}^2`;
  const fTex = `\\frac{${ptex(N)}}{${den2}}`;
  const resTex = sumTex([[A, lnAbsTex(a)], fracOver(F(-B), linTex(a))]);
  const FStr = `${A}*${lnAbsStr(a)} - (${B})/(x - (${a}))`;
  const fStr = ratStr(N, D);
  const domain = domainAvoiding([a]);
  const f = fnOf(fStr), Fn = fnOf(FStr);
  const xr = xrAround([a]);
  const steps: Step[] = [
    tx(r`Raíz **doble** $x = ${a}$: $$${fTex} = ${letterOver('A', a)} + ${letterOver('B', a, 2)} \quad\Rightarrow\quad ${ptex(N)} = A${linPar(a)} + B.$$`,
      r`Arrel **doble** $x = ${a}$: $$${fTex} = ${letterOver('A', a)} + ${letterOver('B', a, 2)} \quad\Rightarrow\quad ${ptex(N)} = A${linPar(a)} + B.$$`),
    tx(r`Comparando el coeficiente de $x$: $A = ${A}$. Con $x = ${a}$: $B = ${B}$. (Es escribir el numerador en potencias de $${linTex(a)}$: $${ptex(N)} = ${kc(A)}${linPar(a)} ${B < 0 ? '-' : '+'} ${Math.abs(B)}$.)`,
      r`Comparant el coeficient de $x$: $A = ${A}$. Amb $x = ${a}$: $B = ${B}$. (És escriure el numerador en potències de $${linTex(a)}$: $${ptex(N)} = ${kc(A)}${linPar(a)} ${B < 0 ? '-' : '+'} ${Math.abs(B)}$.)`),
    tx(r`$$\int \frac{dx}{${linTex(a)}} = \ln|${linTex(a)}|, \qquad \int \frac{dx}{${den2}} = -\frac{1}{${linTex(a)}}.$$`, r`$$\int \frac{dx}{${linTex(a)}} = \ln|${linTex(a)}|, \qquad \int \frac{dx}{${den2}} = -\frac{1}{${linTex(a)}}.$$`),
    finalStep(resTex, f, Fn, xr, autoY([f, Fn], xr)),
  ];
  return {
    statement: tx(r`Calcula $$\int ${fTex}\,dx$$`, r`Calcula $$\int ${fTex}\,dx$$`),
    fields: [
      numField('A', F(A), tx(`Coeficientes de $\\displaystyle ${letterOver('A', a)} + ${letterOver('B', a, 2)}$:`, `Coeficients de $\\displaystyle ${letterOver('A', a)} + ${letterOver('B', a, 2)}$:`)),
      numField('B', F(B)),
      primField(fStr, FStr, domain, resTex),
    ],
    steps, meta: { f: fStr, F: FStr, domain },
  };
}

/** N/((x−a)²(x−b)) = A/(x−b) + B/(x−a) + C/(x−a)² */
function double(a: number, b: number, A: number, B: number, C: number, expanded: boolean): Problem {
  const N = padd(padd(pscale(pmul(lin(a), lin(a)), A), pscale(pmul(lin(a), lin(b)), B)), pscale(lin(b), C));
  const D = pmul(pmul(lin(a), lin(a)), lin(b));
  const facT = factorsTex([[a, 2], [b, 1]]);
  const fTex = `\\frac{${ptex(N)}}{${expanded ? ptex(D) : facT}}`;
  const decompT = `${letterOver('A', b)} + ${letterOver('B', a)} + ${letterOver('C', a, 2)}`;
  const resTex = sumTex([[A, lnAbsTex(b)], [B, lnAbsTex(a)], fracOver(F(-C), linTex(a))]);
  const FStr = `${A}*${lnAbsStr(b)} + ${B}*${lnAbsStr(a)} - (${C})/(x - (${a}))`;
  const fStr = ratStr(N, D);
  const domain = domainAvoiding([a, b]);
  const f = fnOf(fStr), Fn = fnOf(FStr);
  const xr = xrAround([a, b]);
  const N2 = N.length === 3 ? N[0].n : 0;
  const Nb = peval(N, b), Na = peval(N, a);
  const steps: Step[] = [];
  if (expanded) {
    const c = D.map((x) => x.n);
    const b1 = c[1] + a, b2 = c[2] + a * b1;
    steps.push(tx(
      r`Factorizamos el denominador. Probando divisores de $${c[3]}$, $x = ${a}$ es raíz. **Ruffini:** $$\begin{array}{c|rrrr} & 1 & ${c[1]} & ${c[2]} & ${c[3]} \\ ${a} & & ${a} & ${a * b1} & ${a * b2} \\ \hline & 1 & ${b1} & ${b2} & 0 \end{array}$$ y $${ptex(P(1, b1, b2))} = ${factorsTex([[a, 1], [b, 1]])}$: $x = ${a}$ es raíz **doble**, $$${ptex(D)} = ${facT}.$$`,
      r`Factoritzem el denominador. Provant divisors de $${c[3]}$, $x = ${a}$ és arrel. **Ruffini:** $$\begin{array}{c|rrrr} & 1 & ${c[1]} & ${c[2]} & ${c[3]} \\ ${a} & & ${a} & ${a * b1} & ${a * b2} \\ \hline & 1 & ${b1} & ${b2} & 0 \end{array}$$ i $${ptex(P(1, b1, b2))} = ${factorsTex([[a, 1], [b, 1]])}$: $x = ${a}$ és arrel **doble**, $$${ptex(D)} = ${facT}.$$`,
    ));
  }
  steps.push(tx(
    r`A la raíz doble $x = ${a}$ le tocan dos fracciones: $$\frac{${ptex(N)}}{${facT}} = ${decompT}$$ $$${ptex(N)} = A${linPar(a)}^2 + B${factorsTex([[a, 1], [b, 1]])} + C${linPar(b)}$$`,
    r`A l’arrel doble $x = ${a}$ li toquen dues fraccions: $$\frac{${ptex(N)}}{${facT}} = ${decompT}$$ $$${ptex(N)} = A${linPar(a)}^2 + B${factorsTex([[a, 1], [b, 1]])} + C${linPar(b)}$$`,
  ));
  steps.push(tx(
    r`$$\begin{aligned} x = ${b}:&\quad ${Nb} = ${kc((b - a) ** 2)}A &&\Rightarrow A = ${A} \\ x = ${a}:&\quad ${Na} = ${kc(a - b)}C &&\Rightarrow C = ${C} \\ [x^2]:&\quad ${N2} = A + B &&\Rightarrow B = ${B} \end{aligned}$$`,
    r`$$\begin{aligned} x = ${b}:&\quad ${Nb} = ${kc((b - a) ** 2)}A &&\Rightarrow A = ${A} \\ x = ${a}:&\quad ${Na} = ${kc(a - b)}C &&\Rightarrow C = ${C} \\ [x^2]:&\quad ${N2} = A + B &&\Rightarrow B = ${B} \end{aligned}$$`,
  ));
  const extra = [0, 1, -1, 2, -2].find((x) => x !== a && x !== b)!;
  steps.push(S(L.tryCover, <CoverUpWidget N={N} terms={[{ name: 'A', factors: [[a, 2]] }, { name: 'B', factors: [[a, 1], [b, 1]] }, { name: 'C', factors: [[b, 1]] }]} xs={[b, a, extra]} />));
  steps.push(tx(
    r`Las de grado 1 dan logaritmos y la del cuadrado, $\int \frac{dx}{${linPar(a)}^2} = -\frac{1}{${linTex(a)}}$: $$\int ${fTex}\,dx = ${resTex} + C$$`,
    r`Les de grau 1 donen logaritmes i la del quadrat, $\int \frac{dx}{${linPar(a)}^2} = -\frac{1}{${linTex(a)}}$: $$\int ${fTex}\,dx = ${resTex} + C$$`,
  ));
  steps.push(finalStep(resTex, f, Fn, xr, autoY([f, Fn], xr)));
  return {
    statement: tx(r`Calcula $$\int ${fTex}\,dx$$`, r`Calcula $$\int ${fTex}\,dx$$`),
    fields: [
      numField('A', F(A), tx(`Coeficientes de $\\displaystyle ${decompT}$:`, `Coeficients de $\\displaystyle ${decompT}$:`)),
      numField('B', F(B)), numField('C', F(C)),
      primField(fStr, FStr, domain, resTex),
    ],
    steps, meta: { f: fStr, F: FStr, domain },
  };
}

function gen(rng: Rng, level: Level): Problem {
  if (level === 1) return single(rng.int(-5, 5), rng.intNZ(-6, 6), rng.intNZ(-8, 8));
  const a = rng.intNZ(-3, 3);
  let b = rng.int(-4, 4);
  while (b === a || (level === 3 && b === 0)) b = rng.int(-4, 4);
  return double(a, b, rng.intNZ(-4, 4), rng.intNZ(-4, 4), rng.intNZ(-5, 5), level === 3);
}

export const pfRepeatedGen: Generator = {
  id: 'pfRepeated', block: 1, ex: [2],
  title: tx('Raíces dobles', 'Arrels dobles'),
  desc: tx(r`Como el 2c: una raíz doble da $\frac{A}{x-a} + \frac{B}{(x-a)^2}$ y $\int \frac{dx}{(x-a)^2} = -\frac{1}{x-a}$. Nivel 3: hay que factorizar el denominador.`, r`Com el 2c: una arrel doble dona $\frac{A}{x-a} + \frac{B}{(x-a)^2}$ i $\int \frac{dx}{(x-a)^2} = -\frac{1}{x-a}$. Nivell 3: cal factoritzar el denominador.`),
  gen,
};
