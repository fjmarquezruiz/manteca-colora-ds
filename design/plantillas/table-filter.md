# Tabla con filtros

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2280-2637) · [Código](../../code/manteca-ui/src/templates/table-filter.tsx) · [Plan](../../inventario/plantillas.md)

Listado de pedidos con búsqueda, filtros, selección, detalle lateral y acciones en lote.

## Piezas

App Header, Page Header, Filter Bar, Search Field, Select, Data Table, Avatar, Tag, Sheet, Drawer, Description List y Toast.

## Layout

`max-w-7xl`. Desde 768 px, una fila de filtros encima de la tabla. Por debajo, buscador y botón «Filtros», que abre un Drawer. La tabla es la misma en todos los anchos: si no cabe, se desplaza en horizontal con la barra `soft` a la vista. Sin columna fija. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Los filtros activos se quitan uno a uno o todos. La selección se conserva al filtrar. «Ver» abre un Sheet y devuelve el foco al cerrar. Con scroll, la tabla se enfoca y se recorre con las flechas. «Exportar», en la cabecera, exporta lo filtrado; con selección, solo lo elegido.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/table-filter
```

Los datos son de ejemplo: cámbialos por los tuyos.
