# Kanban

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2369-13278) · [Código](../../code/manteca-ui/src/templates/kanban-board.tsx) · [Plan](../../inventario/plantillas.md)

Tablero de tareas por columnas, con búsqueda y filtro por responsable.

## Piezas

Card, Badge, Avatar, Dropdown Menu, Search Field, Select, Empty, User Menu y Toast.

## Layout

Las columnas se desplazan en horizontal si no caben; en móvil encajan de una en una. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Se puede arrastrar y soltar con ratón; con teclado o en táctil, «Mover a» en el menú de la tarjeta hace lo mismo. Borrar se puede deshacer.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/kanban-board
```

Los datos son de ejemplo: cámbialos por los tuyos.
