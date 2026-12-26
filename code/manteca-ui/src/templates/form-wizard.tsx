import * as React from "react"
import { Button } from "@/components/ui/button"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"
import { Field, FieldDescription, FieldMessage } from "@/components/ui/field"
import { FormActions, FormSection } from "@/components/ui/form-section"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PageHeader } from "@/components/ui/page-header"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Stepper } from "@/components/ui/stepper"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell } from "./app-shell"

const steps = [{ label: "Datos" }, { label: "Envío" }, { label: "Revisión" }]
const shipping = ["Recogida en tienda", "Envío a casa"]
const empty = { name: "", email: "", shipping: "" }
type Values = typeof empty
type Errors = Partial<Values>

/** Errores de un paso. Vacío si se puede seguir. */
function validate(step: number, v: Values): Errors {
  const errors: Errors = {}
  if (step === 0 && !v.name.trim()) errors.name = "Escribe el nombre"
  if (step === 0 && !/^\S+@\S+\.\S+$/.test(v.email)) errors.email = "Escribe el correo, como nombre@ejemplo.com"
  if (step === 1 && !v.shipping) errors.shipping = "Elige cómo quiere recibirlo"
  return errors
}

/** Plantilla de asistente: un paso por pantalla, con revisión antes de confirmar. */
export default function FormWizardTemplate() {
  const [step, setStep] = React.useState(0)
  const [values, setValues] = React.useState(empty)
  const [errors, setErrors] = React.useState<Errors>({})
  const form = React.useRef<HTMLFormElement>(null)
  const moved = React.useRef(false)
  const set = (name: keyof Values) => (value: string) => setValues((v) => ({ ...v, [name]: value }))

  // Al cambiar de paso, el foco va al formulario nuevo.
  React.useEffect(() => {
    if (moved.current) form.current?.focus()
    moved.current = true
  }, [step])

  const go = (to: number) => {
    setErrors({})
    setStep(to)
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const next = validate(step, values)
    setErrors(next)
    const invalid = Object.keys(next)[0]
    if (invalid) return document.getElementById(invalid)?.querySelector<HTMLElement>("button")?.focus() ?? document.getElementById(invalid)?.focus()
    if (step < steps.length - 1) return go(step + 1)
    toast.success("Pedido creado")
    setValues(empty)
    go(0)
  }

  return (
    <AppShell current="Pedidos">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
        <PageHeader title="Nuevo pedido" description="Tres pasos. Puedes volver atrás antes de confirmar." />
        <Stepper aria-label="Pasos del pedido" steps={steps} current={step} onStepClick={go} />
        <form ref={form} noValidate tabIndex={-1} aria-label={`Paso ${step + 1} de ${steps.length}: ${steps[step].label}`} className="flex flex-col gap-8 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" onSubmit={submit}>
          {step === 0 && (
            <FormSection title="Datos del cliente" description="Le enviaremos la confirmación.">
              <Field className="max-w-sm">
                <Label>Nombre</Label>
                <Input id="name" autoComplete="name" value={values.name} onChange={(e) => set("name")(e.target.value)} />
                {errors.name && <FieldMessage>{errors.name}</FieldMessage>}
              </Field>
              <Field className="max-w-sm">
                <Label>Correo</Label>
                <Input id="email" type="email" autoComplete="email" value={values.email} onChange={(e) => set("email")(e.target.value)} />
                {errors.email && <FieldMessage>{errors.email}</FieldMessage>}
              </Field>
            </FormSection>
          )}
          {step === 1 && (
            <FormSection title="Envío" description="El envío tarda 2 o 3 días.">
              <Field>
                <Label>Cómo quiere recibirlo</Label>
                <FieldDescription>La recogida es gratis.</FieldDescription>
                <RadioGroup id="shipping" value={values.shipping} onValueChange={set("shipping")}>
                  {shipping.map((o) => (
                    <label key={o} className="flex min-h-6 items-center gap-2 text-sm"><RadioGroupItem value={o} />{o}</label>
                  ))}
                </RadioGroup>
                {errors.shipping && <FieldMessage>{errors.shipping}</FieldMessage>}
              </Field>
            </FormSection>
          )}
          {step === 2 && (
            <FormSection title="Revisa el pedido" description="Comprueba los datos antes de confirmar.">
              <DescriptionList variant="divided">
                <DescriptionItem term="Nombre">{values.name}</DescriptionItem>
                <DescriptionItem term="Correo">{values.email}</DescriptionItem>
                <DescriptionItem term="Envío">{values.shipping}</DescriptionItem>
              </DescriptionList>
            </FormSection>
          )}
          <FormActions>
            <Button type="submit">{step === steps.length - 1 ? "Crear pedido" : "Continuar"}</Button>
            {step > 0 && <Button variant="ghost" onClick={() => go(step - 1)}>Atrás</Button>}
          </FormActions>
        </form>
      </div>
      <Toaster />
    </AppShell>
  )
}
