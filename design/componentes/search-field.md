# Search Field

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2071-147) · [Código](../../code/manteca-ui/src/components/ui/search-field.tsx) · sin equivalente en shadcn

Búsqueda con botón de limpiar.

## Variantes (24)

| Propiedad | Valores |
| --- | --- |
| size | sm 32, md 40, lg 48 px |
| filled | false, true |
| state | default, hover, focus, disabled |

Código: `value`, `onValueChange`, `onSearch`, `clearLabel`.

## Accesibilidad

`role="search"` con nombre. Enter busca, Escape limpia; limpiar devuelve el foco. Usa md en móvil.

## Composición

Excepción: limpiar mide 24 px y no usa IconButton, que empieza en 32 (no cabe en el campo sm).

## Tokens

form/*, `border/radius/lg`.
