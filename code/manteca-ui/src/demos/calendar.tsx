import * as React from "react"
import type { DateRange } from "react-day-picker"
import { Calendar } from "@/components/ui/calendar"

const month = new Date(2026, 11)

export default function Demo() {
  const [day, setDay] = React.useState<Date | undefined>(new Date(2026, 11, 17))
  const [range, setRange] = React.useState<DateRange | undefined>({ from: new Date(2026, 11, 15), to: new Date(2026, 11, 19) })
  return (
    <div className="flex flex-wrap items-start gap-4">
      {(["sm", "md"] as const).map((s) => (
        <React.Fragment key={s}>
          <Calendar size={s} labels={{ labelNav: () => `Meses, fecha ${s}` }} mode="single" selected={day} onSelect={setDay} defaultMonth={month} disabled={new Date(2026, 11, 25)} />
          <Calendar size={s} labels={{ labelNav: () => `Meses, intervalo ${s}` }} mode="range" selected={range} onSelect={setRange} defaultMonth={month} />
        </React.Fragment>
      ))}
    </div>
  )
}
