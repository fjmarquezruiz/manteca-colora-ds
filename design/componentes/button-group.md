# Button Group

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2063-483) · [Código](../../code/manteca-ui/src/components/ui/button-group.tsx) · shadcn: Button Group

Agrupa acciones relacionadas. Para elegir u activar opciones, Toggle Group.

## Variantes (24)

| Propiedad | Valores |
| --- | --- |
| orientation | horizontal, vertical |
| type | secondary, primary |
| size | sm, md, lg |
| state | default, disabled |

- Cada elemento es una instancia de Button: hover, pressed y focus se cambian en ella.
- Código: `ButtonGroup`, `ButtonGroupText`, `ButtonGroupSeparator` (en `primary` y `destructive`). Texto fijo solo en código.

## Accesibilidad

`role="group"` con `aria-label`. Tab recorre cada botón. Anillo interior en el botón enfocado.

## Redimensionado (Figma)

En vertical, los botones llenan el ancho. En horizontal conserva el ancho de su contenido.

## Tokens

Los de Button. Separación `space/px` en primary; radio `border/radius/lg` solo en los extremos.
