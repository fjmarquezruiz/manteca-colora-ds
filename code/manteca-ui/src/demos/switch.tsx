import { Field } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="flex flex-wrap gap-12">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size} className="flex flex-col gap-3">
          <Label><Switch size={size} />Avisos por correo</Label>
          <Label><Switch size={size} defaultChecked />Avisos en el móvil</Label>
          <Field disabled orientation="horizontal" className="justify-start gap-2"><Switch size={size} /><Label>Desactivado</Label></Field>
          <Field disabled orientation="horizontal" className="justify-start gap-2"><Switch size={size} defaultChecked /><Label>Desactivado y activo</Label></Field>
        </div>
      ))}
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Switch"
        fixed={({ checked }) => `aria-label="Avisos"${checked ? " defaultChecked" : ""}`}
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, checked: false, disabled: false }}
        slots={["checked"]}
        render={({ checked, ...args }) => (
        <Switch key={String(checked)} defaultChecked={checked} aria-label="Avisos" {...args} />
        )}
      />
      <Examples />
    </>
  )
}
