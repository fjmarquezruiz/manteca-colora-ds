import * as React from "react"
import type { VariantProps } from "class-variance-authority"
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui"
import { toggleVariants } from "@/components/ui/toggle-variants"
import { cn } from "@/lib/utils"

const ToggleGroupContext = React.createContext<VariantProps<typeof toggleVariants>>({})

/** `outline` une los elementos, que comparten borde; `default` los separa. */
const joined =
  "data-[variant=outline]:data-[orientation=horizontal]:[&>*:not(:first-child)]:rounded-l-none data-[variant=outline]:data-[orientation=horizontal]:[&>*:not(:last-child)]:rounded-r-none data-[variant=outline]:data-[orientation=horizontal]:[&>*:not(:first-child)]:-ml-px data-[variant=outline]:data-[orientation=vertical]:[&>*:not(:first-child)]:rounded-t-none data-[variant=outline]:data-[orientation=vertical]:[&>*:not(:last-child)]:rounded-b-none data-[variant=outline]:data-[orientation=vertical]:[&>*:not(:first-child)]:-mt-px data-[variant=outline]:not-has-[button:enabled]:[&>*]:border-outline-border-disabled!"

/**
 * Elemento unido: el borde es de un solo color en todos los estados, porque cada lado lo comparte con el vecino.
 * Hover y pressed se notan por el fondo; la selección, además, por una barra inferior.
 */
const joinedItem =
  "relative border-outline-border hover:border-outline-border active:border-outline-border disabled:border-outline-border data-[state=on]:border-outline-border data-[state=on]:disabled:border-outline-border data-[state=on]:after:absolute data-[state=on]:after:inset-x-2 data-[state=on]:after:bottom-0.5 data-[state=on]:after:h-0.5 data-[state=on]:after:rounded-full data-[state=on]:after:bg-outline-border-pressed data-[state=on]:disabled:after:bg-ghost-foreground-disabled"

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
      className={cn("flex w-fit data-[orientation=vertical]:flex-col data-[variant=default]:gap-1", joined, className)}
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
      className={cn(toggleVariants({ variant, size }), "focus-visible:relative focus-visible:z-10", variant === "outline" && joinedItem, className)}
      {...props}
    />
  )
}
