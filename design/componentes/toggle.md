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

`aria-pressed`; Enter y Espacio. Solo icono: `aria-label`. Anillo interior de 2 px.

## Tokens

Sin activar: ghost/\*, border/outline/\*. Activado: fondo `background/ghost/pressed` y borde `border/outline/pressed`, con texto ghost: se distingue de la acción principal. Dentro de Toggle Group, la opción activada usa `primary`; en Figma son `type=grouped` y `type=joined`, y en código lo aplica el grupo.
