# Table

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2090-215) · [Código](../../code/manteca-ui/src/components/ui/table.tsx) · shadcn: [Table](https://ui.shadcn.com/docs/components/table)

Datos en filas y columnas. Para ordenar, filtrar o seleccionar, usa Data Table. `label` es obligatorio.

## Variantes (2)

| Propiedad | Valores |
| --- | --- |
| size | sm (32 px), md (48 px) |

Table Row: size × header, default, hover, selected. Table Cell: size × head, cell, edit × left, right, y actions (solo right).

En las cabeceras de Figma, `showSort` muestra el icono de orden y `sortIcon` lo cambia: `arrows-sort` (sin orden), `arrow-up` (ascendente) o `arrow-down` (descendente).

## Uso

- Para datos en filas y columnas, de solo lectura.
- Con filtro, orden o selección, [Data Table](data-table.md).

## Sí y no

| Sí | No |
| --- | --- |
| Pon nombre a la tabla. | No la uses para maquetar. |
| Alinea los números a la derecha. | No ocultes columnas sin avisar. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Cabecera | Nombre de cada columna, en medium. |
| Fila | Un registro, separado por una línea. |
| Celda | Texto a la izquierda, números a la derecha. |
| Leyenda | Describe la tabla; opcional. |

## Ejemplo

```tsx
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

<Table label="Facturas">
  <TableHeader>
    <TableRow><TableHead>Factura</TableHead><TableHead>Importe</TableHead></TableRow>
  </TableHeader>
  <TableBody>
    <TableRow><TableCell>F-102</TableCell><TableCell>40 €</TableCell></TableRow>
  </TableBody>
</Table>
```

## Comportamiento y accesibilidad

- `th scope="col"`, `caption` opcional, números a la derecha.
- Si no cabe, el contenedor es una región con nombre que se enfoca y hace scroll con flechas. La barra horizontal queda siempre visible, fina (6 px) y clara, también en macOS (en Firefox sigue la del sistema). No hay scroll vertical.

## Columna fija

`pinned` en `TableHead` y `TableCell` deja la última columna fija a la derecha. La línea de separación solo aparece si hay scroll, y el scroll reserva su ancho para que no tape el foco. En Figma: `showActions` en Table Row y `showPinned` en la celda `actions`.

## Redimensionado (Figma)

Las filas llenan el ancho; crecen todas las columnas menos la última. Las celdas llenan el alto de la fila (mínimo, el de su tamaño).

## Tokens

`foreground-subtle`, `layer-02`, `layer-05`, `input`, `accent`, `border`, `ring`. Sin tokens nuevos.
