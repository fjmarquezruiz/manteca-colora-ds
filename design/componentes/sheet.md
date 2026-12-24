# Sheet

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2085-133) · [Código](../../code/manteca-ui/src/components/ui/sheet.tsx) · [shadcn](https://ui.shadcn.com/docs/components/sheet)

Panel modal que entra desde un borde: filtros, detalle o edición rápida. Partes: Title, Description, Body (con scroll), Footer. Para decisiones cortas usa Dialog; en móvil desde abajo, Drawer.

## Variantes (8)

| Propiedad | Valores |
| --- | --- |
| side | right, left, top, bottom |
| viewport | desktop, mobile (solo Figma; en código es automático) |

Propiedades: `title`, `description`, `showFooter`.

`SheetFooter` y `SheetBody` son los de [Dialog](dialog.md): en móvil las acciones se apilan a todo el ancho, con la principal arriba.

## Accesibilidad

- Foco atrapado; Escape, «Cerrar» o el velo cierran y devuelven el foco.
- El título es obligatorio. Si el Body tiene scroll sin controles, dale `tabIndex={0}`, `role="region"` y nombre.
- Sin animación con movimiento reducido.

## Tokens

`background/default/floating` (`popover`), `border`, `overlay`, `shadow-xl`, `rounded-xl`. Sin tokens nuevos.
