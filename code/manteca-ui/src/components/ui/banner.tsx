import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { IconAlertTriangle, IconCircleCheck, IconCircleX, IconInfoCircle, IconX } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const bannerVariants = cva("flex w-full items-center gap-3 pr-2 pl-4", {
  variants: {
    /** Tono del aviso; cambia color e icono. */
    variant: {
      default: "bg-muted text-foreground [&_[data-slot=banner-dismiss]]:hover:bg-accent-pressed",
      info: "bg-info text-info-foreground [&_[data-slot=banner-dismiss]]:hover:bg-info-hover",
      success: "bg-success text-success-foreground [&_[data-slot=banner-dismiss]]:hover:bg-success-hover",
      warning: "bg-warning text-warning-foreground [&_[data-slot=banner-dismiss]]:hover:bg-warning-hover",
      danger: "bg-destructive text-destructive-foreground [&_[data-slot=banner-dismiss]]:hover:bg-destructive-hover",
    },
    /** Alto y texto. */
    size: { sm: "min-h-10 py-1 text-sm", md: "min-h-12 py-2 text-base" },
  },
  defaultVariants: { variant: "default", size: "md" },
})

const icons = { default: IconInfoCircle, info: IconInfoCircle, success: IconCircleCheck, warning: IconAlertTriangle, danger: IconCircleX }

/** Enlace de la acción del banner: hereda el color del texto. */
export const bannerActionClass =
  "inline-flex min-h-6 items-center rounded-sm font-medium underline underline-offset-2 outline-none focus-visible:ring-2 focus-visible:ring-current"

/**
 * Aviso global a todo el ancho. Con `onDismiss` muestra el botón de cerrar.
 * `danger` se anuncia como alerta.
 */
export function Banner({
  className,
  variant = "default",
  size = "md",
  action,
  onDismiss,
  dismissLabel = "Cerrar aviso",
  showIcon = true,
  children,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof bannerVariants> & {
    /** Botón o enlace junto al texto. Para un enlace, usa `bannerActionClass`. */
    action?: React.ReactNode
    /** Con él aparece el botón de cerrar. */
    onDismiss?: () => void
    /** Nombre accesible del botón de cerrar. */
    dismissLabel?: string
    /** Muestra el icono del tono. */
    showIcon?: boolean
  }) {
  const Icon = icons[variant ?? "default"]
  return (
    <div
      role={variant === "danger" ? "alert" : "region"}
      aria-label="Aviso"
      data-slot="banner"
      className={cn(bannerVariants({ variant, size }), className)}
      {...props}
    >
      {showIcon && <Icon aria-hidden className={cn("shrink-0", size === "sm" ? "size-4" : "size-5")} />}
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1">
        <p className="min-w-0 flex-1 basis-48">{children}</p>
        {action}
      </div>
      {onDismiss && (
        <Button
          variant="ghost"
          size="icon-sm"
          data-slot="banner-dismiss"
          aria-label={dismissLabel}
          onClick={onDismiss}
          className="text-inherit focus-visible:ring-current focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-current"
        >
          <IconX aria-hidden />
        </Button>
      )}
    </div>
  )
}
