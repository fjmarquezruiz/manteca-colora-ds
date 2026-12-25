"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { useFieldControl } from "./field-context"
import { fieldVariants, type FieldOptions } from "./field-variants"

/** Campo de texto de una línea. `aria-invalid` activa el estado de error. */
export function Input(input: Omit<React.ComponentProps<"input">, "size"> & FieldOptions) {
  const { className, size = "md", status, ...props } = useFieldControl(input)
  return (
    <input
      data-slot="input"
      aria-invalid={status === "error" || undefined}
      className={cn(fieldVariants({ size, status: props["aria-invalid"] ? "error" : status }), { sm: "h-8", md: "h-10", lg: "h-12" }[size], className)}
      {...props}
    />
  )
}
