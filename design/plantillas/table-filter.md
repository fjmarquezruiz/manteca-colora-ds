# Tabla con filtros

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2278-1076) · [Código](../../code/manteca-ui/src/templates/table-filter.tsx) · [Plan](../../inventario/plantillas.md)

Listado de trabajos con búsqueda, filtros, selección, detalle lateral y acciones en lote.

## Piezas

App Header, Page Header, Filter Bar, Search Field, Select, Data Table, Avatar, Tag, Sheet, Description List y Toast.

## Layout

`max-w-7xl`. Una fila de filtros encima de la tabla; la tabla se desplaza en horizontal si no cabe. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Los filtros activos se quitan uno a uno o todos. La selección se conserva al filtrar. «Ver» abre un Sheet y devuelve el foco al cerrar.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/table-filter
```

Los datos son de ejemplo: cámbialos por los tuyos.
