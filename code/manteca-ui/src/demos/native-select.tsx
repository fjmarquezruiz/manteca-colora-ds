import { Field } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { NativeSelect } from "@/components/ui/native-select"
import { Playground } from "@/docs/playground"

const options = (
  <>
    <option value="">Elige un país</option>
    <option value="es">España</option>
    <option value="pt">Portugal</option>
  </>
)

function Examples() {
  return (
    <div className="flex w-60 flex-col gap-4">
      {(["sm", "md", "lg"] as const).map((s) => <NativeSelect key={s} size={s} aria-label={`País ${s}`}>{options}</NativeSelect>)}
      <Field>
        <Label>País de envío</Label>
        <NativeSelect defaultValue="es">{options}</NativeSelect>
      </Field>
      <NativeSelect aria-label="País con error" aria-invalid>{options}</NativeSelect>
      <NativeSelect aria-label="País desactivado" disabled>{options}</NativeSelect>
      <NativeSelect aria-label="País desactivado con valor" disabled defaultValue="pt">{options}</NativeSelect>
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="NativeSelect"
        fixed='aria-label="País"'
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, status: { options: ["default", "error", "success", "warning"], value: "default" }, disabled: false }}
        body={'<option value="">Elige un país</option>\n  <option value="es">España</option>\n  <option value="pt">Portugal</option>'}
        render={(args) => (
        <NativeSelect className="max-w-xs" aria-label="País de ejemplo" {...args}>{options}</NativeSelect>
        )}
      />
      <Examples />
    </>
  )
}
