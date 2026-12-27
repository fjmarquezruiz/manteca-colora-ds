"use client"

import * as React from "react"
import { Menubar as Bar } from "radix-ui"
import { IconCheck, IconChevronRight } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { menuCheckItem, menuIndicator, menuItem, menuPanel, menuSizes, menuSubOffset, menuSubTrigger } from "./menu-variants"

export const MenubarMenu = Bar.Menu

type Size = "sm" | "md" | "lg"
const SizeContext = React.createContext<Size>("sm")
const triggerSizes = { sm: "h-8 px-3 text-xs", md: "h-10 px-3 text-sm", lg: "h-12 px-4 text-base" }

/** Tamaño de los ítems: el propio o el que corresponde al de la barra. */
function useItemSize(own?: keyof typeof menuSizes) {
  const bar = React.useContext(SizeContext)
  return menuSizes[own ?? (bar === "sm" ? "sm" : "md")]
}

/** `size` se define en la barra: `sm` (32 px), `md` (40 px) o `lg` (48 px). */
export function Menubar({ className, size = "sm", ...props }: React.ComponentProps<typeof Bar.Root> & {
  /** Alto de la barra y de sus menús. */
  size?: Size
}) {
  return (
    <SizeContext.Provider value={size}>
      <Bar.Root data-slot="menubar" className={cn("flex w-fit max-w-full flex-wrap items-center gap-1 rounded-lg border bg-background p-1", className)} {...props} />
    </SizeContext.Provider>
  )
}
export function MenubarTrigger({ className, ...props }: React.ComponentProps<typeof Bar.Trigger>) {
  const size = React.useContext(SizeContext)
  return <Bar.Trigger className={cn(triggerSizes[size], "flex items-center rounded-md font-medium text-ghost-foreground outline-none select-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:relative focus-visible:z-10 data-[state=open]:bg-accent", className)} {...props} />
}
export function MenubarContent({ className, align = "start", sideOffset = 4, ...props }: React.ComponentProps<typeof Bar.Content>) {
  return (
    <Bar.Portal>
      <Bar.Content align={align} sideOffset={sideOffset} collisionPadding={8} className={cn(menuPanel, "max-h-(--radix-menubar-content-available-height)", className)} {...props} />
    </Bar.Portal>
  )
}
export function MenubarItem({ className, size, variant = "default", ...props }: React.ComponentProps<typeof Bar.Item> & {
  /** Alto de la fila. Por defecto, según la barra. */
  size?: keyof typeof menuSizes
  /** `destructive` para acciones que borran. */
  variant?: "default" | "destructive"
}) {
  return <Bar.Item className={cn(menuItem, useItemSize(size), variant === "destructive" && "text-foreground-danger data-highlighted:bg-destructive data-highlighted:text-destructive-foreground", className)} {...props} />
}
/** Opción que se activa o desactiva. Para no cerrar el menú al elegir: `onSelect={(e) => e.preventDefault()}`. */
export function MenubarCheckboxItem({ className, size, children, ...props }: React.ComponentProps<typeof Bar.CheckboxItem> & {
  /** Alto de la fila. Por defecto, según la barra. */
  size?: keyof typeof menuSizes
}) {
  return (
    <Bar.CheckboxItem className={cn(menuCheckItem, useItemSize(size), className)} {...props}>
      {children}
      <Bar.ItemIndicator className={menuIndicator}><IconCheck aria-hidden /></Bar.ItemIndicator>
    </Bar.CheckboxItem>
  )
}
/** Grupo de opciones excluyentes. Usa `value` y `onValueChange`, y dale `aria-label`. */
export const MenubarRadioGroup = Bar.RadioGroup
export function MenubarRadioItem({ className, size, children, ...props }: React.ComponentProps<typeof Bar.RadioItem> & {
  /** Alto de la fila. Por defecto, según la barra. */
  size?: keyof typeof menuSizes
}) {
  return (
    <Bar.RadioItem className={cn(menuCheckItem, useItemSize(size), className)} {...props}>
      {children}
      <Bar.ItemIndicator className={menuIndicator}><IconCheck aria-hidden /></Bar.ItemIndicator>
    </Bar.RadioItem>
  )
}
/** Submenú: `MenubarSubTrigger` y `MenubarSubContent`. Un solo nivel. */
export const MenubarSub = Bar.Sub
export function MenubarSubTrigger({ className, size, children, ...props }: React.ComponentProps<typeof Bar.SubTrigger> & {
  /** Alto de la fila. Por defecto, según la barra. */
  size?: keyof typeof menuSizes
}) {
  return (
    <Bar.SubTrigger className={cn(menuSubTrigger, useItemSize(size), className)} {...props}>
      {children}
      <IconChevronRight aria-hidden className="ml-auto" />
    </Bar.SubTrigger>
  )
}
export function MenubarSubContent({ className, ...props }: React.ComponentProps<typeof Bar.SubContent>) {
  return (
    <Bar.Portal>
      <Bar.SubContent {...menuSubOffset()} collisionPadding={8} className={cn(menuPanel, "max-h-(--radix-menubar-content-available-height)", className)} {...props} />
    </Bar.Portal>
  )
}
export function MenubarShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("ml-auto text-xs text-foreground-subtle", className)} {...props} />
}
export function MenubarSeparator({ className, ...props }: React.ComponentProps<typeof Bar.Separator>) {
  return <Bar.Separator className={cn("my-1 h-px bg-border", className)} {...props} />
}
