import { pfLinearGen } from './pfLinear';
import { pfRepeatedGen } from './pfRepeated';
import { pfQuadraticGen } from './pfQuadratic';
import { improperGen } from './improper';
import { trigPowersGen } from './trigPowers';
import type { Generator } from './types';

export const GENERATORS: Generator[] = [pfLinearGen, pfRepeatedGen, pfQuadraticGen, improperGen, trigPowersGen];
export const genById = (id: string) => GENERATORS.find((g) => g.id === id);
