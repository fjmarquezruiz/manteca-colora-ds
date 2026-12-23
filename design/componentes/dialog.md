# Dialog

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2052-964) · [Código](../../code/manteca-ui/src/components/ui/dialog.tsx) · shadcn: Dialog

Ventana modal para una tarea corta.

## Variantes (3)

| Propiedad | Valores |
| --- | --- |
| size | sm 384, md 448, lg 512 px |

## Comportamiento y accesibilidad

Foco atrapado, Esc y pulsar fuera cierran. Siempre con `DialogTitle`.

Entra y sale con `motion/duration/base`. Con movimiento reducido no hay animación de entrada ni de salida.

## Tokens

`background/default/floating`, `overlay/default`, `shadow/xl`, radio `xl`.
