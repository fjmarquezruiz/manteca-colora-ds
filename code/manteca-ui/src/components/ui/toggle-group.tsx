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
 * Hover y pressed se notan por el fondo.
 */
const joinedItem =
  "border-outline-border hover:border-outline-border active:border-outline-border disabled:border-outline-border data-[state=on]:border-outline-border data-[state=on]:disabled:border-outline-border"

/** Opción elegida dentro de un grupo: relleno `primary`. El Toggle suelto usa un fondo neutro. */
const selectedItem =
  "data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:hover:bg-primary-hover data-[state=on]:active:bg-primary-pressed data-[state=on]:disabled:bg-primary-disabled data-[state=on]:disabled:text-primary-foreground-disabled"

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
      className={cn(toggleVariants({ variant, size }), "focus-visible:relative focus-visible:z-10", selectedItem, variant === "outline" ? joinedItem : "data-[state=on]:border-transparent data-[state=on]:disabled:border-transparent", className)}
      {...props}
    />
  )
}
