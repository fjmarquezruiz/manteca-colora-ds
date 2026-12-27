import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import { cn } from "@/lib/utils"

const linkVariants = cva(
  "inline-flex items-center gap-1 rounded-sm underline underline-offset-4 outline-none hover:decoration-2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-disabled:pointer-events-none [&_svg]:size-4",
  {
    variants: {
      /** Color según el uso. */
      variant: {
        default: "text-link hover:text-link-hover active:text-link-pressed aria-disabled:text-link-disabled",
        neutral: "text-foreground hover:text-foreground-subtle active:text-muted-foreground aria-disabled:text-link-disabled",
        danger: "text-danger-link hover:text-danger-link-hover active:text-danger-link-pressed aria-disabled:text-danger-link-disabled",
      },
      /** Tamaño del texto. */
      size: { sm: "text-xs [&_svg]:size-3.5", md: "text-sm", lg: "text-base [&_svg]:size-5" },
    },
    defaultVariants: { variant: "default", size: "md" },
  }
)

/** Enlace de Manteca Colora. Para acciones usa Button. */
export function Link({ className, variant, size, asChild, href, onClick, ...props }: React.ComponentProps<"a"> & VariantProps<typeof linkVariants> & {
  /** Aplica el estilo al hijo, p. ej. el enlace de tu router. */
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "a"
  const disabled = props["aria-disabled"] === true || props["aria-disabled"] === "true"
  return (
    <Comp
      data-slot="link"
      role={disabled ? "link" : undefined}
      tabIndex={disabled && asChild ? -1 : undefined}
      // Sin href no recibe foco ni navega con Enter.
      href={disabled ? undefined : href}
      onClick={disabled ? (e: React.MouseEvent<HTMLAnchorElement>) => e.preventDefault() : onClick}
      className={cn(linkVariants({ variant, size }), className)}
      {...props}
    />
  )
}
