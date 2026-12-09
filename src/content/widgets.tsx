import { useState } from 'react';
import { Plot } from '../core/Plot';
import { Tex } from '../core/Tex';
import { useT } from '../i18n/lang';
import { numLabel } from '../core/format';

const ln = Math.log, abs = Math.abs;

type Ex = { id: string; fTex: string; FTex: string; f: (x: number) => number; F: (x: number) => number; xr: [number, number]; yr: [number, number]; x0: number };

const EXAMPLES: Ex[] = [
  { id: '1a', fTex: '\\frac{9x-6}{(x-1)(x+2)}', FTex: '\\ln|x-1| + 8\\ln|x+2|', f: (x) => (9 * x - 6) / ((x - 1) * (x + 2)), F: (x) => ln(abs(x - 1)) + 8 * ln(abs(x + 2)), xr: [-5, 5], yr: [-8, 18], x0: 2.5 },
  { id: '1c', fTex: '\\frac{7x+19}{x^2+4}', FTex: '\\tfrac{7}{2}\\ln(x^2+4) + \\tfrac{19}{2}\\arctan\\tfrac{x}{2}', f: (x) => (7 * x + 19) / (x * x + 4), F: (x) => 3.5 * ln(x * x + 4) + 9.5 * Math.atan(x / 2), xr: [-8, 8], yr: [-8, 26], x0: 0 },
  { id: '4a', fTex: '\\cos^2 x\\,\\sin^3 x', FTex: '\\tfrac{\\cos^5 x}{5} - \\tfrac{\\cos^3 x}{3}', f: (x) => Math.cos(x) ** 2 * Math.sin(x) ** 3, F: (x) => Math.cos(x) ** 5 / 5 - Math.cos(x) ** 3 / 3, xr: [-4, 7], yr: [-1.2, 1.2], x0: 1 },
];

/**
 * Familia de primitivas F + C: al mover C la curva sube y baja, pero la pendiente en cada x
 * es siempre f(x). La tangente en x₀ lo muestra.
 */
export function PrimitiveWidget() {
  const { lang } = useT();
  const es = lang === 'es';
  const [k, setK] = useState(0);
  const ex = EXAMPLES[k];
  const [C, setC] = useState(0);
  const [x0, setX0] = useState(ex.x0);
  const G = (x: number) => ex.F(x) + C;
  const m = ex.f(x0), y0 = G(x0);
  const h = (ex.xr[1] - ex.xr[0]) / 8;
  const step = (ex.xr[1] - ex.xr[0]) / 200;
  return (
    <div className="widget">
      <div className="row gap wrap center">
        {EXAMPLES.map((e, i) => (
          <button key={e.id} className={'btn small' + (i === k ? ' primary' : '')} onClick={() => { setK(i); setC(0); setX0(e.x0); }}>
            <Tex tex={`f(x) = ${e.fTex}`} />
          </button>
        ))}
      </div>
      <div className="center"><Tex block tex={`F(x) = ${ex.FTex} ${C === 0 ? '' : C > 0 ? `+ ${numLabel(C)}` : `- ${numLabel(-C)}`}`} /></div>
      <div className="row gap wrap center">
        <Tex tex="C =" />
        <input type="range" min={-6} max={6} step={0.5} value={C} onChange={(e) => setC(+e.target.value)} className="slider" />
        <b>{C}</b>
        <span style={{ width: 16 }} />
        <Tex tex="x_0 =" />
        <input type="range" min={ex.xr[0] + step} max={ex.xr[1] - step} step={step} value={x0} onChange={(e) => setX0(+e.target.value)} className="slider" />
        <b>{x0.toFixed(2)}</b>
      </div>
      <Plot
        key={ex.id}
        xr={ex.xr}
        yr={ex.yr}
        fns={[
          { f: ex.f, label: 'y = f(x)' },
          { f: G, label: 'y = F(x) + C', color: 'var(--c2)' },
          ...[-4, -2, 2, 4].map((d) => ({ f: (x: number) => ex.F(x) + C + d, color: 'var(--c2)', width: 0.6, dash: true })),
        ]}
        segs={isFinite(m) && isFinite(y0) ? [{ x1: x0 - h, y1: y0 - m * h, x2: x0 + h, y2: y0 + m * h, color: 'var(--c3)', width: 2.5 }] : []}
        points={isFinite(m) && isFinite(y0) ? [{ x: x0, y: y0, color: 'var(--c3)' }, { x: x0, y: m, color: 'var(--c1)' }] : []}
      />
      <p className="center"><Tex tex={`\\text{${es ? 'pendiente de la tangente' : 'pendent de la tangent'}} = F'(x_0) = f(x_0) = ${isFinite(m) ? m.toFixed(3) : '\\nexists'}`} /></p>
      <p className="small muted">
        {es
          ? 'Una primitiva no es única: todas las curvas F + C son la misma desplazada en vertical (mueve C). Pero todas tienen la misma pendiente en cada punto, y esa pendiente es f(x₀) (mueve x₀). Por eso el corrector acepta tu respuesta aunque difiera de la nuestra en una constante.'
          : 'Una primitiva no és única: totes les corbes F + C són la mateixa desplaçada en vertical (mou C). Però totes tenen el mateix pendent a cada punt, i aquest pendent és f(x₀) (mou x₀). Per això el corrector accepta la teva resposta encara que difereixi de la nostra en una constant.'}
      </p>
    </div>
  );
}

