import * as React from "react"
import { cn } from "@/lib/utils"
import { fieldVariants, type FieldOptions } from "./field-variants"

/** Campo de texto de una línea. `aria-invalid` activa el estado de error. */
export function Input({ className, size = "md", status, ...props }: Omit<React.ComponentProps<"input">, "size"> & FieldOptions) {
  return (
    <input
      data-slot="input"
      aria-invalid={status === "error" || undefined}
      className={cn(fieldVariants({ size, status: props["aria-invalid"] ? "error" : status }), { sm: "h-8", md: "h-10", lg: "h-12" }[size], className)}
      {...props}
    />
  )
}
