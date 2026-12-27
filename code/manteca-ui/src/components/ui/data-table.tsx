"use client"

import * as React from "react"
import { flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable, type ColumnDef, type SortingState } from "@tanstack/react-table"
import { IconAlertTriangle, IconArrowDown, IconArrowsSort, IconArrowUp, IconFile, IconSearch } from "@tabler/icons-react"
import { Button } from "./button"
import { BulkActionBar } from "./bulk-action-bar"
import { Checkbox } from "./checkbox"
import { EditableCell } from "./data-table-cell"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "./empty"
import { Pagination } from "./pagination"
import { SearchField } from "./search-field"
import { Skeleton } from "./skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./table"
import { cn } from "@/lib/utils"

export type { ColumnDef }

/** Lo que hay que pedir al servidor. `page` empieza en 1. */
export type DataTableQuery = { page: number; pageSize: number; search: string; sort?: { id: string; desc: boolean } }

/** `meta.align: "right"` alinea números; `meta.editable` permite editar la celda (necesita `onCellEdit`). */
declare module "@tanstack/react-table" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData, TValue> {
    align?: "right"
    editable?: boolean
  }
}

/** Avisa al cambiar la consulta, no al montar: la primera página la pide quien usa la tabla. */
function useServerQuery(onChange: ((query: DataTableQuery) => void) | undefined, { page, pageSize, search, sorting }: { page: number; pageSize: number; search: string; sorting: SortingState }, onReset: () => void) {
  const latest = React.useRef({ onChange, onReset })
  React.useEffect(() => {
    latest.current = { onChange, onReset }
  })
  const sort = sorting[0]
  const key = JSON.stringify([page, pageSize, search, sort])
  const last = React.useRef({ key, search })
  React.useEffect(() => {
    if (last.current.key === key) return
    const wait = last.current.search === search ? 0 : 300
    const send = () => {
      last.current = { key, search }
      latest.current.onReset()
      latest.current.onChange?.({ page: page + 1, pageSize, search, sort: sort && { id: sort.id, desc: sort.desc } })
    }
    const id = setTimeout(send, wait)
    return () => clearTimeout(id)
  }, [key]) // eslint-disable-line react-hooks/exhaustive-deps
}

