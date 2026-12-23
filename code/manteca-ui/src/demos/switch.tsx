import { Field } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export default function Demo() {
  return (
    <div className="flex flex-wrap gap-12">
      {(["sm", "md"] as const).map((size) => (
        <div key={size} className="flex flex-col gap-3">
          <Label><Switch size={size} />Avisos por correo</Label>
          <Label><Switch size={size} defaultChecked />Avisos en el móvil</Label>
          <Field disabled orientation="horizontal" className="justify-start gap-1"><Switch size={size} /><Label>Desactivado</Label></Field>
          <Field disabled orientation="horizontal" className="justify-start gap-1"><Switch size={size} defaultChecked /><Label>Desactivado y activo</Label></Field>
        </div>
      ))}
    </div>
  )
}
