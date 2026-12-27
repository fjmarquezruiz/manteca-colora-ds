"use client"

import * as React from "react"
import { Collapsible as CollapsiblePrimitive } from "radix-ui"
import { IconChevronDown, IconChevronUp } from "@tabler/icons-react"
import { cn } from "@/lib/utils"

type Size = "sm" | "md" | "lg"
const SizeContext = React.createContext<Size>("md")
const triggerSizes = { sm: "h-8 px-2 text-sm", md: "h-10 px-3", lg: "h-12 px-4 text-base" }
const iconSizes = { sm: "size-4", md: "size-4", lg: "size-5" }
const contentSizes = { sm: "px-2 py-1.5 text-sm", md: "px-3 py-2 text-sm", lg: "px-4 py-3 text-base" }

/** `size` se define en la raíz: `sm` (32 px), `md` (40 px) o `lg` (48 px). */
export function Collapsible({ size = "md", ...props }: React.ComponentProps<typeof CollapsiblePrimitive.Root> & {
  /** Alto y texto del disparador y del contenido. */
  size?: Size
}) {
  return (
    <SizeContext.Provider value={size}>
      <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />
    </SizeContext.Provider>
  )
}

export function CollapsibleTrigger({ className, children, asChild, ...props }: React.ComponentProps<typeof CollapsiblePrimitive.Trigger>) {
  const size = React.useContext(SizeContext)
  if (asChild) return <CollapsiblePrimitive.Trigger asChild className={className} {...props}>{children}</CollapsiblePrimitive.Trigger>
  return (
    <CollapsiblePrimitive.Trigger
      className={cn(
        "group flex w-full items-center justify-between gap-2 rounded-lg text-left font-medium text-ghost-foreground outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:relative focus-visible:z-10 disabled:pointer-events-none disabled:text-ghost-foreground-disabled",
        triggerSizes[size],
        className
      )}
      {...props}
    >
      {children}
      <IconChevronDown aria-hidden className={cn(iconSizes[size], "shrink-0 group-data-[state=open]:hidden")} />
      <IconChevronUp aria-hidden className={cn(iconSizes[size], "hidden shrink-0 group-data-[state=open]:block")} />
    </CollapsiblePrimitive.Trigger>
  )
}
export function CollapsibleContent({ className, children, ...props }: React.ComponentProps<typeof CollapsiblePrimitive.Content>) {
  const size = React.useContext(SizeContext)
  return (
    <CollapsiblePrimitive.Content className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down motion-reduce:animate-none!" {...props}>
      <div className={cn("mt-2 rounded-lg border text-foreground-subtle", contentSizes[size], className)}>{children}</div>
    </CollapsiblePrimitive.Content>
  )
}
