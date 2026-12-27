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
  error: "border-field-border-error hover:border-field-border-error has-[input:focus-visible]:border-field-border-error has-[input:focus-visible]:ring-field-border-error",
  success: "border-field-border-success hover:border-field-border-success has-[input:focus-visible]:border-field-border-success has-[input:focus-visible]:ring-field-border-success",
  warning: "border-field-border-warning hover:border-field-border-warning has-[input:focus-visible]:border-field-border-warning has-[input:focus-visible]:ring-field-border-warning",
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
            "flex w-full items-center gap-2 rounded-lg border border-input bg-field px-3 text-field-foreground transition-colors hover:border-field-border-hover hover:bg-field-hover has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-field-border-focus has-[input:focus-visible]:ring-offset-2 has-[input:focus-visible]:ring-offset-background has-[input[aria-invalid=true]]:border-field-border-error has-[input[readonly]]:bg-field-readonly has-[input:disabled]:border-field-border-disabled has-[input:disabled]:bg-field-disabled has-[input:disabled]:text-field-foreground-disabled has-[>[data-slot=button]:first-child]:pl-0.5 has-[>[data-slot=button]:last-child]:pr-0.5 [&>[data-slot=button]]:rounded-md [&>[data-variant=ghost]]:hover:bg-accent-pressed [&>[data-variant=ghost]]:active:bg-layer-05 [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-field-foreground-secondary",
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
  return <input aria-invalid={invalid || undefined} className={cn("h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-field-placeholder read-only:placeholder:text-field-foreground-secondary disabled:placeholder:text-field-foreground-disabled", className)} {...props} />
}
/** Prefijo o sufijo de texto. */
export function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("text-field-foreground-secondary", className)} {...props} />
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
