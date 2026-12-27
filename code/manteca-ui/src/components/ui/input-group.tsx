"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useFieldControl, useFieldState } from "./field-context"

// Dentro del campo, ghost usa fondos más marcados para distinguirse del hover del campo.
// Los botones hijos dejan 2 px hasta el borde y usan radio `md`, concéntrico con el `lg` del campo.
const sizes = {
  sm: "h-8 text-xs pointer-coarse:text-base [&>[data-slot=button]]:h-6.5",
  md: "h-10 text-sm pointer-coarse:text-base [&>[data-slot=button]]:h-8.5",
  lg: "h-12 px-4 text-base [&>[data-slot=button]]:h-10.5",
}

const statuses = {
  default: "",
  error: "border-danger-border hover:border-danger-border has-[input:focus-visible]:border-danger-border has-[input:focus-visible]:outline-danger-border",
  success: "border-success-border hover:border-success-border has-[input:focus-visible]:border-success-border has-[input:focus-visible]:outline-success-border",
  warning: "border-warning-border hover:border-warning-border has-[input:focus-visible]:border-warning-border has-[input:focus-visible]:outline-warning-border",
}

const InvalidContext = React.createContext(false)
const SizeContext = React.createContext<keyof typeof sizes>("md")

/** Campo con icono, prefijo, sufijo o acción dentro del mismo borde. */
export function InputGroup({
  className,
  size = "md",
  status: ownStatus,
  ...props
}: Omit<React.ComponentProps<"div">, "size"> & {
  /** Alto del campo y de sus botones. */
  size?: keyof typeof sizes
  /** Estado de validación. */
  status?: keyof typeof statuses
}) {
  const field = useFieldState()
  const status = ownStatus ?? field.status ?? "default"
  return (
    <SizeContext.Provider value={size}>
      <InvalidContext.Provider value={status === "error"}>
        <div
          data-slot="input-group"
          className={cn(
            "flex w-full items-center gap-2 rounded-lg border border-input bg-field px-3 text-foreground transition-colors hover:border-field-border-hover hover:bg-field-hover has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-ring has-[input[aria-invalid=true]]:border-danger-border has-[input[readonly]]:bg-muted has-[input:disabled]:border-border has-[input:disabled]:bg-disabled has-[input:disabled]:text-disabled-foreground has-[>[data-slot=button]:first-child]:pl-0.5 has-[>[data-slot=button]:last-child]:pr-0.5 [&>[data-slot=button]]:rounded-md [&>[data-variant=ghost]]:hover:bg-accent-pressed [&>[data-variant=ghost]]:active:bg-layer-05 [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-muted-foreground",
            sizes[size],
            statuses[status],
            className
          )}
          {...props}
        />
      </InvalidContext.Provider>
    </SizeContext.Provider>
  )
}
export function InputGroupInput(input: React.ComponentProps<"input">) {
  const { className, status: _, ...props } = useFieldControl(input)
  const invalid = React.useContext(InvalidContext)
  return <input aria-invalid={invalid || undefined} className={cn("h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-field-placeholder read-only:placeholder:text-muted-foreground disabled:placeholder:text-disabled-foreground", className)} {...props} />
}
/** Prefijo o sufijo de texto. */
export function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("text-muted-foreground", className)} {...props} />
}
/**
 * IconButton dentro del campo; toma el tamaño del `InputGroup`. Admite uno o dos.
 * Es obligatorio pasar `aria-label`.
 */
export function InputGroupButton({
  variant = "ghost",
  type = "button",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "size" | "aria-label"> & {
  /** Nombre accesible del botón, obligatorio. */
  "aria-label": string
}) {
  const size = React.useContext(SizeContext)
  return <Button type={type} variant={variant} size={`icon-field-${size}`} {...props} />
}
