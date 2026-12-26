import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

export const buttonGroupVariants = cva(
  // Los botones unidos comparten lados: el borde no cambia de color en hover, pressed ni en un botón desactivado suelto.
  "[&_[data-slot=button]:focus-visible]:ring-inset [&_[data-slot=button]:focus-visible]:ring-offset-0 [&_[data-slot=button][data-variant=primary]:focus-visible]:outline-2 [&_[data-slot=button][data-variant=primary]:focus-visible]:outline-solid [&_[data-slot=button][data-variant=primary]:focus-visible]:-outline-offset-4 [&_[data-slot=button][data-variant=primary]:focus-visible]:outline-background flex w-fit items-stretch has-[>[data-slot=button-group]]:gap-2 [&>[data-slot=button]:active]:border-outline-border [&>[data-slot=button]:disabled]:border-outline-border [&>[data-slot=button]:hover]:border-outline-border [&:not(:has(>:not(:disabled)))>[data-slot=button]]:border-outline-border-disabled!", {
  variants: {
    orientation: {
      horizontal:
        "[&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none [&>[data-slot=button]:not(:first-child)]:border-l-0",
      vertical:
        "flex-col [&>[data-slot=button-group-text]]:justify-center [&>[data-slot=button-group-text]]:py-2 [&>*:not(:first-child)]:rounded-t-none [&>*:not(:last-child)]:rounded-b-none [&>[data-slot=button]:not(:first-child)]:border-t-0",
    },
  },
  defaultVariants: { orientation: "horizontal" },
})

/**
 * Agrupa acciones relacionadas en un solo bloque (Button Group en Figma).
 * Pasa `aria-label` para nombrar el grupo.
 */
export function ButtonGroup({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...props}
    />
  )
}

/** Texto fijo dentro del grupo (unidad, prefijo). */
export function ButtonGroupText({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div"
  return (
    <Comp
      data-slot="button-group-text"
      className={cn("flex items-center gap-2 rounded-lg border border-outline-border bg-muted px-3 text-sm font-medium", className)}
      {...props}
    />
  )
}

/** Separador de 1 px entre botones sin borde (`primary`, `destructive`). */
export function ButtonGroupSeparator({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="button-group-separator"
      orientation={orientation}
      className={cn("self-stretch bg-background data-[orientation=vertical]:h-auto", className)}
      {...props}
    />
  )
}
