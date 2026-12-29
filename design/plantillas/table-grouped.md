# Tabla agrupada

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2369-7322) · [Código](../../code/manteca-ui/src/templates/table-grouped.tsx) · [Plan](../../inventario/plantillas.md)

Tareas por grupos que se pliegan, con agrupación a elegir.

## Piezas

App Header, Page Header, Dialog, Field, Select, Search Field, Popover, Radio Group, Table, Tag, Avatar, Empty y Toast.

## Layout

`max-w-7xl`. El nombre del grupo se queda a la vista al desplazar en horizontal. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Cada grupo es un botón con `aria-expanded`. «Vista» cambia la agrupación.

## Opción: con totales por grupo

Para presupuestos: la fila de cada grupo suma sus cifras y lleva un Progress con lo consumido. Los importes van a la derecha con `tabular-nums`. [Ejemplo completo](https://github.com/fjmarquezruiz/manteca-colora-ds/blob/2ada4f4f47dd4a1a767954362f6450fadbc94a7f/code/manteca-ui/src/templates/table-collapsible.tsx).

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/table-grouped
```

Los datos son de ejemplo: cámbialos por los tuyos.
