import * as React from "react"
import { ScrollArea as Primitive } from "radix-ui"
import { cn } from "@/lib/utils"

/**
 * Zona con barra de desplazamiento propia. La zona recibe foco para moverse con el teclado,
 * por eso `aria-label` es obligatorio.
 */
export function ScrollArea({ className, children, orientation = "vertical", variant = "default", visibility = "always", viewportRef, viewportProps, "aria-label": label, ...props }: Omit<React.ComponentProps<typeof Primitive.Root>, "type"> & {
  /** Ejes que se desplazan. */
  orientation?: "vertical" | "horizontal" | "both"
  /** `soft`: barra más fina y clara. */
  variant?: "default" | "soft"
  /** `scroll`: la barra solo aparece mientras se desplaza. */
  visibility?: "always" | "scroll"
  "aria-label": string
  /** La zona que se desplaza, para leer o mover su posición. */
  viewportRef?: React.Ref<HTMLDivElement>
  /** Atributos de la zona que se desplaza. */
  viewportProps?: React.ComponentProps<typeof Primitive.Viewport>
}) {
  return (
    <Primitive.Root data-slot="scroll-area" type={visibility === "scroll" ? "scroll" : "auto"} className={cn("relative overflow-hidden", className)} {...props}>
      <Primitive.Viewport ref={viewportRef} tabIndex={0} role="region" aria-label={label} {...viewportProps} className={cn("size-full rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring", viewportProps?.className)}>
        {children}
      </Primitive.Viewport>
      {orientation !== "horizontal" && <ScrollBar orientation="vertical" variant={variant} />}
      {orientation !== "vertical" && <ScrollBar orientation="horizontal" variant={variant} />}
      <Primitive.Corner />
    </Primitive.Root>
  )
}

const bars = {
  default: { vertical: "w-2.5", horizontal: "h-2.5", thumb: "bg-field-border-hover" },
  soft: { vertical: "w-2", horizontal: "h-2", thumb: "bg-layer-05 hover:bg-input" },
}

function ScrollBar({ orientation, variant }: { orientation: "vertical" | "horizontal"; variant: keyof typeof bars }) {
  return (
    <Primitive.Scrollbar orientation={orientation} className={cn("flex touch-none p-0.5 select-none duration-base data-[state=visible]:animate-in data-[state=visible]:fade-in-0 data-[state=hidden]:animate-out data-[state=hidden]:fade-out-0 motion-reduce:animate-none", bars[variant][orientation], orientation === "horizontal" && "flex-col")}>
      <Primitive.Thumb className={cn("relative flex-1 rounded-full", bars[variant].thumb)} />
    </Primitive.Scrollbar>
  )
}
