import * as React from "react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { IconX } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Button } from "./button"

export const Sheet = DialogPrimitive.Root
export const SheetTrigger = DialogPrimitive.Trigger
export const SheetClose = DialogPrimitive.Close
export { DialogDescription as SheetDescription, DialogFooter as SheetFooter, DialogTitle as SheetTitle } from "./dialog"

const sides = {
  right: "inset-y-0 right-0 w-96 max-w-[calc(100%-3rem)] rounded-l-xl border-l slide-in-from-right data-[state=closed]:slide-out-to-right",
  left: "inset-y-0 left-0 w-96 max-w-[calc(100%-3rem)] rounded-r-xl border-r slide-in-from-left data-[state=closed]:slide-out-to-left",
  top: "inset-x-0 top-0 max-h-[calc(100%-3rem)] rounded-b-xl border-b slide-in-from-top data-[state=closed]:slide-out-to-top",
  bottom: "inset-x-0 bottom-0 max-h-[calc(100%-3rem)] rounded-t-xl border-t slide-in-from-bottom data-[state=closed]:slide-out-to-bottom",
}

const motion = "duration-base ease-enter animate-in data-[state=closed]:animate-out data-[state=closed]:ease-exit motion-reduce:animate-none!"

/** Panel modal lateral. Incluye siempre un SheetTitle. Usa SheetBody para el contenido con scroll. */
export function SheetContent({ className, side = "right", children, ...props }: React.ComponentProps<typeof DialogPrimitive.Content> & { side?: keyof typeof sides }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className={cn("fixed inset-0 z-50 bg-overlay fade-in-0 data-[state=closed]:fade-out-0", motion)} />
      <DialogPrimitive.Content className={cn("fixed z-50 flex flex-col gap-4 bg-background p-6 shadow-xl outline-none", motion, sides[side], className)} {...props}>
        {children}
        <DialogPrimitive.Close asChild>
          <Button variant="ghost" size="icon-sm" aria-label="Cerrar" className="absolute top-5 right-5">
            <IconX aria-hidden />
          </Button>
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}
/** Contenido con scroll propio entre la cabecera y el pie. */
export function SheetBody({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("-mx-1 min-h-0 flex-1 overflow-y-auto rounded-md px-1 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset", className)} {...props} />
}
