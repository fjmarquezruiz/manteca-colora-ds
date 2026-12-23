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

## Accesibilidad

`aria-pressed`; Enter y Espacio. Solo icono: `aria-label`. Anillo interior de 2 px.

## Tokens

Sin activar: ghost/\*, border/outline/\*. Activado: primary/\* (contraste claro del estado).
