# Popover

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2051-399) · [Código](../../code/manteca-ui/src/components/ui/popover.tsx) · shadcn: Popover

Panel flotante con contenido interactivo.

## Variantes (4)

| Propiedad | Valores |
| --- | --- |
| size | sm 256, md 320 px |
| state | default, focus |

## Comportamiento y accesibilidad

Esc o pulsar fuera cierra; el foco vuelve al disparador.

`aria-label` o `aria-labelledby` obligatorio (el tipo lo exige). Si no hay controles, el foco queda en el panel con anillo (`state=focus`). Nunca es más ancho que la pantalla.

Con movimiento reducido no hay animación de entrada ni de salida.

## Tokens

`background/default/floating`, `border/default/default`, `shadow/md`.
