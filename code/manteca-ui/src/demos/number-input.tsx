import { NumberInput } from "@/components/ui/number-input"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      <Example title="Tamaños">
        {(["sm", "md", "lg"] as const).map((s) => <NumberInput key={s} size={s} defaultValue={12} min={0} max={20} aria-label={`Unidades ${s}`} />)}
      </Example>
      <Example title="Con decimales y vacío">
        <NumberInput name="importe" aria-label="Importe" defaultValue={1234.5} step={0.5} />
        <NumberInput name="descuento" aria-label="Puede ir vacío" allowEmpty placeholder="Sin límite" />
      </Example>
      <Example title="Con error y desactivado">
        <NumberInput aria-label="Con error" defaultValue={3} aria-invalid />
        <NumberInput aria-label="Desactivado" defaultValue={3} disabled />
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="NumberInput"
        fixed='aria-label="Cantidad" defaultValue={1}'
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, step: { value: 1, min: 1, max: 10 }, allowEmpty: false, min: { value: 0, min: -10, max: 10 }, max: { value: 100, min: 11, max: 1000 }, "aria-invalid": false, readOnly: false, disabled: false }}
        render={(args) => (
        <NumberInput aria-label="Cantidad de ejemplo" defaultValue={1} {...args} />
        )}
      />
      <Examples />
    </>
  )
}
