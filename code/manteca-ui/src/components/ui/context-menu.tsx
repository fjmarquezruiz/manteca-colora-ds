"use client"

import * as React from "react"
import { ContextMenu as Menu } from "radix-ui"
import { IconCheck, IconChevronRight } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { menuCheckItem, menuIndicator, menuItem, menuPanel, menuSizes, menuSubOffset, menuSubTrigger } from "./menu-variants"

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
  return <Menu.Label className={cn("px-2 py-1.5 text-xs font-medium text-foreground-subtle", className)} {...props} />
}
export function ContextMenuItem({ className, size = "sm", variant = "default", ...props }: React.ComponentProps<typeof Menu.Item> & {
  /** Alto de la fila. */
  size?: keyof typeof menuSizes
  /** `destructive` para acciones que borran. */
  variant?: "default" | "destructive"
}) {
  return <Menu.Item className={cn(menuItem, menuSizes[size], variant === "destructive" && "text-foreground-danger data-highlighted:bg-destructive data-highlighted:text-destructive-foreground", className)} {...props} />
}
/** Opción que se activa o desactiva. Para no cerrar el menú al elegir: `onSelect={(e) => e.preventDefault()}`. */
export function ContextMenuCheckboxItem({ className, size = "sm", children, ...props }: React.ComponentProps<typeof Menu.CheckboxItem> & {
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
export const ContextMenuRadioGroup = Menu.RadioGroup
export function ContextMenuRadioItem({ className, size = "sm", children, ...props }: React.ComponentProps<typeof Menu.RadioItem> & {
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
/** Submenú: `ContextMenuSubTrigger` y `ContextMenuSubContent`. Un solo nivel. */
export const ContextMenuSub = Menu.Sub
export function ContextMenuSubTrigger({ className, size = "sm", children, ...props }: React.ComponentProps<typeof Menu.SubTrigger> & {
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
export function ContextMenuSubContent({ className, ...props }: React.ComponentProps<typeof Menu.SubContent>) {
  return (
    <Menu.Portal>
      <Menu.SubContent {...menuSubOffset()} collisionPadding={8} className={cn(menuPanel, "max-h-(--radix-context-menu-content-available-height)", className)} {...props} />
    </Menu.Portal>
  )
}
export function ContextMenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("ml-auto text-xs text-foreground-subtle", className)} {...props} />
}
export function ContextMenuSeparator({ className, ...props }: React.ComponentProps<typeof Menu.Separator>) {
  return <Menu.Separator className={cn("my-1 h-px bg-border", className)} {...props} />
}
