# Popover

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2051-399) · [Código](../../code/manteca-ui/src/components/ui/popover.tsx) · shadcn: Popover

Panel flotante con contenido interactivo.

## Variantes (4)

| Propiedad | Valores |
| --- | --- |
| size | sm 256, md 320 px |
| state | default, focus |

## Uso

- Contenido interactivo breve junto a su botón.
- Solo texto de ayuda, [Tooltip](tooltip.md). Una tarea completa, [Dialog](dialog.md).

## Sí y no

| Sí | No |
| --- | --- |
| Ponle nombre accesible. | No lo uses solo para texto de ayuda. |
| Que la tarea sea breve. | No abras un popover desde otro. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Disparador | Sí | Botón. |
| Panel | Sí | `PopoverContent`. |
| Cerrar | No | `PopoverClose`. |

## Ejemplo

```tsx
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

<Popover>
  <PopoverTrigger asChild><Button variant="secondary">Compartir</Button></PopoverTrigger>
  <PopoverContent aria-label="Compartir">Copia el enlace del proyecto.</PopoverContent>
</Popover>
```

## Comportamiento y accesibilidad

Esc o pulsar fuera cierra; el foco vuelve al disparador.

`aria-label` o `aria-labelledby` obligatorio (el tipo lo exige). Si no hay controles, el foco queda en el panel con anillo (`state=focus`). Nunca es más ancho que la pantalla.

Con movimiento reducido no hay animación de entrada ni de salida.

## Tokens

`background/default/floating`, `border/default/default`, `shadow/md`.
