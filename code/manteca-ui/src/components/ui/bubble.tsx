import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const bubbleVariants = cva("flex w-fit max-w-[80%] min-w-0 flex-col gap-1 data-[align=end]:items-end data-[align=end]:self-end", {
  variants: {
    /** Aspecto del globo. */
    variant: {
      default: "[&>[data-slot=bubble-content]]:bg-primary [&>[data-slot=bubble-content]]:text-primary-foreground",
      muted: "[&>[data-slot=bubble-content]]:bg-layer-02",
      outline: "[&>[data-slot=bubble-content]]:border-border",
      ghost: "max-w-full [&>[data-slot=bubble-content]]:p-0",
      danger: "[&>[data-slot=bubble-content]]:border-field-border-error [&>[data-slot=bubble-content]]:bg-destructive [&>[data-slot=bubble-content]]:text-destructive-foreground",
    },
  },
  defaultVariants: { variant: "default" },
})

/** Globo de texto de una conversación. `align="end"` para quien escribe. */
export function Bubble({ className, variant, align = "start", ...props }: React.ComponentProps<"div"> & VariantProps<typeof bubbleVariants> & {
  /** `end` para los mensajes de quien escribe. */
  align?: "start" | "end"
}) {
  return <div data-slot="bubble" data-align={align} className={cn(bubbleVariants({ variant }), className)} {...props} />
}

/** Texto del globo. */
export function BubbleContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="bubble-content" className={cn("w-fit max-w-full min-w-0 rounded-xl border border-transparent px-3 py-2 text-left text-sm leading-relaxed wrap-break-word", className)} {...props} />
}

/** Reacciones bajo el globo. Cada una necesita texto accesible. */
export function BubbleReactions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="bubble-reactions" role="group" aria-label="Reacciones" className={cn("flex w-fit items-center gap-1 rounded-full border bg-background px-2 py-0.5 text-sm", className)} {...props} />
}
