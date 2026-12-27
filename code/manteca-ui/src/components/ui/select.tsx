"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "radix-ui"
import { IconCheck, IconChevronDown, IconChevronUp } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { useFieldControl } from "./field-context"
import { fieldVariants, type FieldOptions } from "./field-variants"
import { menuItem, menuPanel, menuSizes } from "./menu-variants"

/** El control dice su tamaño y la lista lo hereda. Como en Combobox, las filas de `lg` son `md`. */
const SelectSizeContext = React.createContext<{ size: keyof typeof menuSizes; setSize: (size: keyof typeof menuSizes) => void }>({ size: "md", setSize: () => {} })

export function Select(props: React.ComponentProps<typeof SelectPrimitive.Root>) {
  const [size, setSize] = React.useState<keyof typeof menuSizes>("md")
  const context = React.useMemo(() => ({ size, setSize }), [size])
  return <SelectSizeContext.Provider value={context}><SelectPrimitive.Root {...props} /></SelectSizeContext.Provider>
}
export const SelectValue = SelectPrimitive.Value

/** Control de Select. Mismos tamaños y estados que Input. */
export function SelectTrigger(input: React.ComponentProps<typeof SelectPrimitive.Trigger> & FieldOptions) {
  const { className, size = "md", status, children, ...props } = useFieldControl(input)
  const { setSize } = React.useContext(SelectSizeContext)
  React.useLayoutEffect(() => setSize(size === "sm" ? "sm" : "md"), [size, setSize])
  return (
    <SelectPrimitive.Trigger
      aria-invalid={status === "error" || undefined}
      className={cn(
        fieldVariants({ size, status: props["aria-invalid"] ? "error" : status }),
        "group flex items-center justify-between gap-2 text-left read-only:bg-field read-only:hover:bg-field-hover data-placeholder:text-field-placeholder disabled:data-placeholder:text-field-foreground-disabled data-[state=open]:border-field-border-focus [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-field-foreground-secondary",
        { sm: "h-8", md: "h-10", lg: "h-12" }[size],
        className
      )}
      {...props}
    >
      {children}
      <IconChevronDown aria-hidden className="group-data-[state=open]:hidden" />
      <IconChevronUp aria-hidden className="hidden group-data-[state=open]:block" />
    </SelectPrimitive.Trigger>
  )
}
export function SelectContent({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content position="popper" sideOffset={4} className={cn(menuPanel, "max-h-(--radix-select-content-available-height) w-(--radix-select-trigger-width)", className)} {...props}>
        <SelectPrimitive.Viewport className="-m-1 p-1">{children}</SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}
export function SelectItem({ className, children, size, ...props }: React.ComponentProps<typeof SelectPrimitive.Item> & {
  /** Alto de la fila. Por defecto, el del control. */
  size?: keyof typeof menuSizes
}) {
  const inherited = React.useContext(SelectSizeContext).size
  return (
    <SelectPrimitive.Item className={cn(menuItem, menuSizes[size ?? inherited], "pr-8", className)} {...props}>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="absolute right-2"><IconCheck aria-hidden /></SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}
