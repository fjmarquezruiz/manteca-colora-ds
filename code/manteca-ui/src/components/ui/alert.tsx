import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { IconAlertTriangle, IconCircleCheck, IconCircleX, IconInfoCircle, IconX } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Button } from "./button"

const alertVariants = cva("flex w-full items-start gap-3 rounded-lg border p-4", {
  variants: {
    /** Tono del mensaje; cambia color e icono. */
    variant: {
      default: "bg-background text-foreground",
      info: "border-info-border bg-info text-info-foreground",
      success: "border-success-border bg-success text-success-foreground",
      warning: "border-warning-border bg-warning text-warning-foreground",
      danger: "border-field-border-error bg-destructive text-destructive-foreground",
    },
  },
  defaultVariants: { variant: "default" },
})
const icons = { default: IconInfoCircle, info: IconInfoCircle, success: IconCircleCheck, warning: IconAlertTriangle, danger: IconCircleX }

type AlertProps = Omit<React.ComponentProps<"div">, "title"> &
  VariantProps<typeof alertVariants> & {
    /** Frase principal del mensaje. */
    title: React.ReactNode
    /** Botón o enlace bajo el texto. */
    action?: React.ReactNode
    /** Con él aparece el botón de cerrar. */
    onClose?: () => void
  }

/** Mensaje en contexto. `children` es la descripción. */
export function Alert({ className, variant, title, action, onClose, children, ...props }: AlertProps) {
  const Icon = icons[variant ?? "default"]
  return (
    <div data-slot="alert" role="status" className={cn(alertVariants({ variant }), className)} {...props}>
      <Icon aria-hidden className="size-5 shrink-0" />
      <div className="flex flex-1 flex-col items-start gap-1">
        <p className="text-sm font-medium">{title}</p>
        {children && <div className="text-sm">{children}</div>}
        {action && <div className="pt-2">{action}</div>}
      </div>
      {onClose && (
        <Button variant="ghost" size="icon-sm" aria-label="Cerrar" className="-my-1.5 -mr-2 text-inherit" onClick={onClose}>
          <IconX aria-hidden />
        </Button>
      )}
    </div>
  )
}
