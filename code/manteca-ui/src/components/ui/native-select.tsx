"use client"

import * as React from "react"
import { IconChevronDown } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { useFieldControl } from "./field-context"
import { fieldVariants, type FieldOptions } from "./field-variants"

/** `<select>` del sistema con el aspecto de Input. Usa `<option>` y `<optgroup>` como hijos. */
export function NativeSelect(input: Omit<React.ComponentProps<"select">, "size"> & FieldOptions) {
  const { className, size = "md", status, children, ...props } = useFieldControl(input)
  return (
    <div className={cn("relative w-full", className)}>
      <select
        data-slot="native-select"
        aria-invalid={status === "error" || undefined}
        className={cn(
          fieldVariants({ size, status: props["aria-invalid"] ? "error" : status }),
          "w-full appearance-none pr-10 read-only:bg-field read-only:hover:bg-field-hover disabled:pr-10 [&:has(option[value='']:checked)]:text-field-placeholder disabled:[&:has(option[value='']:checked)]:text-field-foreground-disabled [&_option]:bg-popover [&_option]:text-popover-foreground",
          { sm: "h-8 py-0", md: "h-10 py-0", lg: "h-12 py-0" }[size ?? "md"]
        )}
        {...props}
      >
        {children}
      </select>
      <IconChevronDown aria-hidden className={cn("pointer-events-none absolute top-1/2 size-4 -translate-y-1/2", size === "lg" ? "right-4" : "right-3", props.disabled ? "text-field-foreground-disabled" : "text-field-foreground-secondary")} />
    </div>
  )
}
