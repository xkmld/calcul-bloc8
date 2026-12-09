import { useRef, useState } from 'react';
import { Tex } from '../core/Tex';
import { useT } from '../i18n/lang';
import { F, div, ftex, mul, sub, add, type Frac } from '../core/frac';
import { linPar, type Poly } from './prim';

/**
 * Widgets que enseñan (van dentro de los pasos de la solución).
 */

/** Un término de la descomposición: letra · ∏ (x − r)^p */
export type CoverTerm = { name: string; factors: [number, number][] };

const pevalF = (p: Poly, x: number): Frac => p.reduce<Frac>((s, c) => add(mul(s, F(x)), c), F(0));

/** Ecuación del «tapado» en x: factores k_i de cada letra y, si queda una sola incógnita, su valor */
export function coverSolve(N: Poly, terms: CoverTerm[], x: number, known: Record<string, Frac>) {
  const Nx = pevalF(N, x);
  const ks = terms.map((t) => t.factors.reduce<Frac>((s, [r, p]) => mul(s, F((x - r) ** p)), F(1)));
  const idx = terms.map((_, i) => i).filter((i) => ks[i].n !== 0);
  const unknown = idx.filter((i) => !(terms[i].name in known));
  const kn = idx.filter((i) => terms[i].name in known);
  let rhs = Nx;
  for (const i of kn) rhs = sub(rhs, mul(ks[i], known[terms[i].name]));
  // una sola incógnita: se despeja; si la raíz ya se había usado (un único término vivo), se vuelve a mostrar
  const solved: [string, Frac] | null = unknown.length === 1 ? [terms[unknown[0]].name, div(rhs, ks[unknown[0]])]
    : unknown.length === 0 && idx.length === 1 ? [terms[idx[0]].name, div(Nx, ks[idx[0]])] : null;
  return { Nx, ks, idx, unknown, kn, solved };
}

/** División larga paso a paso: término del cociente, producto que se resta y resto tras cada paso */
export function longDivide(P: Poly, Q: Poly) {
  const n = P.length - 1, m = Q.length - 1;
  const steps: { q: Frac; qdeg: number; prod: Frac[]; rem: Frac[] }[] = [];
  let rem = [...P];
  for (let k = n - m; k >= 0; k--) {
    const lead = rem[n - (m + k)];
    const q = div(lead, Q[0]);
    const prod: Frac[] = Array(n + 1).fill(F(0));
    Q.forEach((c, j) => { prod[n - (m + k) + j] = mul(c, q); });
    rem = rem.map((c, i) => sub(c, prod[i]));
    steps.push({ q, qdeg: k, prod, rem: [...rem] });
  }
  return { steps, quotient: steps.map((s) => s.q), remainder: rem.slice(n - m + 1) };
}

/**
 * «Tapado»: se da a x el valor de cada raíz en N(x) = Σ letra·∏(x − r)^p.
 * Los términos que se anulan salen en gris; si queda una sola incógnita (usando las ya halladas), se despeja.
 */
export function CoverUpWidget({ N, terms, xs }: { N: Poly; terms: CoverTerm[]; xs: number[] }) {
  const { lang } = useT();
  const es = lang === 'es';
  const [done, setDone] = useState<Record<string, Frac>>({});
  const [cur, setCur] = useState<{ x: number; known: Record<string, Frac> } | null>(null);

  const termTex = (t: CoverTerm) => `${t.name}${t.factors.map(([r, p]) => (p === 1 ? linPar(r) : `${linPar(r)}^{${p}}`)).join('')}`;
  const general = `${texPoly(N)} = ${terms.map(termTex).join(' + ')}`;
  const kc = (k: Frac) => (k.n === 1 && k.d === 1 ? '' : k.n === -1 && k.d === 1 ? '-' : ftex(k));

  /** Ecuación al dar a x el valor x0, con los coeficientes ya conocidos */
  const evalAt = (x: number, known: Record<string, Frac>) => {
    const { Nx, ks, idx, unknown, kn, solved: sol } = coverSolve(N, terms, x, known);
    const subst = terms.map((t, i) => {
      const raw = `${t.name}${t.factors.map(([r, p]) => `(${x - r})${p === 1 ? '' : `^{${p}}`}`).join('')}`;
      return ks[i].n === 0 ? `\\textcolor{gray}{${raw}}` : raw;
    }).join(' + ');
    const simp = idx.map((i) => `${kc(ks[i])}${terms[i].name}`).join(' + ').replace(/\+ -/g, '- ') || '0';
    let body = `x = ${x}:\\quad ${ftex(Nx)} = ${subst} \\\\[4pt] ${ftex(Nx)} = ${simp}`;
    let solved: [string, Frac] | null = null;
    if (sol) {
      const i = terms.findIndex((t) => t.name === sol[0]);
      const v = sol[1];
      solved = sol;
      const knownTxt = kn.map((j) => `${terms[j].name} = ${ftex(known[terms[j].name])}`).join(',\\ ');
      body += `${knownTxt ? ` \\quad (${knownTxt})` : ''} \\\\[4pt] \\Rightarrow\\ \\boxed{${terms[i].name} = ${ftex(v)}}`;
    } else if (unknown.length === 0) {
      const chk = idx.map((i) => `${ftex(ks[i])}\\cdot\\left(${ftex(known[terms[i].name])}\\right)`).join(' + ');
      body += ` \\\\[4pt] \\text{${es ? 'comprobación' : 'comprovació'}: } ${chk} = ${ftex(Nx)}\\ \\checkmark`;
    } else if (unknown.length > 1) {
      body += ` \\\\[4pt] \\text{${es ? 'quedan varias incógnitas: prueba antes las raíces' : 'queden diverses incògnites: prova abans les arrels'}}`;
    }
    return { body, solved };
  };
  const doneRef = useRef(done);
  const pick = (x: number) => {
    const known = doneRef.current;
    const { solved } = evalAt(x, known);
    const next = solved ? { ...known, [solved[0]]: solved[1] } : known;
    doneRef.current = next;
    setDone(next);
    setCur({ x, known });
  };
  const body = cur ? evalAt(cur.x, cur.known).body : null;
  return (
    <div className="widget">
      <div className="center"><Tex block tex={general} /></div>
      <div className="row gap wrap center">
        <span className="small muted">{es ? 'Da a x el valor:' : 'Dona a x el valor:'}</span>
        {xs.map((x) => (
          <button key={x} className={'btn small' + (cur?.x === x ? ' primary' : '')} onClick={() => pick(x)}><Tex tex={`x = ${x}`} /></button>
        ))}
        <button className="btn small ghost" onClick={() => { doneRef.current = {}; setDone({}); setCur(null); }}>↺</button>
      </div>
      {body && <div className="center fade-in"><Tex block tex={`\\begin{gathered} ${body} \\end{gathered}`} /></div>}
      <p className="small muted">
        {es
          ? 'En gris, los términos que se anulan: cada raíz «tapa» todas las fracciones menos una. Con una raíz doble falta una ecuación: se da a x otro valor (p. ej. 0) usando los coeficientes ya hallados.'
          : 'En gris, els termes que s’anul·len: cada arrel «tapa» totes les fraccions menys una. Amb una arrel doble falta una equació: es dona a x un altre valor (p. ex. 0) fent servir els coeficients ja trobats.'}
      </p>
    </div>
  );
}

