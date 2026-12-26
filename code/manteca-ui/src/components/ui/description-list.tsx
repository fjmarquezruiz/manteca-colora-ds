"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

type Options = {
  /** `horizontal` pone el dato y el valor en la misma fila; por debajo de 384 px de ancho propio se apilan. */
  orientation?: "horizontal" | "vertical"
  /** `divided` separa las filas con una línea. */
  variant?: "default" | "divided"
  /** Texto y espacio entre filas. */
  size?: "sm" | "md"
}

const Context = React.createContext<Required<Options>>({ orientation: "horizontal", variant: "default", size: "md" })

/** Pares de dato y valor en fichas y resúmenes. Para comparar varios elementos, usa Table. */
export function DescriptionList({ className, orientation = "horizontal", variant = "default", size = "md", ...props }: React.ComponentProps<"dl"> & Options) {
  const options = React.useMemo(() => ({ orientation, variant, size }), [orientation, variant, size])
  return (
    <Context.Provider value={options}>
      <dl data-slot="description-list" className={cn("@container flex w-full flex-col", variant === "default" && (size === "sm" ? "gap-2" : "gap-4"), className)} {...props} />
    </Context.Provider>
  )
}

/** Un dato con su valor (`children`). Sin valor muestra «—» y se lee «Sin dato». */
export function DescriptionItem({
  className,
  term,
  action,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  /** Nombre del dato. */
  term: React.ReactNode
  /** Acción de la fila, p. ej. un Button `link`. Su nombre debe incluir el dato: «Cambiar correo». */
  action?: React.ReactNode
}) {
  const { orientation, variant, size } = React.useContext(Context)
  const horizontal = orientation === "horizontal"
  const empty = children === undefined || children === null || children === ""
  return (
    <div
      data-slot="description-item"
      className={cn(
        "grid items-start gap-x-4 gap-y-0.5",
        action && "grid-cols-[minmax(0,1fr)_auto]",
        horizontal && "@sm:flex",
        size === "sm" ? "text-sm" : "text-base",
        variant === "divided" && ["border-b last:border-b-0", size === "sm" ? "py-2" : "py-3"],
        className
      )}
      {...props}
    >
      <dt className={cn("min-w-0 wrap-break-word text-foreground-subtle", horizontal ? "@sm:w-1/3 @sm:shrink-0" : size === "sm" ? "text-xs" : "text-sm")}>{term}</dt>
      <dd className={cn("col-start-1 min-w-0 wrap-break-word", horizontal && "@sm:flex-1")}>
        {empty ? <><span aria-hidden>—</span><span className="sr-only">Sin dato</span></> : children}
      </dd>
      {action && <dd className="col-start-2 row-span-2 row-start-1 shrink-0">{action}</dd>}
    </div>
  )
}
