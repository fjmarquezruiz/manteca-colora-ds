"use client"

import * as React from "react"
import { flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable, type ColumnDef } from "@tanstack/react-table"
import { IconArrowDown, IconArrowsSort, IconArrowUp, IconSearch } from "@tabler/icons-react"
import { BulkActionBar } from "./bulk-action-bar"
import { Checkbox } from "./checkbox"
import { EditableCell } from "./data-table-cell"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "./empty"
import { Pagination } from "./pagination"
import { SearchField } from "./search-field"
import { Skeleton } from "./skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./table"
import { cn } from "@/lib/utils"

export type { ColumnDef }

/** `meta.align: "right"` alinea números; `meta.editable` permite editar la celda (necesita `onCellEdit`). */
declare module "@tanstack/react-table" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData, TValue> {
    align?: "right"
    editable?: boolean
  }
}

/**
 * Tabla con filtro, orden, selección y paginación (TanStack Table).
 * `rowLabel` nombra la casilla de cada fila. Con `bulkActions`, al seleccionar aparece Bulk Action Bar en lugar del filtro.
 * `rowActions` añade una columna de acciones; con `pinActions` queda fija a la derecha.
 * `onCellEdit` recibe el texto escrito: valídalo y actualiza `data`.
 */
export function DataTable<T>({
  columns,
  data,
  label,
  rowLabel,
  getRowId,
  filterLabel = "Filtrar",
  showSearch = true,
  pageSize = 10,
  loading = false,
  onSelectionChange,
  bulkActions,
  rowActions,
  pinActions = false,
  onCellEdit,
}: {
  /** Columnas de TanStack Table. */
  columns: ColumnDef<T, unknown>[]
  /** Filas. */
  data: T[]
  /** Nombre accesible de la tabla. */
  label: string
  /** Nombre de cada fila, para su casilla. */
  rowLabel: (row: T) => string
  /** Identificador de cada fila. Sin él, la selección va por posición: ponlo si filtras `data` desde fuera. */
  getRowId?: (row: T) => string
  /** Nombre del buscador. */
  filterLabel?: string
  /** Quita el buscador propio cuando la búsqueda va fuera, en una Filter Bar. */
  showSearch?: boolean
  /** Filas por página. */
  pageSize?: number
  /** Muestra filas de carga. */
  loading?: boolean
  /** Recibe las filas seleccionadas. */
  onSelectionChange?: (rows: T[]) => void
  /** Acciones sobre las filas seleccionadas; `clear` quita la selección al terminar. */
  bulkActions?: (rows: T[], clear: () => void) => React.ReactNode
  /** Botones de cada fila (Button o IconButton). */
  rowActions?: (row: T) => React.ReactNode
  /** Deja fija a la derecha la columna de acciones. */
  pinActions?: boolean
  /** Recibe lo escrito en una celda editable. */
  onCellEdit?: (row: T, columnId: string, value: string) => void
}) {
  const table = useReactTable({
    data,
    columns,
    getRowId,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageIndex: 0, pageSize } },
    // Al editar cambia `data`: no hay que volver a la primera página.
    autoResetPageIndex: false,
  })
  const { rowSelection, pagination, globalFilter } = table.getState()
  const total = table.getFilteredRowModel().rows.length
  const selected = table.getSelectedRowModel().rows.length
  const rows = table.getRowModel().rows
  const span = columns.length + (rowActions ? 2 : 1)
  const pageCount = table.getPageCount()

  React.useEffect(() => {
    if (pagination.pageIndex > 0 && pagination.pageIndex >= pageCount) table.setPageIndex(Math.max(pageCount - 1, 0))
  }, [pagination.pageIndex, pageCount, table])

  React.useEffect(() => {
    onSelectionChange?.(table.getSelectedRowModel().rows.map((r) => r.original))
  }, [rowSelection]) // eslint-disable-line react-hooks/exhaustive-deps

  const selectPage = React.useRef<HTMLButtonElement>(null)
  const clear = () => {
    table.resetRowSelection(true)
    // La barra desaparece con el foco dentro.
    selectPage.current?.focus()
  }

  return (
    <div data-slot="data-table" className="flex w-full min-w-0 flex-col gap-3">
      {bulkActions && selected > 0 ? (
        <BulkActionBar count={selected} total={total} onSelectAll={() => table.toggleAllRowsSelected(true)} onClear={clear}>
          {bulkActions(table.getSelectedRowModel().rows.map((r) => r.original), clear)}
        </BulkActionBar>
      ) : showSearch && (
        // Filtra al escribir: con `onSearch`, Enter no envía el formulario que contenga la tabla.
        <SearchField size="sm" onSearch={() => {}} className={cn("max-w-56", bulkActions && "py-1")} aria-label={filterLabel} placeholder={`${filterLabel}…`} value={globalFilter ?? ""} onValueChange={(v) => { table.setGlobalFilter(v); table.setPageIndex(0) }} />
      )}
      <Table label={label} aria-busy={loading || undefined}>
        <TableHeader>
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id}>
              <TableHead className="w-12">
                <Checkbox
                  ref={selectPage}
                  size="sm"
                  className="align-middle"
                  aria-label="Seleccionar toda la página"
                  disabled={loading || rows.length === 0}
                  checked={table.getIsAllPageRowsSelected() ? true : table.getIsSomePageRowsSelected() ? "indeterminate" : false}
                  onCheckedChange={(v) => table.toggleAllPageRowsSelected(v === true)}
                />
              </TableHead>
              {group.headers.map((header) => {
                const sort = header.column.getIsSorted()
                const right = header.column.columnDef.meta?.align === "right"
                const Icon = sort === "asc" ? IconArrowUp : sort === "desc" ? IconArrowDown : IconArrowsSort
                const content = flexRender(header.column.columnDef.header, header.getContext())
                return (
                  <TableHead key={header.id} aria-sort={sort === "asc" ? "ascending" : sort === "desc" ? "descending" : undefined} className={cn(right && "text-right")}>
                    {header.column.getCanSort() ? (
                      <button type="button" onClick={(e) => { header.column.getToggleSortingHandler()?.(e); table.setPageIndex(0) }} className="inline-flex min-h-6 items-center gap-1 rounded-sm font-medium outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:relative focus-visible:z-10">
                        {content}
                        <Icon aria-hidden className="size-4" />
                      </button>
                    ) : (
                      content
                    )}
                  </TableHead>
                )
              })}
              {rowActions && (
                <TableHead pinned={pinActions} className="w-px">
                  <span className="sr-only">Acciones</span>
                </TableHead>
              )}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {loading ? (
            Array.from({ length: 3 }, (_, i) => (
              <TableRow key={i}>
                <TableCell colSpan={span}><Skeleton variant="text" /></TableCell>
              </TableRow>
            ))
          ) : rows.length === 0 ? (
            <tr>
              <td colSpan={span}>
                <Empty size="sm">
                  <EmptyMedia><IconSearch /></EmptyMedia>
                  <EmptyHeader>
                    <EmptyTitle as="h3">Sin resultados</EmptyTitle>
                    <EmptyDescription>Prueba con otro filtro.</EmptyDescription>
                  </EmptyHeader>
                </Empty>
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <TableRow key={row.id} data-state={row.getIsSelected() ? "selected" : undefined}>
                <TableCell className="w-12">
                  <Checkbox size="sm" className="align-middle" aria-label={`Seleccionar ${rowLabel(row.original)}`} checked={row.getIsSelected()} onCheckedChange={(v) => row.toggleSelected(v === true)} />
                </TableCell>
                {row.getVisibleCells().map((cell) => {
                  const { header, meta } = cell.column.columnDef
                  const content = flexRender(cell.column.columnDef.cell, cell.getContext())
                  const name = typeof header === "string" ? header : cell.column.id
                  return (
                    <TableCell key={cell.id} className={cn(meta?.align === "right" && "text-right")}>
                      {meta?.editable && onCellEdit ? (
                        <EditableCell value={String(cell.getValue() ?? "")} name={name} rowName={rowLabel(row.original)} align={meta.align} onSave={(v) => onCellEdit(row.original, cell.column.id, v)}>
                          {content}
                        </EditableCell>
                      ) : (
                        content
                      )}
                    </TableCell>
                  )
                })}
                {rowActions && (
                  <TableCell pinned={pinActions} className="w-px">
                    <div className="flex items-center justify-end gap-1">{rowActions(row.original)}</div>
                  </TableCell>
                )}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p role="status" className="text-sm text-foreground-subtle">
          {loading ? "Cargando…" : selected && !bulkActions ? `${selected} de ${total} ${total === 1 ? "seleccionada" : "seleccionadas"}` : `${total} ${total === 1 ? "resultado" : "resultados"}`}
        </p>
        {!loading && table.getPageCount() > 1 && (
          <Pagination size="sm" layout="compact" page={pagination.pageIndex + 1} pageCount={table.getPageCount()} onPageChange={(n) => table.setPageIndex(n - 1)} />
        )}
      </div>
    </div>
  )
}
