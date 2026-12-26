"use client"

import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface ActiveFilter {
  id: string
  /** Campo y valor, p. ej. «Estado: Pagado». */
  label: string
  onRemove: () => void
}

export interface FilterBarProps extends Omit<React.ComponentProps<"div">, "results"> {
  /** Filtros aplicados. Cada uno se muestra como un Tag que se puede quitar. */
  filters?: ActiveFilter[]
  /** Al quitar todos los filtros. */
  onClear?: () => void
  /** Recuento, p. ej. «24 resultados». Se anuncia al cambiar. */
  results?: React.ReactNode
  /** Search Field, Select, Date Picker… En estrecho ocupan todo el ancho; desde `sm`, dales un ancho: `sm:w-44`. */
  children: React.ReactNode
}

/** Búsqueda y filtros de una lista, con los que están aplicados debajo. */
export function FilterBar({ className, filters = [], onClear, results, children, "aria-label": label = "Filtros", ...props }: FilterBarProps) {
  const root = React.useRef<HTMLDivElement>(null)

  /** Al quitar un filtro su botón desaparece: el foco pasa al siguiente o, si no quedan, a la barra. */
  const keepFocus = (index: number) =>
    requestAnimationFrame(() => {
      const left = root.current?.querySelectorAll<HTMLElement>("[data-slot=badge] button")
      ;(left?.[Math.min(index, left.length - 1)] ?? root.current)?.focus()
    })

  return (
    <div ref={root} role="group" aria-label={label} tabIndex={-1} data-slot="filter-bar" className={cn("flex w-full min-w-0 flex-col gap-3 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", className)} {...props}>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
      {(filters.length > 0 || results) && (
        <div className="flex min-h-8 flex-wrap items-center gap-2">
          {results && <p role="status" className="mr-1 text-sm text-foreground-subtle">{results}</p>}
          {filters.length > 0 && (
            <ul aria-label="Filtros aplicados" className="flex min-w-0 flex-wrap items-center gap-2">
              {filters.map((filter, i) => (
                <li key={filter.id} className="flex min-w-0">
                  <Badge
                    variant="secondary"
                    size="md"
                    className="max-w-full"
                    removeLabel={`Quitar ${filter.label}`}
                    onRemove={() => {
                      filter.onRemove()
                      keepFocus(i)
                    }}
                  >
                    <span className="truncate">{filter.label}</span>
                  </Badge>
                </li>
              ))}
            </ul>
          )}
          {filters.length > 0 && onClear && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                onClear()
                keepFocus(0)
              }}
            >
              Quitar todos
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
