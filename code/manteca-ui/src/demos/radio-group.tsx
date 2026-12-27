import { Field } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      <Example title="Tamaños">
        <div className="flex flex-wrap gap-12">
          {(["sm", "md", "lg"] as const).map((size) => (
            <RadioGroup key={size} size={size} defaultValue="casa" aria-label={`Entrega ${size}`}>
              <Label><RadioGroupItem value="casa" />A domicilio</Label>
              <Label><RadioGroupItem value="tienda" />En tienda</Label>
            </RadioGroup>
          ))}
        </div>
      </Example>
      <Example title="Con error y desactivado">
        <div className="flex flex-wrap gap-12">
          <RadioGroup aria-label="Entrega con error" aria-invalid>
            <Label><RadioGroupItem value="casa" />A domicilio</Label>
            <Label><RadioGroupItem value="tienda" />En tienda</Label>
          </RadioGroup>
          <Field disabled className="w-auto">
            <RadioGroup defaultValue="casa" aria-label="Entrega desactivada" className="[&_label]:text-field-foreground-disabled">
              <Label><RadioGroupItem value="casa" />A domicilio</Label>
              <Label><RadioGroupItem value="tienda" />En tienda</Label>
            </RadioGroup>
          </Field>
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="RadioGroup"
        fixed='defaultValue="casa" aria-label="Recibir el pedido"'
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, disabled: false, "aria-invalid": false }}
        body={'<Label><RadioGroupItem value="casa" />A domicilio</Label>\n  <Label><RadioGroupItem value="tienda" />En tienda</Label>'}
        render={(args) => (
        <RadioGroup defaultValue="casa" aria-label="Recibir el pedido" {...args}>
          <Label className={args.disabled ? "text-field-foreground-disabled" : undefined} aria-disabled={args.disabled || undefined}><RadioGroupItem value="casa" />A domicilio</Label>
          <Label className={args.disabled ? "text-field-foreground-disabled" : undefined} aria-disabled={args.disabled || undefined}><RadioGroupItem value="tienda" />En tienda</Label>
        </RadioGroup>
        )}
      />
      <Examples />
    </>
  )
}
