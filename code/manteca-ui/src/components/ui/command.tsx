"use client"

import * as React from "react"
import { Command as CommandPrimitive } from "cmdk"
import { IconSearch } from "@tabler/icons-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

const CommandContext = React.createContext<"sm" | "md">("md")

/** Paleta de comandos con búsqueda. Pasa `label` para nombrarla. */
export function Command({ className, size = "md", ...props }: React.ComponentProps<typeof CommandPrimitive> & {
  /** Alto de las filas y texto. */
  size?: "sm" | "md"
}) {
  return (
    <CommandContext.Provider value={size}>
      <CommandPrimitive
        data-slot="command"
        className={cn("flex w-full flex-col overflow-hidden rounded-lg border bg-popover text-popover-foreground", size === "sm" ? "text-xs" : "text-sm", className)}
        {...props}
      />
    </CommandContext.Provider>
  )
}
export function CommandInput({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Input>) {
  const size = React.useContext(CommandContext)
  return (
    <div className="flex items-center gap-2 border-b px-3 has-focus-visible:border-ring">
      <IconSearch aria-hidden className="size-4 shrink-0 text-field-foreground-secondary" />
      <CommandPrimitive.Input
        className={cn("w-full bg-transparent outline-none placeholder:text-field-placeholder", size === "sm" ? "py-2" : "py-3", "pointer-coarse:text-base", className)}
        {...props}
      />
    </div>
  )
}
export function CommandList({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.List>) {
  return <CommandPrimitive.List className={cn("max-h-80 scroll-py-1 overflow-y-auto p-1", className)} {...props} />
}
/** Ponlo antes de `CommandList`: un listbox solo admite opciones. */
export function CommandEmpty(props: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return <CommandPrimitive.Empty className="py-6 text-center text-sm text-muted-foreground" {...props} />
}
export function CommandGroup({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      className={cn("[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground", className)}
      {...props}
    />
  )
}
export function CommandSeparator({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return <CommandPrimitive.Separator className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />
}
export function CommandItem({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Item>) {
  const size = React.useContext(CommandContext)
  return (
    <CommandPrimitive.Item
      className={cn(
        "relative flex cursor-default items-center gap-2 rounded-md px-2 outline-none select-none data-[selected=true]:bg-accent data-[disabled=true]:pointer-events-none data-[disabled=true]:text-ghost-foreground-disabled [&_svg]:size-4 [&_svg]:shrink-0",
        size === "sm" ? "h-8" : "h-10",
        className
      )}
      {...props}
    />
  )
}
/** Atajo alineado a la derecha. */
export function CommandShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("ml-auto flex gap-1", className)} {...props} />
}
/** Command dentro de un Dialog (p. ej. con Ctrl K). */
export function CommandDialog({
  title = "Paleta de comandos",
  description = "Escribe para buscar una acción",
  children,
  ...props
}: React.ComponentProps<typeof Dialog> & {
  /** Nombre de la ventana para lectores de pantalla. */
  title?: string
  /** Descripción de la ventana para lectores de pantalla. */
  description?: string
}) {
  // Sin DialogTrigger, Radix no sabe a dónde devolver el foco.
  const opener = React.useRef<HTMLElement | null>(null)
  return (
    <Dialog {...props}>
      <DialogContent
        showClose={false}
        className="overflow-hidden p-0"
        onOpenAutoFocus={() => (opener.current = document.activeElement as HTMLElement)}
        onCloseAutoFocus={(e) => {
          e.preventDefault()
          opener.current?.focus()
        }}
      >
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <DialogDescription className="sr-only">{description}</DialogDescription>
        <Command label={title} className="border-0">{children}</Command>
      </DialogContent>
    </Dialog>
  )
}
