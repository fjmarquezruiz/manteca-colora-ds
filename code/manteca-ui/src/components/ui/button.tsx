import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import { cn } from "@/lib/utils"
import { Spinner } from "./spinner"

const primary =
  "bg-primary text-primary-foreground hover:bg-primary-hover hover:text-primary-foreground-hover active:bg-primary-pressed active:text-primary-foreground-pressed disabled:bg-primary-disabled disabled:text-primary-foreground-disabled"
const secondary =
  "border border-outline-border text-outline-foreground hover:border-outline-border-hover hover:bg-outline-hover active:border-outline-border-pressed active:bg-outline-pressed disabled:border-outline-border-disabled disabled:bg-transparent disabled:text-outline-foreground-disabled"

export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-lg font-medium whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none data-loading:pointer-events-none data-loading:[&>svg:not([data-slot=spinner])]:hidden [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary,
        secondary,
        ghost:
          "text-ghost-foreground hover:bg-accent active:bg-accent-pressed disabled:text-ghost-foreground-disabled",
        link: "text-link hover:text-link-hover active:text-link-pressed disabled:text-link-disabled",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive-hover hover:text-destructive-foreground-hover active:bg-destructive-pressed active:text-destructive-foreground-pressed disabled:bg-destructive-disabled disabled:text-destructive-foreground-disabled",
      },
      size: {
        sm: "h-8 gap-1.5 px-3 text-sm [&_svg]:size-4",
        md: "h-10 gap-2 px-4 text-base [&_svg]:size-5",
        lg: "h-12 gap-2 px-5 text-lg [&_svg]:size-6",
        "icon-sm": "size-8 [&_svg]:size-4",
        "icon-md": "size-10 [&_svg]:size-5",
        "icon-lg": "size-12 [&_svg]:size-6",
        "field-sm": "focus-visible:ring-inset focus-visible:ring-offset-0 h-6.5 gap-1.5 rounded-md px-3 text-sm [&_svg]:size-4",
        "field-md": "focus-visible:ring-inset focus-visible:ring-offset-0 h-8.5 gap-2 rounded-md px-4 text-base [&_svg]:size-5",
        "field-lg": "focus-visible:ring-inset focus-visible:ring-offset-0 h-10.5 gap-2 rounded-md px-5 text-lg [&_svg]:size-6",
        // Dentro de un campo: su alto menos 1 px de borde y 2 px de margen por lado.
        "icon-field-sm": "focus-visible:ring-inset focus-visible:ring-offset-0 size-6.5 rounded-md [&_svg]:size-4",
        "icon-field-md": "focus-visible:ring-inset focus-visible:ring-offset-0 size-8.5 rounded-md [&_svg]:size-5",
        "icon-field-lg": "focus-visible:ring-inset focus-visible:ring-offset-0 size-10.5 rounded-md [&_svg]:size-6",
      },
    },
    // Un enlace no tiene fondo: su margen lateral es mínimo.
    compoundVariants: [{ variant: "link", size: ["sm", "md", "lg"], className: "px-1" }],
    defaultVariants: { variant: "primary", size: "md" },
  }
)

/**
 * Botón de Manteca Colora (Button e IconButton en Figma).
 * Con un tamaño `icon-*` es obligatorio pasar `aria-label`.
 * No envía formularios salvo que se pase `type="submit"`.
 * Con `loading` el icono pasa a ser un Spinner y no responde, pero conserva el foco. No se aplica con `asChild`.
 */
export function Button({
  className,
  variant,
  size,
  asChild = false,
  type,
  loading: busy = false,
  onClick,
  children,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean; loading?: boolean }) {
  const Comp = asChild ? Slot.Root : "button"
  const loading = busy && !asChild
  return (
    <Comp
      type={type ?? (asChild ? undefined : "button")}
      data-slot="button"
      data-variant={variant ?? "primary"}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      className={cn(buttonVariants({ variant, size }), className)}
      // `preventDefault` evita también el envío del formulario con Enter.
      onClick={loading ? (e) => e.preventDefault() : onClick}
      {...props}
    >
      {asChild ? children : <>{loading && <Spinner role={undefined} aria-label={undefined} aria-hidden />}{children}</>}
    </Comp>
  )
}
