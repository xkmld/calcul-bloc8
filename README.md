# Bloc 8 · Càlcul de primitives (Bloque 8) — web interactiva

Web 100 % frontend (Vite + React + TypeScript) con:

- **Exercicis / Ejercicios**: los 4 ejercicios del Bloque 8 tal cual (integrales racionales por fracciones
  simples —raíces simples, dobles y factores irreducibles—, fracciones impropias y potencias de seno y coseno),
  resueltos paso a paso (botón «Pas següent»), con la gráfica de $f$ y su primitiva en cada apartado, un widget
  de la familia $F + C$ (pendiente de la tangente = $f(x_0)$), otro para ajustar $A$ y $B$ a mano y, dentro de los
  pasos, el «tapado» interactivo (pulsas cada raíz y ves qué términos se anulan) y la división larga término a
  término. Recordatorio de fórmulas desplegable por tema. Cada apartado
  tiene una caja «Intenta-ho tu» que corrige coeficientes y primitiva.
- **Generador**: 5 tipos de ejercicio con casos infinitos en 3 niveles (raíces simples, raíces dobles,
  factores irreducibles, dividir primero, potencias de seno y coseno). Cada caso tiene semilla
  (`#/gen/pfLinear?seed=1234&level=2`) para poder repetirlo o compartirlo.
- **Pràctica / Práctica**: examen aleatorio con nota final.
- Idiomas **català / castellano** (botón CA/ES), tema claro/oscuro, **modo presentación** (tecla `P`).

**Corrección de primitivas:** se acepta cualquier $F$ con $F' = f$: la diferencia con la solución debe ser
constante en cada tramo del dominio (así valen `ln|x-1|+C`, `ln|(x-1)(x+2)^8|`, o
`cos(x)^6/6 - cos(x)^4/4` en lugar de `sin(x)^4/4 - sin(x)^6/6`). El `+ C` es opcional (se recuerda si falta), y si
falta el valor absoluto en un logaritmo se avisa.

## Uso

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # tests de los correctores y de todos los generadores
npm run build    # genera dist/ (estático, se puede subir a GitHub Pages / Netlify tal cual)
```

## Cómo escribir respuestas

| Tipo | Ejemplos válidos |
|---|---|
| Intervalos | `(-inf,-2] U [2/3, inf)` · `R` · `∅` · `]2,5[` · `{3}` |
| Expresiones | `3x+9` · `sqrt(3x^2+3)` · `|3x-2|` · `y = -9/2 x - 21/2` |
| Primitivas | `11/3 ln|x-4| - 5/3 ln|x+2| + C` · `7/2 ln(x^2+4) + 19/2 arctan(x/2)` · `cos^5 x/5 - cos^3 x/3` · `sin(3x)/3 - sin(3x)^3/9` · `-1/(x+2)` |
| Números | `2-sqrt(3)` · `31pi/36` · `ln 2` · `log(2+sqrt(3), 4)` · `log_5(7)` |
| Listas | `pi/6, 5pi/6, 3pi/2` · `x = 1, x = -2` · `∅` |
| Puntos | `(1, -2)` |
| Polinomios | `1 - x^2/2 + x^4/4!` · `1 - pi^2 x^2/4` · `1 + (x-1)/3 - (x-1)^2/9` |
| Aproximaciones | `0,0998` · `1.34984` · `0.1 - 0.1^3/6` (vale cualquier valor a menos de $10^{-k}$ del exacto) |

La corrección no compara texto: compara **conjuntos** (intervalos) y **valores numéricos**
(las expresiones se evalúan en muchos puntos), así que cualquier forma equivalente es correcta.

## Estructura (plantilla para los siguientes bloques)

```
src/
  core/          ← reutilizable: Tex, Plot, NumberLine, SignTable, UnitCircle, StepReveal,
                   MathInput, AnswerBox, parsers (parse/), fracciones, RNG con semilla
  i18n/          ← idioma (CA/ES) y textos de la interfaz
  content/
    exercises/   ← enunciados + soluciones de este bloque (agrupadas por temas)
    generators/  ← generadores de casos de este bloque
  pages/         ← Inicio, Ejercicio, Generador, Práctica
```

Para otro bloque: copiar la carpeta, cambiar `content/` y los títulos de `i18n/ui.ts`.
El progreso se guarda en `localStorage` con una clave propia del bloque (`core/progress.ts`).
