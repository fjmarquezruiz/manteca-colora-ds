import { TimePicker } from "@/components/ui/time-picker"

export default function Demo() {
  return (
    <div className="flex w-60 flex-col gap-4">
      {(["sm", "md", "lg"] as const).map((s) => (
        <TimePicker key={s} size={s} aria-label={`Hora ${s}`} />
      ))}
      <label className="text-sm font-bold" htmlFor="hora">
        Hora de recogida
      </label>
      <TimePicker id="hora" defaultValue="14:30" />
      <TimePicker aria-label="Hora con error" aria-invalid defaultValue="03:00" />
      <TimePicker aria-label="Hora de solo lectura" readOnly defaultValue="09:15" />
      <TimePicker aria-label="Hora desactivada" disabled defaultValue="14:30" />
    </div>
  )
}
