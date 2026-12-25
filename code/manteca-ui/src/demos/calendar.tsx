import * as React from "react"
import type { DateRange } from "react-day-picker"
import { Calendar } from "@/components/ui/calendar"
import { Playground } from "@/docs/playground"

const month = new Date(2026, 11)

function Examples() {
  const [day, setDay] = React.useState<Date | undefined>(new Date(2026, 11, 17))
  const [range, setRange] = React.useState<DateRange | undefined>({ from: new Date(2026, 11, 15), to: new Date(2026, 11, 19) })
  return (
    <div className="flex flex-wrap items-start gap-4">
      {(["sm", "md"] as const).map((s) => (
        <Calendar key={`d${s}`} size={s} captionLayout="dropdown" labels={{ labelNav: () => `Meses, desplegables ${s}` }} mode="single" selected={day} onSelect={setDay} defaultMonth={new Date(2026, 8)} />
      ))}
      {(["sm", "md"] as const).map((s) => (
        <React.Fragment key={s}>
          <Calendar size={s} labels={{ labelNav: () => `Meses, fecha ${s}` }} mode="single" selected={day} onSelect={setDay} defaultMonth={month} disabled={new Date(2026, 11, 25)} />
          <Calendar size={s} labels={{ labelNav: () => `Meses, intervalo ${s}` }} mode="range" selected={range} onSelect={setRange} defaultMonth={month} />
        </React.Fragment>
      ))}
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Calendar"
        controls={{ size: { options: ["sm", "md"], value: "md" }, captionLayout: { options: ["label", "dropdown"], value: "label" }, mode: { options: ["single", "range"], value: "single" }, numberOfMonths: { value: 1, min: 1, max: 2 }, showOutsideDays: true, showWeekNumber: false, disablePast: false }}
        code={({ mode, size, captionLayout, numberOfMonths, showOutsideDays, showWeekNumber, disablePast }) => `<Calendar mode="${mode}"${size === "sm" ? ' size="sm"' : ""}${captionLayout === "dropdown" ? ' captionLayout="dropdown"' : ""}${numberOfMonths > 1 ? ` numberOfMonths={${numberOfMonths}}` : ""}${showOutsideDays ? "" : " showOutsideDays={false}"}${showWeekNumber ? " showWeekNumber" : ""}${disablePast ? " disabled={{ before: new Date() }}" : ""} selected={fecha} onSelect={setFecha} />`}
        render={({ disablePast, ...args }) => (
        <Calendar key={args.mode} labels={{ labelNav: () => "Meses, ejemplo" }} defaultMonth={month} disabled={disablePast ? { before: new Date() } : undefined} {...args} required={false} />
        )}
      />
      <Examples />
    </>
  )
}
