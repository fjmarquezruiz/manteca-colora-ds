"use client"

import * as React from "react"
import { Accordion as AccordionPrimitive } from "radix-ui"
import { IconChevronDown } from "@tabler/icons-react"
import { cn } from "@/lib/utils"

type Options = {
  /** Aspecto: `default` separa con líneas; `outline` mete cada elemento en una caja. */
  variant?: "default" | "outline"
  /** Alto y texto de todos los elementos. */
  size?: "sm" | "md" | "lg"
}
const AccordionContext = React.createContext<Required<Options>>({ variant: "default", size: "md" })

/** Acordeón de Manteca Colora. `variant` y `size` se definen una vez en la raíz. */
export function Accordion({
  variant = "default",
  size = "md",
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root> & Options) {
  return (
    <AccordionContext.Provider value={{ variant, size }}>
      <AccordionPrimitive.Root
        className={cn("w-full", variant === "outline" && "space-y-2", className)}
        {...(props as React.ComponentProps<typeof AccordionPrimitive.Root>)}
      />
    </AccordionContext.Provider>
  )
}

export function AccordionItem({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  const { variant } = React.useContext(AccordionContext)
  return (
    <AccordionPrimitive.Item
      className={cn(
        "has-[button:focus-visible]:rounded-lg has-[button:focus-visible]:outline-2 has-[button:focus-visible]:outline-solid has-[button:focus-visible]:outline-offset-2 has-[button:focus-visible]:outline-ring",
        variant === "default"
          ? "border-b border-border"
          : "overflow-hidden rounded-lg border border-border",
        className
      )}
      {...props}
    />
  )
}

const trigger = { sm: "px-3 py-2.5 text-sm", md: "p-4 text-sm", lg: "px-4 py-5 text-base" }
const content = { sm: "px-3 pt-1 pb-2.5", md: "px-4 pt-1 pb-4", lg: "px-4 pt-1 pb-5" }

export function AccordionTrigger({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  const { variant, size } = React.useContext(AccordionContext)
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        className={cn(
          "flex flex-1 items-center justify-between gap-4 text-left text-ghost-foreground outline-none transition-colors disabled:pointer-events-none disabled:text-ghost-foreground-disabled [&[data-state=open]>svg]:rotate-180",
          variant === "default" ? "rounded-lg hover:bg-accent active:bg-accent-pressed" : "hover:bg-outline-hover active:bg-outline-pressed",
          trigger[size],
          className
        )}
        {...props}
      >
        {children}
        <IconChevronDown aria-hidden className="size-4 shrink-0 transition-transform" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

export function AccordionContent({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  const { size } = React.useContext(AccordionContext)
  return (
    <AccordionPrimitive.Content className={cn("overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down motion-reduce:animate-none!", size === "lg" ? "text-base" : "text-sm")} {...props}>
      <div className={cn("text-foreground-subtle", content[size], className)}>{children}</div>
    </AccordionPrimitive.Content>
  )
}
