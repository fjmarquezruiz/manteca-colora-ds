"use client"

import * as React from "react"
import { Input } from "./input"
import { cn } from "@/lib/utils"

/**
 * Celda editable de Data Table. Clic o Enter edita; Enter o salir del campo guarda y Esc cancela.
 * El campo va encima del valor para que la columna no cambie de ancho.
 */
export function EditableCell({ value, name, rowName, align, onSave, children }: {
  /** Valor actual de la celda. */
  value: string
  /** Nombre de la columna, para el nombre accesible. */
  name: string
  /** Nombre de la fila, para el nombre accesible. */
  rowName: string
  /** `right` para números. */
  align?: "right"
  /** Al guardar un valor distinto. */
  onSave: (value: string) => void
  /** Lo que se ve sin editar. */
  children: React.ReactNode
}) {
  const [draft, setDraft] = React.useState<string | null>(null)
  const trigger = React.useRef<HTMLButtonElement>(null)
  const done = React.useRef(true)
  const refocus = React.useRef(false)
  const editing = draft !== null

  React.useEffect(() => {
    if (!editing && refocus.current) trigger.current?.focus()
    refocus.current = false
  }, [editing])

  // `done` evita guardar dos veces: al cerrar con teclado, el campo también pierde el foco.
  const close = (save: boolean, focus: boolean) => {
    if (done.current) return
    done.current = true
    refocus.current = focus
    if (save && draft !== null && draft !== value) onSave(draft)
    setDraft(null)
  }

  return (
    <span data-slot="editable-cell" className={cn("relative flex min-w-24", align === "right" && "justify-end")}>
      <button
        ref={trigger}
        type="button"
        tabIndex={editing ? -1 : undefined}
        onClick={() => { done.current = false; setDraft(value) }}
        className={cn("-mx-2 min-h-8 rounded-md border border-transparent px-2 outline-none hover:border-input focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:relative focus-visible:z-10", align === "right" ? "text-right" : "text-left", editing && "invisible")}
      >
        {children}
        {/* El nombre empieza por lo que se ve y añade para qué sirve. */}
        <span className="sr-only">, editar {name} de {rowName}</span>
      </button>
      {editing && (
        <Input
          size="sm"
          autoFocus
          aria-label={`${name} de ${rowName}`}
          value={draft}
          onFocus={(e) => e.target.select()}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={() => close(true, false)}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing || (e.key !== "Enter" && e.key !== "Escape")) return
            e.preventDefault()
            e.stopPropagation()
            close(e.key === "Enter", true)
          }}
          className={cn("absolute -left-2 top-1/2 w-[calc(100%+1rem)] -translate-y-1/2 px-2", align === "right" && "text-right")}
        />
      )}
    </span>
  )
}
