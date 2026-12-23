# Alert Dialog

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2052-1172) · [Código](../../code/manteca-ui/src/components/ui/alert-dialog.tsx) · shadcn: Alert Dialog

Confirmar acciones importantes.

## Variantes (4)

| Propiedad | Valores |
| --- | --- |
| type | default, destructive |
| size | sm 384, md 448 px |

## Comportamiento y accesibilidad

Si no cabe en pantalla, se desplaza solo la descripción (también con teclado); título y botones siguen a la vista.

No se cierra al pulsar fuera; foco inicial en Cancelar. El tipo se define con `AlertDialogAction variant`.

Con movimiento reducido no hay animación de entrada ni de salida.

## Tokens

Como Dialog.
