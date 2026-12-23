import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Label as LabelPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"

const labelVariants = cva("inline-flex items-center gap-1 font-bold text-field-foreground peer-disabled:text-field-foreground-disabled", {
  variants: { size: { sm: "text-xs", md: "text-sm", lg: "text-base" } },
  defaultVariants: { size: "md" },
})

/** Etiqueta de un control. `optional` añade «(opcional)». */
export function Label({ className, size, optional, children, ...props }: React.ComponentProps<typeof LabelPrimitive.Root> & VariantProps<typeof labelVariants> & { optional?: boolean }) {
  return (
    <LabelPrimitive.Root data-slot="label" className={cn(labelVariants({ size }), className)} {...props}>
      {children}
      {optional && <span className="font-normal text-field-foreground-secondary">(opcional)</span>}
    </LabelPrimitive.Root>
  )
}
