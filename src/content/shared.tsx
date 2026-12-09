import type { ReactNode } from 'react';
import { Md, Tex } from '../core/Tex';
import { tx, type Tx } from '../i18n/lang';
import { Plot } from '../core/Plot';

/** Paso con texto + nodo visual */
export function S(t: Tx, node?: ReactNode): ReactNode {
  return (
    <>
      <Md t={t} />
      {node}
    </>
  );
}

/** Caja destacada con el resultado */
export function Result({ tex, t }: { tex?: string; t?: Tx }) {
  return (
    <div className="result">
      {t && <Md t={t} />}
      {tex && <Tex tex={tex} block />}
    </div>
  );
}

/** Gráfica de f y de una primitiva F (F' = f: donde f > 0, F crece) */
export function PrimPlot({ f, F, xr = [-6, 6], yr = [-6, 6], fLabel = 'y = f(x)', FLabel = 'y = F(x)' }: {
  f: (x: number) => number; F: (x: number) => number; xr?: [number, number]; yr?: [number, number]; fLabel?: string; FLabel?: string;
}) {
  return <Plot xr={xr} yr={yr} fns={[{ f, label: fLabel }, { f: F, label: FLabel, color: 'var(--c2)' }]} />;
}

export const L = {
  tryCover: tx('**Compruébalo tú:** pulsa cada valor de $x$ y mira qué términos se anulan.', '**Comprova-ho tu:** prem cada valor de $x$ i mira quins termes s’anul·len.'),
  tryDiv: tx('**Hazla paso a paso:** cada clic añade un término del cociente.', '**Fes-la pas a pas:** cada clic afegeix un terme del quocient.'),
  prim: tx('Primitiva (el $+\\,C$ es opcional; escribe «ln|x-1|», «arctan(x)», «sin(x)^3»…):', 'Primitiva (el $+\\,C$ és opcional; escriu «ln|x-1|», «arctan(x)», «sin(x)^3»…):'),
  plotNote: tx('En la gráfica: donde $f > 0$ la primitiva $F$ crece, y donde $f < 0$ decrece ($F\' = f$).', 'A la gràfica: on $f > 0$ la primitiva $F$ creix, i on $f < 0$ decreix ($F\' = f$).'),
};
