import * as React from "react"
import { IconMinus, IconPlus } from "@tabler/icons-react"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { cn } from "@/lib/utils"

const stepper = { sm: "size-8", md: "size-10", lg: "size-12" }

/** Convierte "1.234,5" en 1234.5 según el idioma. */
function parse(text: string, locale: string) {
  const parts = new Intl.NumberFormat(locale).formatToParts(1000.1)
  const group = locale.startsWith("es") ? "." : (parts.find((p) => p.type === "group")?.value ?? ",")
  const decimal = parts.find((p) => p.type === "decimal")?.value ?? "."
  return Number(text.replace(/\s/g, "").split(group).join("").replace(decimal, "."))
}

/**
 * Cantidad con botones de restar y sumar (`spinbutton`).
 * Pasa `aria-label` o `id` con una etiqueta.
 */
export function NumberInput({
  className,
  size = "md",
  value,
  defaultValue = 0,
  onValueChange,
  min = -Infinity,
  max = Infinity,
  step = 1,
  locale = "es-ES",
  disabled,
  decrementLabel = "Restar",
  incrementLabel = "Sumar",
  ...props
}: Omit<React.ComponentProps<"input">, "size" | "value" | "defaultValue" | "min" | "max" | "step" | "type"> & {
  size?: keyof typeof stepper
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  min?: number
  max?: number
  step?: number
  locale?: string
  decrementLabel?: string
  incrementLabel?: string
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const [draft, setDraft] = React.useState<string | null>(null)
  const current = value ?? inner
  const format = (n: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 6 }).format(n)

  const commit = (n: number) => {
    const next = Number(Math.min(max, Math.max(min, n)).toFixed(6))
    setDraft(null)
    setInner(next)
    if (next !== current) onValueChange?.(next)
  }
  const typed = () => {
    if (draft === null) return current
    const n = draft.trim() === "" ? NaN : parse(draft, locale)
    return Number.isNaN(n) ? current : n
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    const delta = { ArrowUp: step, ArrowDown: -step, PageUp: step * 10, PageDown: -step * 10 }[e.key]
    if (delta !== undefined) commit(typed() + delta)
    else if (e.key === "Home" && Number.isFinite(min)) commit(min)
    else if (e.key === "End" && Number.isFinite(max)) commit(max)
    else if (e.key === "Enter") return commit(typed())
    else return
    e.preventDefault()
  }

  const button = (label: string, Icon: typeof IconPlus, delta: number, atLimit: boolean) => (
    <button
      type="button"
      tabIndex={-1}
      aria-label={label}
      disabled={disabled || atLimit}
      onClick={() => commit(typed() + delta)}
      className={cn(
        "flex shrink-0 items-center justify-center rounded-lg text-field-foreground outline-none hover:bg-accent active:bg-accent-pressed disabled:pointer-events-none disabled:text-field-foreground-disabled",
        stepper[size]
      )}
    >
      <Icon aria-hidden className="size-4" />
    </button>
  )

  return (
    <InputGroup size={size} className={cn("w-40 gap-1 px-0", className)}>
      {button(decrementLabel, IconMinus, -step, current <= min)}
      <InputGroupInput
        role="spinbutton"
        inputMode="decimal"
        aria-valuenow={current}
        aria-valuemin={Number.isFinite(min) ? min : undefined}
        aria-valuemax={Number.isFinite(max) ? max : undefined}
        value={draft ?? format(current)}
        disabled={disabled}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={() => commit(typed())}
        onKeyDown={onKeyDown}
        className="w-full text-center"
        {...props}
      />
      {button(incrementLabel, IconPlus, step, current >= max)}
    </InputGroup>
  )
}
