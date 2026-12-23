import * as React from "react"
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react"
import { DayPicker, type DayButtonProps } from "react-day-picker"
import { es } from "react-day-picker/locale"
import { cn } from "@/lib/utils"

const cell = { sm: "size-8 text-sm", md: "size-10 text-base" }

const nav =
  "flex size-8 items-center justify-center rounded-lg outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset aria-disabled:pointer-events-none aria-disabled:text-ghost-foreground-disabled"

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
        "flex items-center justify-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset disabled:pointer-events-none disabled:text-ghost-foreground-disabled disabled:line-through",
        cell[size],
        !selected && !middle && "hover:bg-accent",
        modifiers.outside && "text-muted-foreground",
        modifiers.today && !selected && "border border-outline-border",
        selected && "bg-primary text-primary-foreground",
        middle && "rounded-none bg-muted",
        className
      )}
      {...props}
    />
  )
}

/**
 * Calendario (react-day-picker) en español, semana desde el lunes.
 * `mode="single"` o `"range"`; `size` sm (32 px) o md (40 px).
 */
export function Calendar({ className, size = "md", classNames, components, ...props }: React.ComponentProps<typeof DayPicker> & { size?: keyof typeof cell }) {
  return (
    <SizeContext.Provider value={size}>
      <DayPicker
        locale={es}
        showOutsideDays
        fixedWeeks={false}
        data-slot="calendar"
        className={cn("w-fit rounded-lg border bg-background p-3", className)}
        classNames={{
          months: "relative flex flex-col gap-4 sm:flex-row",
          month: "flex flex-col gap-1",
          month_caption: cn("flex h-8 items-center justify-center px-10 font-bold first-letter:uppercase", size === "sm" ? "text-sm" : "text-base"),
          caption_label: "first-letter:uppercase",
          nav: "absolute inset-x-0 top-0 flex justify-between",
          button_previous: nav,
          button_next: nav,
          month_grid: "border-collapse",
          weekday: cn("h-8 text-center text-xs font-normal text-muted-foreground", size === "sm" ? "w-8" : "w-10"),
          day: "p-0 text-center",
          hidden: "invisible",
          ...classNames,
        }}
        components={{
          DayButton,
          Chevron: ({ orientation }) => {
            const Icon = orientation === "left" ? IconArrowLeft : IconArrowRight
            return <Icon aria-hidden className="size-4" />
          },
          ...components,
        }}
        {...props}
      />
    </SizeContext.Provider>
  )
}
