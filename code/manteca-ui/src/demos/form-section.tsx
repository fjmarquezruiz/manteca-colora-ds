import * as React from "react"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldMessage } from "@/components/ui/field"
import { ErrorSummary, FormActions, FormSection, type FormError } from "@/components/ui/form-section"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const required = [
  { field: "nombre", message: "Escribe tu nombre" },
  { field: "correo", message: "Escribe tu correo, como nombre@ejemplo.com" },
  { field: "envio", message: "Elige cómo quieres recibirlo" },
]

function Examples() {
  const [errors, setErrors] = React.useState<FormError[]>(required)
  const [attempt, setAttempt] = React.useState(0)
  const error = (field: string) => errors.find((e) => e.field === field)?.message
  return (
    <form
      noValidate
      className="flex w-full max-w-4xl flex-col gap-8"
      onSubmit={(e) => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        setErrors(required.filter((r) => !data.get(r.field)))
        setAttempt((n) => n + 1)
      }}
    >
      <ErrorSummary key={attempt} errors={errors} />
      <FormSection title="Datos de contacto" description="Los usamos solo para este pedido.">
        <Field className="max-w-sm">
          <Label>Nombre</Label>
          <Input id="nombre" name="nombre" autoComplete="name" />
          {error("nombre") && <FieldMessage role={undefined}>{error("nombre")}</FieldMessage>}
        </Field>
        <Field className="max-w-sm">
          <Label>Correo</Label>
          <FieldDescription>Te enviaremos la confirmación</FieldDescription>
          <Input id="correo" name="correo" type="email" autoComplete="email" />
          {error("correo") && <FieldMessage role={undefined}>{error("correo")}</FieldMessage>}
        </Field>
      </FormSection>
      <FormSection divider layout="aside" title="Entrega" description="Puedes cambiarla hasta que salga el pedido.">
        <Field>
          <Label>Cómo quieres recibirlo</Label>
          <RadioGroup id="envio" name="envio" className="flex flex-col gap-2">
            {["Recogida en tienda", "Envío a casa"].map((o) => (
              <label key={o} className="flex items-center gap-2 text-sm"><RadioGroupItem value={o} />{o}</label>
            ))}
          </RadioGroup>
          {error("envio") && <FieldMessage role={undefined}>{error("envio")}</FieldMessage>}
        </Field>
      </FormSection>
      <FormActions><Button type="submit">Guardar</Button><Button variant="ghost">Cancelar</Button></FormActions>
    </form>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="FormSection"
        controls={{ as: { options: ["h2", "h3"], value: "h2" }, layout: { options: ["stacked", "aside"], value: "stacked" }, divider: false, title: "Facturación", description: "Aparece en tus facturas.", actions: false }}
        slots={["actions"]}
        body={({ actions }) => `<Field><Label>NIF</Label><Input /></Field>${actions ? '\n  <FormActions><Button type="submit">Guardar cambios</Button></FormActions>' : ""}`}
        render={({ actions, ...args }) => (
        <FormSection className="w-full" {...args}><Field className="max-w-sm"><Label>NIF</Label><Input /></Field>{actions && <FormActions><Button>Guardar cambios</Button></FormActions>}</FormSection>
        )}
      />
      <Example title="Con resumen de errores"><Examples /></Example>
    </>
  )
}
