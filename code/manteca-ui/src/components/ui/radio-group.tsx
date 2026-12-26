"use client"

import * as React from "react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"
import { FieldContext, useFieldControl } from "./field-context"

type Size = "sm" | "md" | "lg"
const SizeContext = React.createContext<Size>("md")
const sizes = { sm: ["size-4", "size-1.5"], md: ["size-5", "size-2"], lg: ["size-6", "size-2.5"] }

/** Selección única. Toma el nombre de su Field; si no, usa `aria-label` o `aria-labelledby`. */
export function RadioGroup(input: React.ComponentProps<typeof RadioGroupPrimitive.Root> & {
  /** Tamaño de todos los botones de opción. */
  size?: Size
}) {
  const { className, status, size = "md", ...props } = useFieldControl(input, { group: true })
  return (
    // Las etiquetas de cada opción no son la del Field.
    <FieldContext.Provider value={null}>
      <SizeContext.Provider value={size}>
        <RadioGroupPrimitive.Root data-slot="radio-group" aria-invalid={status === "error" || undefined} className={cn("grid gap-2 aria-invalid:[&_[role=radio][data-state=unchecked]]:border-field-border-error", className)} {...props} />
      </SizeContext.Provider>
    </FieldContext.Provider>
  )
}
export function RadioGroupItem({ className, size: own, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Item> & {
  /** Tamaño del botón. Por defecto, el del grupo. */
  size?: Size
}) {
  const inherited = React.useContext(SizeContext)
  const size = own ?? inherited
  return (
    <RadioGroupPrimitive.Item
      data-choice={size}
      className={cn(
        "peer relative after:absolute after:top-1/2 after:left-1/2 after:size-6 after:-translate-1/2 inline-flex shrink-0 items-center justify-center rounded-full border border-input bg-field outline-none hover:border-field-border-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:border-field-border-disabled disabled:bg-field-disabled aria-invalid:border-field-border-error data-[state=checked]:border-primary data-[state=checked]:bg-primary disabled:data-[state=checked]:border-primary-disabled disabled:data-[state=checked]:bg-primary-disabled",
        sizes[size][0],
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator className={cn("rounded-full bg-primary-foreground", sizes[size][1])} />
    </RadioGroupPrimitive.Item>
  )
}
