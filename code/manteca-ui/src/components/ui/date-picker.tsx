"use client"

import * as React from "react"
import { IconCalendar } from "@tabler/icons-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import type { DateRange, Matcher } from "react-day-picker"
import { cn } from "@/lib/utils"
import { Calendar } from "./calendar"
import { useFieldControl } from "./field-context"
import { fieldVariants, type FieldOptions } from "./field-variants"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"

type Common = FieldOptions &
  Omit<React.ComponentProps<"button">, "value" | "defaultValue" | "onChange" | "type"> & {
    /** Texto sin fecha elegida. */
    placeholder?: string
    /** Días que no se pueden elegir (matcher de react-day-picker). */
    disabledDays?: Matcher | Matcher[]
    /** Tamaño de los días del Calendar; `size` es el del campo. */
    calendarSize?: React.ComponentProps<typeof Calendar>["size"]
  } & Pick<React.ComponentProps<typeof Calendar>, "captionLayout" | "numberOfMonths" | "showOutsideDays" | "showWeekNumber" | "startMonth" | "endMonth">

type DatePickerProps = Common &
  (
    | {
      /** Una fecha o un intervalo. */
      mode?: "single"
      /** Fecha o intervalo controlado. */
      value?: Date
      /** Valor inicial si no es controlado. */
      defaultValue?: Date
      /** Al elegir una fecha o un intervalo. */
      onValueChange?: (value: Date | undefined) => void
    }
    | {
      /** Una fecha o un intervalo. */
      mode: "range"
      /** Fecha o intervalo controlado. */
      value?: DateRange
      /** Valor inicial si no es controlado. */
      defaultValue?: DateRange
      /** Al elegir una fecha o un intervalo. */
      onValueChange?: (value: DateRange | undefined) => void
    }
  )

const iso = (d: Date | undefined) => (d ? format(d, "yyyy-MM-dd") : "")
const short = (d: Date) => format(d, "d MMM yyyy", { locale: es })

function label(value: Date | DateRange | undefined) {
  if (!value) return undefined
  if (value instanceof Date) return short(value)
  if (!value.from) return undefined
  return value.to ? `${short(value.from)} – ${short(value.to)}` : `${short(value.from)} – …`
}

/**
 * Campo de fecha que abre un Calendar. `mode="range"` elige un intervalo.
 * Necesita nombre: `aria-label` o una etiqueta asociada por `id`.
 * Con `name`, envía la fecha como `2026-12-27`; un intervalo, dos valores con ese nombre: inicio y fin.
 */
export function DatePicker({ mode = "single", value, defaultValue, onValueChange, placeholder = "Elige una fecha", disabledDays, calendarSize, captionLayout, numberOfMonths, showOutsideDays, showWeekNumber, startMonth, endMonth, size = "md", name, form, ...rest }: DatePickerProps) {
  const { status, className, ...props } = useFieldControl(rest)
  const [open, setOpen] = React.useState(false)
  const [inner, setInner] = React.useState<Date | DateRange | undefined>(defaultValue)
  const current = value !== undefined ? value : inner
  const textId = React.useId()
  const errorId = React.useId()
  const invalid = status === "error" || (!!props["aria-invalid"] && props["aria-invalid"] !== "false")
  const text = label(current)
  const change = (next: Date | DateRange | undefined) => {
    setInner(next)
    ;(onValueChange as ((v: typeof next) => void) | undefined)?.(next)
  }
  const sent = mode === "range" ? [(current as DateRange | undefined)?.from, (current as DateRange | undefined)?.to] : [current as Date | undefined]
  const month = current instanceof Date ? current : current?.from
  const calendar = { className: "border-0 bg-transparent", autoFocus: true, defaultMonth: month, disabled: disabledDays, size: calendarSize, captionLayout, numberOfMonths, showOutsideDays, showWeekNumber, startMonth, endMonth }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      {name && !props.disabled && sent.map((d, i) => <input key={i} type="hidden" name={name} form={form} value={iso(d)} />)}
      <PopoverTrigger asChild>
        <button
          type="button"
          data-slot="date-picker"
          {...props}
          // `aria-invalid` no está permitido en un botón: el error se anuncia en la descripción.
          aria-invalid={undefined}
          // Con aria-label, el valor va en el nombre; con <label>, en la descripción.
          aria-label={props["aria-label"] && `${props["aria-label"]}: ${text ?? placeholder}`}
          aria-describedby={[props["aria-describedby"], !props["aria-label"] && textId, invalid && errorId].filter(Boolean).join(" ") || undefined}
          className={cn(
            fieldVariants({ size, status: invalid ? "error" : status }),
            "flex items-center justify-between gap-2 text-left read-only:bg-field read-only:hover:bg-field-hover data-[state=open]:border-field-border-focus [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-field-foreground-secondary disabled:[&>svg]:text-field-foreground-disabled",
            { sm: "h-8", md: "h-10", lg: "h-12" }[size ?? "md"],
            className
          )}
        >
          <span id={textId} className={cn("truncate", !text && "text-field-placeholder", !text && props.disabled && "text-field-foreground-disabled")}>
            {text ?? placeholder}
          </span>
          {invalid && <span id={errorId} hidden>Con error</span>}
          <IconCalendar aria-hidden />
        </button>
      </PopoverTrigger>
      <PopoverContent aria-label="Calendario" align="start" collisionPadding={8} className="max-h-(--radix-popover-content-available-height) w-auto overflow-auto p-0" onOpenAutoFocus={(e) => e.preventDefault()}>
        {mode === "range" ? (
          <Calendar {...calendar} mode="range" min={1} selected={current as DateRange | undefined} onSelect={(range: DateRange | undefined) => {
            change(range)
            if (range?.from && range.to) setOpen(false)
          }} />
        ) : (
          <Calendar {...calendar} mode="single" selected={current as Date | undefined} onSelect={(date: Date | undefined) => {
            change(date)
            setOpen(false)
          }} />
        )}
      </PopoverContent>
    </Popover>
  )
}
