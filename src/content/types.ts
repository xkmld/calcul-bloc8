import type { ReactNode } from 'react';
import type { Tx } from '../i18n/lang';
import type { Field } from '../core/AnswerBox';
import type { Step } from '../core/StepReveal';

export type Part = {
  id: string;          // 'a', 'b', ...
  statement: Tx;       // enunciado del apartado
  fields?: Field[];    // respuesta autocorregible (si no hay, es una demostración)
  steps: Step[];       // solución paso a paso
  widget?: ReactNode;  // visual siempre visible
};

export type Exercise = {
  n: number;
  block: number;
  title: Tx;           // título corto para el menú
  intro: Tx;           // enunciado general
  parts: Part[];
  gens: string[];      // ids de generadores relacionados
  widget?: ReactNode;
};

/** theory: recordatorio de fórmulas (portada y arriba de cada ejercicio del bloque) */
export type Block = { id: number; title: Tx; desc: Tx; theory: Tx };

export const BLOCKS: Block[] = [
  { id: 1, title: { es: 'Integrales racionales: fracciones simples', ca: 'Integrals racionals: fraccions simples' }, desc: { es: 'Factorizar el denominador y descomponer: raíces simples $\\frac{A}{x-a}$, dobles $\\frac{B}{(x-a)^2}$ y factores irreducibles $\\frac{Bx+C}{x^2+bx+c}$ (logaritmo + arcotangente).', ca: 'Factoritzar el denominador i descompondre: arrels simples $\\frac{A}{x-a}$, dobles $\\frac{B}{(x-a)^2}$ i factors irreductibles $\\frac{Bx+C}{x^2+bx+c}$ (logaritme + arctangent).' }, theory: { es: '**1. ¿Propia?** Si grado $P \\ge$ grado $Q$, primero dividir (bloque 2). **2. Factorizar** $Q$ (fórmula de 2.º grado, Ruffini). **3. Descomponer:** $$\\frac{P}{(x-a)(x-b)^2(x^2+px+q)} = \\frac{A}{x-a} + \\frac{B}{x-b} + \\frac{C}{(x-b)^2} + \\frac{Dx+E}{x^2+px+q}$$ (coeficientes: dar a $x$ los valores de las raíces y comparar coeficientes). **4. Integrar:** $$\\int \\frac{dx}{x-a} = \\ln|x-a|, \\qquad \\int \\frac{dx}{(x-a)^2} = -\\frac{1}{x-a}, \\qquad \\int \\frac{g\'}{g} = \\ln|g|, \\qquad \\int \\frac{dx}{(x-h)^2+k^2} = \\frac{1}{k}\\arctan\\frac{x-h}{k}$$ Para $\\frac{Dx+E}{x^2+px+q}$: escribir $Dx + E = \\frac{D}{2}(2x+p) + \\text{cte}$ y completar el cuadrado.', ca: '**1. Pròpia?** Si grau $P \\ge$ grau $Q$, primer dividir (bloc 2). **2. Factoritzar** $Q$ (fórmula de 2n grau, Ruffini). **3. Descompondre:** $$\\frac{P}{(x-a)(x-b)^2(x^2+px+q)} = \\frac{A}{x-a} + \\frac{B}{x-b} + \\frac{C}{(x-b)^2} + \\frac{Dx+E}{x^2+px+q}$$ (coeficients: donar a $x$ els valors de les arrels i comparar coeficients). **4. Integrar:** $$\\int \\frac{dx}{x-a} = \\ln|x-a|, \\qquad \\int \\frac{dx}{(x-a)^2} = -\\frac{1}{x-a}, \\qquad \\int \\frac{g\'}{g} = \\ln|g|, \\qquad \\int \\frac{dx}{(x-h)^2+k^2} = \\frac{1}{k}\\arctan\\frac{x-h}{k}$$ Per a $\\frac{Dx+E}{x^2+px+q}$: escriure $Dx + E = \\frac{D}{2}(2x+p) + \\text{cte}$ i completar el quadrat.' } },
  { id: 2, title: { es: 'Fracciones impropias', ca: 'Fraccions impròpies' }, desc: { es: 'Si el grado del numerador es $\\ge$ que el del denominador, primero se divide: $\\frac{P}{Q} = c(x) + \\frac{r(x)}{Q}$.', ca: 'Si el grau del numerador és $\\ge$ que el del denominador, primer es divideix: $\\frac{P}{Q} = c(x) + \\frac{r(x)}{Q}$.' }, theory: { es: 'División: $P(x) = c(x)\\,Q(x) + r(x)$ con grado $r <$ grado $Q$, luego $$\\int \\frac{P}{Q}\\,dx = \\int c(x)\\,dx + \\int \\frac{r(x)}{Q(x)}\\,dx.$$ Atajo: si el numerador es «el denominador + algo», separar directamente ($\\frac{Q + k}{Q} = 1 + \\frac{k}{Q}$).', ca: 'Divisió: $P(x) = c(x)\\,Q(x) + r(x)$ amb grau $r <$ grau $Q$, després $$\\int \\frac{P}{Q}\\,dx = \\int c(x)\\,dx + \\int \\frac{r(x)}{Q(x)}\\,dx.$$ Drecera: si el numerador és «el denominador + alguna cosa», separar directament ($\\frac{Q + k}{Q} = 1 + \\frac{k}{Q}$).' } },
  { id: 3, title: { es: 'Potencias de seno y coseno', ca: 'Potències de sinus i cosinus' }, desc: { es: '$\\int \\sin^m x\\cos^n x\\,dx$ con un exponente impar: separar un factor, usar $\\sin^2 x + \\cos^2 x = 1$ y cambiar $u = \\cos x$ o $u = \\sin x$.', ca: '$\\int \\sin^m x\\cos^n x\\,dx$ amb un exponent senar: separar un factor, fer servir $\\sin^2 x + \\cos^2 x = 1$ i canviar $u = \\cos x$ o $u = \\sin x$.' }, theory: { es: '$\\int \\sin^m x\\cos^n x\\,dx$ con un exponente impar: separar **un** factor de la potencia impar y pasar el resto con $\\sin^2 x + \\cos^2 x = 1$. $$m \\text{ impar}: u = \\cos x,\\ \\sin x\\,dx = -du \\qquad n \\text{ impar}: u = \\sin x,\\ \\cos x\\,dx = du$$ Con argumento $kx$: $du = \\pm k\\,(\\ldots)\\,dx$, aparece un factor $\\frac{1}{k}$. Distintos cambios dan primitivas que difieren en una constante.', ca: '$\\int \\sin^m x\\cos^n x\\,dx$ amb un exponent senar: separar **un** factor de la potència senar i passar la resta amb $\\sin^2 x + \\cos^2 x = 1$. $$m \\text{ senar}: u = \\cos x,\\ \\sin x\\,dx = -du \\qquad n \\text{ senar}: u = \\sin x,\\ \\cos x\\,dx = du$$ Amb argument $kx$: $du = \\pm k\\,(\\ldots)\\,dx$, apareix un factor $\\frac{1}{k}$. Canvis diferents donen primitives que difereixen en una constant.' } },
];
