import * as React from "react"
import { Popover as PopoverPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"

export const Popover = PopoverPrimitive.Root
export const PopoverTrigger = PopoverPrimitive.Trigger
export const PopoverClose = PopoverPrimitive.Close

type AccessibleName = { "aria-label": string } | { "aria-labelledby": string }

/** Panel flotante con contenido interactivo. Necesita `aria-label` o `aria-labelledby`. */
export function PopoverContent({ className, size = "md", sideOffset = 4, align = "center", ...props }: React.ComponentProps<typeof PopoverPrimitive.Content> & {
  /** Ancho. */
  size?: "sm" | "md"
} & AccessibleName) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        sideOffset={sideOffset}
        align={align}
        className={cn("z-50 flex flex-col gap-2 rounded-lg border bg-popover p-4 text-popover-foreground shadow-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background max-w-[calc(100vw-2rem)] duration-fast ease-enter animate-in fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:ease-exit motion-reduce:animate-none!", size === "sm" ? "w-64" : "w-80", className)}
        {...props}
      />
    </PopoverPrimitive.Portal>
  )
}
