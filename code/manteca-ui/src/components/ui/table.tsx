"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

const sizes = { sm: "[&_td]:h-8 [&_th]:h-8", md: "[&_td]:h-12 [&_th]:h-12" }

// Barra siempre visible si no cabe: en macOS la nativa se oculta y no se ve que hay más columnas.
const scrollbar = "supports-[selector(::-webkit-scrollbar)]:[scrollbar-color:auto] supports-[selector(::-webkit-scrollbar)]:[scrollbar-width:auto] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-layer-05 [&::-webkit-scrollbar-thumb:hover]:bg-input"

/**
 * Tabla de datos. El contenedor hace scroll horizontal; dale nombre con `label` para que
 * se pueda enfocar y anunciar cuando no quepa. `size` sm (32 px) o md (48 px).
 * `pinned` en TableHead y TableCell deja la columna fija a la derecha durante el scroll.
 */
export function Table({ className, size = "md", label, ...props }: React.ComponentProps<"table"> & { size?: keyof typeof sizes; label: string }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [scrolls, setScrolls] = React.useState(false)
  React.useEffect(() => {
    const el = ref.current!
    const observer = new ResizeObserver(() => {
      setScrolls(el.scrollWidth > el.clientWidth)
      // Para que la columna fija no tape lo que recibe el foco.
      el.style.scrollPaddingRight = `${el.querySelector<HTMLElement>("[data-pinned]")?.offsetWidth ?? 0}px`
    })
    observer.observe(el)
    observer.observe(el.firstElementChild!)
    return () => observer.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      data-slot="table-container"
      data-scrolls={scrolls}
      className={cn("group/table relative w-full min-w-0 overflow-x-auto overflow-y-hidden outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset", scrollbar)}
      {...(scrolls ? { tabIndex: 0, role: "region", "aria-label": label } : {})}
    >
      <table aria-label={label} className={cn("w-full caption-bottom border-collapse text-sm", sizes[size], className)} {...props} />
    </div>
  )
}
export function TableHeader(props: React.ComponentProps<"thead">) {
  return <thead {...props} />
}
export function TableBody(props: React.ComponentProps<"tbody">) {
  return <tbody className="[&_tr:hover]:bg-layer-02 [&_tr[data-state=selected]]:bg-accent" {...props} />
}
export function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return <tfoot className={cn("font-medium", className)} {...props} />
}
export function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return <tr className={cn("border-b bg-background", className)} {...props} />
}
// Hereda el fondo de la fila (hover y seleccionada); la línea solo aparece si hay scroll.
const pin = "sticky right-0 bg-inherit before:absolute before:inset-y-0 before:left-0 before:hidden before:w-px before:bg-border group-data-[scrolls=true]/table:before:block"

export function TableHead({ className, pinned, ...props }: React.ComponentProps<"th"> & { pinned?: boolean }) {
  return <th scope="col" data-pinned={pinned || undefined} className={cn("px-3 text-left align-middle font-medium whitespace-nowrap", pinned && pin, className)} {...props} />
}
export function TableCell({ className, pinned, ...props }: React.ComponentProps<"td"> & { pinned?: boolean }) {
  return <td data-pinned={pinned || undefined} className={cn("px-3 align-middle text-foreground-subtle", pinned && pin, className)} {...props} />
}
export function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return <caption className={cn("px-3 py-2 text-left text-foreground-subtle", className)} {...props} />
}
