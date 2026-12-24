# Data Table

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2091-305) · [Código](../../code/manteca-ui/src/components/ui/data-table.tsx) · [shadcn](https://ui.shadcn.com/docs/components/data-table)

Table con filtro, orden, selección y paginación, sobre TanStack Table v8. Sin columnas fijas ni filtros por columna todavía. Para datos de solo lectura, usa Table.

## Variantes (4)

| Propiedad | Valores |
| --- | --- |
| state | default, selected, loading, empty |

- `loading`: tres filas Skeleton y «Cargando…», sin paginación.
- `empty`: Empty `sm` con icono de búsqueda, «Sin resultados» y «Prueba con otro filtro.».
- En los dos, la casilla general está desactivada.

## Acciones en bloque

`bulkActions={(rows, clear) => …}`: al seleccionar filas, [Bulk Action Bar](bulk-action-bar.md) sustituye al filtro. Seleccionar todo incluye las demás páginas del filtro. El pie muestra entonces los resultados, no la selección.

## Accesibilidad

- Cabeceras ordenables como botones con `aria-sort` e icono: `arrows-sort` (sin orden), `arrow-up` (ascendente) y `arrow-down` (descendente).
- Cada casilla tiene nombre; la general admite estado parcial. Zona táctil de 24 px.
- El recuento de resultados y selección se anuncia; al cargar dice «Cargando…», con `aria-busy`.

## Redimensionado (Figma)

Tabla y filas llenan el ancho; crecen las columnas de texto.

## Tokens

Los de Table, Bulk Action Bar, Checkbox, Search Field, Pagination, Skeleton y Empty. Sin tokens nuevos.
