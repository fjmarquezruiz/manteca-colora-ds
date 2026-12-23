import * as React from "react"
import { Separator as SeparatorPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"

/** Línea divisoria. Con `children` muestra una etiqueta en el centro. */
export function Separator({ className, orientation = "horizontal", decorative = true, children, ...props }: React.ComponentProps<typeof SeparatorPrimitive.Root>) {
  const line = "shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch"
  if (!children)
    return <SeparatorPrimitive.Root data-slot="separator" orientation={orientation} decorative={decorative} className={cn(line, className)} {...props} />
  const vertical = orientation === "vertical"
  return (
    <div data-slot="separator" className={cn("flex items-center text-xs text-foreground-subtle", vertical ? "flex-col gap-2 self-stretch" : "w-full gap-3", className)}>
      <SeparatorPrimitive.Root orientation={orientation} decorative={decorative} className={cn(line, "flex-1 shrink")} {...props} />
      <span>{children}</span>
      <SeparatorPrimitive.Root orientation={orientation} decorative className={cn(line, "flex-1 shrink")} />
    </div>
  )
}
