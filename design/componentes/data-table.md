# Data Table

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2091-305) · [Código](../../code/manteca-ui/src/components/ui/data-table.tsx) · shadcn: [Data Table](https://ui.shadcn.com/docs/components/data-table)

Table con filtro, orden, selección, paginación, acciones y edición, sobre TanStack Table v8. Los datos pueden venir enteros o por páginas desde un servidor. Sin filtros por columna todavía. Para datos de solo lectura, usa Table.

## Variantes (5)

| Propiedad | Valores |
| --- | --- |
| state | default, selected, loading, empty, error |

Figma: `showSearch` y `showSelection`.

- `loading`: tres filas Skeleton y «Cargando…», sin paginación.
- `empty`: si la búsqueda propia no encuentra nada, «Sin resultados». Si no hay datos, lo que pases en `empty`; por defecto, «Todavía no hay datos».
- `error`: mensaje en lugar de las filas; con `onRetry`, botón «Reintentar».
- El aviso va debajo de la cabecera, fuera del scroll: en móvil se lee entero.
- En los tres, la casilla general está desactivada.

## Uso

- Para listas de datos que se filtran, ordenan, seleccionan o editan.
- Solo lectura, [Table](table.md).

## Sí y no

| Sí | No |
| --- | --- |
| Di en el vacío cómo conseguir datos. | No la uses para datos de solo lectura. |
| Alinea los números a la derecha. | No pongas más de una fila de filtros. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Barra | Filtro de texto. Con acciones en bloque, al seleccionar filas lo sustituye Bulk Action Bar. |
| Selección | Casilla por fila y casilla general. Solo con `bulkActions` u `onSelectionChange`. |
| Cabecera ordenable | Botón; la flecha marca la columna ordenada. |
| Pie | Recuento y Pagination compacta. |

## Ejemplo

```tsx
import { DataTable } from "@/components/ui/data-table"

<DataTable
  label="Personas"
  rowLabel={(row: { nombre: string }) => row.nombre}
  columns={[{ accessorKey: "nombre", header: "Nombre" }]}
  data={[{ nombre: "Ana" }, { nombre: "Luis" }]}
/>
```

## Comportamiento y accesibilidad

- Cabeceras ordenables como botones con `aria-sort`: `arrow-up` (ascendente) o `arrow-down` (descendente) en la columna ordenada. En las demás, `arrows-sort` sale solo al señalar o enfocar; en táctil, siempre. En columnas a la derecha, la flecha va antes del texto.
- La celda editable es un botón: su nombre es el valor y «editar {columna} de {fila}». Al cerrar con teclado, el foco vuelve a él.
- Cada casilla tiene nombre; la general admite estado parcial. Zona táctil de 24 px.
- El recuento de resultados y selección se anuncia; al cargar dice «Cargando…», con `aria-busy`.

## Sin datos y error

`empty` es un [Empty](empty.md) `sm`: di qué falta y ofrece la acción para crear el primero. Si buscas o filtras fuera de la tabla, úsalo también para «sin resultados».

`error="Comprueba la conexión y vuelve a intentarlo." onRetry={cargar}`. Se anuncia como alerta. Al reintentar, el foco pasa al recuento, que dice «Cargando…».

## Datos del servidor

`data` es solo la página actual y `server={{ rowCount, onQueryChange }}` pide el resto:

- `onQueryChange({ page, pageSize, search, sort })` avisa al cambiar de página, orden o búsqueda; esta espera 300 ms. La primera página la pides tú.
- Con `loading`, las filas se quedan hasta que llegan las nuevas y la paginación no salta.
- La selección vale para la página actual y se quita al cambiar. Pasa `getRowId`.
- Descarta las respuestas viejas: si llegan desordenadas, manda la última petición.

## Acciones en bloque

`bulkActions={(rows, clear) => …}`: al seleccionar filas, [Bulk Action Bar](bulk-action-bar.md) sustituye al filtro. Seleccionar todo incluye las demás páginas del filtro. El pie muestra entonces los resultados, no la selección.

Si la búsqueda va en una [Filter Bar](filter-bar.md), quita la de la tabla con `showSearch={false}` (en Figma, propiedad `showSearch`). Si filtras `data` desde fuera de la tabla, pasa `getRowId={(row) => row.id}`: sin él, la selección va por posición.

## Columna de acciones

`rowActions={(row) => …}` añade una última columna con Button o IconButton (`size="sm"`; cada IconButton, con nombre que incluya la fila). `pinActions` la deja fija a la derecha; por defecto se desplaza con el resto.

## Edición inline

`meta: { editable: true }` en la columna y `onCellEdit={(row, columnId, value) => …}`. Clic o Enter abre un Input `sm` sobre la celda; Enter o salir guarda y Esc cancela. `value` es texto: valídalo y actualiza `data`. Si no es válido, no la actualices y la celda conserva el valor anterior (sin mensaje de error todavía). Al editar no se cambia de página. Solo texto; sin Select ni fecha.

## Redimensionado (Figma)

Tabla y filas llenan el ancho; crecen las columnas de texto.

## Tokens

Los de Table, Button, IconButton, Input, Bulk Action Bar, Checkbox, Search Field, Pagination, Skeleton y Empty. Sin tokens nuevos.
