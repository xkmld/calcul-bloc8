import { tx } from '../../i18n/lang';
import type { Exercise } from '../types';
import { L, PrimPlot, S } from '../shared';
import { CoverUpWidget } from '../teach';
import { P } from '../prim';
import { PartialFractionsWidget, PrimitiveWidget } from '../widgets';

const r = String.raw;
const ln = Math.log, abs = Math.abs, atan = Math.atan;

const lnRule = tx(
  r`Integrales que vamos a usar: $$\int \frac{dx}{x-a} = \ln|x-a| + C, \qquad \int \frac{dx}{(x-a)^2} = -\frac{1}{x-a} + C, \qquad \int \frac{g'(x)}{g(x)}\,dx = \ln|g(x)| + C, \qquad \int \frac{dx}{x^2+a^2} = \frac{1}{a}\arctan\frac{x}{a} + C.$$`,
  r`Integrals que farem servir: $$\int \frac{dx}{x-a} = \ln|x-a| + C, \qquad \int \frac{dx}{(x-a)^2} = -\frac{1}{x-a} + C, \qquad \int \frac{g'(x)}{g(x)}\,dx = \ln|g(x)| + C, \qquad \int \frac{dx}{x^2+a^2} = \frac{1}{a}\arctan\frac{x}{a} + C.$$`,
);

const coverUp = tx(
  r`**Truco para los coeficientes:** quitamos denominadores y damos a $x$ el valor de cada raíz; así se anulan todos los términos menos uno.`,
  r`**Truc per als coeficients:** traiem denominadors i donem a $x$ el valor de cada arrel; així s’anul·len tots els termes menys un.`,
);

// ---------- Ejercicio 1 ----------
const f1a = (x: number) => (9 * x - 6) / ((x - 1) * (x + 2));
const F1a = (x: number) => ln(abs(x - 1)) + 8 * ln(abs(x + 2));
const f1b = (x: number) => (2 * x + 14) / (x * x - 2 * x - 8);
const F1b = (x: number) => (11 / 3) * ln(abs(x - 4)) - (5 / 3) * ln(abs(x + 2));
const f1c = (x: number) => (7 * x + 19) / (x * x + 4);
const F1c = (x: number) => 3.5 * ln(x * x + 4) + 9.5 * atan(x / 2);
const f1d = (x: number) => (4 * x - 5) / (x * x - 3 * x + 2);
const F1d = (x: number) => ln(abs(x - 1)) + 3 * ln(abs(x - 2));