/** Polinomio en LaTeX (grado alto primero) */
function texPoly(p: Poly): string {
  const d = p.length - 1;
  let out = '';
  p.forEach((c, i) => {
    if (c.n === 0) return;
    out += monoTex(c, d - i, out === '');
  });
  return out || '0';
}
/** Monomio con signo: «+ 2x^{2}», «- x», primero sin «+» */
function monoTex(c: Frac, k: number, first: boolean): string {
  const neg = c.n < 0;
  const a = F(Math.abs(c.n), c.d);
  const coef = k > 0 && a.n === 1 && a.d === 1 ? '' : ftex(a);
  const v = k === 0 ? '' : k === 1 ? 'x' : `x^{${k}}`;
  return (first ? (neg ? '-' : '') : neg ? ' - ' : ' + ') + coef + v;
}

/** División larga de polinomios revelada término a término */
export function LongDivisionWidget({ P, Q }: { P: Poly; Q: Poly }) {
  const { lang } = useT();
  const es = lang === 'es';
  const n = P.length - 1, m = Q.length - 1;
  // pasos: [término del cociente, producto restado, nuevo resto]
  const { steps } = longDivide(P, Q);
  const [shown, setShown] = useState(0);
  const cols = n + 1;
  const cell = (c: Frac, k: number, first: boolean, show0 = false) => (c.n === 0 && !show0 ? '' : monoTex(c, k, first));
  const rowTex = (cs: Frac[], from: number, to: number, neg = false, show0 = true) =>
    cs.map((c, i) => (i < from || i > to ? '' : cell(neg ? F(-c.n, c.d) : c, n - i, i === from, show0))).join(' & ');
  const quot = steps.slice(0, shown).map((s, i) => monoTex(s.q, s.qdeg, i === 0)).join('');
  const lines: string[] = [];
  lines.push(`${rowTex(P, 0, n)} & ${texPoly(Q)}`);
  steps.slice(0, shown).forEach((s, i) => {
    const start = i;               // columna donde empieza el producto
    const end = i + m;
    lines.push(`${rowTex(s.prod, start, end, true, true)} & ${i === 0 ? quot : ''}`);
    lines.push('\\hline');
    const last = i === steps.length - 1;
    lines.push(`${rowTex(s.rem, i + 1, last ? n : Math.min(n, i + 1 + m), false, true)} & `);
  });
  if (shown === 0) lines.push(`${Array(cols).fill('').join(' & ')} & \\phantom{x}`);
  const tex = `\\begin{array}{${'r'.repeat(cols)}|l} ${lines.join(' \\\\ ').replace(/\\\\ \\hline \\\\/g, '\\\\ \\hline')} \\end{array}`;
  const done = shown === steps.length;
  const remPoly = steps[steps.length - 1].rem.slice(n - m + 1);
  return (
    <div className="widget">
      <div className="center"><Tex block tex={tex} /></div>
      <div className="row gap wrap center">
        {!done && <button className="btn small primary" onClick={() => setShown(shown + 1)}>{es ? 'Siguiente término del cociente' : 'Següent terme del quocient'} ({shown + 1}/{steps.length})</button>}
        {shown > 0 && <button className="btn small ghost" onClick={() => setShown(0)}>↺</button>}
      </div>
      <p className="small muted center">
        {shown === 0
          ? (es ? 'Cada término del cociente = (primer término del resto) ÷ (primer término del divisor). Luego se multiplica y se resta.' : 'Cada terme del quocient = (primer terme del residu) ÷ (primer terme del divisor). Després es multiplica i es resta.')
          : done
            ? <>{es ? 'Fin: el resto tiene grado menor que el divisor. ' : 'Fi: el residu té grau més petit que el divisor. '}<Tex tex={`c(x) = ${quot},\\quad r(x) = ${texPoly(remPoly)}`} /></>
            : <Tex tex={`${monoTex(steps[shown - 1].q, steps[shown - 1].qdeg, true)} = \\dfrac{${monoTex(steps[shown - 1].prod[shown - 1], n - (shown - 1), true)}}{${monoTex(Q[0], m, true)}}`} />}
      </p>
    </div>
  );
}
