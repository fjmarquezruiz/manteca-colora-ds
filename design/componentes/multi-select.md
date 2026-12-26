# Multi Select

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2168-10021) · [Código](../../code/manteca-ui/src/components/ui/multi-select.tsx) · shadcn: no tiene

Elegir varios valores de una lista con búsqueda; cada uno queda como un Tag. Para un solo valor, [Combobox](combobox.md); con menos de cinco opciones siempre visibles, un grupo de Checkbox.

## Variantes (30)

| Propiedad | Valores |
| --- | --- |
| size | sm 32, md 40, lg 48 px con una fila de Tag |
| filled | false, true |
| state | default, hover, focus, error, disabled |

- Figma: `placeholder`; 6 Tag anidados, 2 visibles.
- Código: `options`, `value`, `defaultValue`, `onValueChange` (listas de valores), `status`, `name`, `placeholder`, `searchPlaceholder`, `emptyText`.

## Uso

- Para elegir varios de una lista larga.
- Con pocas opciones, casillas ([Checkbox](checkbox.md)).

## Sí y no

| Sí | No |
| --- | --- |
| Muestra lo elegido como Tag. | No lo uses con menos de cinco opciones. |
| Permite quitar cada valor. | No trunques todas las etiquetas elegidas. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Campo | Muestra los Tag o el placeholder. Crece en alto cuando los Tag no caben en una fila. |
| Tag | Tipo secondary con icono x para quitarlo. md en los tamaños md y lg; sm en sm. |
| Panel | Popover con Command: búsqueda, lista con check y «Sin resultados». Sigue abierto al elegir. |

## Ejemplo

```tsx
import { MultiSelect } from "@/components/ui/multi-select"

<MultiSelect aria-label="Etiquetas" options={[{ value: "ux", label: "UX" }, { value: "ui", label: "UI" }]} />
```

## Comportamiento y accesibilidad

- El panel sigue abierto al elegir. Escape cierra y devuelve el foco.
- El botón `combobox` ocupa el campo por debajo de los Tag, para no meter botones dentro de otro. Tab llega a cada botón «Quitar …»; al quitar, el foco vuelve al campo.
- La descripción enumera los valores elegidos y cada cambio se anuncia.
- Se enlaza solo con su Field. Con `name`, envía un valor por opción.
- El campo crece en alto si los Tag no caben; un Tag largo se trunca (solo en código).

## Composición

Popover, Command, Tag (`secondary`; `sm` en `sm`, `md` en el resto).

## Tokens

`form/*`, los de Command y los de Tag. En `disabled`, el Tag usa `layer-04`. Sin tokens nuevos.