export const ex1: Exercise = {
  n: 1, block: 1,
  title: tx('Denominadores de grado 2', 'Denominadors de grau 2'),
  intro: tx('Calcula las primitivas siguientes:', 'Calculeu les primitives següents:'),
  gens: ['pfLinear', 'pfQuadratic'],
  widget: <PrimitiveWidget />,
  parts: [
    {
      id: 'a',
      statement: tx(r`$$\int \frac{9x-6}{(x-1)(x+2)}\,dx$$`, r`$$\int \frac{9x-6}{(x-1)(x+2)}\,dx$$`),
      widget: <PartialFractionsWidget a={1} b={-2} f={f1a} fTex={r`\frac{9x-6}{(x-1)(x+2)}`} xr={[-6, 6]} yr={[-20, 20]} />,
      fields: [
        { kind: 'number', label: tx(r`Coeficientes de $\dfrac{A}{x-1} + \dfrac{B}{x+2}$:`, r`Coeficients de $\dfrac{A}{x-1} + \dfrac{B}{x+2}$:`), prefixTex: 'A =', want: 1, wantTex: '1' },
        { kind: 'number', prefixTex: 'B =', want: 8, wantTex: '8' },
        { kind: 'primitive', label: L.prim, prefixTex: 'F(x) =', f: f1a, want: F1a, domain: [{ a: -8, b: -2.2 }, { a: -1.8, b: 0.8 }, { a: 1.2, b: 8 }], wantTex: r`\ln|x-1| + 8\ln|x+2| + C` },
      ],
      steps: [
        lnRule,
        tx(r`Es una función **racional** con el grado del numerador (1) **menor** que el del denominador (2), y el denominador ya está factorizado con dos raíces reales distintas, $x = 1$ y $x = -2$. Descomponemos en **fracciones simples**: $$\frac{9x-6}{(x-1)(x+2)} = \frac{A}{x-1} + \frac{B}{x+2}.$$`,
          r`És una funció **racional** amb el grau del numerador (1) **més petit** que el del denominador (2), i el denominador ja està factoritzat amb dues arrels reals diferents, $x = 1$ i $x = -2$. Descomponem en **fraccions simples**: $$\frac{9x-6}{(x-1)(x+2)} = \frac{A}{x-1} + \frac{B}{x+2}.$$`),
        tx(r`${coverUp.es} $$9x - 6 = A(x+2) + B(x-1)$$ $$\begin{aligned} x = 1:&\quad 3 = 3A &&\Rightarrow A = 1 \\ x = -2:&\quad -24 = -3B &&\Rightarrow B = 8 \end{aligned}$$`,
          r`${coverUp.ca} $$9x - 6 = A(x+2) + B(x-1)$$ $$\begin{aligned} x = 1:&\quad 3 = 3A &&\Rightarrow A = 1 \\ x = -2:&\quad -24 = -3B &&\Rightarrow B = 8 \end{aligned}$$`),
        S(L.tryCover, <CoverUpWidget N={P(9, -6)} terms={[{ name: 'A', factors: [[-2, 1]] }, { name: 'B', factors: [[1, 1]] }]} xs={[1, -2]} />),
        tx(r`Integramos cada fracción: $$\int \frac{9x-6}{(x-1)(x+2)}\,dx = \int \frac{dx}{x-1} + 8\int \frac{dx}{x+2} = \boxed{\ln|x-1| + 8\ln|x+2| + C}$$`,
          r`Integrem cada fracció: $$\int \frac{9x-6}{(x-1)(x+2)}\,dx = \int \frac{dx}{x-1} + 8\int \frac{dx}{x+2} = \boxed{\ln|x-1| + 8\ln|x+2| + C}$$`),
        S(tx(r`**Comprobación:** derivando, $\dfrac{1}{x-1} + \dfrac{8}{x+2} = \dfrac{(x+2) + 8(x-1)}{(x-1)(x+2)} = \dfrac{9x-6}{(x-1)(x+2)}$ ✓. ${L.plotNote.es}`, r`**Comprovació:** derivant, $\dfrac{1}{x-1} + \dfrac{8}{x+2} = \dfrac{(x+2) + 8(x-1)}{(x-1)(x+2)} = \dfrac{9x-6}{(x-1)(x+2)}$ ✓. ${L.plotNote.ca}`),
          <PrimPlot f={f1a} F={F1a} yr={[-8, 10]} />),
      ],
    },
    {
      id: 'b',
      statement: tx(r`$$\int \frac{2x+14}{x^2-2x-8}\,dx$$`, r`$$\int \frac{2x+14}{x^2-2x-8}\,dx$$`),
      fields: [
        { kind: 'number', label: tx(r`Coeficientes de $\dfrac{A}{x-4} + \dfrac{B}{x+2}$:`, r`Coeficients de $\dfrac{A}{x-4} + \dfrac{B}{x+2}$:`), prefixTex: 'A =', want: 11 / 3, wantTex: r`\frac{11}{3}` },
        { kind: 'number', prefixTex: 'B =', want: -5 / 3, wantTex: r`-\frac{5}{3}` },
        { kind: 'primitive', label: L.prim, prefixTex: 'F(x) =', f: f1b, want: F1b, domain: [{ a: -8, b: -2.2 }, { a: -1.8, b: 3.8 }, { a: 4.2, b: 10 }], wantTex: r`\frac{11}{3}\ln|x-4| - \frac{5}{3}\ln|x+2| + C` },
      ],
      steps: [
        tx(r`Grado del numerador $<$ grado del denominador. **Factorizamos** el denominador: $$x^2 - 2x - 8 = 0 \iff x = \frac{2 \pm \sqrt{4 + 32}}{2} = \frac{2 \pm 6}{2} \iff x = 4,\ x = -2,$$ luego $x^2 - 2x - 8 = (x-4)(x+2)$.`,
          r`Grau del numerador $<$ grau del denominador. **Factoritzem** el denominador: $$x^2 - 2x - 8 = 0 \iff x = \frac{2 \pm \sqrt{4 + 32}}{2} = \frac{2 \pm 6}{2} \iff x = 4,\ x = -2,$$ per tant $x^2 - 2x - 8 = (x-4)(x+2)$.`),
        tx(r`$$\frac{2x+14}{(x-4)(x+2)} = \frac{A}{x-4} + \frac{B}{x+2} \quad\Rightarrow\quad 2x + 14 = A(x+2) + B(x-4)$$ $$\begin{aligned} x = 4:&\quad 22 = 6A &&\Rightarrow A = \tfrac{11}{3} \\ x = -2:&\quad 10 = -6B &&\Rightarrow B = -\tfrac{5}{3} \end{aligned}$$`,
          r`$$\frac{2x+14}{(x-4)(x+2)} = \frac{A}{x-4} + \frac{B}{x+2} \quad\Rightarrow\quad 2x + 14 = A(x+2) + B(x-4)$$ $$\begin{aligned} x = 4:&\quad 22 = 6A &&\Rightarrow A = \tfrac{11}{3} \\ x = -2:&\quad 10 = -6B &&\Rightarrow B = -\tfrac{5}{3} \end{aligned}$$`),
        S(L.tryCover, <CoverUpWidget N={P(2, 14)} terms={[{ name: 'A', factors: [[-2, 1]] }, { name: 'B', factors: [[4, 1]] }]} xs={[4, -2]} />),
        tx(r`Los coeficientes son fracciones: no pasa nada. $$\int \frac{2x+14}{x^2-2x-8}\,dx = \frac{11}{3}\int\frac{dx}{x-4} - \frac{5}{3}\int\frac{dx}{x+2} = \boxed{\frac{11}{3}\ln|x-4| - \frac{5}{3}\ln|x+2| + C}$$`,
          r`Els coeficients són fraccions: no passa res. $$\int \frac{2x+14}{x^2-2x-8}\,dx = \frac{11}{3}\int\frac{dx}{x-4} - \frac{5}{3}\int\frac{dx}{x+2} = \boxed{\frac{11}{3}\ln|x-4| - \frac{5}{3}\ln|x+2| + C}$$`),
        S(tx(r`**Comprobación:** $\dfrac{11/3}{x-4} - \dfrac{5/3}{x+2} = \dfrac{\frac{11}{3}(x+2) - \frac{5}{3}(x-4)}{(x-4)(x+2)} = \dfrac{2x + 14}{x^2-2x-8}$ ✓`, r`**Comprovació:** $\dfrac{11/3}{x-4} - \dfrac{5/3}{x+2} = \dfrac{\frac{11}{3}(x+2) - \frac{5}{3}(x-4)}{(x-4)(x+2)} = \dfrac{2x + 14}{x^2-2x-8}$ ✓`),
          <PrimPlot f={f1b} F={F1b} xr={[-6, 9]} yr={[-8, 10]} />),
      ],
    },
    {
      id: 'c',
      statement: tx(r`$$\int \frac{7x+19}{x^2+4}\,dx$$`, r`$$\int \frac{7x+19}{x^2+4}\,dx$$`),
      fields: [
        { kind: 'primitive', label: L.prim, prefixTex: 'F(x) =', f: f1c, want: F1c, domain: [{ a: -8, b: 8 }], wantTex: r`\frac{7}{2}\ln(x^2+4) + \frac{19}{2}\arctan\frac{x}{2} + C` },
      ],
      steps: [
        lnRule,
        tx(r`Ahora el denominador **no tiene raíces reales** ($x^2 + 4 > 0$ siempre): no se puede descomponer más. Separamos el numerador en una parte que sea la **derivada del denominador** ($(x^2+4)' = 2x$) y una constante: $$\frac{7x+19}{x^2+4} = \frac{7}{2}\cdot\frac{2x}{x^2+4} + \frac{19}{x^2+4}.$$`,
          r`Ara el denominador **no té arrels reals** ($x^2 + 4 > 0$ sempre): no es pot descompondre més. Separem el numerador en una part que sigui la **derivada del denominador** ($(x^2+4)' = 2x$) i una constant: $$\frac{7x+19}{x^2+4} = \frac{7}{2}\cdot\frac{2x}{x^2+4} + \frac{19}{x^2+4}.$$`),
        tx(r`**Parte logarítmica:** $$\frac{7}{2}\int \frac{2x}{x^2+4}\,dx = \frac{7}{2}\ln(x^2+4)$$ (sin valor absoluto: $x^2 + 4$ es positivo).`,
          r`**Part logarítmica:** $$\frac{7}{2}\int \frac{2x}{x^2+4}\,dx = \frac{7}{2}\ln(x^2+4)$$ (sense valor absolut: $x^2 + 4$ és positiu).`),
        tx(r`**Parte arcotangente:** con $a = 2$, $$19\int \frac{dx}{x^2+2^2} = 19\cdot\frac{1}{2}\arctan\frac{x}{2} = \frac{19}{2}\arctan\frac{x}{2}.$$ (Si no recuerdas la fórmula: sacando factor $4$, $\frac{1}{x^2+4} = \frac{1}{4}\cdot\frac{1}{(x/2)^2+1}$, y con $t = x/2$, $dx = 2\,dt$.)`,
          r`**Part arctangent:** amb $a = 2$, $$19\int \frac{dx}{x^2+2^2} = 19\cdot\frac{1}{2}\arctan\frac{x}{2} = \frac{19}{2}\arctan\frac{x}{2}.$$ (Si no recordes la fórmula: traient factor $4$, $\frac{1}{x^2+4} = \frac{1}{4}\cdot\frac{1}{(x/2)^2+1}$, i amb $t = x/2$, $dx = 2\,dt$.)`),
        S(tx(r`$$\boxed{\int \frac{7x+19}{x^2+4}\,dx = \frac{7}{2}\ln(x^2+4) + \frac{19}{2}\arctan\frac{x}{2} + C}$$`, r`$$\boxed{\int \frac{7x+19}{x^2+4}\,dx = \frac{7}{2}\ln(x^2+4) + \frac{19}{2}\arctan\frac{x}{2} + C}$$`),
          <PrimPlot f={f1c} F={F1c} xr={[-10, 10]} yr={[-6, 26]} />),
      ],
    },
    {
      id: 'd',
      statement: tx(r`$$\int \frac{4x-5}{x^2-3x+2}\,dx$$`, r`$$\int \frac{4x-5}{x^2-3x+2}\,dx$$`),
      fields: [
        { kind: 'number', label: tx(r`Coeficientes de $\dfrac{A}{x-1} + \dfrac{B}{x-2}$:`, r`Coeficients de $\dfrac{A}{x-1} + \dfrac{B}{x-2}$:`), prefixTex: 'A =', want: 1, wantTex: '1' },
        { kind: 'number', prefixTex: 'B =', want: 3, wantTex: '3' },
        { kind: 'primitive', label: L.prim, prefixTex: 'F(x) =', f: f1d, want: F1d, domain: [{ a: -6, b: 0.8 }, { a: 1.2, b: 1.8 }, { a: 2.2, b: 8 }], wantTex: r`\ln|x-1| + 3\ln|x-2| + C` },
      ],
      steps: [
        tx(r`Factorizamos: $x^2 - 3x + 2 = 0 \iff x = \dfrac{3 \pm 1}{2}$, es decir $x = 1$ y $x = 2$: $$x^2 - 3x + 2 = (x-1)(x-2).$$`, r`Factoritzem: $x^2 - 3x + 2 = 0 \iff x = \dfrac{3 \pm 1}{2}$, és a dir $x = 1$ i $x = 2$: $$x^2 - 3x + 2 = (x-1)(x-2).$$`),
        tx(r`$$\frac{4x-5}{(x-1)(x-2)} = \frac{A}{x-1} + \frac{B}{x-2} \quad\Rightarrow\quad 4x - 5 = A(x-2) + B(x-1)$$ $$\begin{aligned} x = 1:&\quad -1 = -A &&\Rightarrow A = 1 \\ x = 2:&\quad 3 = B &&\Rightarrow B = 3 \end{aligned}$$`,
          r`$$\frac{4x-5}{(x-1)(x-2)} = \frac{A}{x-1} + \frac{B}{x-2} \quad\Rightarrow\quad 4x - 5 = A(x-2) + B(x-1)$$ $$\begin{aligned} x = 1:&\quad -1 = -A &&\Rightarrow A = 1 \\ x = 2:&\quad 3 = B &&\Rightarrow B = 3 \end{aligned}$$`),
        S(L.tryCover, <CoverUpWidget N={P(4, -5)} terms={[{ name: 'A', factors: [[2, 1]] }, { name: 'B', factors: [[1, 1]] }]} xs={[1, 2]} />),
        S(tx(r`$$\int \frac{4x-5}{x^2-3x+2}\,dx = \int\frac{dx}{x-1} + 3\int\frac{dx}{x-2} = \boxed{\ln|x-1| + 3\ln|x-2| + C}$$ Ojo: aunque el numerador $4x - 5$ «se parece» a la derivada del denominador $2x - 3$, **no** es múltiplo suyo, así que no sale un único logaritmo.`,
          r`$$\int \frac{4x-5}{x^2-3x+2}\,dx = \int\frac{dx}{x-1} + 3\int\frac{dx}{x-2} = \boxed{\ln|x-1| + 3\ln|x-2| + C}$$ Compte: encara que el numerador $4x - 5$ «s’assembla» a la derivada del denominador $2x - 3$, **no** n’és múltiple, així que no surt un únic logaritme.`),
          <PrimPlot f={f1d} F={F1d} xr={[-3, 5]} yr={[-8, 8]} />),
      ],
    },
  ],
};

