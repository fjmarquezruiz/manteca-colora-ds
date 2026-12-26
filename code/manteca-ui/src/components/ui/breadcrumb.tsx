import * as React from "react"
import { Slot } from "radix-ui"
import { IconChevronRight, IconDots } from "@tabler/icons-react"
import { cn } from "@/lib/utils"

const item = "inline-flex min-h-6 items-center rounded-sm px-0.5"
const focus = "outline-none focus-visible:ring-2 focus-visible:ring-ring ring-offset-background focus-visible:ring-offset-2"

/** Ruta jerárquica. `size` sm o md. */
export function Breadcrumb({ size = "md", className, ...props }: React.ComponentProps<"nav"> & {
  /** Tamaño del texto. */
  size?: "sm" | "md"
}) {
  return <nav aria-label="Miga de pan" data-slot="breadcrumb" className={cn(size === "sm" ? "text-sm" : "text-base", className)} {...props} />
}
export function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return <ol className={cn("flex flex-wrap items-center gap-1.5 wrap-break-word", className)} {...props} />
}
export function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li className={cn("inline-flex items-center", className)} {...props} />
}
export function BreadcrumbLink({ asChild, className, ...props }: React.ComponentProps<"a"> & {
  /** Aplica el estilo al hijo, p. ej. el enlace de tu router. */
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "a"
  return <Comp className={cn(item, focus, "text-foreground-subtle hover:text-foreground hover:underline", className)} {...props} />
}
/** Página actual: texto, no enlace. */
export function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">) {
  return <span aria-current="page" className={cn(item, "font-medium text-foreground", className)} {...props} />
}
export function BreadcrumbSeparator({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li role="presentation" aria-hidden className={cn("text-foreground-subtle", className)} {...props}>
      <IconChevronRight className="size-4" />
    </li>
  )
}
/** Botón de niveles ocultos; úsalo como `DropdownMenuTrigger asChild`. */
export function BreadcrumbEllipsis({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button type="button" aria-label="Más niveles" className={cn(item, focus, "min-w-6 justify-center text-foreground-subtle hover:bg-accent hover:text-foreground", className)} {...props}>
      <IconDots aria-hidden className="size-4" />
    </button>
  )
}
