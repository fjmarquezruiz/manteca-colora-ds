import { TimePicker } from "@/components/ui/time-picker"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      <Example title="Tamaños">
        <div className="flex w-full max-w-xs flex-col gap-4">
          {(["sm", "md", "lg"] as const).map((s) => <TimePicker key={s} size={s} aria-label={`Hora ${s}`} />)}
        </div>
      </Example>
      <Example title="Estados">
        <div className="flex w-full max-w-xs flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium" htmlFor="hora">Hora de recogida</label>
            <TimePicker id="hora" defaultValue="14:30" />
          </div>
          <TimePicker aria-label="Hora con error" aria-invalid defaultValue="03:00" />
          <TimePicker aria-label="Hora de solo lectura" readOnly defaultValue="09:15" />
          <TimePicker aria-label="Hora desactivada" disabled defaultValue="14:30" />
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="TimePicker"
        fixed='aria-label="Hora" defaultValue="09:30"'
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, status: { options: ["default", "error", "success", "warning"], value: "default" }, step: { options: ["60", "300", "900", "1800"], value: "60" }, readOnly: false, disabled: false }}
        render={(args) => (
        <div className="w-60 max-w-full"><TimePicker aria-label="Hora de ejemplo" defaultValue="09:30" {...args} /></div>
        )}
      />
      <Examples />
    </>
  )
}
