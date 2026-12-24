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

## Uso

- Para elegir uno de una lista larga, escribiendo para filtrar.
- Con pocas opciones, [Select](select.md). Para varias, [Multi Select](multi-select.md).

## Ejemplo

```tsx
import { Combobox } from "@/components/ui/combobox"

<Combobox aria-label="País" options={[{ value: "es", label: "España" }, { value: "pt", label: "Portugal" }]} />
```

## Comportamiento y accesibilidad

`combobox` con `aria-expanded`; filtra sin acentos; Escape o elegir devuelven el foco. «Sin resultados» va fuera del `listbox`.

## Tokens

form/\*, y los de Command.
