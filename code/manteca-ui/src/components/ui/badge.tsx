import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { IconX } from "@tabler/icons-react"
import { cn } from "@/lib/utils"

export const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 rounded-full whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background has-[>button:focus-visible]:ring-2 has-[>button:focus-visible]:ring-ring has-[>button:focus-visible]:ring-offset-2 has-[>button:focus-visible]:ring-offset-background disabled:pointer-events-none disabled:bg-primary-disabled disabled:text-primary-foreground-disabled",
  {
    variants: {
      /** Color del tag. */
      variant: {
        primary: "bg-primary text-primary-foreground interactive:hover:bg-primary-hover",
        secondary: "bg-badge text-foreground interactive:hover:bg-secondary-hover",
        outline:
          "border border-outline-border text-outline-foreground interactive:hover:border-outline-border-hover interactive:hover:bg-outline-hover disabled:border-outline-border-disabled disabled:bg-transparent disabled:text-outline-foreground-disabled",
        brand: "bg-brand text-brand-foreground interactive:hover:bg-brand-hover",
        "brand-secondary":
          "bg-brand-secondary text-brand-secondary-foreground interactive:hover:bg-brand-secondary-hover",
        success: "bg-success text-success-foreground interactive:hover:bg-success-hover",
        warning: "bg-warning text-warning-foreground interactive:hover:bg-warning-hover",
        info: "bg-info text-info-foreground interactive:hover:bg-info-hover",
        danger:
          "bg-destructive text-destructive-foreground interactive:hover:bg-destructive-hover interactive:hover:text-destructive-foreground-hover",
      },
      /** Alto y texto. */
      size: {
        sm: "h-5 px-2 text-xs [&_svg]:size-3.5",
        md: "h-6 px-2.5 text-sm [&_svg]:size-4",
      },
    },
    defaultVariants: { variant: "primary", size: "sm" },
  }
)

type BadgeProps = React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    /** Si se pasa, el tag muestra un botón para quitarlo. */
    onRemove?: () => void
    /** Nombre accesible del botón de quitar, p. ej. "Quitar React". */
    removeLabel?: string
  }

/** Tag de Manteca Colora (Badge en shadcn). */
export function Badge({ className, variant, size, onRemove, removeLabel = "Quitar", children, ...props }: BadgeProps) {
  return (
    <span data-slot="badge" className={cn(badgeVariants({ variant, size }), className)} {...props}>
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={removeLabel}
          className="relative cursor-pointer outline-none after:absolute after:-inset-1.5"
        >
          <IconX aria-hidden />
        </button>
      )}
    </span>
  )
}
