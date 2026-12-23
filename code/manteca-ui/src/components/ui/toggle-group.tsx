import * as React from "react"
import type { VariantProps } from "class-variance-authority"
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui"
import { toggleVariants } from "@/components/ui/toggle-variants"
import { cn } from "@/lib/utils"

const ToggleGroupContext = React.createContext<VariantProps<typeof toggleVariants>>({})

/** `outline` une los elementos; `default` los separa. */
const joined =
  "data-[variant=outline]:data-[orientation=horizontal]:[&>*:not(:first-child)]:rounded-l-none data-[variant=outline]:data-[orientation=horizontal]:[&>*:not(:last-child)]:rounded-r-none data-[variant=outline]:data-[orientation=horizontal]:[&>*:not(:first-child)]:border-l-0 data-[variant=outline]:data-[orientation=vertical]:[&>*:not(:first-child)]:rounded-t-none data-[variant=outline]:data-[orientation=vertical]:[&>*:not(:last-child)]:rounded-b-none data-[variant=outline]:data-[orientation=vertical]:[&>*:not(:first-child)]:border-t-0"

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
      className={cn("flex w-fit data-[orientation=vertical]:flex-col data-[variant=default]:gap-1 data-[orientation=horizontal]:[&>[data-state=on]+[data-state=on]]:border-l! data-[orientation=horizontal]:[&>[data-state=on]+[data-state=on]]:border-l-background! data-[orientation=vertical]:[&>[data-state=on]+[data-state=on]]:border-t! data-[orientation=vertical]:[&>[data-state=on]+[data-state=on]]:border-t-background!", joined, className)}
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
      className={cn(toggleVariants({ variant, size }), "focus-visible:relative focus-visible:z-10", className)}
      {...props}
    />
  )
}
