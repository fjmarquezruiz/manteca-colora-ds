import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import { cn } from "@/lib/utils"

export const itemVariants = cva(
  "group/item flex w-full items-center gap-3 rounded-lg border border-transparent text-left outline-none transition-colors motion-reduce:transition-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:relative focus-visible:z-10 [a]:hover:bg-accent [a]:active:bg-accent-pressed [button]:hover:bg-accent [button]:active:bg-accent-pressed disabled:pointer-events-none disabled:text-ghost-foreground-disabled",
  {
    variants: {
      /** Sin caja, con borde o con fondo. */
      variant: {
        default: "",
        outline: "border-border",
        muted: "bg-muted [a]:hover:bg-accent-pressed [a]:active:bg-layer-05 [button]:hover:bg-accent-pressed [button]:active:bg-layer-05",
      },
      /** Espaciado y texto. */
      size: { sm: "px-3 py-2 text-sm", md: "p-4 text-base" },
    },
    defaultVariants: { variant: "default", size: "md" },
  }
)

/** Lista de `Item`: envuelve cada hijo en un `<li>`. */
export function ItemGroup({ className, children, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul data-slot="item-group" className={cn("flex w-full flex-col gap-1", className)} {...props}>
      {React.Children.map(children, (child) => child && <li>{child}</li>)}
    </ul>
  )
}

/**
 * Fila de lista. Con `asChild` sobre `<a>` o `<button>` es pulsable entera
 * (en ese caso no pongas controles dentro).
 */
export function Item({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof itemVariants> & {
  /** Aplica el estilo al hijo; con un enlace o botón, la fila es pulsable. */
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "div"
  return <Comp data-slot="item" data-size={size ?? "md"} className={cn(itemVariants({ variant, size }), className)} {...props} />
}

/** Icono o avatar de la fila. Marca los iconos decorativos con `aria-hidden`. */
export function ItemMedia({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="item-media" className={cn("flex shrink-0 [&>svg]:size-5 group-data-[size=sm]/item:[&>svg]:size-4", className)} {...props} />
}
export function ItemContent({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="item-content" className={cn("flex min-w-0 flex-1 flex-col gap-0.5", className)} {...props} />
}
export function ItemTitle({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="item-title" className={cn("font-medium", className)} {...props} />
}
export function ItemDescription({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="item-description"
      className={cn("text-sm text-muted-foreground group-disabled/item:text-ghost-foreground-disabled group-data-[size=sm]/item:text-xs", className)}
      {...props}
    />
  )
}
export function ItemActions({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="item-actions" className={cn("flex shrink-0 items-center gap-2", className)} {...props} />
}