// ---------- Ejercicio 2 ----------
const f2a = (x: number) => 13 / ((x + 4) * (x - 3));
const F2a = (x: number) => (13 / 7) * (ln(abs(x - 3)) - ln(abs(x + 4)));
const f2b = (x: number) => (x * x - 5) / (x ** 3 - 19 * x - 30);
const F2b = (x: number) => (5 / 14) * ln(abs(x - 5)) + (1 / 7) * ln(abs(x + 2)) + 0.5 * ln(abs(x + 3));
const f2c = (x: number) => (x * x - 5) / ((x + 2) ** 2 * (x + 1));
const F2c = (x: number) => -4 * ln(abs(x + 1)) + 5 * ln(abs(x + 2)) - 1 / (x + 2);
const f2d = (x: number) => x / ((x + 1) ** 2 + 4);
const F2d = (x: number) => 0.5 * ln((x + 1) ** 2 + 4) - 0.5 * atan((x + 1) / 2);
const f2e = (x: number) => (x - 5) / ((x * x + 6 * x + 10) * (x + 1));
const F2e = (x: number) => -1.2 * ln(abs(x + 1)) + 0.6 * ln(x * x + 6 * x + 10) + 3.4 * atan(x + 3);

const dupNote = tx(
  r`⚠️ **Nota:** en la hoja, los apartados (d) y (f) tienen **exactamente el mismo enunciado**. Aquí lo resolvemos por otro camino (sin cambio de variable) y comprobamos que sale lo mismo.`,
  r`⚠️ **Nota:** al full, els apartats (d) i (f) tenen **exactament el mateix enunciat**. Aquí el resolem per un altre camí (sense canvi de variable) i comprovem que surt el mateix.`,
);

