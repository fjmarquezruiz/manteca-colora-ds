import * as React from "react"
import { cn } from "@/lib/utils"

/** Conversación: agrupa mensajes. */
export function MessageGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="message-group" className={cn("flex w-full min-w-0 flex-col gap-4", className)} {...props} />
}

/** Un mensaje: avatar, autor, contenido y pie. `align="end"` para quien escribe. */
export function Message({ className, align = "start", ...props }: React.ComponentProps<"article"> & {
  /** `end` para los mensajes de quien escribe. */
  align?: "start" | "end"
}) {
  return <article data-slot="message" data-align={align} className={cn("group/message flex w-full min-w-0 gap-2 data-[align=end]:flex-row-reverse", className)} {...props} />
}

export function MessageAvatar({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="message-avatar" className={cn("shrink-0 self-start", className)} {...props} />
}

export function MessageContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="message-content" className={cn("flex min-w-0 flex-1 flex-col items-start gap-1 group-data-[align=end]/message:items-end", className)} {...props} />
}

/** Autor y hora. El autor es obligatorio aunque sea solo para lectores de pantalla. */
export function MessageHeader({ className, ...props }: React.ComponentProps<"header">) {
  return <header data-slot="message-header" className={cn("flex gap-2 text-xs text-foreground-subtle", className)} {...props} />
}

/** Estado o acciones del mensaje. */
export function MessageFooter({ className, ...props }: React.ComponentProps<"footer">) {
  return <footer data-slot="message-footer" className={cn("flex items-center gap-1 text-xs text-foreground-subtle", className)} {...props} />
}
