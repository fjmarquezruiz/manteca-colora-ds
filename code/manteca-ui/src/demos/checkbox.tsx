import { Checkbox } from "@/components/ui/checkbox"
import { Field } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="flex flex-wrap gap-12">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size} className="flex flex-col gap-3">
          <Label><Checkbox size={size} />Sin marcar</Label>
          <Label><Checkbox size={size} defaultChecked />Marcado</Label>
          <Label><Checkbox size={size} checked="indeterminate" />Parcial</Label>
          <Label><Checkbox size={size} aria-invalid />Con error</Label>
          <Field disabled orientation="horizontal" className="justify-start gap-2"><Checkbox size={size} /><Label>Desactivado</Label></Field>
          <Field disabled orientation="horizontal" className="justify-start gap-2"><Checkbox size={size} defaultChecked /><Label>Desactivado y marcado</Label></Field>
        </div>
      ))}
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Checkbox"
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, checked: { options: ["unchecked", "checked", "indeterminate"], value: "unchecked" }, disabled: false, "aria-invalid": false }}
        slots={["checked"]}
        fixed={({ checked }) => (checked === "unchecked" ? "" : checked === "checked" ? "defaultChecked" : 'defaultChecked="indeterminate"')}
        render={({ checked, ...args }) => (
        <Label><Checkbox key={checked} defaultChecked={checked === "indeterminate" ? "indeterminate" : checked === "checked"} {...args} />Acepto las condiciones</Label>
        )}
      />
      <Examples />
    </>
  )
}
