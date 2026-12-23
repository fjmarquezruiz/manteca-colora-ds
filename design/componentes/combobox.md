# Combobox

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2077-123) · [Código](../../code/manteca-ui/src/components/ui/combobox.tsx) · shadcn: Combobox

Select con búsqueda (Popover + Command). Menos de 10 opciones: Select.

## Variantes (30)

| Propiedad | Valores |
| --- | --- |
| size | sm, md, lg |
| filled | false, true |
| state | default, hover, focus, error, disabled |

Código: `options`, `value`, `onValueChange`, `status`, `placeholder`, `searchPlaceholder`, `emptyText`.

Margen lateral: 12 px; 16 px en `lg`.

## Accesibilidad

`combobox` con `aria-expanded`; filtra sin acentos; Escape o elegir devuelven el foco. «Sin resultados» va fuera del `listbox`.

## Tokens

form/\*, y los de Command.
