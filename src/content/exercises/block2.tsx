import { tx } from '../../i18n/lang';
import type { Exercise } from '../types';
import { L, PrimPlot, S } from '../shared';
import { LongDivisionWidget } from '../teach';
import { P } from '../prim';

const r = String.raw;
const ln = Math.log, abs = Math.abs, atan = Math.atan;

const f3a = (x: number) => (x * x - 4 * x + 6) / (x * x - 4 * x + 5);
const F3a = (x: number) => x + atan(x - 2);
const f3b = (x: number) => (x ** 3 + x + 3) / (x + 1) ** 2;
const F3b = (x: number) => x * x / 2 - 2 * x + 4 * ln(abs(x + 1)) - 1 / (x + 1);

const improperRule = tx(
  r`**Fracción impropia** (grado del numerador $\ge$ grado del denominador): primero se **divide**, $$\frac{P(x)}{Q(x)} = c(x) + \frac{r(x)}{Q(x)}, \qquad \text{grado } r < \text{grado } Q,$$ el cociente $c(x)$ es un polinomio (inmediato de integrar) y el resto se trata con fracciones simples.`,
  r`**Fracció impròpia** (grau del numerador $\ge$ grau del denominador): primer es **divideix**, $$\frac{P(x)}{Q(x)} = c(x) + \frac{r(x)}{Q(x)}, \qquad \text{grau } r < \text{grau } Q,$$ el quocient $c(x)$ és un polinomi (immediat d’integrar) i el residu es tracta amb fraccions simples.`,
);

