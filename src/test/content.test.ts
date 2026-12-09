import { describe, it, expect } from 'vitest';
import { createElement, isValidElement, type ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { Md } from '../core/Tex';
import { compile, derivative, parse } from 'mathjs';
import { EXERCISES } from '../content/exercises';
import { GENERATORS } from '../content/generators';
import { checkField, type Field } from '../core/AnswerBox';
import { makeRng } from '../core/random';

/** Respuestas tal como las escribiría un alumno, por ejercicio/apartado/campo */
const STUDENT: Record<string, string[]> = {
  '1a': ['1', '8', 'ln|x-1| + 8ln|x+2| + C'],
  '1b': ['11/3', '-5/3', '11/3 ln|x-4| - 5/3 ln|x+2| + C'],
  '1c': ['7/2 ln(x^2+4) + 19/2 arctg(x/2) + C'],
  '1d': ['1', '3', 'ln|x-1| + 3 ln|x-2|'],
  '2a': ['-13/7', '13/7', '13/7 ln|(x-3)/(x+4)| + C'],
  '2b': ['5, -2, -3', '5/14', '1/7', '1/2', '5/14 ln|x-5| + 1/7 ln|x+2| + 1/2 ln|x+3| + C'],
  '2c': ['-4', '5', '1', '-4ln|x+1| + 5ln|x+2| - 1/(x+2) + C'],
  '2d': ['1/2 ln((x+1)^2+4) - 1/2 arctan((x+1)/2) + C'],
  '2e': ['-6/5', '6/5', '7', '-6/5 ln|x+1| + 3/5 ln(x^2+6x+10) + 17/5 arctan(x+3) + C'],
  '2f': ['1/2 ln(x^2+2x+5) - 1/2 arctan((x+1)/2) + C'],
  '3a': ['x + arctan(x-2) + C'],
  '3b': ['x - 2', '4x + 5', 'x^2/2 - 2x + 4ln|x+1| - 1/(x+1) + C'],
  '4a': ['cos^5 x/5 - cos^3 x/3 + C'],
  '4b': ['cos(x)^7/7 - cos(x)^5/5 + C'],
  '4c': ['sin^4(x)/4 - sin^6(x)/6 + C'],
  '4d': ['sin(3x)/3 - sin^3(3x)/9 + C'],
};

const ex = (n: number) => EXERCISES.find((e) => e.n === n)!;
const field = (n: number, id: string, i: number) => ex(n).parts.find((p) => p.id === id)!.fields![i];
const prim = (n: number, id: string) => { const fs = ex(n).parts.find((p) => p.id === id)!.fields!; return fs[fs.length - 1]; };

describe('ejercicios oficiales', () => {
  for (const e of EXERCISES) {
    for (const p of e.parts) {
      if (!p.fields) continue;
      const key = `${e.n}${p.id}`;
      it(`ej ${key}`, () => {
        const ans = STUDENT[key];
        expect(ans, 'falta respuesta de prueba ' + key).toBeDefined();
        expect(ans.length).toBe(p.fields!.length);
        p.fields!.forEach((f, i) => {
          const r = checkField(f, ans[i]);
          expect(r.ok, `${key} campo ${i}: "${ans[i]}"`).toBe(true);
        });
      });
    }
  }

  it('la primitiva oficial deriva al integrando (derivada numérica)', () => {
    for (const e of EXERCISES) for (const p of e.parts) for (const f of p.fields ?? []) {
      if (f.kind !== 'primitive') continue;
      for (const iv of f.domain) for (let t = 0.05; t < 1; t += 0.07) {
        const x = iv.a + (iv.b - iv.a) * t, h = 1e-5;
        const d = (f.want(x + h) - f.want(x - h)) / (2 * h);
        expect(Math.abs(d - f.f(x)), `${e.n}${p.id} x=${x}`).toBeLessThan(1e-5 * Math.max(1, Math.abs(f.f(x))));
      }
    }
  });

  it('integrandos escritos tal cual el enunciado del PDF', () => {
    const I: Record<string, string> = {
      '1a': '(9x-6)/((x-1)(x+2))', '1b': '(2x+14)/(x^2-2x-8)', '1c': '(7x+19)/(x^2+4)', '1d': '(4x-5)/(x^2-3x+2)',
      '2a': '13/((x+4)(x-3))', '2b': '(x^2-5)/(x^3-19x-30)', '2c': '(x^2-5)/((x+2)^2 (x+1))', '2d': 'x/((x+1)^2+4)',
      '2e': '(x-5)/((x^2+6x+10)(x+1))', '2f': 'x/((x+1)^2+4)', '3a': '(x^2-4x+6)/(x^2-4x+5)', '3b': '(x^3+x+3)/(x+1)^2',
      '4a': 'cos(x)^2 sin(x)^3', '4b': 'sin(x)^3 cos(x)^4', '4c': 'cos(x)^3 sin(x)^3', '4d': 'cos(3x)^3',
    };
    for (const [key, s] of Object.entries(I)) {
      const f = prim(Number(key[0]), key.slice(1)) as Extract<Field, { kind: 'primitive' }>;
      const c = compile(s);
      for (const x of [-7.3, -3.7, -2.5, -1.4, -0.6, 0.3, 1.6, 2.7, 4.4, 6.1]) {
        const w = c.evaluate({ x }) as number;
        if (!isFinite(w)) continue;
        expect(f.f(x), `${key} x=${x}`).toBeCloseTo(w, 9);
      }
    }
  });

  it('acepta otras formas equivalentes (constante distinta, otras notaciones)', () => {
    expect(checkField(prim(1, 'a'), 'ln(|x-1|) + 8*ln(|x+2|) + 7').ok).toBe(true);
    expect(checkField(prim(1, 'a'), 'ln|(x-1)(x+2)^8|').ok).toBe(true);
    expect(checkField(prim(1, 'b'), '(11ln|x-4| - 5ln|x+2|)/3').ok).toBe(true);
    expect(checkField(prim(1, 'c'), '3.5 log(x^2+4) + 9.5 atan(x/2)').ok).toBe(true);
    expect(checkField(prim(1, 'c'), 'F(x) = 7/2 ln(x²+4) + 19/2·arctan(x/2) + K').ok).toBe(true);
    expect(checkField(prim(2, 'a'), '13/7 ln|x-3| - 13/7 ln|x+4|').ok).toBe(true);
    expect(checkField(prim(2, 'd'), '1/2 ln(x^2+2x+5) - 1/2 arctan(x/2+1/2)').ok).toBe(true);
    expect(checkField(prim(4, 'c'), 'cos(x)^6/6 - cos(x)^4/4 + C').ok).toBe(true);      // otra elección del cambio
    expect(checkField(prim(4, 'c'), 'cos(2x)^3/48 - cos(2x)/16').ok).toBe(true);          // vía sin 2x
    expect(checkField(prim(4, 'a'), '-cos^3 x/3 + cos^5 x/5').ok).toBe(true);
    expect(checkField(prim(4, 'd'), '1/3 sen(3x) - 1/9 sen^3(3x)').ok).toBe(true);
    expect(checkField(field(3, 'b', 0), 'x-2').ok).toBe(true);
    // ln|x−a| con constantes distintas a cada lado de la asíntota también es primitiva
    expect(checkField(prim(1, 'd'), 'ln|x-1| + 3ln|x-2| + (x > 2 ? 5 : 0)').ok).toBe(true);
  });

  it('rechaza respuestas erróneas típicas', () => {
    expect(checkField(prim(1, 'a'), 'ln|x-1| + 8ln|x-2|').ok).toBe(false);
    expect(checkField(prim(1, 'a'), '8ln|x-1| + ln|x+2|').ok).toBe(false);                // A y B cambiados
    expect(checkField(prim(1, 'c'), '7 ln(x^2+4) + 19/2 arctan(x/2)').ok).toBe(false);    // falta 1/2
    expect(checkField(prim(1, 'c'), '7/2 ln(x^2+4) + 19 arctan(x/2)').ok).toBe(false);    // falta 1/a
    expect(checkField(prim(2, 'c'), '-4ln|x+1| + 5ln|x+2| + ln|x+2|').ok).toBe(false);    // (x+2)^-2 integrado como log
    expect(checkField(prim(2, 'c'), '-4ln|x+1| + 5ln|x+2| + 1/(x+2)').ok).toBe(false);    // signo
    expect(checkField(prim(3, 'a'), 'arctan(x-2)').ok).toBe(false);                       // olvida el cociente
    expect(checkField(prim(4, 'a'), 'cos^3 x/3 - cos^5 x/5').ok).toBe(false);             // signo del du
    expect(checkField(prim(4, 'd'), 'sin(3x) - sin^3(3x)/3').ok).toBe(false);             // olvida el 3
    expect(checkField(field(1, 'b', 0), '11').ok).toBe(false);
  });

  it('mensajes útiles: valor absoluto y constante', () => {
    const r1 = checkField(prim(1, 'a'), 'ln(x-1) + 8ln(x+2)');
    expect(r1.ok).toBe(false);
    expect(r1.msg?.es).toMatch(/valor absoluto/);
    const r2 = checkField(prim(1, 'a'), 'ln|x-1| + 8ln|x+2|');
    expect(r2.ok).toBe(true);
    expect(r2.msg?.es).toMatch(/constante/);
    const r3 = checkField(prim(4, 'd'), 'sin(3x) - sin^3(3x)/3');
    expect(r3.msg?.es).toMatch(/Deriva/);
  });
});

/** Derivada simbólica (mathjs) de la primitiva de cada caso == integrando, en muchos puntos */
describe('generadores', () => {
  for (const g of GENERATORS) {
    it(`generador ${g.id}`, () => {
      for (const level of [1, 2, 3] as const) {
        for (let seed = 1; seed <= 150; seed++) {
          const p = g.gen(makeRng(seed * 7919 + level), level);
          const tag = `${g.id} L${level} seed ${seed}`;
          expect(p.meta, tag).toBeDefined();
          const { f, F, domain } = p.meta!;
          const dF = derivative(parse(F.replace(/abs\(/g, '(').replace(/\bln\(/g, 'log(')), 'x').compile(); // d/dx ln|u| = u'/u
          const fc = compile(f);
          for (const iv of domain) for (let t = 0.07; t < 1; t += 0.11) {
            const x = iv.a + (iv.b - iv.a) * t;
            const w = fc.evaluate({ x }) as number, d = dF.evaluate({ x }) as number;
            expect(Math.abs(d - w), `${tag} x=${x}: F'=${d} f=${w}`).toBeLessThan(1e-8 * Math.max(1, Math.abs(w)));
          }
          // todos los campos aceptan la respuesta oficial
          for (const fd of p.fields) {
            let ans: string;
            if (fd.kind === 'primitive') ans = F + ' + C';
            else if (fd.kind === 'number') ans = String(fd.want);
            else if (fd.kind === 'expr') ans = String(fd.want(0)) + ' + ' + String(fd.want(1) - fd.want(0)) + '*x' + (Math.abs(fd.want(2) - 2 * fd.want(1) + fd.want(0)) > 1e-9 ? ' + 999x^2' : '');
            else continue;
            expect(checkField(fd, ans).ok, `${tag} ${fd.kind}: ${ans}`).toBe(true);
          }
        }
      }
    }, 120000);
  }
});

/* ─────────── todo se puede pintar (sin errores en tiempo de ejecución) ─────────── */
const render = (n: ReactNode) => renderToString(createElement(Md, { t: n as any }));
describe('renderizado', () => {
  it('pasos y widgets de los ejercicios', () => {
    for (const e of EXERCISES) {
      if (e.widget) expect(render(e.widget).length).toBeGreaterThan(0);
      for (const p of e.parts) {
        for (const s of p.steps) expect(render(s as ReactNode).length).toBeGreaterThan(0);
        if (p.widget) expect(isValidElement(p.widget) && render(p.widget).length > 0).toBe(true);
      }
    }
  });
  it('pasos de los generadores', () => {
    for (const g of GENERATORS) for (const level of [1, 2, 3] as const) for (let seed = 1; seed <= 8; seed++) {
      const p = g.gen(makeRng(seed * 31 + level), level);
      for (const s of p.steps) render(s as ReactNode);
    }
  }, 60000);
});

/* ─────────── widgets que enseñan: sus cuentas coinciden con las soluciones ─────────── */
import { coverSolve, longDivide, type CoverTerm } from '../content/teach';
import { P as Pl } from '../content/prim';
import { F as Fr, val as vl, type Frac as Fq } from '../core/frac';
describe('widgets de los pasos', () => {
  const run = (N: Fq[], terms: CoverTerm[], xs: number[]) => {
    let known: Record<string, Fq> = {};
    for (const x of xs) { const r = coverSolve(N, terms, x, known); if (r.solved) known = { ...known, [r.solved[0]]: r.solved[1] }; }
    return Object.fromEntries(Object.entries(known).map(([k, v]) => [k, vl(v)]));
  };
  it('tapado: ejercicios 1a, 1b, 1d, 2a, 2b, 2c', () => {
    expect(run(Pl(9, -6), [{ name: 'A', factors: [[-2, 1]] }, { name: 'B', factors: [[1, 1]] }], [1, -2])).toEqual({ A: 1, B: 8 });
    expect(run(Pl(2, 14), [{ name: 'A', factors: [[-2, 1]] }, { name: 'B', factors: [[4, 1]] }], [4, -2])).toEqual({ A: 11 / 3, B: -5 / 3 });
    expect(run(Pl(4, -5), [{ name: 'A', factors: [[2, 1]] }, { name: 'B', factors: [[1, 1]] }], [1, 2])).toEqual({ A: 1, B: 3 });
    expect(run(Pl(13), [{ name: 'A', factors: [[3, 1]] }, { name: 'B', factors: [[-4, 1]] }], [3, -4])).toEqual({ A: -13 / 7, B: 13 / 7 });
    expect(run(Pl(1, 0, -5), [{ name: 'A', factors: [[-2, 1], [-3, 1]] }, { name: 'B', factors: [[5, 1], [-3, 1]] }, { name: 'C', factors: [[5, 1], [-2, 1]] }], [5, -2, -3])).toEqual({ A: 5 / 14, B: 1 / 7, C: 1 / 2 });
    expect(run(Pl(1, 0, -5), [{ name: 'A', factors: [[-2, 2]] }, { name: 'B', factors: [[-1, 1], [-2, 1]] }, { name: 'C', factors: [[-1, 1]] }], [-1, -2, 0])).toEqual({ A: -4, B: 5, C: 1 });
    // con una raíz doble, x = 0 primero no despeja nada (tres incógnitas)
    expect(coverSolve(Pl(1, 0, -5), [{ name: 'A', factors: [[-2, 2]] }, { name: 'B', factors: [[-1, 1], [-2, 1]] }, { name: 'C', factors: [[-1, 1]] }], 0, {}).solved).toBeNull();
  });
  it('división larga: ej 3b y casos aleatorios (c·Q + r = P)', () => {
    const d = longDivide(Pl(1, 0, 1, 3), Pl(1, 2, 1));
    expect(d.quotient.map(vl)).toEqual([1, -2]);
    expect(d.remainder.map(vl)).toEqual([4, 5]);
    const rng = makeRng(99);
    for (let t = 0; t < 300; t++) {
      const P = Array.from({ length: rng.int(3, 5) }, (_, i) => Fr(i === 0 ? rng.intNZ(-3, 3) : rng.int(-9, 9)));
      const Q = Array.from({ length: rng.int(2, 3) }, (_, i) => Fr(i === 0 ? rng.intNZ(-2, 2) : rng.int(-5, 5)));
      const { quotient, remainder } = longDivide(P, Q);
      for (const x of [-2.3, -0.7, 0.4, 1.9, 3.1]) {
        const ev = (p: Fq[]) => p.reduce((s, c) => s * x + vl(c), 0);
        expect(ev(quotient) * ev(Q) + ev(remainder)).toBeCloseTo(ev(P), 8);
      }
    }
  });
  it('tapado en los generadores de raíces simples y dobles reproduce los coeficientes', () => {
    let found = 0;
    for (const id of ['pfLinear', 'pfRepeated']) for (const level of [1, 2, 3] as const) for (let seed = 1; seed <= 40; seed++) {
      const p = GENERATORS.find((g) => g.id === id)!.gen(makeRng(seed * 7919 + level), level);
      const w = p.steps.map((s) => (isValidElement(s) ? findCover(s) : null)).find(Boolean);
      if (!w) continue; // nivel 1 de pfRepeated no usa el widget
      found++;
      const got = run(w.N, w.terms, w.xs);
      const want = Object.fromEntries(p.fields.filter((f) => f.kind === 'number').map((f) => [(f as any).prefixTex.replace(' =', ''), (f as any).want]));
      for (const k of Object.keys(want)) expect(got[k], `${id} L${level} s${seed} ${k}`).toBeCloseTo(want[k], 9);
    }
    expect(found).toBe(200);
  });
});
function findCover(n: any): any {
  if (!n || typeof n !== 'object') return null;
  if (n.props?.terms && n.props?.xs) return n.props;
  const ch = n.props?.children;
  for (const c of Array.isArray(ch) ? ch : [ch]) { const r = findCover(c); if (r) return r; }
  return null;
}
