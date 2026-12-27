import * as React from "react"
import { Button } from "@/components/ui/button"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"
import { Field, FieldDescription, FieldMessage } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Stepper } from "@/components/ui/stepper"
import { Textarea } from "@/components/ui/textarea"
import { Toaster, toast } from "@/components/ui/toast"

const steps = [{ label: "Espacio" }, { label: "Equipo" }, { label: "Plan" }, { label: "Revisión" }]
const titles = [
  ["Datos del espacio", "Ponle nombre y elige dónde se guardan sus datos."],
  ["Invita a tu equipo", "Este paso es opcional: puedes hacerlo más tarde."],
  ["Elige un plan", "Puedes cambiarlo cuando quieras."],
  ["Revisa y crea", "Comprueba los datos antes de crear el espacio."],
]
const regions = ["Europa (Madrid)", "Europa (Fráncfort)", "América (Virginia)"]
const access = [
  { value: "Solo con invitación", description: "Entran las personas que invite un administrador." },
  { value: "Mismo dominio", description: "Entra quien tenga un correo de tu empresa." },
  { value: "Con el enlace", description: "Cualquiera con el enlace puede pedir acceso." },
]
const plans = [
  { value: "Gratis", description: "Hasta 3 personas." },
  { value: "Equipo", description: "8 € por persona al mes." },
  { value: "Empresa", description: "Acceso único y soporte dedicado." },
]
const empty = { name: "", url: "", region: regions[0], access: access[0].value, emails: "", plan: plans[0].value }
type Values = typeof empty
type Errors = Partial<Values>

/** Errores de un paso. Vacío si se puede seguir. */
function validate(step: number, v: Values): Errors {
  const errors: Errors = {}
  if (step === 0 && !v.name.trim()) errors.name = "Escribe el nombre del espacio"
  if (step === 0 && !/^[a-z0-9-]+$/.test(v.url)) errors.url = "Usa minúsculas, números y guiones"
  return errors
}

function Options({ label, options, value, onValueChange }: { label: string; options: typeof access; value: string; onValueChange: (v: string) => void }) {
  return (
    <Field>
      <Label>{label}</Label>
      <RadioGroup value={value} onValueChange={onValueChange} className="gap-3">
        {options.map((o) => (
          <label key={o.value} className="flex items-start gap-3 text-sm">
            <RadioGroupItem value={o.value} className="mt-0.5" />
            <span className="flex flex-col">
              <span className="font-medium">{o.value}</span>
              <span className="text-foreground-subtle">{o.description}</span>
            </span>
          </label>
        ))}
      </RadioGroup>
    </Field>
  )
}

/** Plantilla de asistente a pantalla completa: pasos arriba, un bloque por pantalla y acciones fijas abajo. */
export default function FormWizardTemplate() {
  const [step, setStep] = React.useState(0)
  const [values, setValues] = React.useState(empty)
  const [errors, setErrors] = React.useState<Errors>({})
  const form = React.useRef<HTMLFormElement>(null)
  const moved = React.useRef(false)
  const set = (name: keyof Values) => (value: string) => setValues((v) => ({ ...v, [name]: value }))
  const last = step === steps.length - 1

  // Al cambiar de paso, el foco va al formulario nuevo.
  React.useEffect(() => {
    if (moved.current) form.current?.focus()
    moved.current = true
  }, [step])

  const go = (to: number) => {
    setErrors({})
    setStep(to)
  }
  const restart = () => {
    setValues(empty)
    go(0)
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const next = validate(step, values)
    setErrors(next)
    const invalid = Object.keys(next)[0]
    if (invalid) return document.getElementById(invalid)?.focus()
    if (!last) return go(step + 1)
    toast.success("Espacio creado")
    restart()
  }

  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 p-4 md:p-8">
        <header className="flex items-center justify-between gap-4">
          <h1 className="text-2xl font-bold">Crea un espacio de trabajo</h1>
          <Button variant="ghost" size="sm" onClick={restart}>Cancelar</Button>
        </header>
        <Stepper size="sm" aria-label="Pasos" steps={steps} current={step} onStepClick={go} />
        <form id="wizard" ref={form} noValidate tabIndex={-1} aria-label={`Paso ${step + 1} de ${steps.length}: ${steps[step].label}`} className="flex flex-col gap-6 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" onSubmit={submit}>
          <div className="flex flex-col gap-1">
            <h2 className="text-base font-bold">{titles[step][0]}</h2>
            <p className="text-sm text-foreground-subtle">{titles[step][1]}</p>
          </div>
          {step === 0 && (
            <>
              <Field>
                <Label>Nombre del espacio</Label>
                <Input id="name" autoComplete="organization" placeholder="Obrador Manteca" value={values.name} onChange={(e) => set("name")(e.target.value)} />
                {errors.name && <FieldMessage>{errors.name}</FieldMessage>}
              </Field>
              <Field>
                <Label>Dirección</Label>
                <FieldDescription>manteca.app/{values.url || "tu-espacio"}</FieldDescription>
                <Input id="url" placeholder="obrador-manteca" value={values.url} onChange={(e) => set("url")(e.target.value)} />
                {errors.url && <FieldMessage>{errors.url}</FieldMessage>}
              </Field>
              <Field>
                <Label>Región de los datos</Label>
                <Select value={values.region} onValueChange={set("region")}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{regions.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent>
                </Select>
              </Field>
              <Options label="Quién puede entrar" options={access} value={values.access} onValueChange={set("access")} />
            </>
          )}
          {step === 1 && (
            <Field>
              <Label>Correos</Label>
              <FieldDescription>Uno por línea.</FieldDescription>
              <Textarea placeholder="nombre@ejemplo.com" value={values.emails} onChange={(e) => set("emails")(e.target.value)} />
            </Field>
          )}
          {step === 2 && <Options label="Plan" options={plans} value={values.plan} onValueChange={set("plan")} />}
          {last && (
            <DescriptionList variant="divided">
              <DescriptionItem term="Nombre">{values.name}</DescriptionItem>
              <DescriptionItem term="Dirección">manteca.app/{values.url}</DescriptionItem>
              <DescriptionItem term="Región">{values.region}</DescriptionItem>
              <DescriptionItem term="Acceso">{values.access}</DescriptionItem>
              <DescriptionItem term="Invitaciones">{values.emails.split("\n").filter((l) => l.trim()).length}</DescriptionItem>
              <DescriptionItem term="Plan">{values.plan}</DescriptionItem>
            </DescriptionList>
          )}
        </form>
      </main>
      <footer className="sticky bottom-0 border-t bg-background">
        <div className="mx-auto flex w-full max-w-2xl items-center justify-between gap-4 px-4 py-3 md:px-8">
          <p className="text-sm text-foreground-subtle">{step + 1} de {steps.length}</p>
          <div className="flex gap-2">
            <Button variant="secondary" disabled={step === 0} onClick={() => go(step - 1)}>Atrás</Button>
            <Button type="submit" form="wizard">{last ? "Crear espacio" : "Siguiente"}</Button>
          </div>
        </div>
      </footer>
      <Toaster />
    </div>
  )
}
