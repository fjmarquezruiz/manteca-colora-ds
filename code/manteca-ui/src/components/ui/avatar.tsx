import * as React from "react"
import { Avatar as AvatarPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"

const sizes = { sm: "size-8 text-xs [&_svg]:size-4", md: "size-10 text-sm [&_svg]:size-5", lg: "size-12 text-base [&_svg]:size-6" }

/** Identidad de una persona: foto, iniciales o icono. Con `aria-label` se anuncia como imagen. */
export function Avatar({ className, size = "md", ...props }: React.ComponentProps<typeof AvatarPrimitive.Root> & {
  /** Diámetro. */
  size?: keyof typeof sizes
}) {
  return <AvatarPrimitive.Root data-slot="avatar" role={props["aria-label"] ? "img" : undefined} className={cn("relative inline-flex shrink-0 overflow-hidden rounded-full", sizes[size], className)} {...props} />
}
export function AvatarImage({ className, ...props }: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return <AvatarPrimitive.Image className={cn("size-full object-cover", className)} {...props} />
}
export function AvatarFallback({ className, ...props }: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return <AvatarPrimitive.Fallback className={cn("flex size-full items-center justify-center bg-layer-04 font-medium text-foreground", className)} {...props} />
}
/** Avatares solapados. */
export function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex -space-x-2 *:ring-2 *:ring-background", className)} {...props} />
}
