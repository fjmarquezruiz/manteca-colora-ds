# Link

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2047-401) · [Código](../../code/manteca-ui/src/components/ui/link.tsx) · shadcn: —

Navega a otra página o sección. Para acciones, Button.

## Variantes (30)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | default, danger |
| size | sm, md, lg |
| state | default, hover, pressed, focus, disabled |

## Comportamiento y accesibilidad

Siempre subrayado (2 px en hover). `aria-disabled` para desactivar. En código no hay prop de icono: se pasa como hijo.

Con `aria-disabled` se quita el `href`: no recibe foco ni navega.

## Tokens

`text/brand link/*`, `text/danger link/*`, `border/focus`.
