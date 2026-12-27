"use client"

import * as React from "react"
import { Toast as ToastPrimitive } from "radix-ui"
import { IconAlertTriangle, IconCircleCheck, IconCircleX, IconInfoCircle, IconX } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Button } from "./button"

export function ToastProvider(props: React.ComponentProps<typeof ToastPrimitive.Provider>) {
  return <ToastPrimitive.Provider label="Aviso" {...props} />
}

/** Zona donde se apilan los avisos. */
export function ToastViewport({ className, ...props }: React.ComponentProps<typeof ToastPrimitive.Viewport>) {
  return <ToastPrimitive.Viewport label="Avisos ({hotkey})" className={cn("fixed right-0 bottom-0 z-50 flex w-full max-w-[26rem] flex-col gap-2 p-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring", className)} {...props} />
}

const icons = {
  default: [IconInfoCircle, "text-foreground"],
  info: [IconInfoCircle, "text-info-foreground"],
  success: [IconCircleCheck, "text-success-foreground"],
  warning: [IconAlertTriangle, "text-warning-foreground"],
  danger: [IconCircleX, "text-destructive-foreground"],
} as const

type ToastProps = Omit<React.ComponentProps<typeof ToastPrimitive.Root>, "title"> & {
  /** Tono del aviso; cambia color e icono. */
  variant?: keyof typeof icons
  /** Frase principal del aviso. */
  title: React.ReactNode
  /** Detalle bajo el título. */
  description?: React.ReactNode
  /** Botón del aviso: `label`, `altText` y `onClick`. */
  action?: { label: string; altText: string; onClick: () => void }
}

/** Aviso temporal. Con `action` o `variant="danger"` no desaparece solo. */
export function Toast({ className, variant = "default", title, description, action, duration, ...props }: ToastProps) {
  const [Icon, tone] = icons[variant]
  return (
    <ToastPrimitive.Root
      duration={duration ?? (action || variant === "danger" ? Infinity : 5000)}
      className={cn("flex items-start gap-3 rounded-lg border bg-popover p-4 text-popover-foreground shadow-lg duration-slow ease-enter animate-in slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-base data-[state=closed]:ease-exit motion-reduce:animate-none!", className)}
      {...props}
    >
      <Icon aria-hidden className={cn("size-5 shrink-0", tone)} />
      <div className="flex flex-1 flex-col gap-0.5">
        <ToastPrimitive.Title className="text-sm font-medium">{title}</ToastPrimitive.Title>
        {description && <ToastPrimitive.Description className="text-sm text-foreground-subtle">{description}</ToastPrimitive.Description>}
        {action && (
          <ToastPrimitive.Action asChild altText={action.altText}>
            <Button variant="secondary" size="sm" className="mt-2.5 self-start" onClick={action.onClick}>{action.label}</Button>
          </ToastPrimitive.Action>
        )}
      </div>
      <ToastPrimitive.Close asChild>
        <Button variant="ghost" size="icon-sm" aria-label="Cerrar" className="-my-1.5"><IconX aria-hidden /></Button>
      </ToastPrimitive.Close>
    </ToastPrimitive.Root>
  )
}

type ToastOptions = Pick<ToastProps, "variant" | "description" | "action" | "duration"> & {
  /** Repite un `id` para actualizar un aviso en vez de añadir otro. */
  id?: string
}
type Entry = ToastOptions & { id: string; title: React.ReactNode; open: boolean }

/** Avisos visibles a la vez; el resto espera su turno. */
const LIMIT = 3
/** Margen para que termine la animación de salida antes de quitar el aviso. */
const EXIT = 300

let entries: Entry[] = []
let count = 0
const listeners = new Set<() => void>()
const update = (next: Entry[]) => {
  entries = next
  listeners.forEach((l) => l())
}
const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => void listeners.delete(l)
}
const snapshot = () => entries

function show(title: React.ReactNode, { id = `toast-${++count}`, ...options }: ToastOptions = {}) {
  const entry: Entry = { ...options, id, title, open: true }
  update(entries.some((e) => e.id === id && e.open) ? entries.map((e) => (e.id === id ? entry : e)) : [...entries.filter((e) => e.id !== id), entry])
  return id
}

/** Cierra un aviso o, sin `id`, todos. */
function dismiss(id?: string) {
  const closes = (e: Entry) => id === undefined || e.id === id
  update(entries.map((e) => (closes(e) ? { ...e, open: false } : e)))
  setTimeout(() => update(entries.filter((e) => e.open || !closes(e))), EXIT)
}

type Shortcut = (title: React.ReactNode, options?: Omit<ToastOptions, "variant">) => string

/**
 * Muestra un aviso desde cualquier parte y devuelve su `id`. Necesita un `<Toaster />` en la aplicación.
 * `toast.success("Cambios guardados", { description: "…" })`
 */
export const toast = Object.assign(show, {
  info: ((title, options) => show(title, { ...options, variant: "info" })) as Shortcut,
  success: ((title, options) => show(title, { ...options, variant: "success" })) as Shortcut,
  warning: ((title, options) => show(title, { ...options, variant: "warning" })) as Shortcut,
  danger: ((title, options) => show(title, { ...options, variant: "danger" })) as Shortcut,
  dismiss,
})

/** Pinta los avisos de `toast()`. Ponlo una sola vez, en la raíz de la aplicación. */
export function Toaster(props: React.ComponentProps<typeof ToastViewport>) {
  const list = React.useSyncExternalStore(subscribe, snapshot, snapshot)
  return (
    <ToastProvider>
      {list.slice(0, LIMIT).map(({ id, ...entry }) => (
        <Toast key={id} {...entry} onOpenChange={(open) => !open && dismiss(id)} />
      ))}
      <ToastViewport {...props} />
    </ToastProvider>
  )
}
