import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Progress as ProgressPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"

export const progressVariants = cva("relative w-full overflow-hidden rounded-full bg-layer-04", {
  variants: {
    /** Grosor de la barra. */
    size: { sm: "h-1", md: "h-2", lg: "h-3" },
  },
  defaultVariants: { size: "md" },
})

const indicators = { default: "bg-primary", info: "bg-info-border", success: "bg-success-border", warning: "bg-warning-border", danger: "bg-field-border-error" }

/**
 * Barra de avance. Sin `value` es indeterminada.
 * Pasa `aria-label` o `aria-labelledby`.
 */
export function Progress({
  className,
  variant = "default",
  size,
  value,
  max = 100,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> &
  VariantProps<typeof progressVariants> & {
    /** Color según el estado. */
    variant?: keyof typeof indicators
  }) {
  const indeterminate = value === undefined || value === null
  return (
    <ProgressPrimitive.Root data-slot="progress" value={value} max={max} className={cn(progressVariants({ size }), className)} {...props}>
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn(
          "h-full rounded-full transition-all duration-slow motion-reduce:transition-none",
          indicators[variant],
          indeterminate && "w-1/3 animate-progress-indeterminate motion-reduce:mx-auto motion-reduce:animate-none"
        )}
        style={indeterminate ? undefined : { width: `${(Math.min(Math.max(value, 0), max) / max) * 100}%` }}
      />
    </ProgressPrimitive.Root>
  )
}
