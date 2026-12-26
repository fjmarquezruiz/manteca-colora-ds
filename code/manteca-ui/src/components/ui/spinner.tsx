import * as React from "react"
import { IconLoader2 } from "@tabler/icons-react"
import { cn } from "@/lib/utils"

const sizes = { sm: "size-4", md: "size-5", lg: "size-6", xl: "size-8" }

/** Carga breve. Hereda el color del texto. */
export function Spinner({ className, size = "md", ...props }: Omit<React.ComponentProps<typeof IconLoader2>, "size"> & {
  /** Diámetro. */
  size?: keyof typeof sizes
}) {
  return <IconLoader2 data-slot="spinner" role="status" aria-label="Cargando" className={cn("animate-spin motion-reduce:[animation-duration:3s]", sizes[size], className)} {...props} />
}
