import * as React from "react"
import { Drawer as DrawerPrimitive } from "vaul"
import { cn } from "@/lib/utils"

export const Drawer = DrawerPrimitive.Root
export const DrawerTrigger = DrawerPrimitive.Trigger
export const DrawerClose = DrawerPrimitive.Close

/** Panel inferior arrastrable. Incluye DrawerTitle y un botón de cierre (el arrastre no es la única vía). */
export function DrawerContent({ className, children, ...props }: React.ComponentProps<typeof DrawerPrimitive.Content>) {
  return (
    <DrawerPrimitive.Portal>
      <DrawerPrimitive.Overlay className="fixed inset-0 z-50 bg-overlay motion-reduce:animate-none! motion-reduce:transition-none!" />
      <DrawerPrimitive.Content
        className={cn(
          "fixed inset-x-0 bottom-0 z-50 flex max-h-[calc(100%-3rem)] flex-col gap-4 rounded-t-xl border-t bg-background p-4 shadow-xl outline-none motion-reduce:animate-none! motion-reduce:transition-none!",
          className
        )}
        {...props}
      >
        <div aria-hidden className="mx-auto h-1 w-12 shrink-0 rounded-full bg-input" />
        {children}
      </DrawerPrimitive.Content>
    </DrawerPrimitive.Portal>
  )
}
export function DrawerHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-1 text-center sm:text-left", className)} {...props} />
}
export function DrawerTitle({ className, ...props }: React.ComponentProps<typeof DrawerPrimitive.Title>) {
  return <DrawerPrimitive.Title className={cn("text-lg font-bold", className)} {...props} />
}
export function DrawerDescription({ className, ...props }: React.ComponentProps<typeof DrawerPrimitive.Description>) {
  return <DrawerPrimitive.Description className={cn("text-sm text-foreground-subtle", className)} {...props} />
}
export function DrawerBody({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("min-h-0 overflow-y-auto rounded-md text-center outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset sm:text-left", className)} {...props} />
}
/** Acciones: apiladas en móvil (la principal arriba), en fila desde `sm`. */
export function DrawerFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)} {...props} />
}
