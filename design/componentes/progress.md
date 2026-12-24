# Progress

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2068-111) · [Código](../../code/manteca-ui/src/components/ui/progress.tsx) · shadcn: Progress

Avance de una tarea.

## Variantes (30)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | default, info, success, warning, danger |
| size | sm 4, md 8, lg 12 px |
| state | determinate, indeterminate (sin `value`) |

Figma: `label`, `showLabel`. En código la etiqueta y el valor se componen aparte.

## Accesibilidad

`progressbar` con nombre (`aria-label`/`aria-labelledby`). Con movimiento reducido no se mueve.

## Tokens

layer-04, primary, border/info, border/success, border/warning, border/form/error, `border/radius/full`. Animación `progress-indeterminate` (1,5 s, `ease-standard`) en globals.css.
