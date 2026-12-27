# Alert Dialog

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2052-1172) · [Código](../../code/manteca-ui/src/components/ui/alert-dialog.tsx) · shadcn: Alert Dialog

Confirmar acciones importantes.

## Variantes (8)

| Propiedad | Valores |
| --- | --- |
| type | default, destructive |
| size | sm 384, md 448 px |
| viewport | desktop, mobile (solo Figma; en código es automático) |

Título de 16 px; descripción y cuerpo de 14 px.

## Uso

- Para confirmar algo que borra o no se puede deshacer.
- Para una tarea o un formulario, [Dialog](dialog.md).

## Sí y no

| Sí | No |
| --- | --- |
| Di en el título qué se va a borrar. | No preguntes solo «¿Estás seguro?». |
| Nombra el botón con la acción: «Borrar proyecto». | No uses «Aceptar» u «OK». |

## Anatomía

| Elemento | Función |
| --- | --- |
| Título | La pregunta o la acción (`AlertDialogTitle`). |
| Descripción | Opcional. Consecuencias (`AlertDialogDescription`). |
| Cancelar | Salida segura, con el foco inicial. |
| Acción | Confirma (`AlertDialogAction`). |

## Ejemplo

```tsx
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"

<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="destructive">Borrar proyecto</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogTitle>¿Borrar el proyecto?</AlertDialogTitle>
    <AlertDialogDescription>No se puede deshacer.</AlertDialogDescription>
    <AlertDialogFooter>
      <AlertDialogCancel />
      <AlertDialogAction variant="destructive">Borrar</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

## Comportamiento y accesibilidad

Si no cabe en pantalla, se desplaza solo la descripción (también con teclado); título y botones siguen a la vista.

Por debajo de 640 px las acciones se apilan a todo el ancho, con la principal arriba.

Cancelar y la acción toman el tamaño de la ventana: `sm` en `size="sm"` y `md` en `md`.

No se cierra al pulsar fuera; foco inicial en Cancelar. El tipo se define con `AlertDialogAction variant`.

Con movimiento reducido no hay animación de entrada ni de salida.

## Tokens

Como Dialog.
