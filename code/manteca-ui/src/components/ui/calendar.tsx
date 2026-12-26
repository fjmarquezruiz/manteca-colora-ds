"use client"

import * as React from "react"
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react"
import { DayPicker, type DayButtonProps, type DropdownProps } from "react-day-picker"
import { format } from "date-fns"
import { es } from "react-day-picker/locale"
import { buttonVariants } from "@/components/ui/button"
import { NativeSelect } from "@/components/ui/native-select"
import { cn } from "@/lib/utils"

const cell = { sm: "size-8 text-sm", md: "size-10 text-base" }

const nav = cn(
  buttonVariants({ variant: "ghost", size: "icon-sm" }),
  "aria-disabled:pointer-events-none aria-disabled:text-ghost-foreground-disabled"
)

const SizeContext = React.createContext<keyof typeof cell>("md")

function DayButton({ day, modifiers, className, ...props }: DayButtonProps) {
  const ref = React.useRef<HTMLButtonElement>(null)
  const size = React.useContext(SizeContext)
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])
  const middle = modifiers.range_middle
  const selected = modifiers.selected && !middle
  return (
    <button
      ref={ref}
      data-day={day.isoDate}
      className={cn(
        "flex items-center justify-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:relative focus-visible:z-10 disabled:pointer-events-none disabled:text-ghost-foreground-disabled disabled:line-through",
        cell[size],
        !selected && !middle && "hover:bg-accent",
        modifiers.outside && "text-muted-foreground",
        modifiers.today && !selected && "border border-outline-border-hover",
        selected && "bg-primary text-primary-foreground",
        middle && "rounded-none bg-muted",
        className
      )}
      {...props}
    />
  )
}

/** Desplegable de mes o año (`captionLayout="dropdown"`). */
function Dropdown({ options, value, onChange, disabled, "aria-label": label }: DropdownProps) {
  return (
    <NativeSelect size="sm" className="w-auto" value={value} onChange={onChange} disabled={disabled} aria-label={label}>
      {options?.map((o) => (
        <option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>
      ))}
    </NativeSelect>
  )
}

/**
 * Calendario (react-day-picker) en español, semana desde el lunes.
 * `mode="single"` o `"range"`; `size` sm (32 px) o md (40 px).
 * `captionLayout="dropdown"` cambia de mes y año con desplegables, de hace 100 años a dentro de 10
 * (`startMonth` y `endMonth` lo acotan).
 */
export function Calendar({ className, size = "md", captionLayout = "label", classNames, components, formatters, ...props }: React.ComponentProps<typeof DayPicker> & {
  /** Tamaño de los días: 32 o 40 px. */
  size?: keyof typeof cell
}) {
  const dropdowns = captionLayout !== "label"
  const year = new Date().getFullYear()
  return (
    <SizeContext.Provider value={size}>
      <DayPicker
        locale={es}
        showOutsideDays
        fixedWeeks={false}
        data-slot="calendar"
        captionLayout={captionLayout}
        startMonth={dropdowns ? new Date(year - 100, 0) : undefined}
        endMonth={dropdowns ? new Date(year + 10, 11) : undefined}
        formatters={{
          // En sm el mes va abreviado: el nombre completo no cabe entre las flechas.
          formatMonthDropdown: (date) => {
            const month = format(date, size === "sm" ? "LLL" : "LLLL", { locale: es })
            return month[0].toUpperCase() + month.slice(1)
          },
          ...formatters,
        }}
        className={cn("w-fit rounded-lg border bg-background p-3", className)}
        classNames={{
          months: "relative flex flex-col gap-4 sm:flex-row",
          month: "flex flex-col gap-1",
          month_caption: cn("flex h-8 items-center justify-center font-medium first-letter:uppercase", dropdowns ? "px-9" : "px-10", size === "sm" ? "text-sm" : "text-base"),
          dropdowns: "flex items-center gap-1",
          caption_label: "first-letter:uppercase",
          nav: "absolute inset-x-0 top-0 flex justify-between",
          button_previous: nav,
          button_next: nav,
          month_grid: "border-collapse",
          weekday: cn("h-8 text-center text-xs font-normal text-muted-foreground", size === "sm" ? "w-8" : "w-10"),
          day: "p-0 text-center",
          week_number: cn("p-0 text-center text-xs font-normal text-muted-foreground", size === "sm" ? "w-8" : "w-10"),
          hidden: "invisible",
          ...classNames,
        }}
        components={{
          DayButton,
          Dropdown,
          Chevron: ({ orientation }) => {
            const Icon = orientation === "left" ? IconArrowLeft : IconArrowRight
            return <Icon aria-hidden />
          },
          ...components,
        }}
        {...props}
      />
    </SizeContext.Provider>
  )
}
