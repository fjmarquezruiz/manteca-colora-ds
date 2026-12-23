import * as React from "react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"
import { FieldContext, useFieldControl } from "./field-context"

/** Selección única. Toma el nombre de su Field; si no, usa `aria-label` o `aria-labelledby`. */
export function RadioGroup(input: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  const { className, status, ...props } = useFieldControl(input, { group: true })
  return (
    // Las etiquetas de cada opción no son la del Field.
    <FieldContext.Provider value={null}>
      <RadioGroupPrimitive.Root data-slot="radio-group" aria-invalid={status === "error" || undefined} className={cn("grid gap-2 aria-invalid:[&_[role=radio][data-state=unchecked]]:border-field-border-error", className)} {...props} />
    </FieldContext.Provider>
  )
}
export function RadioGroupItem({ className, size = "md", ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Item> & { size?: "sm" | "md" }) {
  return (
    <RadioGroupPrimitive.Item
      className={cn(
        "peer relative after:absolute after:top-1/2 after:left-1/2 after:size-6 after:-translate-1/2 inline-flex shrink-0 items-center justify-center rounded-full border border-input bg-field outline-none hover:border-field-border-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:border-field-border-disabled disabled:bg-field-disabled aria-invalid:border-field-border-error data-[state=checked]:border-primary data-[state=checked]:bg-primary disabled:data-[state=checked]:border-primary-disabled disabled:data-[state=checked]:bg-primary-disabled",
        size === "sm" ? "size-4" : "size-5",
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator className={cn("rounded-full bg-primary-foreground", size === "sm" ? "size-1.5" : "size-2")} />
    </RadioGroupPrimitive.Item>
  )
}
