"use client"

import * as React from "react"
import { IconX } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

export interface BulkActionBarProps extends React.ComponentProps<"div"> {
  /** Elementos seleccionados. Con 0 la barra no se muestra. */
  count: number
  /** Elementos que se pueden seleccionar. */
  total: number
  /** Al pedir seleccionar todos. */
  onSelectAll: () => void
  /** Al quitar la selección. */
  onClear: () => void
  /** Texto del recuento, para concordar: «3 facturas seleccionadas». */
  label?: React.ReactNode
  /** Botones `ghost` y `sm`, y un Dropdown Menu para el resto. Confirma las acciones destructivas. */
  children: React.ReactNode
}

/** Acciones sobre varios elementos seleccionados de una tabla o lista. */
export function BulkActionBar({ className, count, total, onSelectAll, onClear, label, children, ...props }: BulkActionBarProps) {
  if (count === 0) return null
  return (
    <div role="group" aria-label="Acciones de la selección" data-slot="bulk-action-bar" className={cn("flex min-h-10 w-full min-w-0 flex-wrap items-center gap-x-3 gap-y-1 rounded-md bg-muted py-1 pr-1 pl-4 [&_[data-variant=ghost]]:hover:bg-accent-pressed [&_[data-variant=ghost]]:active:bg-layer-05", className)} {...props}>
      <Checkbox size="sm" aria-label={`Seleccionar los ${total}`} checked={count >= total ? true : "indeterminate"} onCheckedChange={(v) => (v === true ? onSelectAll() : onClear())} />
      <p role="status" className="text-sm font-medium">{label ?? `${count} de ${total}`}</p>
      <div className="order-last -ml-3 flex min-w-0 basis-full flex-wrap items-center gap-1 sm:order-none sm:ml-0 sm:flex-1 sm:basis-0">{children}</div>
      <Button variant="ghost" size="icon-sm" aria-label="Quitar la selección" className="ml-auto" onClick={onClear}>
        <IconX aria-hidden />
      </Button>
    </div>
  )
}
