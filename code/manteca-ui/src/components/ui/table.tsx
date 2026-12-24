import * as React from "react"
import { cn } from "@/lib/utils"

const sizes = { sm: "[&_td]:h-8 [&_th]:h-8", md: "[&_td]:h-12 [&_th]:h-12" }

/**
 * Tabla de datos. El contenedor hace scroll horizontal; dale nombre con `label` para que
 * se pueda enfocar y anunciar cuando no quepa. `size` sm (32 px) o md (48 px).
 */
export function Table({ className, size = "md", label, ...props }: React.ComponentProps<"table"> & { size?: keyof typeof sizes; label: string }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [scrolls, setScrolls] = React.useState(false)
  React.useEffect(() => {
    const el = ref.current!
    const observer = new ResizeObserver(() => setScrolls(el.scrollWidth > el.clientWidth))
    observer.observe(el)
    observer.observe(el.firstElementChild!)
    return () => observer.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      data-slot="table-container"
      className="relative w-full overflow-x-auto outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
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
  return <tr className={cn("border-b", className)} {...props} />
}
export function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return <th scope="col" className={cn("px-3 text-left align-middle font-medium whitespace-nowrap", className)} {...props} />
}
export function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return <td className={cn("px-3 align-middle text-foreground-subtle", className)} {...props} />
}
export function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return <caption className={cn("px-3 py-2 text-left text-foreground-subtle", className)} {...props} />
}
