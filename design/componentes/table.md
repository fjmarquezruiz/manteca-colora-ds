# Table

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2090-215) · [Código](../../code/manteca-ui/src/components/ui/table.tsx) · [shadcn](https://ui.shadcn.com/docs/components/table)

Datos en filas y columnas. Para ordenar, filtrar o seleccionar, usa Data Table. `label` es obligatorio.

## Variantes (2)

| Propiedad | Valores |
| --- | --- |
| size | sm (32 px), md (48 px) |

Table Row: size × header, default, hover, selected. Table Cell: size × head, cell, edit × left, right, y actions (solo right).

En las cabeceras de Figma, `showSort` muestra el icono de orden y `sortIcon` lo cambia: `arrows-sort` (sin orden), `arrow-up` (ascendente) o `arrow-down` (descendente).

## Columna fija

`pinned` en `TableHead` y `TableCell` deja la última columna fija a la derecha. La línea de separación solo aparece si hay scroll, y el scroll reserva su ancho para que no tape el foco. En Figma: `showActions` en Table Row y `showPinned` en la celda `actions`.

## Accesibilidad

- `th scope="col"`, `caption` opcional, números a la derecha.
- Si no cabe, el contenedor es una región con nombre que se enfoca y hace scroll con flechas.

## Redimensionado (Figma)

Las filas llenan el ancho; crecen todas las columnas menos la última. Las celdas llenan el alto de la fila (mínimo, el de su tamaño).

## Tokens

`foreground-subtle`, `layer-02`, `accent`, `border`, `ring`. Sin tokens nuevos.
