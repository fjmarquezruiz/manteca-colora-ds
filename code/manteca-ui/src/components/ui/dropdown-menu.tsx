"use client"

import * as React from "react"
import { DropdownMenu as Menu } from "radix-ui"
import { IconCheck, IconChevronRight } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { menuCheckItem, menuIndicator, menuItem, menuPanel, menuSizes, menuSubOffset, menuSubTrigger } from "./menu-variants"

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
  return <Menu.Label className={cn("px-2 py-1.5 text-xs font-medium text-foreground-subtle", className)} {...props} />
}
export function DropdownMenuItem({ className, size = "sm", variant = "default", ...props }: React.ComponentProps<typeof Menu.Item> & {
  /** Alto de la fila. */
  size?: keyof typeof menuSizes
  /** `destructive` para acciones que borran. */
  variant?: "default" | "destructive"
}) {
  return <Menu.Item className={cn(menuItem, menuSizes[size], variant === "destructive" && "text-foreground-danger data-highlighted:bg-destructive data-highlighted:text-destructive-foreground", className)} {...props} />
}
/** Opción que se activa o desactiva. Para no cerrar el menú al elegir: `onSelect={(e) => e.preventDefault()}`. */
export function DropdownMenuCheckboxItem({ className, size = "sm", children, ...props }: React.ComponentProps<typeof Menu.CheckboxItem> & {
  /** Alto de la fila. */
  size?: keyof typeof menuSizes
}) {
  return (
    <Menu.CheckboxItem className={cn(menuCheckItem, menuSizes[size], className)} {...props}>
      {children}
      <Menu.ItemIndicator className={menuIndicator}><IconCheck aria-hidden /></Menu.ItemIndicator>
    </Menu.CheckboxItem>
  )
}
/** Grupo de opciones excluyentes. Usa `value` y `onValueChange`, y dale `aria-label`. */
export const DropdownMenuRadioGroup = Menu.RadioGroup
export function DropdownMenuRadioItem({ className, size = "sm", children, ...props }: React.ComponentProps<typeof Menu.RadioItem> & {
  /** Alto de la fila. */
  size?: keyof typeof menuSizes
}) {
  return (
    <Menu.RadioItem className={cn(menuCheckItem, menuSizes[size], className)} {...props}>
      {children}
      <Menu.ItemIndicator className={menuIndicator}><IconCheck aria-hidden /></Menu.ItemIndicator>
    </Menu.RadioItem>
  )
}
/** Submenú: `DropdownMenuSubTrigger` y `DropdownMenuSubContent`. Un solo nivel. */
export const DropdownMenuSub = Menu.Sub
export function DropdownMenuSubTrigger({ className, size = "sm", children, ...props }: React.ComponentProps<typeof Menu.SubTrigger> & {
  /** Alto de la fila. */
  size?: keyof typeof menuSizes
}) {
  return (
    <Menu.SubTrigger className={cn(menuSubTrigger, menuSizes[size], className)} {...props}>
      {children}
      <IconChevronRight aria-hidden className="ml-auto" />
    </Menu.SubTrigger>
  )
}
export function DropdownMenuSubContent({ className, ...props }: React.ComponentProps<typeof Menu.SubContent>) {
  return (
    <Menu.Portal>
      <Menu.SubContent {...menuSubOffset()} collisionPadding={8} className={cn(menuPanel, "max-h-(--radix-dropdown-menu-content-available-height)", className)} {...props} />
    </Menu.Portal>
  )
}
export function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("ml-auto text-xs text-foreground-subtle", className)} {...props} />
}
export function DropdownMenuSeparator({ className, ...props }: React.ComponentProps<typeof Menu.Separator>) {
  return <Menu.Separator className={cn("my-1 h-px bg-border", className)} {...props} />
}
