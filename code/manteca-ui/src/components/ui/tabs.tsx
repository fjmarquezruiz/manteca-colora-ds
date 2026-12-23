import * as React from "react"
import { Tabs as TabsPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"

type Options = { variant?: "default" | "line"; size?: "sm" | "md" }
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
  return <TabsPrimitive.List className={cn("flex gap-1 overflow-x-auto", variant === "default" ? "w-fit max-w-full rounded-lg bg-muted p-1" : "border-b", className)} {...props} />
}
export function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  const { variant, size } = React.useContext(Ctx)
  return (
    <TabsPrimitive.Trigger
      className={cn(
        "inline-flex items-center justify-center px-3 whitespace-nowrap text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset disabled:pointer-events-none disabled:text-ghost-foreground-disabled data-[state=active]:font-bold data-[state=active]:text-foreground",
        size === "sm" ? "h-8 text-sm" : "h-10 text-base",
        variant === "default" ? "rounded-md data-[state=active]:bg-background data-[state=active]:shadow-xs" : "border-b-2 border-transparent hover:border-border data-[state=active]:border-foreground",
        className
      )}
      {...props}
    />
  )
}
export function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return <TabsPrimitive.Content className={cn("rounded-sm text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring", className)} {...props} />
}