/**
 * Tabla con filtro, orden, selección y paginación (TanStack Table).
 * Las casillas salen solo con `bulkActions` u `onSelectionChange`; `rowLabel` las nombra. Con `bulkActions`, al seleccionar aparece Bulk Action Bar en lugar del filtro.
 * Con `server`, la búsqueda, el orden y la página se piden fuera: `data` es solo la página actual.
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
  empty,
  error,
  onRetry,
  server,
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
  /** Muestra filas de carga. Con `server`, deja las que hay hasta que llegan las nuevas. */
  loading?: boolean
  /** Qué se ve sin filas, p. ej. un Empty con la acción para crear la primera. Si no hay resultados de la búsqueda propia, sale su aviso. */
  empty?: React.ReactNode
  /** Mensaje si los datos no se han podido cargar. Sustituye a las filas. */
  error?: React.ReactNode
  /** Añade «Reintentar» al error. */
  onRetry?: () => void
  /** Datos por páginas desde el servidor: total de filas y qué pedir cuando cambian la página, el orden o la búsqueda (esta espera 300 ms). La selección vale para la página actual. */
  server?: { rowCount: number; onQueryChange: (query: DataTableQuery) => void }
  /** Recibe las filas seleccionadas. Añade las casillas. */
  onSelectionChange?: (rows: T[]) => void
  /** Añade las casillas y las acciones sobre las filas seleccionadas; `clear` quita la selección al terminar. */
  bulkActions?: (rows: T[], clear: () => void) => React.ReactNode
  /** Botones de cada fila (Button o IconButton). */
  rowActions?: (row: T) => React.ReactNode
  /** Deja fija a la derecha la columna de acciones. */
  pinActions?: boolean
  /** Recibe lo escrito en una celda editable. */
  onCellEdit?: (row: T, columnId: string, value: string) => void
}) {
  const selectable = !!(bulkActions || onSelectionChange)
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
    enableRowSelection: selectable,
    ...(server && { manualPagination: true, manualSorting: true, manualFiltering: true, rowCount: server.rowCount }),
  })
  const { rowSelection, pagination, globalFilter, sorting } = table.getState()
  const search: string = globalFilter ?? ""
  const total = server ? server.rowCount : table.getFilteredRowModel().rows.length
  const rows = table.getRowModel().rows
  // Con `server` solo se pueden elegir las filas cargadas.
  const available = server ? rows.length : total
  const selected = table.getSelectedRowModel().rows.length
  const span = columns.length + (selectable ? 1 : 0) + (rowActions ? 1 : 0)
  const pending = loading && !(server && rows.length > 0)
  const failed = !loading && error != null && error !== false
  const pageCount = table.getPageCount()

  React.useEffect(() => {
    if (pagination.pageIndex > 0 && pagination.pageIndex >= pageCount) table.setPageIndex(Math.max(pageCount - 1, 0))
  }, [pagination.pageIndex, pageCount, table])

  React.useEffect(() => {
    onSelectionChange?.(table.getSelectedRowModel().rows.map((r) => r.original))
  }, [rowSelection]) // eslint-disable-line react-hooks/exhaustive-deps

  useServerQuery(server?.onQueryChange, { page: pagination.pageIndex, pageSize: pagination.pageSize, search, sorting }, () => table.resetRowSelection(true))

  const selectPage = React.useRef<HTMLButtonElement>(null)
  const clear = () => {
    table.resetRowSelection(true)
    // La barra desaparece con el foco dentro.
    selectPage.current?.focus()
  }

  const status = React.useRef<HTMLParagraphElement>(null)
  const retry = () => {
    onRetry?.()
    // El botón desaparece con el foco dentro.
    status.current?.focus()
  }

  return (
    <div data-slot="data-table" className="flex w-full min-w-0 flex-col gap-3">
      {bulkActions && selected > 0 ? (
        <BulkActionBar count={selected} total={available} onSelectAll={() => table.toggleAllRowsSelected(true)} onClear={clear}>
          {bulkActions(table.getSelectedRowModel().rows.map((r) => r.original), clear)}
        </BulkActionBar>
      ) : showSearch && (
        // Filtra al escribir: con `onSearch`, Enter no envía el formulario que contenga la tabla.
        <SearchField size="sm" onSearch={() => {}} className={cn("max-w-56", bulkActions && "py-1")} aria-label={filterLabel} placeholder={`${filterLabel}…`} value={search} onValueChange={(v) => { table.setGlobalFilter(v); table.setPageIndex(0) }} />
      )}
      <Table label={label} aria-busy={loading || undefined}>
        <TableHeader>
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id}>
              {selectable && (
                <TableHead className="w-12">
                  <Checkbox
                    ref={selectPage}
                    size="sm"
                    className="align-middle"
                    aria-label="Seleccionar toda la página"
                    disabled={loading || failed || rows.length === 0}
                    checked={table.getIsAllPageRowsSelected() ? true : table.getIsSomePageRowsSelected() ? "indeterminate" : false}
                    onCheckedChange={(v) => table.toggleAllPageRowsSelected(v === true)}
                  />
                </TableHead>
              )}
              {group.headers.map((header) => {
                const sort = header.column.getIsSorted()
                const right = header.column.columnDef.meta?.align === "right"
                const Icon = sort === "asc" ? IconArrowUp : sort === "desc" ? IconArrowDown : IconArrowsSort
                const content = flexRender(header.column.columnDef.header, header.getContext())
                return (
                  <TableHead key={header.id} aria-sort={sort === "asc" ? "ascending" : sort === "desc" ? "descending" : undefined} className={cn(right && "text-right")}>
                    {header.column.getCanSort() ? (
                      <button type="button" onClick={(e) => { header.column.getToggleSortingHandler()?.(e); table.setPageIndex(0) }} className={cn("group/sort inline-flex min-h-6 items-center align-middle gap-1 rounded-sm font-medium hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:relative focus-visible:z-10", right && "flex-row-reverse")}>
                        {content}
                        {/* Sin orden, la flecha solo sale al señalar o enfocar; en táctil, siempre. */}
                        <Icon aria-hidden className={cn("size-4", !sort && "opacity-0 group-hover/sort:opacity-100 group-focus-visible/sort:opacity-100 pointer-coarse:opacity-100")} />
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
          {pending ? (
            Array.from({ length: 3 }, (_, i) => (
              <TableRow key={i}>
                <TableCell colSpan={span}><Skeleton variant="text" /></TableCell>
              </TableRow>
            ))
          ) : !failed && (
            rows.map((row) => (
              <TableRow key={row.id} data-state={row.getIsSelected() ? "selected" : undefined}>
                {selectable && (
                  <TableCell className="w-12">
                    <Checkbox size="sm" className="align-middle" aria-label={`Seleccionar ${rowLabel(row.original)}`} checked={row.getIsSelected()} onCheckedChange={(v) => row.toggleSelected(v === true)} />
                  </TableCell>
                )}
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
      {/* Fuera de la tabla: si esta hace scroll, el aviso y su botón se ven enteros. */}
      {failed ? (
        <Empty size="sm" role="alert">
          <EmptyMedia><IconAlertTriangle /></EmptyMedia>
          <EmptyHeader>
            <EmptyTitle as="h3">No se han podido cargar los datos</EmptyTitle>
            <EmptyDescription>{error}</EmptyDescription>
          </EmptyHeader>
          {onRetry && <EmptyContent><Button variant="secondary" size="sm" onClick={retry}>Reintentar</Button></EmptyContent>}
        </Empty>
      ) : !pending && rows.length === 0 && (
        !search && empty ? empty : (
          <Empty size="sm">
            <EmptyMedia>{search ? <IconSearch /> : <IconFile />}</EmptyMedia>
            <EmptyHeader>
              <EmptyTitle as="h3">{search ? "Sin resultados" : "Todavía no hay datos"}</EmptyTitle>
              <EmptyDescription>{search ? "Prueba con otro filtro." : "Cuando los haya, saldrán aquí."}</EmptyDescription>
            </EmptyHeader>
          </Empty>
        )
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p ref={status} role="status" tabIndex={-1} className="rounded-sm text-sm text-foreground-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
          {loading ? "Cargando…" : failed ? "" : selected && !bulkActions ? `${selected} de ${available} ${available === 1 ? "seleccionada" : "seleccionadas"}` : `${total} ${total === 1 ? "resultado" : "resultados"}`}
        </p>
        {!pending && !failed && pageCount > 1 && (
          <Pagination size="sm" layout="compact" page={pagination.pageIndex + 1} pageCount={pageCount} onPageChange={(n) => table.setPageIndex(n - 1)} />
        )}
      </div>
    </div>
  )
}