export const ex3: Exercise = {
  n: 3, block: 2,
  title: tx('Primero dividir', 'Primer dividir'),
  intro: tx('Calcula las primitivas de las funciones siguientes:', 'Calculeu les primitives de les funcions següents:'),
  gens: ['improper'],
  parts: [
    {
      id: 'a',
      statement: tx(r`$$f(x) = \frac{x^2-4x+6}{x^2-4x+5}$$`, r`$$f(x) = \frac{x^2-4x+6}{x^2-4x+5}$$`),
      fields: [
        { kind: 'primitive', label: L.prim, prefixTex: 'F(x) =', f: f3a, want: F3a, domain: [{ a: -8, b: 10 }], wantTex: r`x + \arctan(x-2) + C` },
      ],
      steps: [
        improperRule,
        tx(r`Aquí los grados son iguales (2 y 2). No hace falta hacer la división larga: el numerador es el denominador más 1, $$\frac{x^2-4x+6}{x^2-4x+5} = \frac{(x^2-4x+5) + 1}{x^2-4x+5} = 1 + \frac{1}{x^2-4x+5}.$$`,
          r`Aquí els graus són iguals (2 i 2). No cal fer la divisió llarga: el numerador és el denominador més 1, $$\frac{x^2-4x+6}{x^2-4x+5} = \frac{(x^2-4x+5) + 1}{x^2-4x+5} = 1 + \frac{1}{x^2-4x+5}.$$`),
        tx(r`$x^2 - 4x + 5$ tiene discriminante $16 - 20 < 0$. **Completamos el cuadrado:** $$x^2 - 4x + 5 = (x-2)^2 - 4 + 5 = (x-2)^2 + 1.$$ Así $\displaystyle\int \frac{dx}{(x-2)^2+1} = \arctan(x-2)$ (es $\int\frac{dt}{t^2+1}$ con $t = x - 2$).`,
          r`$x^2 - 4x + 5$ té discriminant $16 - 20 < 0$. **Completem el quadrat:** $$x^2 - 4x + 5 = (x-2)^2 - 4 + 5 = (x-2)^2 + 1.$$ Així $\displaystyle\int \frac{dx}{(x-2)^2+1} = \arctan(x-2)$ (és $\int\frac{dt}{t^2+1}$ amb $t = x - 2$).`),
        S(tx(r`$$\boxed{\int f(x)\,dx = x + \arctan(x-2) + C}$$ En la gráfica, $f$ vale entre 1 y 2 (máximo en $x = 2$): la primitiva crece siempre, casi como la recta $y = x$.`,
          r`$$\boxed{\int f(x)\,dx = x + \arctan(x-2) + C}$$ A la gràfica, $f$ val entre 1 i 2 (màxim a $x = 2$): la primitiva creix sempre, gairebé com la recta $y = x$.`),
          <PrimPlot f={f3a} F={F3a} xr={[-4, 8]} yr={[-4, 8]} />),
      ],
    },
    {
      id: 'b',
      statement: tx(r`$$f(x) = \frac{x^3+x+3}{(x+1)^2}$$`, r`$$f(x) = \frac{x^3+x+3}{(x+1)^2}$$`),
      fields: [
        { kind: 'expr', label: tx(r`Cociente de la división $(x^3+x+3) : (x^2+2x+1)$:`, r`Quocient de la divisió $(x^3+x+3) : (x^2+2x+1)$:`), prefixTex: 'c(x) =', want: (x) => x - 2, domain: [{ a: -5, b: 5 }], wantTex: 'x - 2' },
        { kind: 'expr', label: tx('Resto:', 'Residu:'), prefixTex: 'r(x) =', want: (x) => 4 * x + 5, domain: [{ a: -5, b: 5 }], wantTex: '4x + 5' },
        { kind: 'primitive', label: L.prim, prefixTex: 'F(x) =', f: f3b, want: F3b, domain: [{ a: -9, b: -1.2 }, { a: -0.8, b: 8 }], wantTex: r`\frac{x^2}{2} - 2x + 4\ln|x+1| - \frac{1}{x+1} + C` },
      ],
      steps: [
        improperRule,
        tx(r`Grado 3 entre grado 2: dividimos por $(x+1)^2 = x^2 + 2x + 1$ (¡con el $0x^2$ en el dividendo!): $$\begin{array}{rrrr|l} x^3 & +\,0x^2 & +\,x & +\,3 & x^2+2x+1 \\ \hline -x^3 & -\,2x^2 & -\,x & & x - 2 \\ \hline & -2x^2 & +\,0x & +\,3 & \\ & 2x^2 & +\,4x & +\,2 & \\ \hline & & 4x & +\,5 & \end{array}$$ Cociente $c(x) = x - 2$, resto $r(x) = 4x + 5$.`,
          r`Grau 3 entre grau 2: dividim per $(x+1)^2 = x^2 + 2x + 1$ (amb el $0x^2$ al dividend!): $$\begin{array}{rrrr|l} x^3 & +\,0x^2 & +\,x & +\,3 & x^2+2x+1 \\ \hline -x^3 & -\,2x^2 & -\,x & & x - 2 \\ \hline & -2x^2 & +\,0x & +\,3 & \\ & 2x^2 & +\,4x & +\,2 & \\ \hline & & 4x & +\,5 & \end{array}$$ Quocient $c(x) = x - 2$, residu $r(x) = 4x + 5$.`),
        S(L.tryDiv, <LongDivisionWidget P={P(1, 0, 1, 3)} Q={P(1, 2, 1)} />),
        tx(r`Comprobación: $(x-2)(x^2+2x+1) + 4x + 5 = x^3 - 3x - 2 + 4x + 5 = x^3 + x + 3$ ✓. Así $$f(x) = x - 2 + \frac{4x+5}{(x+1)^2}.$$`,
          r`Comprovació: $(x-2)(x^2+2x+1) + 4x + 5 = x^3 - 3x - 2 + 4x + 5 = x^3 + x + 3$ ✓. Així $$f(x) = x - 2 + \frac{4x+5}{(x+1)^2}.$$`),
        tx(r`Raíz doble $x = -1$: $\dfrac{4x+5}{(x+1)^2} = \dfrac{A}{x+1} + \dfrac{B}{(x+1)^2}$. Más rápido: escribimos el numerador en potencias de $(x+1)$, $$4x + 5 = 4(x+1) + 1 \quad\Rightarrow\quad \frac{4x+5}{(x+1)^2} = \frac{4}{x+1} + \frac{1}{(x+1)^2}.$$`,
          r`Arrel doble $x = -1$: $\dfrac{4x+5}{(x+1)^2} = \dfrac{A}{x+1} + \dfrac{B}{(x+1)^2}$. Més ràpid: escrivim el numerador en potències de $(x+1)$, $$4x + 5 = 4(x+1) + 1 \quad\Rightarrow\quad \frac{4x+5}{(x+1)^2} = \frac{4}{x+1} + \frac{1}{(x+1)^2}.$$`),
        S(tx(r`$$\int f(x)\,dx = \int (x - 2)\,dx + 4\int\frac{dx}{x+1} + \int\frac{dx}{(x+1)^2}$$ $$\boxed{\int f(x)\,dx = \frac{x^2}{2} - 2x + 4\ln|x+1| - \frac{1}{x+1} + C}$$`,
          r`$$\int f(x)\,dx = \int (x - 2)\,dx + 4\int\frac{dx}{x+1} + \int\frac{dx}{(x+1)^2}$$ $$\boxed{\int f(x)\,dx = \frac{x^2}{2} - 2x + 4\ln|x+1| - \frac{1}{x+1} + C}$$`),
          <PrimPlot f={f3b} F={F3b} xr={[-5, 5]} yr={[-10, 14]} />),
      ],
    },
  ],
};
