import * as React from "react"
import type { VariantProps } from "class-variance-authority"
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui"
import { toggleVariants } from "@/components/ui/toggle-variants"
import { cn } from "@/lib/utils"

const ToggleGroupContext = React.createContext<VariantProps<typeof toggleVariants>>({})

/** `outline` enmarca el grupo y la selección queda 2 px por dentro; `default` solo separa los elementos. */
const frame =
  "data-[variant=outline]:gap-0.5 data-[variant=outline]:rounded-lg data-[variant=outline]:border data-[variant=outline]:border-outline-border data-[variant=outline]:p-0.5 data-[variant=outline]:not-has-[button:enabled]:border-outline-border-disabled data-[variant=default]:gap-1"

/** Alto de cada elemento dentro del marco, para que el grupo mida 32, 40 o 48 px. */
const framed = { sm: "h-6.5 min-w-6.5 rounded-md", md: "h-8.5 min-w-8.5 rounded-md", lg: "h-10.5 min-w-10.5 rounded-md" }

/**
 * Grupo de opciones visibles, de selección `single` o `multiple`.
 * Pasa `aria-label` para nombrar el grupo.
 */
export function ToggleGroup({
  className,
  variant = "default",
  size = "md",
  orientation = "horizontal",
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root> & VariantProps<typeof toggleVariants>) {
  return (
    <ToggleGroupPrimitive.Root
      data-slot="toggle-group"
      data-variant={variant}
      data-orientation={orientation}
      orientation={orientation}
      className={cn("flex w-fit data-[orientation=vertical]:flex-col", frame, className)}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ variant, size }}>{children}</ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  )
}

/** Opción del grupo; hereda `variant` y `size`. */
export function ToggleGroupItem({ className, ...props }: React.ComponentProps<typeof ToggleGroupPrimitive.Item>) {
  const { variant, size } = React.useContext(ToggleGroupContext)
  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      className={cn(toggleVariants({ size }), variant === "outline" && framed[size ?? "md"], className)}
      {...props}
    />
  )
}
