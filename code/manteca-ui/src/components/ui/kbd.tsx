import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

export const kbdVariants = cva(
  "pointer-events-none inline-flex w-fit items-center justify-center gap-1 rounded-sm font-sans font-normal text-muted-foreground select-none [&_svg]:size-3",
  {
    variants: {
      /** Con fondo o con borde. */
      variant: { default: "bg-muted", outline: "border" },
      /** Alto y texto. */
      size: { sm: "h-5 min-w-5 px-1 text-xs", md: "h-6 min-w-6 px-1.5 text-sm" },
    },
    defaultVariants: { variant: "default", size: "md" },
  }
)

/** Tecla o atajo. Con símbolos (⌘, ⇧) pasa `aria-label` al `KbdGroup`. */
export function Kbd({ className, variant, size, ...props }: React.ComponentProps<"kbd"> & VariantProps<typeof kbdVariants>) {
  return <kbd data-slot="kbd" className={cn(kbdVariants({ variant, size }), className)} {...props} />
}

/** Combinación de teclas. */
export function KbdGroup({ className, ...props }: React.ComponentProps<"kbd">) {
  return <kbd data-slot="kbd-group" className={cn("inline-flex items-center gap-1", className)} {...props} />
}
