"use client"

import * as React from "react"
import { Toolbar as Bar } from "radix-ui"
import { Button } from "@/components/ui/button"
import { toggleInside, toggleVariants } from "@/components/ui/toggle-variants"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

const Size = React.createContext<"sm" | "md" | "lg">("sm")

/** Oculta el separador que, al saltar de línea, no queda entre dos acciones de la misma fila. */
function hideLooseSeparators(bar: HTMLElement) {
  const vertical = bar.dataset.orientation === "vertical"
  bar.querySelectorAll<HTMLElement>(":scope > [data-slot=toolbar-separator]").forEach((separator) => {
    const before = separator.previousElementSibling as HTMLElement | null
    const after = separator.nextElementSibling as HTMLElement | null
    const loose = !vertical && (!before || !after || after.offsetTop >= before.offsetTop + before.offsetHeight)
    // `visibility` conserva el hueco: ocultarlo no puede mover las acciones de línea.
    separator.style.visibility = loose ? "hidden" : ""
  })
}

/**
 * Acciones agrupadas sobre un mismo contenido. Una sola parada de Tab; dentro, flechas, Inicio y Fin.
 * Pasa `aria-label` para nombrarla. Si no cabe, salta de línea.
 */
export function Toolbar({ className, size = "sm", ref, ...props }: React.ComponentProps<typeof Bar.Root> & { size?: "sm" | "md" | "lg" }) {
  const [bar, setBar] = React.useState<HTMLDivElement | null>(null)
  React.useImperativeHandle(ref, () => bar!, [bar])
  React.useLayoutEffect(() => {
    if (bar) hideLooseSeparators(bar)
  })
  React.useEffect(() => {
    if (!bar) return
    const observer = new ResizeObserver(() => hideLooseSeparators(bar))
    observer.observe(bar)
    return () => observer.disconnect()
  }, [bar])
  return (
    <Size.Provider value={size}>
      <TooltipProvider>
        <Bar.Root
          ref={setBar}
          data-slot="toolbar"
          className={cn("[&_[data-slot=button]:focus-visible]:ring-inset [&_[data-slot=button]:focus-visible]:ring-offset-0 [&_[data-slot=button][data-variant=primary]:focus-visible]:outline-2 [&_[data-slot=button][data-variant=primary]:focus-visible]:outline-solid [&_[data-slot=button][data-variant=primary]:focus-visible]:-outline-offset-4 [&_[data-slot=button][data-variant=primary]:focus-visible]:outline-background flex w-fit max-w-full flex-wrap items-center gap-1 rounded-lg border bg-background p-1 data-[orientation=vertical]:flex-col data-[orientation=vertical]:flex-nowrap data-[orientation=vertical]:items-stretch", className)}
          {...props}
        />
      </TooltipProvider>
    </Size.Provider>
  )
}

/** El tooltip va en un `span` para no pisar el `data-state` del botón ni repetir su nombre al lector. */
function Hint({ label, children }: { label?: string; children: React.ReactNode }) {
  if (!label) return children
  return (
    <Tooltip>
      <TooltipTrigger asChild><span className="flex justify-center">{children}</span></TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

/** Acción con texto. Sirve de disparador de Dropdown Menu o Popover con `asChild`. */
export function ToolbarButton({ className, variant = "ghost", ...props }: Omit<React.ComponentProps<typeof Button>, "size" | "asChild">) {
  const size = React.useContext(Size)
  return <Bar.Button asChild><Button variant={variant} size={size} className={cn("rounded-md", className)} {...props} /></Bar.Button>
}

/** Acción solo con icono. `aria-label` la nombra y se muestra como tooltip. */
export function ToolbarIconButton({ className, variant = "ghost", ...props }: Omit<React.ComponentProps<typeof Button>, "size" | "asChild"> & { "aria-label": string }) {
  const size = React.useContext(Size)
  return (
    <Hint label={props["aria-label"]}>
      <Bar.Button asChild><Button variant={variant} size={`icon-${size}`} className={cn("rounded-md", className)} {...props} /></Bar.Button>
    </Hint>
  )
}

/** Opciones que se quedan activadas, de selección `single` o `multiple`. Pasa `aria-label`. */
export function ToolbarToggleGroup({ className, ...props }: React.ComponentProps<typeof Bar.ToggleGroup>) {
  return <Bar.ToggleGroup data-slot="toolbar-toggle-group" className={cn("flex gap-1 data-[orientation=vertical]:flex-col", className)} {...props} />
}
/** Solo con icono, `aria-label` la nombra y se muestra como tooltip. */
export function ToolbarToggleItem({ className, ...props }: React.ComponentProps<typeof Bar.ToggleItem>) {
  const size = React.useContext(Size)
  return (
    <Hint label={props["aria-label"]}>
      <Bar.ToggleItem className={cn(toggleVariants({ size }), toggleInside, "rounded-md", className)} {...props} />
    </Hint>
  )
}

export function ToolbarSeparator({ className, ...props }: React.ComponentProps<typeof Bar.Separator>) {
  return <Bar.Separator data-slot="toolbar-separator" className={cn("shrink-0 self-stretch bg-border data-[orientation=horizontal]:h-px data-[orientation=vertical]:w-px", className)} {...props} />
}
