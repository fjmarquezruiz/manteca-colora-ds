import * as React from "react"
import { ContextMenu as Menu } from "radix-ui"
import { cn } from "@/lib/utils"
import { menuItem, menuPanel, menuSizes } from "./menu-variants"

export const ContextMenu = Menu.Root
/** Área que abre el menú. Dale `tabIndex={0}` para abrirlo con Shift + F10. */
export const ContextMenuTrigger = Menu.Trigger

/** Menú de clic derecho. Sus acciones deben estar disponibles también por otra vía. */
export function ContextMenuContent({ className, ...props }: React.ComponentProps<typeof Menu.Content>) {
  return (
    <Menu.Portal>
      <Menu.Content collisionPadding={8} className={cn(menuPanel, "max-h-(--radix-context-menu-content-available-height)", className)} {...props} />
    </Menu.Portal>
  )
}
export function ContextMenuLabel({ className, ...props }: React.ComponentProps<typeof Menu.Label>) {
  return <Menu.Label className={cn("px-2 py-1.5 text-xs font-bold text-muted-foreground", className)} {...props} />
}
export function ContextMenuItem({ className, size = "sm", variant = "default", ...props }: React.ComponentProps<typeof Menu.Item> & { size?: keyof typeof menuSizes; variant?: "default" | "destructive" }) {
  return <Menu.Item className={cn(menuItem, menuSizes[size], variant === "destructive" && "text-foreground-danger data-highlighted:bg-destructive data-highlighted:text-destructive-foreground", className)} {...props} />
}
export function ContextMenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("ml-auto text-xs text-muted-foreground", className)} {...props} />
}
export function ContextMenuSeparator({ className, ...props }: React.ComponentProps<typeof Menu.Separator>) {
  return <Menu.Separator className={cn("my-1 h-px bg-border", className)} {...props} />
}
