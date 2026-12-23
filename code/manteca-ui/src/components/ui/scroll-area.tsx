import * as React from "react"
import { ScrollArea as Primitive } from "radix-ui"
import { cn } from "@/lib/utils"

/**
 * Zona con barra de desplazamiento propia. La zona recibe foco para moverse con el teclado,
 * por eso `aria-label` es obligatorio.
 */
export function ScrollArea({ className, children, orientation = "vertical", "aria-label": label, ...props }: React.ComponentProps<typeof Primitive.Root> & { orientation?: "vertical" | "horizontal" | "both"; "aria-label": string }) {
  return (
    <Primitive.Root data-slot="scroll-area" type="auto" className={cn("relative overflow-hidden", className)} {...props}>
      <Primitive.Viewport tabIndex={0} role="region" aria-label={label} className="size-full rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset">
        {children}
      </Primitive.Viewport>
      {orientation !== "horizontal" && <ScrollBar orientation="vertical" />}
      {orientation !== "vertical" && <ScrollBar orientation="horizontal" />}
      <Primitive.Corner />
    </Primitive.Root>
  )
}

function ScrollBar({ orientation }: { orientation: "vertical" | "horizontal" }) {
  return (
    <Primitive.Scrollbar orientation={orientation} className={cn("flex touch-none p-0.5 select-none", orientation === "vertical" ? "w-2.5" : "h-2.5 flex-col")}>
      <Primitive.Thumb className="relative flex-1 rounded-full bg-field-border-hover" />
    </Primitive.Scrollbar>
  )
}
