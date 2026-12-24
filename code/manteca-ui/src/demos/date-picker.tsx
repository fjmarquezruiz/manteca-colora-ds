import { DatePicker } from "@/components/ui/date-picker"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="flex w-60 flex-col gap-4">
      {(["sm", "md", "lg"] as const).map((s) => (
        <DatePicker key={s} size={s} aria-label={`Fecha ${s}`} />
      ))}
      <DatePicker aria-label="Fecha de entrega" defaultValue={new Date(2026, 11, 17)} disabledDays={new Date(2026, 11, 25)} />
      <label className="flex flex-col gap-1 text-sm font-medium" htmlFor="rango">
        Estancia
      </label>
      <DatePicker id="rango" mode="range" defaultValue={{ from: new Date(2026, 11, 15), to: new Date(2026, 11, 19) }} />
      <DatePicker aria-label="Fecha con error" aria-invalid />
      <DatePicker aria-label="Fecha desactivada" disabled />
      <DatePicker aria-label="Fecha desactivada con valor" disabled defaultValue={new Date(2026, 11, 17)} />
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="DatePicker"
        fixed='aria-label="Fecha"'
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, status: { options: ["default", "error", "success", "warning"], value: "default" }, mode: { options: ["single", "range"], value: "single" }, disabled: false }}
        render={(args) => (
        <div className="w-72 max-w-full">{args.mode === "range" ? <DatePicker {...args} mode="range" aria-label="Fechas de ejemplo" /> : <DatePicker {...args} mode="single" aria-label="Fecha de ejemplo" />}</div>
        )}
      />
      <Examples />
    </>
  )
}
