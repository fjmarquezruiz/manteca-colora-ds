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

## Uso

- Para acciones relacionadas sobre el mismo objeto.
- Para elegir una opción, [Toggle Group](toggle-group.md).

## Sí y no

| Sí | No |
| --- | --- |
| Agrupa acciones sobre el mismo objeto. | No lo uses para elegir una opción. |
| Usa un solo tipo en todo el grupo. | No mezcles tamaños. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Grupo | Contenedor sin fondo. Une los botones y redondea solo los extremos. |
| Button | Acción individual, de tipo secondary o primary. |
| Separador | En primary, hueco de 1 px (`space/px`). En secondary lo hace el borde compartido. |

## Ejemplo

```tsx
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

<ButtonGroup aria-label="Historial">
  <Button variant="secondary">Deshacer</Button>
  <Button variant="secondary">Rehacer</Button>
</ButtonGroup>
```

## Comportamiento y accesibilidad

`role="group"` con `aria-label`. Tab recorre cada botón. Anillo de foco por fuera del botón enfocado.

## Redimensionado (Figma)

En vertical, los botones llenan el ancho y el texto fijo va centrado. En horizontal conserva el ancho de su contenido.

## Tokens

Los de Button. En `secondary` el borde es `border/outline/default` en todos los estados (los lados se comparten): hover y pressed cambian solo el fondo. En Figma son Button `type=joined`, solo para este grupo. Separación `space/px` en primary; radio `border/radius/lg` solo en los extremos.
