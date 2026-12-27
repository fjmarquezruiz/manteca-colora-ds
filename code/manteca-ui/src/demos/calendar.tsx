import * as React from "react"
import type { DateRange } from "react-day-picker"
import { Calendar } from "@/components/ui/calendar"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const month = new Date(2026, 11)

function Examples() {
  const [day, setDay] = React.useState<Date | undefined>(new Date(2026, 11, 17))
  const [range, setRange] = React.useState<DateRange | undefined>({ from: new Date(2026, 11, 15), to: new Date(2026, 11, 19) })
  return (
    <>
      <Example title="Fecha e intervalo">
        <div className="flex flex-wrap items-start gap-4">
          <Calendar labels={{ labelNav: () => "Meses, fecha" }} mode="single" selected={day} onSelect={setDay} defaultMonth={month} disabled={new Date(2026, 11, 25)} />
          <Calendar labels={{ labelNav: () => "Meses, intervalo" }} mode="range" selected={range} onSelect={setRange} defaultMonth={month} />
        </div>
      </Example>
      <Example title="Con desplegables de mes y año">
        <Calendar captionLayout="dropdown" labels={{ labelNav: () => "Meses, desplegables" }} mode="single" selected={day} onSelect={setDay} defaultMonth={new Date(2026, 8)} />
      </Example>
      <Example title="Tamaños">
        <div className="flex flex-wrap items-start gap-4">
          {(["sm", "md"] as const).map((s) => <Calendar key={s} size={s} labels={{ labelNav: () => `Meses, ${s}` }} mode="single" selected={day} onSelect={setDay} defaultMonth={month} />)}
        </div>
      </Example>
    </>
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
