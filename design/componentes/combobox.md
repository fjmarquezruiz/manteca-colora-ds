# Combobox

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2077-123) · [Código](../../code/manteca-ui/src/components/ui/combobox.tsx) · shadcn: Combobox

Select con búsqueda (Popover + Command). Menos de 10 opciones: Select.

## Variantes (30)

| Propiedad | Valores |
| --- | --- |
| size | sm, md, lg |
| filled | false, true |
| state | default, hover, focus, error, disabled |

Código: `options`, `value`, `onValueChange`, `status`, `placeholder`, `searchPlaceholder`, `emptyText`, `name`.

Margen lateral: 12 px; 16 px en `lg`.

## Uso

- Para elegir uno de una lista larga, escribiendo para filtrar.
- Con pocas opciones, [Select](select.md). Para varias, [Multi Select](multi-select.md).

## Sí y no

| Sí | No |
| --- | --- |
| Di qué se busca en el placeholder. | No lo uses con menos de 10 opciones. |
| Muestra «Sin resultados». | No uses el placeholder como etiqueta. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Disparador | Muestra el valor o el placeholder. |
| Panel | Popover con Command: búsqueda, lista y «Sin resultados». |

## Ejemplo

```tsx
import { Combobox } from "@/components/ui/combobox"

<Combobox aria-label="País" options={[{ value: "es", label: "España" }, { value: "pt", label: "Portugal" }]} />
```

## Comportamiento y accesibilidad

`combobox` con `aria-expanded`; filtra sin acentos; Escape o elegir devuelven el foco. Con `name`, el formulario recibe el `value` elegido, o vacío. «Sin resultados» va fuera del `listbox`.

## Tokens

form/\*, y los de Command.
