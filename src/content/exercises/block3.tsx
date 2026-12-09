import { tx } from '../../i18n/lang';
import type { Exercise } from '../types';
import { L, PrimPlot, S } from '../shared';
import { Plot } from '../../core/Plot';

const r = String.raw;
const { sin, cos } = Math;

const trigRule = tx(
  r`**Potencias de seno y coseno** $\int \sin^m x\,\cos^n x\,dx$ con algún exponente **impar**: se separa **un** factor de la potencia impar, el resto (par) se pasa a la otra razón con $\sin^2 x + \cos^2 x = 1$, y se hace el cambio $$\text{si } m \text{ impar: } u = \cos x,\ du = -\sin x\,dx; \qquad \text{si } n \text{ impar: } u = \sin x,\ du = \cos x\,dx.$$ Queda la integral de un **polinomio** en $u$.`,
  r`**Potències de sinus i cosinus** $\int \sin^m x\,\cos^n x\,dx$ amb algun exponent **senar**: se separa **un** factor de la potència senar, la resta (parell) es passa a l’altra raó amb $\sin^2 x + \cos^2 x = 1$, i es fa el canvi $$\text{si } m \text{ senar: } u = \cos x,\ du = -\sin x\,dx; \qquad \text{si } n \text{ senar: } u = \sin x,\ du = \cos x\,dx.$$ Queda la integral d’un **polinomi** en $u$.`,
);

const f4a = (x: number) => cos(x) ** 2 * sin(x) ** 3;
const F4a = (x: number) => cos(x) ** 5 / 5 - cos(x) ** 3 / 3;
const f4b = (x: number) => sin(x) ** 3 * cos(x) ** 4;
const F4b = (x: number) => cos(x) ** 7 / 7 - cos(x) ** 5 / 5;
const f4c = (x: number) => cos(x) ** 3 * sin(x) ** 3;
const F4c = (x: number) => sin(x) ** 4 / 4 - sin(x) ** 6 / 6;
const F4c2 = (x: number) => cos(x) ** 6 / 6 - cos(x) ** 4 / 4;
const f4d = (x: number) => cos(3 * x) ** 3;
const F4d = (x: number) => sin(3 * x) / 3 - sin(3 * x) ** 3 / 9;

const TR: [number, number] = [-3.5, 7];
const ALL = [{ a: -6, b: 6 }];

