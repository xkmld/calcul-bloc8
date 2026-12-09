import { compile, evalReal, relClose, stripLhs } from './expr';

/**
 * Corrección de primitivas: la respuesta F del alumno es válida si F − F₀ es constante en cada
 * tramo del dominio (la constante puede cambiar de un tramo a otro, como en ln|x| + C).
 */
export type PrimitiveCheck =
  | { ok: true; noC: boolean }
  | { ok: false; reason: 'parse' }
  /** la respuesta no está definida donde la primitiva sí (típico: ln(x−1) sin valor absoluto) */
  | { ok: false; reason: 'undefined'; x: number }
  /** la derivada de la respuesta no coincide con el integrando en x */
  | { ok: false; reason: 'differs'; x: number; got: number; want: number };

const C_RE = /\s*\+\s*(C|K|k|c|cte|const|C_?\d)\s*$/;

/** Quita «F(x) =», «∫ … dx =» y la constante «+ C» */
export function stripPrimitive(input: string): { body: string; hasC: boolean } {
  let s = stripLhs(input.trim().replace(/^\s*F\s*\(\s*x\s*\)\s*=\s*/i, ''));
  s = s.replace(/^.*\bdx\s*=\s*/, '');
  const hasC = C_RE.test(s);
  return { body: s.replace(C_RE, ''), hasC };
}

/** Puntos en (a, b), un poco irregulares */
function pts(a: number, b: number, n: number): number[] {
  return Array.from({ length: n }, (_, i) => a + (b - a) * ((i + 0.5) / n + 0.011 * Math.sin(i * 7.3)));
}

export function checkPrimitive(
  input: string,
  f: (x: number) => number,
  F0: (x: number) => number,
  domain: { a: number; b: number }[],
): PrimitiveCheck {
  const { body, hasC } = stripPrimitive(input);
  if (!body.trim()) return { ok: false, reason: 'parse' };
  const g = compile(body);
  if (!g) return { ok: false, reason: 'parse' };
  const G = (x: number) => evalReal(g, { x });
  let compared = 0;
  for (const iv of domain) {
    const xs = pts(iv.a, iv.b, 14);
    let d0: number | null = null;
    for (const x of xs) {
      const w = F0(x);
      if (!isFinite(w)) continue;
      const v = G(x);
      if (!isFinite(v)) return { ok: false, reason: 'undefined', x: nice(iv, x) };
      const d = v - w;
      compared++;
      if (d0 === null) { d0 = d; continue; }
      const scale = Math.max(1, Math.abs(v), Math.abs(w));
      if (Math.abs(d - d0) > 1e-6 * scale) return differs(G, f, iv, x);
    }
  }
  if (compared === 0) return { ok: false, reason: 'parse' };
  return { ok: true, noC: !hasC };
}

/** x «bonito» dentro del tramo (entero o medio) para explicar el error */
function nice(iv: { a: number; b: number }, x: number) {
  for (const k of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 0.5, -0.5, 1.5, -1.5, 2.5, -2.5]) if (k > iv.a && k < iv.b) return k;
  return x;
}

function differs(G: (x: number) => number, f: (x: number) => number, iv: { a: number; b: number }, x: number): PrimitiveCheck {
  const dG = (t: number) => { const h = 1e-5; return (G(t + h) - G(t - h)) / (2 * h); };
  for (const k of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 0.5, -0.5, 1.5, -1.5]) {
    if (k <= iv.a || k >= iv.b) continue;
    const w = f(k), got = dG(k);
    if (isFinite(w) && (!isFinite(got) || !relClose(got, w, 1e-4))) return { ok: false, reason: 'differs', x: k, got, want: w };
  }
  return { ok: false, reason: 'differs', x, got: dG(x), want: f(x) };
}
