"use client"

import * as React from "react"
import type { FieldOptions } from "./field-variants"

type Status = NonNullable<FieldOptions["status"]>
type Slot = "label" | "control" | "description" | "message" | "counter"
type Part = { key: string; id: string; status?: Status; group?: boolean }
type Parts = Record<Slot, Part[]>

export const noParts: Parts = { label: [], control: [], description: [], message: [], counter: [] }

/** Lo que Field comparte con sus piezas. Es `null` fuera de un Field. */
export const FieldContext = React.createContext<{
  id: string
  parts: Parts
  status?: Status
  disabled?: boolean
  setParts: React.Dispatch<React.SetStateAction<Parts>>
} | null>(null)

/** Anota una pieza en su Field mientras está montada y devuelve si es la primera de su tipo. */
export function useFieldPart(slot: Slot, id: string | undefined, extra: Pick<Part, "status" | "group"> = {}) {
  const field = React.useContext(FieldContext)
  const key = React.useId()
  const setParts = field?.setParts
  const { status, group } = extra
  React.useLayoutEffect(() => {
    if (!setParts || !id) return
    setParts((p) => ({ ...p, [slot]: [...p[slot], { key, id, status, group }] }))
    return () => setParts((p) => ({ ...p, [slot]: p[slot].filter((x) => x.key !== key) }))
  }, [setParts, slot, key, id, status, group])
  return { field, first: !field?.parts[slot].length || field.parts[slot][0].key === key }
}

/** Estado que el Field transmite: `disabled` y el resultado de la validación. */
export function useFieldState() {
  const field = React.useContext(FieldContext)
  return { disabled: field?.disabled, status: field?.status }
}

type ControlProps = {
  id?: string
  disabled?: boolean
  status?: Status
  "aria-describedby"?: string
  "aria-labelledby"?: string
  "aria-label"?: string
}

/**
 * Completa las props de un control con las de su Field: `id`, `aria-describedby`, `status` y `disabled`.
 * Lo que reciba el control tiene prioridad. Si hay varios controles, solo se enlaza el primero.
 * Con `group` el nombre llega por `aria-labelledby`, porque un `<label>` no puede apuntar a un grupo.
 */
export function useFieldControl<T extends object>(input: T, { group = false } = {}): T & ControlProps {
  const props = input as T & ControlProps
  const auto = React.useId()
  const inField = React.useContext(FieldContext) !== null
  const id = props.id ?? (inField ? auto : undefined)
  const { field, first } = useFieldPart("control", id, { group })
  if (!field || !first) return props
  const { description, message, counter, label } = field.parts
  const described = [props["aria-describedby"]?.split(" ") ?? [], [...description, ...message, ...counter].map((p) => p.id)].flat()
  const next: T & ControlProps = { ...props, id }
  if (described.length) next["aria-describedby"] = [...new Set(described)].join(" ")
  if (props.disabled === undefined && field.disabled) next.disabled = true
  if (props.status === undefined && field.status) next.status = field.status
  if (group && !props["aria-label"] && !props["aria-labelledby"] && label[0]) next["aria-labelledby"] = label[0].id
  return next
}
