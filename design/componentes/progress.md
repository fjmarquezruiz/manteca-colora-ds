# Progress

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2068-111) · [Código](../../code/manteca-ui/src/components/ui/progress.tsx) · shadcn: Progress

Avance de una tarea.

## Variantes (30)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | default, info, success, warning, danger |
| size | sm 4, md 8, lg 12 px |
| state | determinate, indeterminate (sin `value`) |

Figma: `label`, `showLabel`. El avance se elige en la capa `indicator` (`value`, de 0 a 100 de 5 en 5), una pieza interna `.Progress Indicator`. En código la etiqueta y el valor se componen aparte.

## Uso

- Para el avance de una tarea.
- Si no sabes cuánto falta y es breve, [Spinner](spinner.md).

## Sí y no

| Sí | No |
| --- | --- |
| Di qué está avanzando. | No finjas un porcentaje. |
| Usa indeterminado si no sabes cuánto falta. | No lo uses para pasos de un proceso. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Etiqueta y valor | Opcionales (showLabel). El valor solo en determinate. |
| Pista | `background/default/layer-04`. |
| Indicador | Relleno según el tipo. |

## Ejemplo

```tsx
import { Progress } from "@/components/ui/progress"

<Progress value={40} aria-label="Subiendo archivo" />
```

## Comportamiento y accesibilidad

`progressbar` con nombre (`aria-label`/`aria-labelledby`). Con movimiento reducido no se mueve.

## Tokens

layer-04, primary, border/info, border/success, border/warning, border/form/error, `border/radius/full`. Animación `progress-indeterminate` (1,5 s, `ease-standard`) en globals.css.
