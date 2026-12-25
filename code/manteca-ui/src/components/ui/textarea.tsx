"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { useFieldControl } from "./field-context"
import { fieldVariants, type FieldOptions } from "./field-variants"

/** Campo de texto largo. `aria-invalid` activa el estado de error. */
export function Textarea(input: React.ComponentProps<"textarea"> & FieldOptions) {
  const { className, size = "md", status, ...props } = useFieldControl(input)
  return (
    <textarea
      data-slot="textarea"
      aria-invalid={status === "error" || undefined}
      className={cn(fieldVariants({ size, status: props["aria-invalid"] ? "error" : status }), { sm: "min-h-20", md: "min-h-24", lg: "min-h-28" }[size], className)}
      {...props}
    />
  )
}
