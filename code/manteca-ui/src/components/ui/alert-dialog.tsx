"use client"

import * as React from "react"
import { AlertDialog as Primitive } from "radix-ui"
import { cn } from "@/lib/utils"
import { Button } from "./button"

export const AlertDialog = Primitive.Root
export const AlertDialogTrigger = Primitive.Trigger

/** Los botones del pie toman el tamaño de la ventana. */
const SizeContext = React.createContext<"sm" | "md">("md")

/** Confirmación de una acción importante. No se cierra al pulsar fuera. */
export function AlertDialogContent({ className, size = "md", ...props }: React.ComponentProps<typeof Primitive.Content> & {
  /** Ancho máximo de la ventana. */
  size?: "sm" | "md"
}) {
  return (
    <Primitive.Portal>
      <Primitive.Overlay className="fixed inset-0 z-50 bg-overlay duration-base ease-enter animate-in fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:ease-exit motion-reduce:animate-none!" />
      <SizeContext.Provider value={size}>
      <Primitive.Content
        className={cn("fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-4 overflow-y-auto rounded-xl border bg-popover p-6 shadow-xl outline-none duration-base ease-enter animate-in fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:ease-exit motion-reduce:animate-none! zoom-in-95 data-[state=closed]:zoom-out-95", size === "sm" ? "max-w-sm" : "max-w-md", className)}
        {...props}
      />
      </SizeContext.Provider>
    </Primitive.Portal>
  )
}
export function AlertDialogTitle({ className, ...props }: React.ComponentProps<typeof Primitive.Title>) {
  return <Primitive.Title className={cn("text-base font-bold", className)} {...props} />
}
/** Si no cabe, se desplaza solo el texto: el título y los botones siguen a la vista. */
export function AlertDialogDescription({ className, ref: forwardedRef, ...props }: React.ComponentProps<typeof Primitive.Description>) {
  const ref = React.useRef<HTMLParagraphElement>(null)
  React.useImperativeHandle(forwardedRef, () => ref.current!)
  const [scrolls, setScrolls] = React.useState(false)
  React.useEffect(() => {
    const el = ref.current!
    const observer = new ResizeObserver(() => setScrolls(el.scrollHeight > el.clientHeight))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return (
    <Primitive.Description
      ref={ref}
      tabIndex={scrolls ? 0 : undefined}
      className={cn("min-h-5 shrink overflow-y-auto rounded-sm text-sm text-foreground-subtle outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset", className)}
      {...props}
    />
  )
}
/** Acciones: apiladas y a todo el ancho en móvil (la principal arriba), en fila desde `sm`. */
export function AlertDialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:flex-wrap sm:justify-end", className)} {...props} />
}
export function AlertDialogCancel({ children = "Cancelar", ...props }: React.ComponentProps<typeof Primitive.Cancel>) {
  const size = React.useContext(SizeContext)
  return (
    <Primitive.Cancel asChild {...props}>
      <Button variant="secondary" size={size}>{children}</Button>
    </Primitive.Cancel>
  )
}
export function AlertDialogAction({ variant = "primary", children, ...props }: React.ComponentProps<typeof Primitive.Action> & {
  /** `destructive` para acciones que no se pueden deshacer. */
  variant?: "primary" | "destructive"
}) {
  const size = React.useContext(SizeContext)
  return (
    <Primitive.Action asChild {...props}>
      <Button variant={variant} size={size}>{children}</Button>
    </Primitive.Action>
  )
}
