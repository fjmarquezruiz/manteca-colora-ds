import { DatePicker } from "@/components/ui/date-picker"

export default function Demo() {
  return (
    <div className="flex w-60 flex-col gap-4">
      {(["sm", "md", "lg"] as const).map((s) => (
        <DatePicker key={s} size={s} aria-label={`Fecha ${s}`} />
      ))}
      <DatePicker aria-label="Fecha de entrega" defaultValue={new Date(2026, 11, 17)} disabledDays={new Date(2026, 11, 25)} />
      <label className="flex flex-col gap-1 text-sm font-bold" htmlFor="rango">
        Estancia
      </label>
      <DatePicker id="rango" mode="range" defaultValue={{ from: new Date(2026, 11, 15), to: new Date(2026, 11, 19) }} />
      <DatePicker aria-label="Fecha con error" aria-invalid />
      <DatePicker aria-label="Fecha desactivada" disabled />
      <DatePicker aria-label="Fecha desactivada con valor" disabled defaultValue={new Date(2026, 11, 17)} />
    </div>
  )
}