/**
 * Fracciones simples a mano: ajusta A y B hasta que A/(x−a) + B/(x−b) coincida con f.
 */
export function PartialFractionsWidget({ a, b, f, fTex, A0 = 0, B0 = 0, range = 10, xr = [-6, 6], yr = [-15, 15] }: {
  a: number; b: number; f: (x: number) => number; fTex: string; A0?: number; B0?: number; range?: number; xr?: [number, number]; yr?: [number, number];
}) {
  const { lang } = useT();
  const es = lang === 'es';
  const [A, setA] = useState(A0);
  const [B, setB] = useState(B0);
  const g = (x: number) => A / (x - a) + B / (x - b);
  const xs = [-5.3, -3.1, -0.7, 0.4, 2.9, 4.6, 7.2];
  const ok = xs.every((x) => Math.abs(g(x) - f(x)) < 1e-9 * Math.max(1, Math.abs(f(x))));
  const lt = (r: number) => (r === 0 ? 'x' : r > 0 ? `x - ${r}` : `x + ${-r}`);
  return (
    <div className="widget">
      <div className="center"><Tex block tex={`${fTex} \\overset{?}{=} \\frac{${A}}{${lt(a)}} ${B < 0 ? '-' : '+'} \\frac{${Math.abs(B)}}{${lt(b)}}`} /></div>
      <div className="row gap wrap center">
        <Tex tex="A =" />
        <input type="range" min={-range} max={range} step={1} value={A} onChange={(e) => setA(+e.target.value)} className="slider" />
        <b>{A}</b>
        <span style={{ width: 16 }} />
        <Tex tex="B =" />
        <input type="range" min={-range} max={range} step={1} value={B} onChange={(e) => setB(+e.target.value)} className="slider" />
        <b>{B}</b>
      </div>
      <Plot xr={xr} yr={yr} fns={[{ f, label: 'y = f(x)', width: 4 }, { f: g, label: es ? 'y = suma de fracciones' : 'y = suma de fraccions', color: 'var(--c2)', dash: true }]} vlines={[{ x: a }, { x: b }]} />
      <p className={'center ' + (ok ? 'fb good' : 'small muted')}>
        {ok
          ? (es ? '✓ ¡Coinciden! Esa es la descomposición.' : '✓ Coincideixen! Aquesta és la descomposició.')
          : (es ? 'Mueve A y B hasta que la curva discontinua se superponga a la función. Fíjate: A decide cómo se comporta la gráfica junto a la asíntota de su raíz, y B junto a la otra.' : 'Mou A i B fins que la corba discontínua se superposi a la funció. Fixa-t’hi: A decideix com es comporta la gràfica al costat de l’asímptota de la seva arrel, i B al costat de l’altra.')}
      </p>
    </div>
  );
}