export const ex4: Exercise = {
  n: 4, block: 3,
  title: tx('Potencias de seno y coseno', 'Potències de sinus i cosinus'),
  intro: tx('Calcula las primitivas siguientes:', 'Calculeu les primitives següents:'),
  gens: ['trigPowers'],
  parts: [
    {
      id: 'a',
      statement: tx(r`$$\int \cos^2 x\cdot\sin^3 x\,dx$$`, r`$$\int \cos^2 x\cdot\sin^3 x\,dx$$`),
      fields: [
        { kind: 'primitive', label: L.prim, prefixTex: 'F(x) =', f: f4a, want: F4a, domain: ALL, wantTex: r`\frac{\cos^5 x}{5} - \frac{\cos^3 x}{3} + C` },
      ],
      steps: [
        trigRule,
        tx(r`El seno va con exponente **impar** (3). Separamos un $\sin x$ y pasamos $\sin^2 x = 1 - \cos^2 x$: $$\cos^2 x\,\sin^3 x = \cos^2 x\,(1 - \cos^2 x)\,\sin x.$$`,
          r`El sinus va amb exponent **senar** (3). Separem un $\sin x$ i passem $\sin^2 x = 1 - \cos^2 x$: $$\cos^2 x\,\sin^3 x = \cos^2 x\,(1 - \cos^2 x)\,\sin x.$$`),
        tx(r`Cambio $u = \cos x$, $du = -\sin x\,dx$ (es decir, $\sin x\,dx = -du$): $$\int \cos^2 x\,(1-\cos^2 x)\,\sin x\,dx = -\int u^2(1 - u^2)\,du = -\int (u^2 - u^4)\,du = -\frac{u^3}{3} + \frac{u^5}{5}.$$`,
          r`Canvi $u = \cos x$, $du = -\sin x\,dx$ (és a dir, $\sin x\,dx = -du$): $$\int \cos^2 x\,(1-\cos^2 x)\,\sin x\,dx = -\int u^2(1 - u^2)\,du = -\int (u^2 - u^4)\,du = -\frac{u^3}{3} + \frac{u^5}{5}.$$`),
        S(tx(r`Deshacemos el cambio: $$\boxed{\int \cos^2 x\,\sin^3 x\,dx = \frac{\cos^5 x}{5} - \frac{\cos^3 x}{3} + C}$$`, r`Desfem el canvi: $$\boxed{\int \cos^2 x\,\sin^3 x\,dx = \frac{\cos^5 x}{5} - \frac{\cos^3 x}{3} + C}$$`),
          <PrimPlot f={f4a} F={F4a} xr={TR} yr={[-0.8, 0.8]} />),
      ],
    },
    {
      id: 'b',
      statement: tx(r`$$\int \sin^3 x\cdot\cos^4 x\,dx$$`, r`$$\int \sin^3 x\cdot\cos^4 x\,dx$$`),
      fields: [
        { kind: 'primitive', label: L.prim, prefixTex: 'F(x) =', f: f4b, want: F4b, domain: ALL, wantTex: r`\frac{\cos^7 x}{7} - \frac{\cos^5 x}{5} + C` },
      ],
      steps: [
        tx(r`Igual que en (a): el impar es el seno. $$\sin^3 x\,\cos^4 x = (1 - \cos^2 x)\,\cos^4 x\,\sin x.$$`, r`Igual que a (a): el senar és el sinus. $$\sin^3 x\,\cos^4 x = (1 - \cos^2 x)\,\cos^4 x\,\sin x.$$`),
        tx(r`Con $u = \cos x$, $\sin x\,dx = -du$: $$-\int (1 - u^2)\,u^4\,du = -\int (u^4 - u^6)\,du = -\frac{u^5}{5} + \frac{u^7}{7}.$$`, r`Amb $u = \cos x$, $\sin x\,dx = -du$: $$-\int (1 - u^2)\,u^4\,du = -\int (u^4 - u^6)\,du = -\frac{u^5}{5} + \frac{u^7}{7}.$$`),
        S(tx(r`$$\boxed{\int \sin^3 x\,\cos^4 x\,dx = \frac{\cos^7 x}{7} - \frac{\cos^5 x}{5} + C}$$`, r`$$\boxed{\int \sin^3 x\,\cos^4 x\,dx = \frac{\cos^7 x}{7} - \frac{\cos^5 x}{5} + C}$$`),
          <PrimPlot f={f4b} F={F4b} xr={TR} yr={[-0.6, 0.6]} />),
      ],
    },
    {
      id: 'c',
      statement: tx(r`$$\int \cos^3 x\cdot\sin^3 x\,dx$$`, r`$$\int \cos^3 x\cdot\sin^3 x\,dx$$`),
      fields: [
        { kind: 'primitive', label: L.prim, prefixTex: 'F(x) =', f: f4c, want: F4c, domain: ALL, wantTex: r`\frac{\sin^4 x}{4} - \frac{\sin^6 x}{6} + C` },
      ],
      steps: [
        tx(r`**Los dos** exponentes son impares: podemos elegir. Separamos un $\cos x$ y pasamos el resto a senos: $$\cos^3 x\,\sin^3 x = (1 - \sin^2 x)\,\sin^3 x\,\cos x.$$`, r`**Els dos** exponents són senars: podem triar. Separem un $\cos x$ i passem la resta a sinus: $$\cos^3 x\,\sin^3 x = (1 - \sin^2 x)\,\sin^3 x\,\cos x.$$`),
        tx(r`Con $u = \sin x$, $du = \cos x\,dx$: $$\int (1 - u^2)\,u^3\,du = \int (u^3 - u^5)\,du = \frac{u^4}{4} - \frac{u^6}{6}$$ $$\boxed{\int \cos^3 x\,\sin^3 x\,dx = \frac{\sin^4 x}{4} - \frac{\sin^6 x}{6} + C}$$`,
          r`Amb $u = \sin x$, $du = \cos x\,dx$: $$\int (1 - u^2)\,u^3\,du = \int (u^3 - u^5)\,du = \frac{u^4}{4} - \frac{u^6}{6}$$ $$\boxed{\int \cos^3 x\,\sin^3 x\,dx = \frac{\sin^4 x}{4} - \frac{\sin^6 x}{6} + C}$$`),
        S(tx(r`**¿Y si elegimos el otro?** Con $u = \cos x$ sale $\dfrac{\cos^6 x}{6} - \dfrac{\cos^4 x}{4} + C$. ¡Parece otra respuesta, pero **también es correcta**! Las dos primitivas se diferencian en una constante: $$\left(\frac{\sin^4 x}{4} - \frac{\sin^6 x}{6}\right) - \left(\frac{\cos^6 x}{6} - \frac{\cos^4 x}{4}\right) = \frac{1}{12}$$ (sustituye $\sin^2 x = 1 - \cos^2 x$ y desarrolla). En la gráfica son dos curvas «paralelas» separadas $\frac{1}{12}$.`,
          r`**I si triem l’altre?** Amb $u = \cos x$ surt $\dfrac{\cos^6 x}{6} - \dfrac{\cos^4 x}{4} + C$. Sembla una altra resposta, però **també és correcta**! Les dues primitives es diferencien en una constant: $$\left(\frac{\sin^4 x}{4} - \frac{\sin^6 x}{6}\right) - \left(\frac{\cos^6 x}{6} - \frac{\cos^4 x}{4}\right) = \frac{1}{12}$$ (substitueix $\sin^2 x = 1 - \cos^2 x$ i desenvolupa). A la gràfica són dues corbes «paral·leles» separades $\frac{1}{12}$.`),
          <Plot xr={TR} yr={[-0.2, 0.2]} fns={[{ f: F4c, label: 'y = sin⁴x/4 − sin⁶x/6', color: 'var(--c2)' }, { f: F4c2, label: 'y = cos⁶x/6 − cos⁴x/4', color: 'var(--c3)', dash: true }]} />),
        tx(r`(Una tercera vía: $\sin x\cos x = \tfrac12\sin 2x$, así que el integrando es $\tfrac18\sin^3 2x$, y sale $\tfrac{1}{48}\cos^3 2x - \tfrac{1}{16}\cos 2x + C$: otra primitiva más, de nuevo igual salvo constante. El corrector acepta cualquiera.)`,
          r`(Una tercera via: $\sin x\cos x = \tfrac12\sin 2x$, així que l’integrand és $\tfrac18\sin^3 2x$, i surt $\tfrac{1}{48}\cos^3 2x - \tfrac{1}{16}\cos 2x + C$: una altra primitiva més, de nou igual llevat d’una constant. El corrector accepta qualsevol.)`),
      ],
    },
    {
      id: 'd',
      statement: tx(r`$$\int \cos^3(3x)\,dx$$`, r`$$\int \cos^3(3x)\,dx$$`),
      fields: [
        { kind: 'primitive', label: L.prim, prefixTex: 'F(x) =', f: f4d, want: F4d, domain: ALL, wantTex: r`\frac{\sin 3x}{3} - \frac{\sin^3 3x}{9} + C` },
      ],
      steps: [
        tx(r`Coseno con exponente impar (y el seno con exponente $0$). Separamos un $\cos 3x$: $$\cos^3 3x = (1 - \sin^2 3x)\,\cos 3x.$$`, r`Cosinus amb exponent senar (i el sinus amb exponent $0$). Separem un $\cos 3x$: $$\cos^3 3x = (1 - \sin^2 3x)\,\cos 3x.$$`),
        tx(r`Cambio $u = \sin 3x$, $du = 3\cos 3x\,dx$ — **¡ojo con el 3 de la regla de la cadena!** —, es decir, $\cos 3x\,dx = \frac{du}{3}$: $$\int (1 - \sin^2 3x)\cos 3x\,dx = \frac{1}{3}\int (1 - u^2)\,du = \frac{1}{3}\left(u - \frac{u^3}{3}\right).$$`,
          r`Canvi $u = \sin 3x$, $du = 3\cos 3x\,dx$ — **compte amb el 3 de la regla de la cadena!** —, és a dir, $\cos 3x\,dx = \frac{du}{3}$: $$\int (1 - \sin^2 3x)\cos 3x\,dx = \frac{1}{3}\int (1 - u^2)\,du = \frac{1}{3}\left(u - \frac{u^3}{3}\right).$$`),
        S(tx(r`$$\boxed{\int \cos^3(3x)\,dx = \frac{\sin 3x}{3} - \frac{\sin^3 3x}{9} + C}$$`, r`$$\boxed{\int \cos^3(3x)\,dx = \frac{\sin 3x}{3} - \frac{\sin^3 3x}{9} + C}$$`),
          <PrimPlot f={f4d} F={F4d} xr={[-2.5, 2.5]} yr={[-1.2, 1.2]} />),
      ],
    },
  ],
};
