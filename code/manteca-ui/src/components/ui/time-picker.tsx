"use client"

import * as React from "react"
import { IconClock } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Button } from "./button"
import { useFieldState } from "./field-context"
import { InputGroup, InputGroupInput } from "./input-group"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"

const pad = (n: number) => String(n).padStart(2, "0")

/** Columna de horas o minutos: flechas, Inicio y Fin mueven la selección. */
function TimeColumn({ label, options, value, onSelect }: { label: string; options: string[]; value?: string; onSelect: (value: string) => void }) {
  const list = React.useRef<HTMLDivElement>(null)
  const current = value && options.includes(value) ? value : options[0]
  React.useLayoutEffect(() => {
    const box = list.current
    const item = box?.querySelector<HTMLElement>("[tabindex='0']")
    // Solo desplaza la columna, nunca la página.
    if (box && item) box.scrollTop = item.offsetTop - (box.clientHeight - item.offsetHeight) / 2
  }, [])
  return (
    <div
      ref={list}
      role="listbox"
      aria-label={label}
      className="relative flex max-h-56 w-16 flex-col gap-1 overflow-y-auto p-1 [scrollbar-width:none]"
      onKeyDown={(e) => {
        const index = options.indexOf(current)
        const next = { ArrowDown: (index + 1) % options.length, ArrowUp: (index - 1 + options.length) % options.length, Home: 0, End: options.length - 1 }[e.key]
        if (next === undefined) return
        e.preventDefault()
        onSelect(options[next])
        ;(e.currentTarget.children[next] as HTMLElement).focus()
      }}
    >
      {options.map((option) => (
        <button
          key={option}
          type="button"
          role="option"
          aria-selected={option === value}
          tabIndex={option === current ? 0 : -1}
          className="h-10 shrink-0 rounded-md text-base outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset aria-selected:bg-primary aria-selected:text-primary-foreground aria-selected:focus-visible:outline-2 aria-selected:focus-visible:outline-solid aria-selected:focus-visible:-outline-offset-4 aria-selected:focus-visible:outline-background"
          onClick={() => onSelect(option)}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

/**
 * Campo de hora sobre `<input type="time">`: segmentos y teclado nativos; el reloj (o Alt + ↓) abre
 * el panel de horas y minutos. `step` (segundos) marca el salto de minutos.
 * El valor es "HH:mm". Necesita `aria-label` o una etiqueta asociada por `id`.
 */
export function TimePicker({
  className,
  size,
  status,
  value,
  defaultValue = "",
  onChange,
  disabled: ownDisabled,
  readOnly,
  buttonLabel = "Abrir selector de hora",
  onKeyDown,
  step,
  ...props
}: Omit<React.ComponentProps<"input">, "size" | "type"> & Pick<React.ComponentProps<typeof InputGroup>, "size" | "status"> & { buttonLabel?: string }) {
  const field = useFieldState()
  const disabled = ownDisabled ?? field.disabled
  const [inner, setInner] = React.useState(defaultValue)
  const ref = React.useRef<HTMLInputElement>(null)
  const current = String(value ?? inner)
  const empty = !current
  const [open, setOpen] = React.useState(false)
  const panel = React.useRef<HTMLDivElement>(null)
  const [hour, minute] = current ? current.split(":") : []
  const minuteStep = Math.max(1, Math.round(Number(step ?? 60) / 60))
  const hours = Array.from({ length: 24 }, (_, i) => pad(i))
  const minutes = Array.from({ length: Math.ceil(60 / minuteStep) }, (_, i) => pad(i * minuteStep))
  // Escribe en el input para que `onChange` reciba un evento real, controlado o no.
  const pick = (next: string) => {
    const input = ref.current
    if (!input) return
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(input, next)
    input.dispatchEvent(new Event("input", { bubbles: true }))
  }
  const invalid = props["aria-invalid"] === true || props["aria-invalid"] === "true"
  return (
    <InputGroup size={size} status={invalid ? "error" : status} className={className}>
      <InputGroupInput
        ref={ref}
        type="time"
        value={value}
        defaultValue={value === undefined ? defaultValue : undefined}
        disabled={disabled}
        readOnly={readOnly}
        step={step}
        onKeyDown={(e) => {
          onKeyDown?.(e)
          if (e.altKey && e.key === "ArrowDown" && !readOnly) {
            e.preventDefault()
            setOpen(true)
          }
        }}
        onChange={(e) => {
          setInner(e.target.value)
          onChange?.(e)
        }}
        className={cn(
          "appearance-none [&::-webkit-calendar-picker-indicator]:hidden",
          empty && !disabled && "text-field-placeholder"
        )}
        {...props}
      />
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="ghost" size={`icon-field-${size ?? "md"}`} aria-label={buttonLabel} disabled={disabled || readOnly}>
            <IconClock aria-hidden />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          ref={panel}
          aria-label="Selector de hora"
          align="end"
          className="w-auto flex-row gap-0 divide-x p-0"
          onOpenAutoFocus={(e) => {
            e.preventDefault()
            panel.current?.querySelector<HTMLElement>("[tabindex='0']")?.focus({ preventScroll: true })
          }}
        >
          <TimeColumn label="Horas" options={hours} value={hour} onSelect={(h) => pick(`${h}:${minute ?? "00"}`)} />
          <TimeColumn label="Minutos" options={minutes} value={minute} onSelect={(m) => pick(`${hour ?? "00"}:${m}`)} />
        </PopoverContent>
      </Popover>
    </InputGroup>
  )
}
