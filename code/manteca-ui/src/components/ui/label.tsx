"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Label as LabelPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"
import { useFieldPart } from "./field-context"

const labelVariants = cva("inline-flex items-center gap-1 font-medium text-field-foreground peer-disabled:text-field-foreground-disabled has-data-choice:gap-2", {
  variants: {
    /** Tamaño del texto. */
    size: { sm: "text-xs", md: "text-sm", lg: "text-base" },
  },
  // Con un Checkbox, Radio o Switch `lg` dentro, el texto crece con él.
  compoundVariants: [{ size: "md", className: "has-data-[choice=lg]:text-base" }],
  defaultVariants: { size: "md" },
})

/** Etiqueta de un control. Dentro de un Field se enlaza sola. `optional` añade «(opcional)». */
export function Label({ className, size, optional, id, htmlFor, children, ...props }: React.ComponentProps<typeof LabelPrimitive.Root> & VariantProps<typeof labelVariants> & {
  /** Añade «(opcional)». */
  optional?: boolean
}) {
  const auto = React.useId()
  const { field, first } = useFieldPart("label", id ?? auto)
  const linked = field && first ? field : null
  const control = linked?.parts.control[0]
  return (
    <LabelPrimitive.Root
      data-slot="label"
      id={id ?? (linked ? auto : undefined)}
      htmlFor={htmlFor ?? (control?.group ? undefined : control?.id)}
      className={cn(labelVariants({ size }), linked?.disabled && "text-field-foreground-disabled", className)}
      {...props}>
      {children}
      {optional && <span className={cn("font-normal", linked?.disabled ? "text-field-foreground-disabled" : "text-field-foreground-secondary")}>(opcional)</span>}
    </LabelPrimitive.Root>
  )
}
