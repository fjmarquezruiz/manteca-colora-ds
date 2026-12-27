import { Checkbox } from "@/components/ui/checkbox"
import { Field } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      <Example title="Estados">
        <div className="flex flex-wrap items-center gap-6">
          <Label><Checkbox />Sin marcar</Label>
          <Label><Checkbox defaultChecked />Marcado</Label>
          <Label><Checkbox checked="indeterminate" />Parcial</Label>
          <Label><Checkbox aria-invalid />Con error</Label>
          <Field disabled orientation="horizontal" className="w-auto justify-start gap-2"><Checkbox /><Label>Desactivado</Label></Field>
          <Field disabled orientation="horizontal" className="w-auto justify-start gap-2"><Checkbox defaultChecked /><Label>Desactivado y marcado</Label></Field>
        </div>
      </Example>
      <Example title="Tamaños">
        <div className="flex flex-wrap items-center gap-6">
          {(["sm", "md", "lg"] as const).map((size) => <Label key={size}><Checkbox size={size} defaultChecked />{size}</Label>)}
        </div>
      </Example>
    </>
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
