import * as React from "react"
import { flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable, type ColumnDef } from "@tanstack/react-table"
import { IconArrowsSort, IconChevronDown, IconChevronUp, IconSearch } from "@tabler/icons-react"
import { BulkActionBar } from "./bulk-action-bar"
import { Checkbox } from "./checkbox"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "./empty"
import { Pagination } from "./pagination"
import { SearchField } from "./search-field"
import { Skeleton } from "./skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./table"
import { cn } from "@/lib/utils"

export type { ColumnDef }

/** `meta.align: "right"` alinea números. */
declare module "@tanstack/react-table" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData, TValue> {
    align?: "right"
  }
}

/**
 * Tabla con filtro, orden, selección y paginación (TanStack Table).
 * `rowLabel` nombra la casilla de cada fila. Con `bulkActions`, al seleccionar aparece Bulk Action Bar en lugar del filtro.
 */
export function DataTable<T>({
  columns,
  data,
  label,
  rowLabel,
  filterLabel = "Filtrar",
  pageSize = 10,
  loading = false,
  onSelectionChange,
  bulkActions,
}: {
  columns: ColumnDef<T, unknown>[]
  data: T[]
  label: string
  rowLabel: (row: T) => string
  filterLabel?: string
  pageSize?: number
  loading?: boolean
  onSelectionChange?: (rows: T[]) => void
  /** Acciones sobre las filas seleccionadas; `clear` quita la selección al terminar. */
  bulkActions?: (rows: T[], clear: () => void) => React.ReactNode
}) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageIndex: 0, pageSize } },
  })
  const { rowSelection, pagination, globalFilter } = table.getState()
  const total = table.getFilteredRowModel().rows.length
  const selected = table.getSelectedRowModel().rows.length
  const rows = table.getRowModel().rows
  const span = columns.length + 1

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
    <div data-slot="data-table" className="flex w-full flex-col gap-3">
      {bulkActions && selected > 0 ? (
        <BulkActionBar count={selected} total={total} onSelectAll={() => table.toggleAllRowsSelected(true)} onClear={clear}>
          {bulkActions(table.getSelectedRowModel().rows.map((r) => r.original), clear)}
        </BulkActionBar>
      ) : (
        <SearchField size="sm" className={cn("max-w-56", bulkActions && "py-1")} aria-label={filterLabel} placeholder={`${filterLabel}…`} value={globalFilter ?? ""} onValueChange={(v) => table.setGlobalFilter(v)} />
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
                const Icon = sort === "asc" ? IconChevronUp : sort === "desc" ? IconChevronDown : IconArrowsSort
                const content = flexRender(header.column.columnDef.header, header.getContext())
                return (
                  <TableHead key={header.id} aria-sort={sort === "asc" ? "ascending" : sort === "desc" ? "descending" : undefined} className={cn(right && "text-right")}>
                    {header.column.getCanSort() ? (
                      <button type="button" onClick={header.column.getToggleSortingHandler()} className="inline-flex min-h-6 items-center gap-1 rounded-sm font-medium outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">
                        {content}
                        <Icon aria-hidden className="size-4" />
                      </button>
                    ) : (
                      content
                    )}
                  </TableHead>
                )
              })}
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
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} className={cn(cell.column.columnDef.meta?.align === "right" && "text-right")}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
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
