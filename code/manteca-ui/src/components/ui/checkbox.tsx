"use client"

import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"
import { IconCheck, IconMinus } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { useFieldControl } from "./field-context"

const sizes = { sm: "size-4 [&_svg]:size-3", md: "size-5 [&_svg]:size-4", lg: "size-6 [&_svg]:size-5" }

/** Selección múltiple. `checked="indeterminate"` para selección parcial. */
export function Checkbox(input: React.ComponentProps<typeof CheckboxPrimitive.Root> & {
  /** Lado de la casilla. */
  size?: "sm" | "md" | "lg"
}) {
  const { className, size = "md", status, ...props } = useFieldControl(input)
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      data-choice={size}
      aria-invalid={status === "error" || undefined}
      className={cn(
        "peer group relative after:absolute after:top-1/2 after:left-1/2 after:size-6 after:-translate-1/2 inline-flex shrink-0 items-center justify-center rounded-sm border border-input bg-field outline-none hover:border-field-border-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:border-field-border-disabled disabled:bg-field-disabled aria-invalid:border-field-border-error data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground disabled:data-[state=checked]:border-primary-disabled disabled:data-[state=checked]:bg-primary-disabled disabled:data-[state=checked]:text-primary-foreground-disabled disabled:data-[state=indeterminate]:border-primary-disabled disabled:data-[state=indeterminate]:bg-primary-disabled disabled:data-[state=indeterminate]:text-primary-foreground-disabled",
        sizes[size],
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator>
        <IconMinus aria-hidden className="hidden group-data-[state=indeterminate]:block" />
        <IconCheck aria-hidden className="hidden group-data-[state=checked]:block" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}
