import { Field } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      <Example title="Estados">
        <div className="flex flex-wrap items-center gap-6">
          <Label><Switch />Apagado</Label>
          <Label><Switch defaultChecked />Encendido</Label>
          <Field disabled orientation="horizontal" className="w-auto justify-start gap-2"><Switch /><Label>Desactivado</Label></Field>
          <Field disabled orientation="horizontal" className="w-auto justify-start gap-2"><Switch defaultChecked /><Label>Desactivado y encendido</Label></Field>
        </div>
      </Example>
      <Example title="Tamaños">
        <div className="flex flex-wrap items-center gap-6">
          {(["sm", "md", "lg"] as const).map((size) => <Label key={size}><Switch size={size} defaultChecked />{size}</Label>)}
        </div>
      </Example>
    </>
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
