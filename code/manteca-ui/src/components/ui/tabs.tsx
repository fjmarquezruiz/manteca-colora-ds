"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"

type Options = {
  /** `line` subraya la activa; `default` la rellena. */
  variant?: "default" | "line"
  /** Alto y texto de las pestañas. */
  size?: "sm" | "md"
}
const Ctx = React.createContext<Required<Options>>({ variant: "default", size: "md" })

/** Cambia entre vistas del mismo contexto. */
export function Tabs({ className, variant = "default", size = "md", ...props }: React.ComponentProps<typeof TabsPrimitive.Root> & Options) {
  return (
    <Ctx.Provider value={{ variant, size }}>
      <TabsPrimitive.Root data-slot="tabs" className={cn("flex flex-col gap-4", className)} {...props} />
    </Ctx.Provider>
  )
}
export function TabsList({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  const { variant } = React.useContext(Ctx)
  return <TabsPrimitive.List className={cn("flex gap-1 overflow-x-auto", variant === "default" ? "w-fit max-w-full rounded-lg bg-muted p-1" : "-mx-1 -mt-1 -mb-[3px] bg-[linear-gradient(var(--color-border),var(--color-border))] bg-[length:calc(100%-8px)_1px] bg-[position:4px_calc(100%-3px)] bg-no-repeat p-1", className)} {...props} />
}

/** Reserva el ancho del texto en medium para que las demás pestañas no se muevan al activar una. */
function reserveBold(children: React.ReactNode) {
  const parts: React.ReactNode[] = []
  for (const child of React.Children.toArray(children)) {
    const previous = parts.at(-1)
    if (typeof child !== "string" && typeof child !== "number") parts.push(child)
    else if (typeof previous === "string") parts[parts.length - 1] = previous + child
    else parts.push(String(child))
  }
  return parts.map((part, i) =>
    typeof part === "string" ? (
      <span key={`text-${i}`} data-label={part} className="inline-flex flex-col items-center after:invisible after:h-0 after:overflow-hidden after:font-medium after:content-[attr(data-label)]">
        {part}
      </span>
    ) : (
      part
    )
  )
}

export function TabsTrigger({ className, children, asChild, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  const { variant, size } = React.useContext(Ctx)
  return (
    <TabsPrimitive.Trigger
      className={cn(
        "inline-flex items-center justify-center px-3 whitespace-nowrap text-foreground-subtle outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:relative focus-visible:z-10 disabled:pointer-events-none disabled:text-ghost-foreground-disabled data-[state=active]:font-medium data-[state=active]:text-foreground",
        size === "sm" ? "h-8 text-sm" : "h-10 text-base",
        variant === "default" ? "rounded-md data-[state=active]:bg-background data-[state=active]:shadow-xs" : "border-b-2 border-transparent hover:border-border data-[state=active]:border-foreground",
        className
      )}
      asChild={asChild}
      {...props}
    >
      {asChild ? children : reserveBold(children)}
    </TabsPrimitive.Trigger>
  )
}
export function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return <TabsPrimitive.Content className={cn("rounded-sm text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", className)} {...props} />
}
