import * as React from "react"
import { Toast as ToastPrimitive } from "radix-ui"
import { IconAlertTriangle, IconCircleCheck, IconCircleX, IconInfoCircle, IconX } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Button } from "./button"

export const ToastProvider = ToastPrimitive.Provider

/** Zona donde se apilan los avisos. */
export function ToastViewport({ className, ...props }: React.ComponentProps<typeof ToastPrimitive.Viewport>) {
  return <ToastPrimitive.Viewport className={cn("fixed right-0 bottom-0 z-50 flex w-full max-w-[26rem] flex-col gap-2 p-4 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset", className)} {...props} />
}

const icons = {
  default: [IconInfoCircle, "text-foreground"],
  info: [IconInfoCircle, "text-info-foreground"],
  success: [IconCircleCheck, "text-success-foreground"],
  warning: [IconAlertTriangle, "text-warning-foreground"],
  danger: [IconCircleX, "text-destructive-foreground dark:text-field-helper-error"],
} as const

type ToastProps = Omit<React.ComponentProps<typeof ToastPrimitive.Root>, "title"> & {
  variant?: keyof typeof icons
  title: React.ReactNode
  description?: React.ReactNode
  action?: { label: string; altText: string; onClick: () => void }
}

/** Aviso temporal. Con `action` o `variant="danger"` no desaparece solo. */
export function Toast({ className, variant = "default", title, description, action, duration, ...props }: ToastProps) {
  const [Icon, tone] = icons[variant]
  return (
    <ToastPrimitive.Root
      duration={duration ?? (action || variant === "danger" ? Infinity : 5000)}
      className={cn("flex items-start gap-3 rounded-lg border bg-popover p-4 text-popover-foreground shadow-lg duration-slow ease-enter animate-in slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-base data-[state=closed]:ease-exit motion-reduce:animate-none!", className)}
      {...props}
    >
      <Icon aria-hidden className={cn("size-5 shrink-0", tone)} />
      <div className="flex flex-1 flex-col gap-0.5">
        <ToastPrimitive.Title className="text-sm font-bold">{title}</ToastPrimitive.Title>
        {description && <ToastPrimitive.Description className="text-sm text-foreground-subtle">{description}</ToastPrimitive.Description>}
        {action && (
          <ToastPrimitive.Action asChild altText={action.altText}>
            <Button variant="secondary" size="sm" className="mt-2.5 self-start" onClick={action.onClick}>{action.label}</Button>
          </ToastPrimitive.Action>
        )}
      </div>
      <ToastPrimitive.Close asChild>
        <Button variant="ghost" size="icon-sm" aria-label="Cerrar" className="-my-1.5"><IconX aria-hidden /></Button>
      </ToastPrimitive.Close>
    </ToastPrimitive.Root>
  )
}
