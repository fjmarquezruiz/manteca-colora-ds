# Tabla agrupada

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2369-7322) · [Código](../../code/manteca-ui/src/templates/table-grouped.tsx) · [Plan](../../inventario/plantillas.md)

Tareas por grupos que se pliegan, con agrupación a elegir.

## Piezas

App Header, Page Header, Dialog, Field, Select, Search Field, Popover, Radio Group, Table, Tag, Avatar, Empty y Toast.

## Layout

`max-w-7xl`. El nombre del grupo se queda a la vista al desplazar en horizontal. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Cada grupo es un botón con `aria-expanded`. «Vista» cambia la agrupación.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/table-grouped
```

Los datos son de ejemplo: cámbialos por los tuyos.
