import { DatePicker } from "@/components/ui/date-picker"
import { Field } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      <Example title="Tamaños">
        <div className="flex w-full max-w-xs flex-col gap-4">
          {(["sm", "md", "lg"] as const).map((s) => <DatePicker key={s} size={s} aria-label={`Fecha ${s}`} />)}
        </div>
      </Example>
      <Example title="Fecha e intervalo">
        <div className="flex w-full max-w-xs flex-col gap-4">
          <DatePicker name="entrega" aria-label="Fecha de entrega" defaultValue={new Date(2026, 11, 17)} disabledDays={new Date(2026, 11, 25)} />
          <Field>
            <Label>Estancia</Label>
            <DatePicker name="estancia" mode="range" defaultValue={{ from: new Date(2026, 11, 15), to: new Date(2026, 11, 19) }} />
          </Field>
        </div>
      </Example>
      <Example title="Con error y desactivado">
        <div className="flex w-full max-w-xs flex-col gap-4">
          <DatePicker aria-label="Fecha con error" aria-invalid />
          <DatePicker aria-label="Fecha desactivada" disabled />
          <DatePicker aria-label="Fecha desactivada con valor" disabled defaultValue={new Date(2026, 11, 17)} />
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="DatePicker"
        fixed={({ disablePast, numberOfMonths }) => `aria-label="Fecha"${numberOfMonths > 1 ? ` numberOfMonths={${numberOfMonths}}` : ""}${disablePast ? " disabledDays={{ before: new Date() }}" : ""}`}
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, status: { options: ["default", "error", "success", "warning"], value: "default" }, mode: { options: ["single", "range"], value: "single" }, disabled: false, placeholder: "Elige una fecha", calendarSize: { options: ["sm", "md"], value: "md" }, captionLayout: { options: ["label", "dropdown"], value: "label" }, numberOfMonths: { value: 1, min: 1, max: 2 }, showOutsideDays: true, showWeekNumber: false, disablePast: false }}
        slots={["disablePast", "numberOfMonths"]}
        render={({ disablePast, mode, ...args }) => {
          const days = disablePast ? { before: new Date() } : undefined
          return <div className="w-72 max-w-full">{mode === "range" ? <DatePicker {...args} disabledDays={days} mode="range" aria-label="Fechas de ejemplo" /> : <DatePicker {...args} disabledDays={days} mode="single" aria-label="Fecha de ejemplo" />}</div>
        }}
      />
      <Examples />
    </>
  )
}
