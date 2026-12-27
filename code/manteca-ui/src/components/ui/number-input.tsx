"use client"

import * as React from "react"
import { IconMinus, IconPlus } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { useFieldState } from "@/components/ui/field-context"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { cn } from "@/lib/utils"

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

/**
 * Convierte "1.234,5" en 1234.5 según el idioma. El separador de miles solo cuenta como tal
 * si agrupa de tres en tres: en español, "1.5" es 1,5 y "1.500" es mil quinientos.
 */
function parse(text: string, locale: string) {
  const parts = new Intl.NumberFormat(locale, { useGrouping: true }).formatToParts(10000.1)
  const group = (parts.find((p) => p.type === "group")?.value ?? "").trim()
  const decimal = parts.find((p) => p.type === "decimal")?.value ?? "."
  const clean = text.replace(/\s/g, "").replace("\u2212", "-")
  if (!/\d/.test(clean)) return NaN
  const [g, d] = [escape(group), escape(decimal)]
  if (group && new RegExp(`^[+-]?\\d{1,3}(${g}\\d{3})+(${d}\\d*)?$`).test(clean)) return Number(clean.split(group).join("").replace(decimal, "."))
  if (new RegExp(`^[+-]?\\d*(${d}\\d*)?$`).test(clean)) return Number(clean.replace(decimal, "."))
  if (group && new RegExp(`^[+-]?\\d*${g}\\d*$`).test(clean)) return Number(clean.replace(group, "."))
  return NaN
}

type Amount<Empty extends boolean> = Empty extends true ? number | null : number

/**
 * Cantidad con botones de restar y sumar (`spinbutton`).
 * Pasa `aria-label` o `id` con una etiqueta. Con `readOnly` el valor se lee, pero no cambia.
 * Con `name`, envía el número sin formato: `1234.5`, no «1.234,5».
 */
export function NumberInput<Empty extends boolean = false>({
  className,
  size = "md",
  value,
  allowEmpty,
  defaultValue,
  onValueChange,
  min = -Infinity,
  max = Infinity,
  step = 1,
  locale = "es-ES",
  disabled: ownDisabled,
  readOnly,
  onChange,
  onBlur,
  onKeyDown,
  decrementLabel = "Restar",
  incrementLabel = "Sumar",
  name,
  form,
  ...props
}: Omit<React.ComponentProps<"input">, "size" | "value" | "defaultValue" | "min" | "max" | "step" | "type"> & {
  /** Alto del campo. */
  size?: "sm" | "md" | "lg"
  /** Permite dejarlo vacío (`null`). Sin ella, al borrar vuelve el valor anterior. */
  allowEmpty?: Empty
  /** Cantidad, controlada; con `allowEmpty`, `null` es vacío. */
  value?: Amount<Empty>
  /** Cantidad inicial si no es controlado: 0, o vacío con `allowEmpty`. */
  defaultValue?: Amount<Empty>
  /** Al confirmar una cantidad nueva. */
  onValueChange?: (value: Amount<Empty>) => void
  /** Valor mínimo. */
  min?: number
  /** Valor máximo. */
  max?: number
  /** Cuánto suman o restan los botones y las flechas. */
  step?: number
  /** Idioma del formato numérico. */
  locale?: string
  /** Nombre accesible del botón de restar. */
  decrementLabel?: string
  /** Nombre accesible del botón de sumar. */
  incrementLabel?: string
}) {
  const field = useFieldState()
  const disabled = ownDisabled ?? field.disabled
  const [inner, setInner] = React.useState<number | null>(defaultValue ?? (allowEmpty ? null : 0))
  const [draft, setDraft] = React.useState<string | null>(null)
  const current = value !== undefined ? value : inner
  const format = (n: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 6 }).format(n)

  const commit = (n: number | null) => {
    const next = n === null ? null : Number(Math.min(max, Math.max(min, n)).toFixed(6))
    setDraft(null)
    setInner(next)
    if (next !== current) onValueChange?.(next as Amount<Empty>)
  }
  const typed = () => {
    if (draft === null) return current
    if (allowEmpty && draft.trim() === "") return null
    const n = parse(draft, locale)
    return Number.isNaN(n) ? current : n
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(e)
    if (readOnly || e.defaultPrevented) return
    const delta = { ArrowUp: step, ArrowDown: -step, PageUp: step * 10, PageDown: -step * 10 }[e.key]
    if (delta !== undefined) commit((typed() ?? 0) + delta)
    else if (e.key === "Home" && Number.isFinite(min)) commit(min)
    else if (e.key === "End" && Number.isFinite(max)) commit(max)
    else if (e.key === "Enter") return commit(typed())
    else return
    e.preventDefault()
  }

  const button = (label: string, Icon: typeof IconPlus, delta: number, atLimit: boolean) => (
    <Button
      variant="ghost"
      size={`icon-field-${size}`}
      tabIndex={-1}
      aria-label={label}
      disabled={disabled || readOnly || atLimit}
      onClick={() => commit((typed() ?? 0) + delta)}
    >
      <Icon aria-hidden />
    </Button>
  )

  return (
    <InputGroup size={size} className={cn("w-40 gap-1", className)}>
      {button(decrementLabel, IconMinus, -step, current !== null && current <= min)}
      {name && !disabled && <input type="hidden" name={name} form={form} value={current ?? ""} />}
      <InputGroupInput
        role="spinbutton"
        inputMode="decimal"
        aria-valuenow={current ?? undefined}
        aria-valuemin={Number.isFinite(min) ? min : undefined}
        aria-valuemax={Number.isFinite(max) ? max : undefined}
        value={draft ?? (current === null ? "" : format(current))}
        disabled={disabled}
        readOnly={readOnly}
        aria-readonly={readOnly || undefined}
        onChange={(e) => {
          onChange?.(e)
          setDraft(e.target.value)
        }}
        onBlur={(e) => {
          if (!readOnly) commit(typed())
          onBlur?.(e)
        }}
        onKeyDown={handleKeyDown}
        className="w-full text-center"
        {...props}
      />
      {button(incrementLabel, IconPlus, step, current !== null && current >= max)}
    </InputGroup>
  )
}
