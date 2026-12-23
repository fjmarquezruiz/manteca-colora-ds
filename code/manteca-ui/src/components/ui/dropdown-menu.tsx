import * as React from "react"
import { DropdownMenu as Menu } from "radix-ui"
import { cn } from "@/lib/utils"
import { menuItem, menuPanel, menuSizes } from "./menu-variants"

export const DropdownMenu = Menu.Root
export const DropdownMenuTrigger = Menu.Trigger

/** Menú de acciones. */
export function DropdownMenuContent({ className, sideOffset = 4, align = "start", ...props }: React.ComponentProps<typeof Menu.Content>) {
  return (
    <Menu.Portal>
      <Menu.Content sideOffset={sideOffset} align={align} collisionPadding={8} className={cn(menuPanel, "max-h-(--radix-dropdown-menu-content-available-height)", className)} {...props} />
    </Menu.Portal>
  )
}
export function DropdownMenuLabel({ className, ...props }: React.ComponentProps<typeof Menu.Label>) {
  return <Menu.Label className={cn("px-2 py-1.5 text-xs font-bold text-muted-foreground", className)} {...props} />
}
export function DropdownMenuItem({ className, size = "sm", variant = "default", ...props }: React.ComponentProps<typeof Menu.Item> & { size?: keyof typeof menuSizes; variant?: "default" | "destructive" }) {
  return <Menu.Item className={cn(menuItem, menuSizes[size], variant === "destructive" && "text-foreground-danger data-highlighted:bg-destructive data-highlighted:text-destructive-foreground", className)} {...props} />
}
export function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("ml-auto text-xs text-muted-foreground", className)} {...props} />
}
export function DropdownMenuSeparator({ className, ...props }: React.ComponentProps<typeof Menu.Separator>) {
  return <Menu.Separator className={cn("my-1 h-px bg-border", className)} {...props} />
}
