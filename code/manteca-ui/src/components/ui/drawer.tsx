"use client"

import * as React from "react"
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer"
import { cn } from "@/lib/utils"

/** `asChild`, como en el resto del sistema, se traduce al `render` de Base UI. */
type AsChild<T> = Omit<T, "render" | "className"> & {
  /** Usa el hijo como disparador, p. ej. un Button. */
  asChild?: boolean
  /** Clases adicionales. */
  className?: string
}
const slot = (asChild: boolean | undefined, children: React.ReactNode) =>
  asChild && React.isValidElement<Record<string, unknown>>(children) ? { render: children } : { children }

/** Escape cierra antes una lista o un menú abiertos dentro del panel, y solo después el panel. */
export function Drawer({ onOpenChange, ...props }: React.ComponentProps<typeof DrawerPrimitive.Root>) {
  return (
    <DrawerPrimitive.Root
      onOpenChange={(open, details) => {
        if (!open && details.reason === "escape-key" && details.event.defaultPrevented) return details.cancel()
        onOpenChange?.(open, details)
      }}
      {...props}
    />
  )
}
export function DrawerTrigger({ asChild, children, ...props }: AsChild<React.ComponentProps<typeof DrawerPrimitive.Trigger>>) {
  return <DrawerPrimitive.Trigger {...slot(asChild, children)} {...props} />
}
export function DrawerClose({ asChild, children, ...props }: AsChild<React.ComponentProps<typeof DrawerPrimitive.Close>>) {
  return <DrawerPrimitive.Close {...slot(asChild, children)} {...props} />
}

/** Panel inferior arrastrable. El panel ocupa todo el ancho y su contenido, como mucho `max-w-2xl`. Incluye DrawerTitle y un botón de cierre (el arrastre no es la única vía). */
export function DrawerContent({ className, children, ...props }: Omit<React.ComponentProps<typeof DrawerPrimitive.Popup>, "className"> & {
  /** Clases adicionales. */
  className?: string
}) {
  return (
    <DrawerPrimitive.Portal>
      <DrawerPrimitive.Backdrop className="fixed inset-0 z-50 bg-overlay opacity-[calc(1-var(--drawer-swipe-progress,0))] transition-opacity duration-slow ease-enter data-ending-style:opacity-0 data-ending-style:ease-exit data-starting-style:opacity-0 data-swiping:duration-0 motion-reduce:transition-none" />
      <DrawerPrimitive.Viewport className="fixed inset-0 z-50 flex items-end">
        <DrawerPrimitive.Popup
          className={cn(
            "flex max-h-[calc(100%-3rem)] w-full translate-y-(--drawer-swipe-movement-y,0px) touch-none flex-col gap-4 rounded-t-xl border-t bg-popover px-[max(--spacing(4),calc(50%-var(--container-2xl)/2))] py-4 shadow-xl outline-none transition-transform duration-slow ease-enter data-ending-style:translate-y-full data-ending-style:ease-exit data-starting-style:translate-y-full data-swiping:select-none data-swiping:duration-0 motion-reduce:transition-none",
            className
          )}
          {...props}
        >
          <div aria-hidden className="mx-auto h-1 w-12 shrink-0 rounded-full bg-input" />
          {children}
        </DrawerPrimitive.Popup>
      </DrawerPrimitive.Viewport>
    </DrawerPrimitive.Portal>
  )
}
export function DrawerHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-1", className)} {...props} />
}
export function DrawerTitle({ className, ...props }: Omit<React.ComponentProps<typeof DrawerPrimitive.Title>, "className"> & {
  /** Clases adicionales. */
  className?: string
}) {
  return <DrawerPrimitive.Title className={cn("text-base font-bold", className)} {...props} />
}
export function DrawerDescription({ className, ...props }: Omit<React.ComponentProps<typeof DrawerPrimitive.Description>, "className"> & {
  /** Clases adicionales. */
  className?: string
}) {
  return <DrawerPrimitive.Description className={cn("text-sm text-foreground-subtle", className)} {...props} />
}
export function DrawerBody({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("-m-1 p-1 min-h-0 touch-auto overflow-y-auto rounded-md focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring", className)} {...props} />
}
/** Acciones: apiladas en móvil (la principal arriba), en fila desde `sm`. */
export function DrawerFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)} {...props} />
}