export const ex2: Exercise = {
  n: 2, block: 1,
  title: tx('Raíces simples, dobles y complejas', 'Arrels simples, dobles i complexes'),
  intro: tx('Calcula las primitivas de las funciones siguientes:', 'Calculeu les primitives de les funcions següents:'),
  gens: ['pfLinear', 'pfRepeated', 'pfQuadratic'],
  parts: [
    {
      id: 'a',
      statement: tx(r`$$f(x) = \frac{13}{(x+4)(x-3)}$$`, r`$$f(x) = \frac{13}{(x+4)(x-3)}$$`),
      fields: [
        { kind: 'number', label: tx(r`Coeficientes de $\dfrac{A}{x+4} + \dfrac{B}{x-3}$:`, r`Coeficients de $\dfrac{A}{x+4} + \dfrac{B}{x-3}$:`), prefixTex: 'A =', want: -13 / 7, wantTex: r`-\frac{13}{7}` },
        { kind: 'number', prefixTex: 'B =', want: 13 / 7, wantTex: r`\frac{13}{7}` },
        { kind: 'primitive', label: L.prim, prefixTex: 'F(x) =', f: f2a, want: F2a, domain: [{ a: -10, b: -4.2 }, { a: -3.8, b: 2.8 }, { a: 3.2, b: 10 }], wantTex: r`\frac{13}{7}\ln|x-3| - \frac{13}{7}\ln|x+4| + C` },
      ],
      steps: [
        tx(r`Numerador constante (grado 0) y denominador factorizado con raíces simples $-4$ y $3$: $$\frac{13}{(x+4)(x-3)} = \frac{A}{x+4} + \frac{B}{x-3} \quad\Rightarrow\quad 13 = A(x-3) + B(x+4).$$`,
          r`Numerador constant (grau 0) i denominador factoritzat amb arrels simples $-4$ i $3$: $$\frac{13}{(x+4)(x-3)} = \frac{A}{x+4} + \frac{B}{x-3} \quad\Rightarrow\quad 13 = A(x-3) + B(x+4).$$`),
        tx(r`$$\begin{aligned} x = 3:&\quad 13 = 7B &&\Rightarrow B = \tfrac{13}{7} \\ x = -4:&\quad 13 = -7A &&\Rightarrow A = -\tfrac{13}{7} \end{aligned}$$`, r`$$\begin{aligned} x = 3:&\quad 13 = 7B &&\Rightarrow B = \tfrac{13}{7} \\ x = -4:&\quad 13 = -7A &&\Rightarrow A = -\tfrac{13}{7} \end{aligned}$$`),
        S(L.tryCover, <CoverUpWidget N={P(13)} terms={[{ name: 'A', factors: [[3, 1]] }, { name: 'B', factors: [[-4, 1]] }]} xs={[3, -4]} />),
        S(tx(r`$$\int f(x)\,dx = \frac{13}{7}\ln|x-3| - \frac{13}{7}\ln|x+4| + C = \boxed{\frac{13}{7}\ln\left|\frac{x-3}{x+4}\right| + C}$$ (las dos formas son la misma, por las propiedades del logaritmo).`,
          r`$$\int f(x)\,dx = \frac{13}{7}\ln|x-3| - \frac{13}{7}\ln|x+4| + C = \boxed{\frac{13}{7}\ln\left|\frac{x-3}{x+4}\right| + C}$$ (les dues formes són la mateixa, per les propietats del logaritme).`),
          <PrimPlot f={f2a} F={F2a} xr={[-9, 8]} yr={[-6, 6]} />),
      ],
    },
    {
      id: 'b',
      statement: tx(r`$$f(x) = \frac{x^2-5}{x^3-19x-30}$$`, r`$$f(x) = \frac{x^2-5}{x^3-19x-30}$$`),
      fields: [
        { kind: 'list', label: tx('Raíces del denominador (separadas por comas):', 'Arrels del denominador (separades per comes):'), want: [5, -2, -3], wantTex: '5,\\ -2,\\ -3' },
        { kind: 'number', label: tx(r`Coeficientes de $\dfrac{A}{x-5} + \dfrac{B}{x+2} + \dfrac{C}{x+3}$:`, r`Coeficients de $\dfrac{A}{x-5} + \dfrac{B}{x+2} + \dfrac{C}{x+3}$:`), prefixTex: 'A =', want: 5 / 14, wantTex: r`\frac{5}{14}` },
        { kind: 'number', prefixTex: 'B =', want: 1 / 7, wantTex: r`\frac{1}{7}` },
        { kind: 'number', prefixTex: 'C =', want: 1 / 2, wantTex: r`\frac{1}{2}` },
        { kind: 'primitive', label: L.prim, prefixTex: 'F(x) =', f: f2b, want: F2b, domain: [{ a: -9, b: -3.2 }, { a: -2.8, b: -2.2 }, { a: -1.8, b: 4.8 }, { a: 5.2, b: 11 }], wantTex: r`\frac{5}{14}\ln|x-5| + \frac{1}{7}\ln|x+2| + \frac{1}{2}\ln|x+3| + C` },
      ],
      steps: [
        tx(r`Hay que **factorizar** el denominador de grado 3. Las raíces enteras, si las hay, dividen al término independiente $-30$: probamos $\pm1, \pm2, \pm3, \pm5, \dots$ $$x = 5:\quad 125 - 95 - 30 = 0\ \checkmark$$`,
          r`Cal **factoritzar** el denominador de grau 3. Les arrels enteres, si n’hi ha, divideixen el terme independent $-30$: provem $\pm1, \pm2, \pm3, \pm5, \dots$ $$x = 5:\quad 125 - 95 - 30 = 0\ \checkmark$$`),
        tx(r`**Ruffini** con $x = 5$ (¡no olvides el $0$ del término en $x^2$!): $$\begin{array}{c|rrrr} & 1 & 0 & -19 & -30 \\ 5 & & 5 & 25 & 30 \\ \hline & 1 & 5 & 6 & 0 \end{array}$$ Así $x^3 - 19x - 30 = (x-5)(x^2+5x+6) = (x-5)(x+2)(x+3)$.`,
          r`**Ruffini** amb $x = 5$ (no oblidis el $0$ del terme en $x^2$!): $$\begin{array}{c|rrrr} & 1 & 0 & -19 & -30 \\ 5 & & 5 & 25 & 30 \\ \hline & 1 & 5 & 6 & 0 \end{array}$$ Així $x^3 - 19x - 30 = (x-5)(x^2+5x+6) = (x-5)(x+2)(x+3)$.`),
        tx(r`$$\frac{x^2-5}{(x-5)(x+2)(x+3)} = \frac{A}{x-5} + \frac{B}{x+2} + \frac{C}{x+3}$$ $$x^2 - 5 = A(x+2)(x+3) + B(x-5)(x+3) + C(x-5)(x+2)$$ $$\begin{aligned} x = 5:&\quad 20 = 56A &&\Rightarrow A = \tfrac{5}{14} \\ x = -2:&\quad -1 = -7B &&\Rightarrow B = \tfrac{1}{7} \\ x = -3:&\quad 4 = 8C &&\Rightarrow C = \tfrac{1}{2} \end{aligned}$$ Control rápido: el coeficiente de $x^2$ da $A + B + C = \frac{5}{14} + \frac{2}{14} + \frac{7}{14} = 1$ ✓`,
          r`$$\frac{x^2-5}{(x-5)(x+2)(x+3)} = \frac{A}{x-5} + \frac{B}{x+2} + \frac{C}{x+3}$$ $$x^2 - 5 = A(x+2)(x+3) + B(x-5)(x+3) + C(x-5)(x+2)$$ $$\begin{aligned} x = 5:&\quad 20 = 56A &&\Rightarrow A = \tfrac{5}{14} \\ x = -2:&\quad -1 = -7B &&\Rightarrow B = \tfrac{1}{7} \\ x = -3:&\quad 4 = 8C &&\Rightarrow C = \tfrac{1}{2} \end{aligned}$$ Control ràpid: el coeficient de $x^2$ dona $A + B + C = \frac{5}{14} + \frac{2}{14} + \frac{7}{14} = 1$ ✓`),
        S(L.tryCover, <CoverUpWidget N={P(1, 0, -5)} terms={[{ name: 'A', factors: [[-2, 1], [-3, 1]] }, { name: 'B', factors: [[5, 1], [-3, 1]] }, { name: 'C', factors: [[5, 1], [-2, 1]] }]} xs={[5, -2, -3]} />),
        S(tx(r`$$\boxed{\int f(x)\,dx = \frac{5}{14}\ln|x-5| + \frac{1}{7}\ln|x+2| + \frac{1}{2}\ln|x+3| + C}$$`, r`$$\boxed{\int f(x)\,dx = \frac{5}{14}\ln|x-5| + \frac{1}{7}\ln|x+2| + \frac{1}{2}\ln|x+3| + C}$$`),
          <PrimPlot f={f2b} F={F2b} xr={[-6, 8]} yr={[-5, 5]} />),
      ],
    },
    {
      id: 'c',
      statement: tx(r`$$f(x) = \frac{x^2-5}{(x+2)^2(x+1)}$$`, r`$$f(x) = \frac{x^2-5}{(x+2)^2(x+1)}$$`),
      fields: [
        { kind: 'number', label: tx(r`Coeficientes de $\dfrac{A}{x+1} + \dfrac{B}{x+2} + \dfrac{C}{(x+2)^2}$:`, r`Coeficients de $\dfrac{A}{x+1} + \dfrac{B}{x+2} + \dfrac{C}{(x+2)^2}$:`), prefixTex: 'A =', want: -4, wantTex: '-4' },
        { kind: 'number', prefixTex: 'B =', want: 5, wantTex: '5' },
        { kind: 'number', prefixTex: 'C =', want: 1, wantTex: '1' },
        { kind: 'primitive', label: L.prim, prefixTex: 'F(x) =', f: f2c, want: F2c, domain: [{ a: -9, b: -2.2 }, { a: -1.8, b: -1.2 }, { a: -0.8, b: 7 }], wantTex: r`-4\ln|x+1| + 5\ln|x+2| - \frac{1}{x+2} + C` },
      ],
      steps: [
        tx(r`$x = -2$ es una raíz **doble**: le corresponden **dos** fracciones, una con $(x+2)$ y otra con $(x+2)^2$: $$\frac{x^2-5}{(x+2)^2(x+1)} = \frac{A}{x+1} + \frac{B}{x+2} + \frac{C}{(x+2)^2}$$ $$x^2 - 5 = A(x+2)^2 + B(x+1)(x+2) + C(x+1)$$`,
          r`$x = -2$ és una arrel **doble**: li corresponen **dues** fraccions, una amb $(x+2)$ i una altra amb $(x+2)^2$: $$\frac{x^2-5}{(x+2)^2(x+1)} = \frac{A}{x+1} + \frac{B}{x+2} + \frac{C}{(x+2)^2}$$ $$x^2 - 5 = A(x+2)^2 + B(x+1)(x+2) + C(x+1)$$`),
        tx(r`Con las raíces salen $A$ y $C$; para $B$ comparamos el coeficiente de $x^2$ (o damos otro valor, como $x = 0$): $$\begin{aligned} x = -1:&\quad -4 = A &&\Rightarrow A = -4 \\ x = -2:&\quad -1 = -C &&\Rightarrow C = 1 \\ [x^2]:&\quad 1 = A + B &&\Rightarrow B = 5 \end{aligned}$$ Control con $x = 0$: $-5 = 4A + 2B + C = -16 + 10 + 1$ ✓`,
          r`Amb les arrels surten $A$ i $C$; per a $B$ comparem el coeficient de $x^2$ (o donem un altre valor, com $x = 0$): $$\begin{aligned} x = -1:&\quad -4 = A &&\Rightarrow A = -4 \\ x = -2:&\quad -1 = -C &&\Rightarrow C = 1 \\ [x^2]:&\quad 1 = A + B &&\Rightarrow B = 5 \end{aligned}$$ Control amb $x = 0$: $-5 = 4A + 2B + C = -16 + 10 + 1$ ✓`),
        S(L.tryCover, <CoverUpWidget N={P(1, 0, -5)} terms={[{ name: 'A', factors: [[-2, 2]] }, { name: 'B', factors: [[-1, 1], [-2, 1]] }, { name: 'C', factors: [[-1, 1]] }]} xs={[-1, -2, 0]} />),
        tx(r`La fracción con el cuadrado **no** da logaritmo: $\displaystyle\int \frac{dx}{(x+2)^2} = \int (x+2)^{-2}\,dx = \frac{(x+2)^{-1}}{-1} = -\frac{1}{x+2}$.`,
          r`La fracció amb el quadrat **no** dona logaritme: $\displaystyle\int \frac{dx}{(x+2)^2} = \int (x+2)^{-2}\,dx = \frac{(x+2)^{-1}}{-1} = -\frac{1}{x+2}$.`),
        S(tx(r`$$\boxed{\int f(x)\,dx = -4\ln|x+1| + 5\ln|x+2| - \frac{1}{x+2} + C}$$`, r`$$\boxed{\int f(x)\,dx = -4\ln|x+1| + 5\ln|x+2| - \frac{1}{x+2} + C}$$`),
          <PrimPlot f={f2c} F={F2c} xr={[-5, 4]} yr={[-8, 10]} />),
      ],
    },
    {
      id: 'd',
      statement: tx(r`$$f(x) = \frac{x}{(x+1)^2+4}$$`, r`$$f(x) = \frac{x}{(x+1)^2+4}$$`),
      fields: [
        { kind: 'primitive', label: L.prim, prefixTex: 'F(x) =', f: f2d, want: F2d, domain: [{ a: -9, b: 7 }], wantTex: r`\frac{1}{2}\ln\big((x+1)^2+4\big) - \frac{1}{2}\arctan\frac{x+1}{2} + C` },
      ],
      steps: [
        tx(r`El denominador ya está como «cuadrado + número»: $(x+1)^2 + 4 > 0$, sin raíces reales. Hacemos el **cambio** $t = x + 1$ ($x = t - 1$, $dx = dt$): $$\int \frac{x}{(x+1)^2+4}\,dx = \int \frac{t-1}{t^2+4}\,dt = \int \frac{t}{t^2+4}\,dt - \int \frac{dt}{t^2+4}.$$`,
          r`El denominador ja està com a «quadrat + nombre»: $(x+1)^2 + 4 > 0$, sense arrels reals. Fem el **canvi** $t = x + 1$ ($x = t - 1$, $dx = dt$): $$\int \frac{x}{(x+1)^2+4}\,dx = \int \frac{t-1}{t^2+4}\,dt = \int \frac{t}{t^2+4}\,dt - \int \frac{dt}{t^2+4}.$$`),
        tx(r`$$\int \frac{t}{t^2+4}\,dt = \frac{1}{2}\int\frac{2t}{t^2+4}\,dt = \frac{1}{2}\ln(t^2+4), \qquad \int \frac{dt}{t^2+4} = \frac{1}{2}\arctan\frac{t}{2}.$$`, r`$$\int \frac{t}{t^2+4}\,dt = \frac{1}{2}\int\frac{2t}{t^2+4}\,dt = \frac{1}{2}\ln(t^2+4), \qquad \int \frac{dt}{t^2+4} = \frac{1}{2}\arctan\frac{t}{2}.$$`),
        S(tx(r`Deshacemos el cambio $t = x + 1$: $$\boxed{\int f(x)\,dx = \frac{1}{2}\ln\big((x+1)^2+4\big) - \frac{1}{2}\arctan\frac{x+1}{2} + C}$$ (también se puede escribir $\ln(x^2+2x+5)$).`,
          r`Desfem el canvi $t = x + 1$: $$\boxed{\int f(x)\,dx = \frac{1}{2}\ln\big((x+1)^2+4\big) - \frac{1}{2}\arctan\frac{x+1}{2} + C}$$ (també es pot escriure $\ln(x^2+2x+5)$).`),
          <PrimPlot f={f2d} F={F2d} xr={[-10, 8]} yr={[-1.5, 3]} />),
      ],
    },
    {
      id: 'e',
      statement: tx(r`$$f(x) = \frac{x-5}{(x^2+6x+10)(x+1)}$$`, r`$$f(x) = \frac{x-5}{(x^2+6x+10)(x+1)}$$`),
      fields: [
        { kind: 'number', label: tx(r`Coeficientes de $\dfrac{A}{x+1} + \dfrac{Bx+C}{x^2+6x+10}$:`, r`Coeficients de $\dfrac{A}{x+1} + \dfrac{Bx+C}{x^2+6x+10}$:`), prefixTex: 'A =', want: -6 / 5, wantTex: r`-\frac{6}{5}` },
        { kind: 'number', prefixTex: 'B =', want: 6 / 5, wantTex: r`\frac{6}{5}` },
        { kind: 'number', prefixTex: 'C =', want: 7, wantTex: '7' },
        { kind: 'primitive', label: L.prim, prefixTex: 'F(x) =', f: f2e, want: F2e, domain: [{ a: -9, b: -1.2 }, { a: -0.8, b: 8 }], wantTex: r`-\frac{6}{5}\ln|x+1| + \frac{3}{5}\ln(x^2+6x+10) + \frac{17}{5}\arctan(x+3) + C` },
      ],
      steps: [
        tx(r`$x^2 + 6x + 10$ tiene discriminante $36 - 40 < 0$: es **irreducible**. Completando el cuadrado, $x^2 + 6x + 10 = (x+3)^2 + 1$. A un factor irreducible de grado 2 le toca una fracción con numerador de **grado 1**: $$\frac{x-5}{(x^2+6x+10)(x+1)} = \frac{A}{x+1} + \frac{Bx + C}{x^2+6x+10}$$ $$x - 5 = A(x^2+6x+10) + (Bx+C)(x+1)$$`,
          r`$x^2 + 6x + 10$ té discriminant $36 - 40 < 0$: és **irreductible**. Completant el quadrat, $x^2 + 6x + 10 = (x+3)^2 + 1$. A un factor irreductible de grau 2 li toca una fracció amb numerador de **grau 1**: $$\frac{x-5}{(x^2+6x+10)(x+1)} = \frac{A}{x+1} + \frac{Bx + C}{x^2+6x+10}$$ $$x - 5 = A(x^2+6x+10) + (Bx+C)(x+1)$$`),
        tx(r`$$\begin{aligned} x = -1:&\quad -6 = 5A &&\Rightarrow A = -\tfrac{6}{5} \\ [x^2]:&\quad 0 = A + B &&\Rightarrow B = \tfrac{6}{5} \\ x = 0:&\quad -5 = 10A + C &&\Rightarrow C = -5 + 12 = 7 \end{aligned}$$ Control, coeficiente de $x$: $6A + B + C = -\frac{36}{5} + \frac{6}{5} + 7 = 1$ ✓`,
          r`$$\begin{aligned} x = -1:&\quad -6 = 5A &&\Rightarrow A = -\tfrac{6}{5} \\ [x^2]:&\quad 0 = A + B &&\Rightarrow B = \tfrac{6}{5} \\ x = 0:&\quad -5 = 10A + C &&\Rightarrow C = -5 + 12 = 7 \end{aligned}$$ Control, coeficient de $x$: $6A + B + C = -\frac{36}{5} + \frac{6}{5} + 7 = 1$ ✓`),
        tx(r`Para la parte cuadrática buscamos la derivada del denominador, $2x + 6$: $$\frac{6}{5}x + 7 = \frac{3}{5}(2x+6) - \frac{18}{5} + 7 = \frac{3}{5}(2x+6) + \frac{17}{5}$$ $$\int \frac{\frac{6}{5}x + 7}{x^2+6x+10}\,dx = \frac{3}{5}\ln(x^2+6x+10) + \frac{17}{5}\int\frac{dx}{(x+3)^2+1} = \frac{3}{5}\ln(x^2+6x+10) + \frac{17}{5}\arctan(x+3).$$`,
          r`Per a la part quadràtica busquem la derivada del denominador, $2x + 6$: $$\frac{6}{5}x + 7 = \frac{3}{5}(2x+6) - \frac{18}{5} + 7 = \frac{3}{5}(2x+6) + \frac{17}{5}$$ $$\int \frac{\frac{6}{5}x + 7}{x^2+6x+10}\,dx = \frac{3}{5}\ln(x^2+6x+10) + \frac{17}{5}\int\frac{dx}{(x+3)^2+1} = \frac{3}{5}\ln(x^2+6x+10) + \frac{17}{5}\arctan(x+3).$$`),
        S(tx(r`$$\boxed{\int f(x)\,dx = -\frac{6}{5}\ln|x+1| + \frac{3}{5}\ln(x^2+6x+10) + \frac{17}{5}\arctan(x+3) + C}$$`, r`$$\boxed{\int f(x)\,dx = -\frac{6}{5}\ln|x+1| + \frac{3}{5}\ln(x^2+6x+10) + \frac{17}{5}\arctan(x+3) + C}$$`),
          <PrimPlot f={f2e} F={F2e} xr={[-8, 6]} yr={[-8, 8]} />),
      ],
    },
    {
      id: 'f',
      statement: tx(r`$$f(x) = \frac{x}{(x+1)^2+4}$$`, r`$$f(x) = \frac{x}{(x+1)^2+4}$$`),
      fields: [
        { kind: 'primitive', label: L.prim, prefixTex: 'F(x) =', f: f2d, want: F2d, domain: [{ a: -9, b: 7 }], wantTex: r`\frac{1}{2}\ln(x^2+2x+5) - \frac{1}{2}\arctan\frac{x+1}{2} + C` },
      ],
      steps: [
        dupNote,
        tx(r`**Otro método** (el mismo que en 1c y 2e): desarrollamos $(x+1)^2 + 4 = x^2 + 2x + 5$, cuya derivada es $2x + 2$, y la «fabricamos» en el numerador: $$x = \frac{1}{2}(2x + 2) - 1 \quad\Rightarrow\quad \frac{x}{x^2+2x+5} = \frac{1}{2}\cdot\frac{2x+2}{x^2+2x+5} - \frac{1}{(x+1)^2+4}.$$`,
          r`**Un altre mètode** (el mateix que a 1c i 2e): desenvolupem $(x+1)^2 + 4 = x^2 + 2x + 5$, la derivada del qual és $2x + 2$, i la «fabriquem» al numerador: $$x = \frac{1}{2}(2x + 2) - 1 \quad\Rightarrow\quad \frac{x}{x^2+2x+5} = \frac{1}{2}\cdot\frac{2x+2}{x^2+2x+5} - \frac{1}{(x+1)^2+4}.$$`),
        tx(r`$$\int \frac{x}{x^2+2x+5}\,dx = \frac{1}{2}\ln(x^2+2x+5) - \frac{1}{2}\arctan\frac{x+1}{2} + C$$ $$\boxed{\int f(x)\,dx = \frac{1}{2}\ln(x^2+2x+5) - \frac{1}{2}\arctan\frac{x+1}{2} + C}$$ Coincide con el apartado (d), como debía ser.`,
          r`$$\int \frac{x}{x^2+2x+5}\,dx = \frac{1}{2}\ln(x^2+2x+5) - \frac{1}{2}\arctan\frac{x+1}{2} + C$$ $$\boxed{\int f(x)\,dx = \frac{1}{2}\ln(x^2+2x+5) - \frac{1}{2}\arctan\frac{x+1}{2} + C}$$ Coincideix amb l’apartat (d), com havia de ser.`),
      ],
    },
  ],
};
