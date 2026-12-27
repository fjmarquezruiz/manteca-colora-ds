# Search Field

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2071-147) · [Código](../../code/manteca-ui/src/components/ui/search-field.tsx) · shadcn: no tiene

Búsqueda con botón de limpiar.

## Variantes (24)

| Propiedad | Valores |
| --- | --- |
| size | sm 32, md 40, lg 48 px |
| filled | false, true |
| state | default, hover, focus, disabled |

Código: `value`, `onValueChange`, `onSearch`, `clearLabel`.

## Uso

- Para buscar contenido, con botón de limpiar.
- Para buscar en el servidor sin JavaScript, ponlo con `name` dentro de un `<form action="…">`.
- Con filtros, [Filter Bar](filter-bar.md).

## Sí y no

| Sí | No |
| --- | --- |
| Di qué se busca. | No borres la búsqueda al cambiar de página. |
| Muestra el número de resultados. | No busques con cada tecla si es lento. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Lupa | Decorativa. |
| Texto | Placeholder o búsqueda escrita. |
| Limpiar | Aparece con texto; devuelve el foco al campo. |

## Ejemplo

```tsx
import { SearchField } from "@/components/ui/search-field"

<SearchField aria-label="Buscar proyectos" onSearch={(value) => console.log(value)} />
```

## Comportamiento y accesibilidad

`role="search"` con nombre. Enter busca, Escape limpia; limpiar devuelve el foco. No crea un `<form>`, así que puede ir dentro de otro: con `onSearch`, Enter busca y no lo envía; sin ella, lo envía como un Input. `onChange` y `onKeyDown` propios se suman a los del componente. Usa md en móvil.

## Composición

Limpiar es un IconButton ghost `field-*`, a 2 px del borde.

## Tokens

form/\*, `border/radius/lg`.
