import * as React from "react"
import { cn } from "@/lib/utils"

/** Etiqueta, ayuda, control y mensaje. `horizontal` pone el control a la derecha. */
export function Field({ className, orientation = "vertical", ...props }: React.ComponentProps<"div"> & { orientation?: "vertical" | "horizontal" }) {
  return <div data-slot="field" role="group" className={cn("flex", orientation === "vertical" ? "flex-col gap-1.5" : "items-start justify-between gap-4", className)} {...props} />
}
export function FieldContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-1 flex-col gap-1", className)} {...props} />
}
export function FieldDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-sm text-field-helper", className)} {...props} />
}

const tones = { error: "text-field-helper-error", success: "text-field-helper-success", warning: "text-field-helper-warning" }

/** Mensaje de validación. Enlázalo al control con `aria-describedby`. */
export function FieldMessage({ className, status = "error", ...props }: React.ComponentProps<"p"> & { status?: keyof typeof tones }) {
  return <p role={status === "error" ? "alert" : "status"} className={cn("text-sm", tones[status], className)} {...props} />
}

/** Fila bajo el control: mensaje a la izquierda y contador a la derecha. */
export function FieldFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex items-start justify-between gap-2 [&>:last-child]:ml-auto", className)} {...props} />
}

/**
 * Contador de caracteres. Enlázalo al control con `aria-describedby`.
 * Solo se anuncia cuando se supera el límite.
 */
export function FieldCounter({ className, current, max, ...props }: React.ComponentProps<"p"> & { current: number; max: number }) {
  const over = current > max
  return (
    <p className={cn("text-sm tabular-nums", over ? "text-field-helper-error" : "text-field-helper", className)} {...props}>
      <span aria-hidden>{current}/{max}</span>
      <span className="sr-only">{current} de {max} caracteres</span>
      <span className="sr-only" aria-live="polite">{over ? ". Has superado el límite" : ""}</span>
    </p>
  )
}
