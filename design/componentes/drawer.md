# Drawer

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2086-32) · [Código](../../code/manteca-ui/src/components/ui/drawer.tsx) · shadcn: [Drawer](https://ui.shadcn.com/docs/components/base/drawer)

Panel inferior arrastrable, para móvil. Usa Base UI (`@base-ui/react`), como la versión actual de shadcn: `vaul` ya no se mantiene. Para formularios largos o paneles laterales, usa Sheet.

## Variantes (2)

| Propiedad | Valores |
| --- | --- |
| viewport | mobile, desktop |

Propiedades: `title`, `description`, `showFooter`.

El panel ocupa todo el ancho; su contenido, como mucho 672 px (`max-w-2xl`), centrado en la pantalla y alineado a la izquierda también en móvil.

Título de 16 px; descripción y cuerpo de 14 px.

## Uso

- Panel inferior para móvil, que se cierra arrastrando.
- En escritorio, [Dialog](dialog.md) o [Sheet](sheet.md).

## Sí y no

| Sí | No |
| --- | --- |
| Incluye siempre un botón para cancelar. | No dependas solo del gesto de arrastrar. |
| Úsalo en móvil. | No metas formularios largos. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Asa | Indica que se puede arrastrar hacia abajo. |
| Cabecera | Título y descripción. |
| Contenido | Con scroll propio. |
| Pie | Acciones apiladas en móvil, con botones `md`. |

## Ejemplo

```tsx
import { Button } from "@/components/ui/button"
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"

<Drawer>
  <DrawerTrigger asChild><Button>Filtrar</Button></DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Filtros</DrawerTitle>
      <DrawerDescription>Elige qué ver.</DrawerDescription>
    </DrawerHeader>
  </DrawerContent>
</Drawer>
```

## Comportamiento y accesibilidad

- Foco atrapado; Escape, velo o botón cierran y devuelven el foco.
- Con una lista o un menú abierto dentro, Escape cierra primero la lista. Un clic en el velo cierra los dos.
- El arrastre nunca es la única vía: incluye «Cancelar».
- Sin transición con movimiento reducido.

## Código

- `asChild` funciona igual que en el resto del sistema.
- Es la única pieza sobre Base UI. Cambian las props propias de `vaul`: `direction` es `swipeDirection` y `dismissible={false}` es `disablePointerDismissal`.
- Entra y sale con `motion/duration/slow`.

## Tokens

`background/default/floating` (`popover`), `border`, `input` (asa), `overlay`, `shadow-xl`, `rounded-xl`. Sin tokens nuevos.
