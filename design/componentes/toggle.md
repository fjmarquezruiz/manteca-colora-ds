# Toggle

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2064-934) · [Código](../../code/manteca-ui/src/components/ui/toggle.tsx) · shadcn: Toggle

Botón activado/desactivado. Para elegir entre opciones, Toggle Group; para un ajuste, Switch.

## Variantes (60)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | default, outline |
| size | sm 32, md 40, lg 48 px; en código, además `icon-sm`, `icon-md`, `icon-lg` (solo icono) |
| selected (`pressed`) | false, true |
| state | default, hover, pressed, focus, disabled |

Figma: `label`, `showIcon`, `showLabel`, `icon`.

En Figma, el set tiene además `type=joined` y `grouped` (60 variantes más, 120 en total), solo para Toggle Group.

## Uso

- Para activar una opción de una herramienta, como la negrita.
- Para un ajuste de la aplicación, [Switch](switch.md).

## Sí y no

| Sí | No |
| --- | --- |
| Mantén el mismo texto al activar. | No lo uses para ajustes de la aplicación. |
| Nombra el botón si solo tiene icono. | No marques el estado solo con color sutil. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Contenedor | Alto 32, 40 o 48 px; padding lateral 12, 16 o 20 px (`space/3`, `4`, `5`), como Button. Texto `xs`, `sm` o `base`. Solo con icono, cuadrado; en `md` el icono mide 20 px (en Figma, `icon/sm`) y con texto, 14, 16 y 20 en `sm`, `md` y `lg`. |
| Icono | Opcional (showIcon + icon). Sigue el color del texto. |
| Etiqueta | Opcional (showLabel). Sin ella, da un nombre accesible. |

## Ejemplo

```tsx
import { IconHeart } from "@tabler/icons-react"
import { Toggle } from "@/components/ui/toggle"

<Toggle size="icon-md" aria-label="Favorito"><IconHeart aria-hidden /></Toggle>
```

## Comportamiento y accesibilidad

`aria-pressed`; Enter y Espacio. Solo icono: `size="icon-*"` y `aria-label`. Anillo de 2 px por fuera y separado 2 px.

## Tokens

Sin activar: ghost/\*, border/outline/\*. Activado: `background/primary/*` y `text/primary/*`, sin borde visible, también en Toggle Group y Toolbar. En Toggle Group `outline` se mantiene `border/outline/default`. En Figma, `type=grouped` y `type=joined` son solo para Toggle Group.
