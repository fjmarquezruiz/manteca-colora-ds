# Dialog

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2052-964) · [Código](../../code/manteca-ui/src/components/ui/dialog.tsx) · shadcn: Dialog

Ventana modal para una tarea corta.

## Variantes (10)

| Propiedad | Valores |
| --- | --- |
| size | sm 384, md 448, lg 512, xl 768 px, fullscreen |
| viewport | desktop, mobile (solo Figma; en código es automático) |

Título de 16 px; descripción y cuerpo de 14 px.

## Uso

- Para una tarea corta sin salir de la página.
- Confirmar un borrado: [Alert Dialog](alert-dialog.md). Panel largo o de filtros: [Sheet](sheet.md).

## Sí y no

| Sí | No |
| --- | --- |
| Pon un título que diga la tarea. | No abras un diálogo desde otro. |
| Deja la acción principal al final. | No metas procesos largos. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Título | `DialogTitle`. |
| Descripción | Opcional. `DialogDescription`. |
| Cuerpo | Opcional. Contenido, con scroll (`DialogBody`). |
| Pie | Opcional. Acciones (`DialogFooter`). |
| Cerrar | IconButton. |

## Ejemplo

```tsx
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

<Dialog>
  <DialogTrigger asChild><Button>Invitar</Button></DialogTrigger>
  <DialogContent>
    <DialogTitle>Invitar a una persona</DialogTitle>
    <DialogDescription>Recibirá un correo.</DialogDescription>
    <DialogFooter><Button>Enviar invitación</Button></DialogFooter>
  </DialogContent>
</Dialog>
```

## Comportamiento y accesibilidad

Foco atrapado, Esc y pulsar fuera cierran. Siempre con `DialogTitle`.

`fullscreen` ocupa toda la pantalla, sin radio ni borde, con el pie abajo. Si solo debe desplazarse el contenido, envuélvelo en `DialogBody`.

`DialogFooter`: por debajo de 640 px (`sm`) las acciones se apilan a todo el ancho, con la principal arriba; desde `sm`, en fila a la derecha. Escribe la principal al final. Los botones son `md` en todos los tamaños: `size` es solo el ancho.

Entra y sale con `motion/duration/base`. Con movimiento reducido no hay animación de entrada ni de salida.

## Tokens

`background/default/floating`, `overlay/default`, `shadow/xl`, radio `lg`.
