# Checkbox

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2049-1350) · [Código](../../code/manteca-ui/src/components/ui/checkbox.tsx) · shadcn: Checkbox

Selección múltiple o confirmación.

## Variantes (30)

| Propiedad | Valores |
| --- | --- |
| checked | false, true, indeterminate |
| size | sm 16, md 20 px |
| state | default, hover, focus, disabled, error |

## Comportamiento y accesibilidad

Espacio para marcar. Desactivado se ve gris en los tres valores, también en indeterminate. En grupos, `fieldset` y `legend`. En código, la etiqueta se compone con `Label`.

En código, el área táctil mide al menos 24 px de alto y ancho (`size-6` / `h-6` invisible); no cambia el diseño.

## Tokens

`background/primary/*`, `border/form/*`, radio `sm`.

## Pendientes

- En código, `size` por defecto es md.
