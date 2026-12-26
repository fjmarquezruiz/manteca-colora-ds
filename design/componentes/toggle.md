# Toggle

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2064-934) · [Código](../../code/manteca-ui/src/components/ui/toggle.tsx) · shadcn: Toggle

Botón activado/desactivado. Para elegir entre opciones, Toggle Group; para un ajuste, Switch.

## Variantes (60)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | default, outline |
| size | sm 32, md 40, lg 48 px |
| selected (`pressed`) | false, true |
| state | default, hover, pressed, focus, disabled |

Figma: `label`, `showIcon`, `showLabel`, `icon`.

En Figma, el set tiene además `type=joined` y `grouped` (60 variantes más, 120 en total), solo para Toggle Group.

## Uso

- Para activar una opción de una herramienta, como la negrita.
- Para un ajuste de la aplicación, [Switch](switch.md).

## Ejemplo

```tsx
import { IconHeart } from "@tabler/icons-react"
import { Toggle } from "@/components/ui/toggle"

<Toggle aria-label="Favorito"><IconHeart aria-hidden /></Toggle>
```

## Comportamiento y accesibilidad

`aria-pressed`; Enter y Espacio. Solo icono: `aria-label`. Suelto, anillo de 2 px por fuera y separado 2 px. En Toggle Group, Toolbar y `joined` va por dentro; activado, con un hueco de 2 px en `background/default/layer-01`.

## Tokens

Sin activar: ghost/\*, border/outline/\*. Activado: `background/primary/*` y `text/primary/*`, sin borde visible, también en Toggle Group y Toolbar. En Toggle Group `outline` se mantiene `border/outline/default`. En Figma, `type=grouped` y `type=joined` son solo para Toggle Group.
