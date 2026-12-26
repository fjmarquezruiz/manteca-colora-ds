"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { FieldContext, noParts, useFieldPart } from "./field-context"
import type { FieldOptions } from "./field-variants"

/**
 * Etiqueta, ayuda, control y mensaje, enlazados entre sí sin escribir `id`.
 * `status` y `disabled` llegan al control. Un FieldMessage también pone su estado en el control.
 * `horizontal` pone el control a la derecha. Usa un Field por control.
 */
export function Field({
  className,
  orientation = "vertical",
  status,
  disabled,
  ...props
}: React.ComponentProps<"div"> & {
  /** `horizontal` pone el control a la derecha. */
  orientation?: "vertical" | "horizontal"
  /** Estado de validación; llega al control. */
  status?: FieldOptions["status"]
  /** Desactiva el campo y su control. */
  disabled?: boolean
}) {
  const id = React.useId()
  const [parts, setParts] = React.useState(noParts)
  const shown = status ?? parts.message[0]?.status
  const value = React.useMemo(() => ({ id, parts, setParts, status: shown, disabled }), [id, parts, shown, disabled])
  return (
    <FieldContext.Provider value={value}>
      <div data-slot="field" role="group" aria-disabled={disabled || undefined} className={cn("flex", orientation === "vertical" ? "flex-col gap-1.5" : "items-start justify-between gap-4", className)} {...props} />
    </FieldContext.Provider>
  )
}
export function FieldContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-1 flex-col gap-1", className)} {...props} />
}
export function FieldDescription({ className, id, ...props }: React.ComponentProps<"p">) {
  const auto = React.useId()
  const { field } = useFieldPart("description", id ?? auto)
  return <p id={id ?? auto} className={cn("text-sm", field?.disabled ? "text-field-helper-disabled" : "text-field-helper", className)} {...props} />
}

const tones = { error: "text-field-helper-error", success: "text-field-helper-success", warning: "text-field-helper-warning" }

/** Mensaje de validación. Sin `status` usa el del Field o, si no tiene, `error`. */
export function FieldMessage({ className, id, status, ...props }: React.ComponentProps<"p"> & {
  /** Tono del mensaje. Por defecto, el del Field. */
  status?: keyof typeof tones
}) {
  const auto = React.useId()
  const context = React.useContext(FieldContext)
  const inherited = context?.status
  const shown = status ?? (inherited && inherited !== "default" ? inherited : "error")
  useFieldPart("message", id ?? auto, { status: shown })
  return <p id={id ?? auto} role={shown === "error" ? "alert" : "status"} className={cn("text-sm", context?.disabled ? "text-field-helper-disabled" : tones[shown], className)} {...props} />
}

/** Fila bajo el control: mensaje a la izquierda y contador a la derecha. */
export function FieldFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex items-start justify-between gap-2 [&>:last-child]:ml-auto", className)} {...props} />
}

/**
 * Contador de caracteres. Dentro de un Field se enlaza solo al control.
 * Solo se anuncia cuando se supera el límite.
 */
export function FieldCounter({ className, id, current, max, ...props }: React.ComponentProps<"p"> & {
  /** Caracteres escritos. */
  current: number
  /** Límite de caracteres. */
  max: number
}) {
  const over = current > max
  const auto = React.useId()
  const { field } = useFieldPart("counter", id ?? auto)
  return (
    <p id={id ?? auto} className={cn("text-sm tabular-nums", field?.disabled ? "text-field-helper-disabled" : over ? "text-field-helper-error" : "text-field-helper", className)} {...props}>
      <span aria-hidden>{current}/{max}</span>
      <span className="sr-only">{current} de {max} caracteres</span>
      <span className="sr-only" aria-live="polite">{over ? ". Has superado el límite" : ""}</span>
    </p>
  )
}
