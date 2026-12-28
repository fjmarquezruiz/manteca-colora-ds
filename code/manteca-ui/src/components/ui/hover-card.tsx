import * as React from "react"
import { HoverCard as HoverCardPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"

export const HoverCard = HoverCardPrimitive.Root
export const HoverCardTrigger = HoverCardPrimitive.Trigger

const sizes = { sm: "w-64", md: "w-80" }

/** Vista previa de un enlace. No pongas aquí acciones ni información imprescindible. */
export function HoverCardContent({ className, size = "md", sideOffset = 4, ...props }: React.ComponentProps<typeof HoverCardPrimitive.Content> & {
  /** Ancho. */
  size?: keyof typeof sizes
}) {
  return (
    <HoverCardPrimitive.Portal>
      <HoverCardPrimitive.Content
        sideOffset={sideOffset}
        collisionPadding={16}
        className={cn("z-50 flex max-w-[calc(100vw-2rem)] gap-3 rounded-md border bg-popover p-4 text-sm text-popover-foreground shadow-md duration-fast ease-enter animate-in fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:ease-exit motion-reduce:animate-none!", sizes[size], className)}
        {...props}
      />
    </HoverCardPrimitive.Portal>
  )
}
