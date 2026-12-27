# Sheet

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2085-133) · [Código](../../code/manteca-ui/src/components/ui/sheet.tsx) · shadcn: [Sheet](https://ui.shadcn.com/docs/components/sheet)

Panel modal que entra desde un borde: filtros, detalle o edición rápida. Partes: Title, Description, Body (con scroll), Footer. Para decisiones cortas usa Dialog; en móvil desde abajo, Drawer.

## Variantes (8)

| Propiedad | Valores |
| --- | --- |
| side | right, left, top, bottom |
| viewport | desktop, mobile (solo Figma; en código es automático) |

Propiedades: `title`, `description`, `showFooter`.

`SheetFooter` y `SheetBody` son los de [Dialog](dialog.md): en móvil las acciones se apilan a todo el ancho, con la principal arriba. Los botones son `md`.

Título de 16 px; descripción y cuerpo de 14 px.

## Uso

- Panel lateral para detalles, filtros o ediciones sin perder el contexto.
- Tarea corta y centrada, [Dialog](dialog.md). En móvil, [Drawer](drawer.md).

## Sí y no

| Sí | No |
| --- | --- |
| Mantén visible el contexto. | No lo uses para confirmar. |
| Pon las acciones en el pie. | No abras un Sheet sobre otro. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Título | Nombre del panel. |
| Cerrar | Button ghost sm. |
| Descripción | Opcional. |
| Contenido | Con scroll propio. |
| Pie | Acciones, opcional. |
| Velo | `overlay/default`. |

## Ejemplo

```tsx
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

<Sheet>
  <SheetTrigger asChild><Button variant="secondary">Ver detalle</Button></SheetTrigger>
  <SheetContent side="right">
    <SheetTitle>Pedido 1042</SheetTitle>
    <SheetDescription>Enviado ayer.</SheetDescription>
  </SheetContent>
</Sheet>
```

## Comportamiento y accesibilidad

- Foco atrapado; Escape, «Cerrar» o el velo cierran y devuelven el foco.
- El título es obligatorio. Si el Body tiene scroll sin controles, dale `tabIndex={0}`, `role="region"` y nombre.
- Sin animación con movimiento reducido.

## Tokens

`background/default/floating` (`popover`), `border`, `overlay`, `shadow-xl`, `rounded-xl`. Sin tokens nuevos.
