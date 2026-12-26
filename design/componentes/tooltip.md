# Tooltip

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2051-524) · [Código](../../code/manteca-ui/src/components/ui/tooltip.tsx) · shadcn: Tooltip

Texto breve al pasar o enfocar.

## Variantes (4)

| Propiedad | Valores |
| --- | --- |
| side | top, bottom, left, right |

## Uso

- Para nombrar un botón de icono o dar una ayuda muy breve.
- Sin enlaces ni botones dentro: usa [Popover](popover.md).

## Sí y no

| Sí | No |
| --- | --- |
| Sé muy breve. | No metas enlaces o botones. |
| Úsalo para nombrar iconos. | No pongas información imprescindible. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Disparador | Sí | El control. |
| Contenido | Sí | El texto. |

## Ejemplo

```tsx
import { IconDownload } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="ghost" size="icon-md" aria-label="Descargar"><IconDownload aria-hidden /></Button>
    </TooltipTrigger>
    <TooltipContent>Descargar</TooltipContent>
  </Tooltip>
</TooltipProvider>
```

## Comportamiento y accesibilidad

Requiere `TooltipProvider`. No poner contenido imprescindible. No sustituye a `aria-label`. Máximo `containers/xs` (320 px) o el ancho de la pantalla; después salta de línea.

Con movimiento reducido no hay animación de entrada ni de salida.

## Redimensionado (Figma)

La burbuja llena el ancho y centra el texto.

## Tokens

Invertido: `background/primary/default` y `text/primary/default`.
