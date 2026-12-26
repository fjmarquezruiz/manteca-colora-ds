import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const markerVariants = cva("flex w-full items-center gap-2 text-sm text-foreground-subtle [&_svg]:size-4 [&_svg]:shrink-0", {
  variants: {
    /** Texto suelto, separador o con línea inferior. */
    variant: {
      default: "",
      separator: "justify-center text-center before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border",
      border: "border-b pb-2",
    },
  },
  defaultVariants: { variant: "default" },
})

/**
 * Marca dentro de una conversación: estado, hito o separador de fecha.
 * Si informa de un cambio en vivo, pasa `role="status"`. Los iconos van con `aria-hidden`.
 */
export function Marker({ className, variant, ...props }: React.ComponentProps<"div"> & VariantProps<typeof markerVariants>) {
  return <div data-slot="marker" className={cn(markerVariants({ variant }), className)} {...props} />
}
