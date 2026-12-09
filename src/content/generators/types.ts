import type { ReactNode } from 'react';
import type { Tx } from '../../i18n/lang';
import type { Field } from '../../core/AnswerBox';
import type { Step } from '../../core/StepReveal';
import type { Rng } from '../../core/random';

export type Level = 1 | 2 | 3;
/**
 * meta: solo para los tests. `f` = integrando en texto (mathjs) construido a partir del enunciado,
 * `F` = primitiva en texto; `domain` = tramos sin polos.
 */
export type Problem = { statement: Tx; fields: Field[]; steps: Step[]; widget?: ReactNode; meta?: { f: string; F: string; domain: { a: number; b: number }[] } };
export type Generator = { id: string; block: number; ex: number[]; title: Tx; desc: Tx; gen: (rng: Rng, level: Level) => Problem };
