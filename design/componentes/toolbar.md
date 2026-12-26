# Toolbar

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2170-1265) · [Código](../../code/manteca-ui/src/components/ui/toolbar.tsx) · shadcn: no tiene (usa Radix Toolbar)

Acciones agrupadas sobre un mismo contenido, como un editor. Para dos o tres botones, [Button Group](button-group.md); para los menús de una aplicación, [Menubar](menubar.md).

## Variantes (6)

| Propiedad | Valores |
| --- | --- |
| orientation | horizontal, vertical |
| size | sm (32 px por acción), md (40 px), lg (48 px) |

- Figma: IconButton, Toggle, Button y Separator anidados; se ocultan los que no se usen.
- Código: `Toolbar`, `ToolbarButton`, `ToolbarIconButton`, `ToolbarToggleGroup`, `ToolbarToggleItem`, `ToolbarSeparator`.

## Uso

- Para agrupar las acciones de un contenido, como un editor.
- Con una o dos acciones, botones sueltos.

## Sí y no

| Sí | No |
| --- | --- |
| Agrupa por función con separadores. | No pongas más de una acción `primary`. |
| Da nombre a cada icono. | No la uses para dos o tres botones. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Barra | Contiene los grupos. Si no cabe, salta de línea. |
| Acción | IconButton o Button en tipo ghost, con radio md. |
| Opción | Toggle: se queda activada. Selección única o múltiple por grupo. |
| Separador | Separa los grupos. |
| Principal | Como mucho una acción primary, al final. |

## Ejemplo

```tsx
import { IconCopy } from "@tabler/icons-react"
import { Toolbar, ToolbarButton, ToolbarIconButton, ToolbarSeparator } from "@/components/ui/toolbar"

<Toolbar aria-label="Documento">
  <ToolbarIconButton aria-label="Copiar"><IconCopy aria-hidden /></ToolbarIconButton>
  <ToolbarSeparator />
  <ToolbarButton>Publicar</ToolbarButton>
</Toolbar>
```

## Comportamiento y accesibilidad

- Una sola parada de Tab; dentro, flechas, Inicio y Fin. Se salta lo desactivado.
- `aria-label` en la barra, en cada grupo y en cada acción solo con icono, que además lo muestra en un Tooltip.
- `ToolbarButton` sirve de disparador de Dropdown Menu con `asChild`.
- En vertical, las acciones van centradas.
- Si no cabe, salta de línea; el separador que queda suelto al final o al principio de una línea se oculta. Como mucho una acción `primary`, al final.

## Tokens

`background`, `border` y los de Button, Toggle y Separator. Radio `lg` en la barra y `md` en las acciones. Sin tokens nuevos.
