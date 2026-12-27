import * as React from "react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { IconX } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Button } from "./button"

export const Dialog = DialogPrimitive.Root
export const DialogTrigger = DialogPrimitive.Trigger
export const DialogClose = DialogPrimitive.Close

const sizes = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-3xl",
  // Toda la pantalla: el pie queda abajo aunque no haya DialogBody.
  fullscreen: "top-0 left-0 h-full max-h-none w-full max-w-none translate-x-0 translate-y-0 rounded-none border-0 [&>[data-slot=dialog-footer]]:mt-auto",
}

/** Ventana modal. Incluye siempre un DialogTitle. Usa DialogBody si solo debe desplazarse el contenido. */
export function DialogContent({ className, size = "md", showClose = true, children, ...props }: React.ComponentProps<typeof DialogPrimitive.Content> & {
  /** Ancho máximo, o pantalla completa. */
  size?: keyof typeof sizes
  /** Muestra el botón de cerrar. */
  showClose?: boolean
}) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-overlay duration-base ease-enter animate-in fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:ease-exit motion-reduce:animate-none!" />
      <DialogPrimitive.Content
        className={cn("fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-4 overflow-y-auto rounded-xl border bg-popover p-6 shadow-xl outline-none duration-base ease-enter animate-in fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:ease-exit motion-reduce:animate-none! zoom-in-95 data-[state=closed]:zoom-out-95", sizes[size], className)}
        {...props}
      >
        {children}
        {showClose && (
          <DialogPrimitive.Close asChild>
            <Button variant="ghost" size="icon-sm" aria-label="Cerrar" className="absolute top-5 right-5">
              <IconX aria-hidden />
            </Button>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}
export function DialogTitle({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return <DialogPrimitive.Title className={cn("pr-10 text-base font-bold", className)} {...props} />
}
export function DialogDescription({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return <DialogPrimitive.Description className={cn("text-sm text-foreground-subtle", className)} {...props} />
}
/** Contenido con scroll propio entre la cabecera y el pie. */
export function DialogBody({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("-m-1 min-h-0 flex-1 overflow-y-auto rounded-md p-1 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring", className)} {...props} />
}
/** Acciones: apiladas y a todo el ancho en móvil (la principal arriba), en fila desde `sm`. */
export function DialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="dialog-footer" className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:flex-wrap sm:justify-end", className)} {...props} />
}
