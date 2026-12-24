# Dialog

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2052-964) · [Código](../../code/manteca-ui/src/components/ui/dialog.tsx) · shadcn: Dialog

Ventana modal para una tarea corta.

## Variantes (10)

| Propiedad | Valores |
| --- | --- |
| size | sm 384, md 448, lg 512, xl 576 px, fullscreen |
| viewport | desktop, mobile (solo Figma; en código es automático) |

## Comportamiento y accesibilidad

Foco atrapado, Esc y pulsar fuera cierran. Siempre con `DialogTitle`.

`fullscreen` ocupa toda la pantalla, sin radio ni borde, con el pie abajo. Si solo debe desplazarse el contenido, envuélvelo en `DialogBody`.

`DialogFooter`: por debajo de 640 px (`sm`) las acciones se apilan a todo el ancho, con la principal arriba; desde `sm`, en fila a la derecha. Escribe la principal al final.

Entra y sale con `motion/duration/base`. Con movimiento reducido no hay animación de entrada ni de salida.

## Tokens

`background/default/floating`, `overlay/default`, `shadow/xl`, radio `xl`.
