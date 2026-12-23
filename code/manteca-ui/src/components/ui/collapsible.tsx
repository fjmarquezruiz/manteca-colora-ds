import * as React from "react"
import { Collapsible as CollapsiblePrimitive } from "radix-ui"
import { IconChevronDown, IconChevronUp } from "@tabler/icons-react"
import { cn } from "@/lib/utils"

export const Collapsible = CollapsiblePrimitive.Root

export function CollapsibleTrigger({ className, children, asChild, ...props }: React.ComponentProps<typeof CollapsiblePrimitive.Trigger>) {
  if (asChild) return <CollapsiblePrimitive.Trigger asChild className={className} {...props}>{children}</CollapsiblePrimitive.Trigger>
  return (
    <CollapsiblePrimitive.Trigger
      className={cn(
        "group flex h-10 w-full items-center justify-between gap-2 rounded-lg px-3 text-left font-medium text-ghost-foreground outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset disabled:pointer-events-none disabled:text-ghost-foreground-disabled",
        className
      )}
      {...props}
    >
      {children}
      <IconChevronDown aria-hidden className="size-4 shrink-0 group-data-[state=open]:hidden" />
      <IconChevronUp aria-hidden className="hidden size-4 shrink-0 group-data-[state=open]:block" />
    </CollapsiblePrimitive.Trigger>
  )
}
export function CollapsibleContent({ className, children, ...props }: React.ComponentProps<typeof CollapsiblePrimitive.Content>) {
  return (
    <CollapsiblePrimitive.Content className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down motion-reduce:animate-none!" {...props}>
      <div className={cn("mt-2 rounded-lg border px-3 py-2 text-sm text-foreground-subtle", className)}>{children}</div>
    </CollapsiblePrimitive.Content>
  )
}
